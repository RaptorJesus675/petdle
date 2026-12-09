// ---------- cloud: accounts (Supabase), cross-device saves, leaderboards ----------
// Fill these in from Supabase → Project Settings → API. The anon key is public by design: the database rules in supabase/setup.sql protect the data.
const CLOUD={url:'https://psgvlnhhegdensitunmf.supabase.co',key:'sb_publishable_YEaXZbMRrZAi8V5R2A4kng_E18Sq7pn'};
var SB=null,CL={user:null,name:null,state:'off',pushT:null,busy:false,err:''};

// ----- scores: one comparable number per game (higher is better) + a short label -----
const SCORE={
  slots:d=>{const R=score(d.n);return {v:Math.round(R.pct*100)/100,txt:R.pct>=99?`Top ${(100-R.pct).toFixed(2)}%`:`${Math.floor(R.pct)}% · ${String(d.n).padStart(6,'0')}`}},
  word:d=>({v:d.won?7-d.g.length:0,txt:d.won?`${d.g.length}/6`:'X/6'}),
  fetch:d=>({v:d.won?10-d.g.length:0,txt:d.won?`${d.g.length} dig${d.g.length>1?'s':''}`:'Not found'}),
  nap:d=>{const e=Math.min(999,napTotal(d));return {v:-Math.round(e*10)/10,txt:`Off by ${e.toFixed(1)}s`}},
  bubbles:d=>{const p=d.g.reduce((s,g,i)=>s+bubPts(g,d.n[i]),0);return {v:p,txt:`${p}/500`}},
  seek:d=>{const s=seekScore(d);return {v:s,txt:`${s}/${SEEK_MAX}`}},
  rumble:d=>({v:d.kos*1000+Math.round(Math.max(0,d.hp)/d.max*100),txt:`${d.kos}/3 KOs`}),
};
const BOARD_GAMES=()=>GAMES.filter(g=>SCORE[g.id]);
function scoreOf(id,k){const d=gs(id).days[k],g=GAMES.find(x=>x.id===id);const s=g&&g.status(k);if(!d||!s||!s.done)return null;try{return SCORE[id](d)}catch(e){return null}}
const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dkey(d)};

// ----- connecting -----
async function cloudStart(){
  if(!CLOUD.url||!CLOUD.key){CL.state='off';return}
  try{const m=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');SB=m.createClient(CLOUD.url,CLOUD.key)}
  catch(e){CL.state='offline';return}
  CL.state='out';
  const {data:{session}}=await SB.auth.getSession();
  if(session)await signedIn(session.user);
  SB.auth.onAuthStateChange((ev,s)=>{if(ev==='SIGNED_OUT'){CL.user=null;CL.name=null;CL.state='out';if(curView==='ranks')show('ranks')}});
  document.addEventListener('visibilitychange',()=>{if(!CL.user)return;if(document.hidden)cloudPush();else syncDown()});
  if(curView==='ranks')show('ranks');
}
async function signedIn(user){
  CL.user=user;CL.state='in';
  const {data}=await SB.from('profiles').select('name').eq('user_id',user.id).maybeSingle();
  CL.name=(data&&data.name)||(user.user_metadata&&user.user_metadata.name)||'Player';
  await syncDown();
}

// ----- sync: newest save wins; first link of a device with its own progress asks which to keep -----
// real progress = a pet, or any game actually played (viewing the games list creates empty records)
const hasProgress=d=>!!(d&&((d.pets&&d.pets.length)||Object.values(d.games||{}).some(g=>g&&g.days&&Object.keys(g.days).length)));
const summary=d=>`${(d.pets||[]).length} pet${(d.pets||[]).length===1?'':'s'} · 🪙 ${d.coins||0} · ✨ ${Math.floor(d.dust||0)}`;
async function syncDown(){
  if(!CL.user||CL.busy)return;CL.busy=true;
  try{
    const {data:row,error}=await SB.from('saves').select('data,updated_at').eq('user_id',CL.user.id).maybeSingle();
    if(error)throw error;
    const cloud=row&&row.data,mine=S.linked===CL.user.id;
    if(!cloud){S.linked=CL.user.id;save();await cloudPush();return}
    if(!mine){
      // first sign-in on this device: never let an empty save replace real progress
      if(hasProgress(S)&&hasProgress(cloud)&&(cloud.t||0)!==(S.t||0)){CL.busy=false;return chooseSave(cloud)}
      if(hasProgress(S)&&!hasProgress(cloud)){S.linked=CL.user.id;S.rev=cloud.rev||0;save();await cloudPush();return}
      return adopt(cloud);
    }
    // another device saved since this one last synced: load its save
    if((cloud.rev||0)>(S.rev||0))return adopt(cloud);
    CL.stale=false;
    if((S.t||0)>(cloud.t||0))await cloudPush();
    CL.err='';
  }catch(e){CL.err='Couldn’t reach the server. Your progress is saved on this device and will sync later.'}
  finally{CL.busy=false}
}
function adopt(cloud){localStorage.setItem(KEY,JSON.stringify(Object.assign({},cloud,{linked:CL.user.id})));location.reload()}
function chooseSave(cloud){
  const el=$('view');
  el.innerHTML=`<section class="acct"><h2 class="ht">Which progress do you want?</h2>
  <p class="note">Your account already has a save, and this device has different progress. Pick one to keep on <b>both</b>. The other one is replaced.</p>
  <div class="pick2"><button class="btn big" id="useCloud"><b>☁️ Account save</b><small>${summary(cloud)}</small></button>
  <button class="btn big" id="useLocal"><b>📱 This device</b><small>${summary(S)}</small></button></div></section>`;
  $('useCloud').onclick=()=>adopt(cloud);
  $('useLocal').onclick=async()=>{S.linked=CL.user.id;S.rev=cloud.rev||0;CL.stale=false;save();await cloudPush();toast('This device’s progress is now on your account.');show('ranks')};
}
// called by save(): push a few seconds after the last change
// throttled: at most one push every few seconds, even if the game saves constantly
function cloudDirty(){if(CL&&CL.user&&!CL.stale&&S.linked===CL.user.id&&!CL.pushT)CL.pushT=setTimeout(cloudPush,4000)}
async function cloudPush(){
  clearTimeout(CL.pushT);CL.pushT=null;if(!CL.user||S.linked!==CL.user.id||CL.stale)return;
  const uid=CL.user.id;
  try{
    // every save carries a revision number; the database refuses one that isn't newer than what it has,
    // so a forgotten tab or an old device can never overwrite newer play
    const rev=(S.rev||0)+1,data=Object.assign(JSON.parse(JSON.stringify(S)),{rev});
    const {error}=await SB.from('saves').upsert({user_id:uid,data,updated_at:new Date().toISOString()});
    if(error){
      if(/stale save/.test(error.message||'')){
        CL.stale=true;
        // someone else played on another device: pick up their save (now if you're looking at this one, else when you come back)
        if(!document.hidden){toast('Loading your newer progress from another device…');setTimeout(syncDown,900)}
        return;
      }
      throw error;
    }
    S.rev=rev;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
    await SB.from('stats').upsert({user_id:uid,streak:streak(),dust:Math.floor(Math.max(0,(S.dustTotal||0)-(S.dustRare||0))),stars:S.stars||0,badges:Object.keys(gs('slots').found||{}).length,games:gamesFinished(),updated_at:new Date().toISOString()});
    S.sub=S.sub||{};let changed=false;
    for(const k of [dkey(),yday()])for(const g of BOARD_GAMES()){
      if(S.sub[k+g.id])continue;const sc=scoreOf(g.id,k);if(!sc)continue;
      const {error:e}=await SB.from('scores').insert({user_id:uid,day:k,game:g.id,v:sc.v,txt:sc.txt});
      if(!e||e.code==='23505'){S.sub[k+g.id]=1;changed=true}
    }
    if(changed)try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
    CL.err='';CL.synced=Date.now();
  }catch(e){CL.err='Couldn’t sync just now. Your progress is safe on this device.'}
}

// ---------- Ranks screen: account box + leaderboards ----------
let rankTab='today',rankGame=null,rankStat='streak',acctMode='in';
const STATS=[['streak','🔥 Streak',v=>`${v} day${v===1?'':'s'}`],['dust','✨ Stardust',v=>Math.floor(v).toLocaleString()],['stars','⭐ Legacy',v=>`${v} star${v===1?'':'s'}`],['badges','🎰 Badges',v=>`${v}/${BADGES.length}`],['games','🎮 Games',v=>`${v} played`]];
function viewRanks(el){
  if(!rankGame)rankGame=(BOARD_GAMES()[0]||{}).id;
  el.innerHTML=`<section class="ranks"><h2 class="ht">Leaderboards</h2><div id="acctBox"></div>
  <div class="tabs" role="tablist">${[['today','Today'],['all','All-time']].map(([t,l])=>`<button role="tab" data-rt="${t}" aria-selected="${rankTab===t}">${l}</button>`).join('')}</div>
  <div class="rchips">${rankTab==='today'?BOARD_GAMES().map(g=>`<button class="rchip" data-rg="${g.id}" aria-pressed="${rankGame===g.id}">${g.icon} ${g.name}</button>`).join(''):STATS.map(([id,l])=>`<button class="rchip" data-rs="${id}" aria-pressed="${rankStat===id}">${l}</button>`).join('')}</div>
  <div id="board" class="board"><p class="note">Loading…</p></div></section>`;
  acctBox();loadBoard();
  el.onclick=async e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.rt){rankTab=b.dataset.rt;viewRanks(el);return}
    if(b.dataset.rg){rankGame=b.dataset.rg;viewRanks(el);return}
    if(b.dataset.rs){rankStat=b.dataset.rs;viewRanks(el);return}
    if(b.dataset.am){acctMode=b.dataset.am;acctBox();return}
    if(b.id==='signOut'){await cloudPush();await SB.auth.signOut();S.linked=null;save();CL.user=null;CL.name=null;CL.state='out';toast('Signed out. Your progress stays on this device.');viewRanks(el);return}
    if(b.id==='syncNow'){b.disabled=true;b.textContent='Syncing…';await syncDown();await cloudPush();toast(CL.err||'Synced!');viewRanks(el);return}
  };
}
function acctBox(){
  const box=$('acctBox');if(!box)return;
  if(CL.state==='off'){box.innerHTML='<p class="note">Online accounts aren’t switched on for this copy of Petdle yet.</p>';return}
  if(CL.state==='offline'){box.innerHTML='<p class="note">You’re offline. Leaderboards and syncing come back when you reconnect. Your progress is saved on this device.</p>';return}
  if(CL.user){box.innerHTML=`<div class="acctcard"><div><b>👤 ${esc(CL.name)}</b><small>${esc(CL.user.email||'')} · ${CL.err?esc(CL.err):'Progress syncs to every device you sign in on.'}</small></div><div class="acts"><button class="btn sm" id="syncNow">Sync now</button><button class="btn sm" id="signOut">Sign out</button></div></div>`;return}
  const up=acctMode==='up';
  box.innerHTML=`<form class="acctcard form" id="acctForm"><div class="seg"><button type="button" data-am="in" aria-pressed="${!up}">Sign in</button><button type="button" data-am="up" aria-pressed="${up}">Create account</button></div>
  <p class="note">${up?'Make an account to get on the leaderboards and play on your phone and computer with the same pets.':'Sign in to sync your pets and progress across devices.'}</p>
  ${up?'<label>Player name<input id="aName" required minlength="3" maxlength="16" pattern="[A-Za-z0-9_ \\-]{3,16}" autocomplete="nickname" placeholder="3–16 letters or numbers"></label>':''}
  <label>Email<input id="aEmail" type="email" required autocomplete="email"></label>
  <label>Password<input id="aPass" type="password" required minlength="6" autocomplete="${up?'new-password':'current-password'}" placeholder="${up?'At least 6 characters':''}"></label>
  <button class="go" id="aGo">${up?'Create account':'Sign in'}</button><p class="aerr" id="aErr" role="alert"></p></form>`;
  $('acctForm').onsubmit=async e=>{
    e.preventDefault();const err=$('aErr'),go=$('aGo'),email=$('aEmail').value.trim(),pass=$('aPass').value;err.textContent='';go.disabled=true;
    try{
      if(up){
        const name=$('aName').value.trim();
        const {data:taken}=await SB.from('profiles').select('name').ilike('name',name.replace(/[\%_]/g,'\$&')).maybeSingle();
        if(taken)throw new Error('That name is taken. Try another!');
        const {data,error}=await SB.auth.signUp({email,password:pass,options:{data:{name},emailRedirectTo:location.origin+location.pathname}});
        if(error)throw error;
        if(!data.session){box.innerHTML=`<div class="acctcard"><div><b>📬 Check your email</b><small>We sent a link to ${esc(email)}. Tap it, then come back here and sign in.</small></div></div>`;return}
        await signedIn(data.user);
      }else{
        const {data,error}=await SB.auth.signInWithPassword({email,password:pass});
        if(error)throw error;
        await signedIn(data.user);
      }
      toast(`Welcome, ${CL.name}!`);if(curView==='ranks')show('ranks');
    }catch(x){err.textContent=x.message==='Invalid login credentials'?'Wrong email or password.':/Database error saving/.test(x.message)?'That name can’t be used. Try another (3–16 letters, numbers, spaces, - or _).':/Email not confirmed/i.test(x.message)?'Confirm your email first: check your inbox for the link.':x.message;go.disabled=false}
  };
}
async function loadBoard(){
  const el=$('board');if(!el)return;
  if(!SB){el.innerHTML=`<p class="note">${CL.state==='off'?'Leaderboards appear here once online accounts are switched on.':'Leaderboards need an internet connection.'}</p>`;return}
  try{
    let rows,fmt;
    if(rankTab==='today'){
      const {data,error}=await SB.from('daily_board').select('name,v,txt,user_id').eq('day',dkey()).eq('game',rankGame).order('v',{ascending:false}).order('created_at',{ascending:true}).limit(50);
      if(error)throw error;rows=data;fmt=r=>esc(r.txt);
    }else{
      const st=STATS.find(s=>s[0]===rankStat);
      const {data,error}=await SB.from('stats_board').select(`name,user_id,${rankStat}`).gt(rankStat,0).order(rankStat,{ascending:false}).limit(50);
      if(error)throw error;rows=data;fmt=r=>st[2](r[rankStat]);
    }
    if($('board')!==el)return;
    const me=CL.user&&CL.user.id;
    el.innerHTML=rows.length?`<ol class="lb">${rows.map((r,i)=>`<li class="${r.user_id===me?'me':''}"><span class="rk">${i<3?['🥇','🥈','🥉'][i]:i+1}</span><b>${esc(r.name)}</b><span class="sc">${fmt(r)}</span></li>`).join('')}</ol>`
      :`<p class="note">${rankTab==='today'?'No scores yet today. Play it and be first!':'Nobody here yet.'}</p>`;
    if(rankTab==='today'&&CL.user&&!rows.some(r=>r.user_id===me))el.insertAdjacentHTML('beforeend',`<p class="note">${scoreOf(rankGame,dkey())?'Your score is on its way: it appears after your next sync.':'You haven’t played this one today.'}</p>`);
    if(!CL.user)el.insertAdjacentHTML('beforeend','<p class="note">Sign in or create an account above to get on the board.</p>');
  }catch(e){el.innerHTML='<p class="note">Couldn’t load the leaderboard. Check your connection and try again.</p>'}
}
