// ---------- game: Odds On (daily slot roll) -> coins ----------
const COUNTS=/*COUNTS*/[], CDF=/*CDF*/[], N=1e6;
const RAR=[['Mythic',1e-5,'#ff3d7f'],['Legendary',1e-4,'#ff8a00'],['Epic',1e-3,'#9b5cff'],['Rare',1e-2,'#2f80ff'],['Uncommon',.1,'#1fbf8f'],['Common',1.1,'#8a84a0']];
const rar=p=>RAR.find(r=>p<=r[1]);
const BD=BADGES.map((b,i)=>{const p=COUNTS[i][1]/N;return {id:b[0],name:b[1],desc:b[2],test:b[3],count:COUNTS[i][1],ep:COUNTS[i][2],p,r:rar(p)}});
const TIERS=[[99.95,'Mythic roll','#ff3d7f',250],[99.5,'Legendary','#ff8a00',110],[97,'Epic','#9b5cff',65],[90,'Great','#2f80ff',40],[75,'Good','#1fbf8f',25],[50,'Decent','#14a37a',18],[25,'Not bad','#8a84a0',12],[-1,'Small fry','#8a84a0',8]];
const gem=c=>`<svg class="gem" viewBox="0 0 34 34" aria-hidden="true"><path d="M9 4h16l7 9-15 18L2 13z" fill="${c}"/><path d="M9 4h16l7 9H2z" fill="#fff" opacity=".35"/><path d="M2 13h30L17 31z" fill="#000" opacity=".12"/><path d="M12 13l5 18 5-18" fill="none" stroke="#fff" stroke-opacity=".5"/></svg>`;
const odds=b=>'1 in '+Math.round(N/b.count).toLocaleString();
function score(n){const s=String(n).padStart(6,'0');const hits=BD.filter(b=>b.test(n,s));const ep=hits.reduce((a,b)=>a+b.ep,0);
  let below=0;for(const [k,acc] of CDF){if(k<ep)below=acc;else break}
  const pct=below/N*100;const t=TIERS.find(t=>pct>=t[0]);return {n,s,hits:hits.sort((a,b)=>b.ep-a.ep),ep,pct,t}}
function slotReward(R,newCount){
  // coins follow the roll's percentile, so adding badges never inflates payouts.
  // new-badge bonus is capped so the first few rolls of a big collection don't flood the shop
  const rw={coins:R.t[3]+3*Math.min(newCount,5),xp:20+(R.pct>=75?10:0)};
  if(hasSpecies('tanuki'))rw.coins+=Math.min(8,2*R.hits.length); // Tanoo's perk
  if(R.pct>=97&&!S.owned.h_clover)rw.cosm=['h_clover'];
  return rareRoll(rw,'slots',R.pct>=90);
}

GAMES.push({id:'slots',name:'Odds On',icon:'🎰',blurb:'Pull the lever once. Rare number patterns pay out big.',reward:'Coins',great:'a Great roll or better',
  status(k){const d=gs('slots').days[k];return d?{done:1,line:`${score(d.n).t[1]} · ${score(d.n).s}`}:null},
  mount:mountSlots});

function mountSlots(el){
  const G=gs('slots');G.found=G.found||{};
  el.innerHTML=`<section class="cab" id="cab" aria-label="Slot machine">
  <div class="marq" aria-hidden="true">${'<i class="bulb"></i>'.repeat(9)}</div>
  <div class="mode" role="group" aria-label="Mode"><button id="mDaily" aria-pressed="true">Daily roll</button><button id="mFree" aria-pressed="false">Free spins</button></div>
  <div class="window" id="reels" aria-live="polite"></div>
  <button class="go" id="go">Pull</button>
  <p class="sub" id="sub"></p>
</section>
<section class="res" id="res" aria-live="polite">
  <div class="tier"><h2 id="tName"></h2><div class="ep"><span id="epN">0</span> <small>points</small></div></div>
  <p class="pct" id="pct"></p>
  <div class="meter"><i id="meter"></i></div>
  <ul class="bl" id="bl"></ul>
  <div id="slotRw"></div>
  <div class="acts"><button class="btn" id="share">Copy result</button></div>
</section>
<div class="tabs" role="tablist"><button role="tab" id="tColl" aria-selected="true">Badges <span id="found"></span></button><button role="tab" id="tHist" aria-selected="false">History</button></div>
<section id="pColl"><div class="filt" id="filt"></div><div class="grid" id="grid"></div></section>
<section id="pHist" hidden><div class="stats" id="stats"></div><ul class="hist" id="hist"></ul></section>
<p class="note">One daily roll per day pays coins and counts toward your badges. Free spins are just for fun. Odds are exact, counted over all one million possible numbers.</p>`;

  $('reels').innerHTML=Array.from({length:6},(_,i)=>`<div class="reel" id="r${i}"><span>?</span></div>`).join('');
  const reels=[...Array(6)].map((_,i)=>$('r'+i));
  const setReels=s=>reels.forEach((r,i)=>{r.firstChild.textContent=s[i];r.className='reel'});
  let mode='daily',busy=false,alive=true,last=null,filter='All';
  const rnd=()=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%N};

  async function pull(){
    if(busy)return;const today=dkey();
    if(mode==='daily'&&G.days[today])return;
    busy=true;$('go').disabled=true;$('cab').classList.add('spinning');$('res').classList.remove('show');
    const n=rnd(),R=score(n);
    reels.forEach(r=>r.className='reel spin');
    const tick=setInterval(()=>{reels.forEach(r=>{if(r.classList.contains('spin'))r.firstChild.textContent=Math.floor(Math.random()*10)});tone(300+Math.random()*200,.03,'square',.02)},60);
    await sleep(700);
    for(let i=0;i<6;i++){const r=reels[i];r.className='reel lock';r.firstChild.textContent=R.s[i];
      if(i&&R.s[i]===R.s[i-1]){r.classList.add('hot');reels[i-1].classList.add('hot')}
      tone(140+i*30,.12,'sawtooth',.07);await sleep(i===4&&R.hits.some(h=>h.r[0]!=='Common')?750:380)}
    clearInterval(tick);if(!alive)return;$('cab').classList.remove('spinning');
    if(mode==='daily'){
      R.newIds=new Set(R.hits.filter(h=>!G.found[h.id]).map(h=>h.id));
      R.hits.forEach(h=>G.found[h.id]=(G.found[h.id]||0)+1);
      R.rw=slotReward(R,R.newIds.size);G.days[today]={n,ep:R.ep,rw:R.rw};grant(R.rw);
    }
    await reveal(R);busy=false;if(!alive)return;
    if(mode==='daily')gameFinished();
    refresh();
  }

  async function reveal(R){last=R;
    $('tName').textContent=R.t[1];$('tName').style.color=R.t[2];
    $('pct').textContent=(R.pct>=99?`Top ${(100-R.pct).toFixed(R.pct>=99.9?3:2)}% of all possible rolls`:`Better than ${Math.floor(R.pct)}% of all possible rolls`)+(mode==='free'?' · free spin':'');
    $('meter').style.width='0';$('meter').style.background=R.t[2];$('bl').innerHTML='';$('epN').textContent='0';$('slotRw').innerHTML='';
    $('res').classList.add('show');$('res').scrollIntoView({behavior:'smooth',block:'nearest'});
    await sleep(150);if(!alive)return;$('meter').style.width=Math.max(2,R.pct)+'%';
    if(!R.hits.length){$('bl').innerHTML='<li class="none">No badges this time. The reels owe you one.</li>';tone(110,.4,'sawtooth',.05)}
    let ep=0;const notes=[523,587,659,784,880,988,1047,1175];
    for(const [i,h] of [...R.hits].reverse().entries()){
      if(!alive)return;
      const li=document.createElement('li');
      li.innerHTML=`${gem(h.r[2])}<div><div class="nm">${esc(h.name)}${R.newIds&&R.newIds.has(h.id)?'<span class="new">NEW</span>':''}</div><div class="ds">${esc(h.desc)} · <span style="color:${h.r[2]};font-weight:700">${h.r[0]}</span></div></div><div class="pts">+${h.ep}<small>${odds(h)}</small></div>`;
      $('bl').prepend(li);
      const lvl=RAR.length-RAR.indexOf(h.r);tone(notes[Math.min(7,i+lvl)],.18,'triangle',.08);
      const tgt=ep+h.ep;for(let k=ep;k<=tgt;k+=Math.ceil(h.ep/8)){$('epN').textContent=k;await sleep(25)}ep=tgt;$('epN').textContent=ep;
      await sleep(h.r[0]==='Common'?220:420)}
    if(!alive)return;
    if(R.rw)$('slotRw').innerHTML=rewardCard(R.rw);
    if(R.pct>=90){chord(R.pct>=99.5?[523,659,784,1047,1319]:[523,659,784,1047]);confetti(R.pct>=99.5?260:120,R.t[2])}
  }

  function refresh(){
    if(!alive)return;
    const today=dkey(),done=G.days[today];
    $('found').textContent=`${BD.filter(b=>G.found[b.id]).length}/${BD.length}`;
    const go=$('go');
    if(mode==='daily'&&done){go.disabled=true;go.textContent=`Next roll in ${untilMidnight()}`;$('sub').textContent='Today’s roll is in. Free spins are open.'}
    else if(!busy){go.disabled=false;go.textContent=mode==='daily'?'Pull':'Free spin';$('sub').textContent=mode==='daily'?'Your one roll for today: pays coins':'Doesn’t pay or count toward badges'}
    $('filt').innerHTML=['All','Found','Missing',...RAR.map(r=>r[0]).reverse()].map(f=>`<button aria-pressed="${f===filter}" data-f="${f}">${f}</button>`).join('');
    const list=BD.slice().sort((a,b)=>a.ep-b.ep).filter(b=>filter==='All'||(filter==='Found'?G.found[b.id]:filter==='Missing'?!G.found[b.id]:b.r[0]===filter));
    $('grid').innerHTML=list.map(b=>`<div class="bd ${G.found[b.id]?'':'lockd'}">${gem(b.r[2])}<span class="nm">${esc(b.name)}</span><span class="ds">${esc(b.desc)}</span><span class="rar" style="color:${b.r[2]}">${b.r[0]} · ${b.ep} pts</span><span class="od">${odds(b)}${G.found[b.id]?' · ×'+G.found[b.id]:''}</span></div>`).join('')||'<p class="none">Nothing here yet.</p>';
    const days=Object.keys(G.days).sort().reverse();
    const H=(S.hist&&S.hist.slots)||{rolls:0,best:0,coins:0};const best=days.reduce((a,k)=>Math.max(a,G.days[k].ep),H.best);
    $('stats').innerHTML=`<div class="stat"><b>${days.length+H.rolls}</b><span>rolls</span></div><div class="stat"><b>${best}</b><span>best points</span></div><div class="stat"><b>${days.reduce((a,k)=>a+((G.days[k].rw||{}).coins||0),H.coins)}</b><span>coins won</span></div>`;
    $('hist').innerHTML=days.length?days.slice(0,60).map(k=>{const R=score(G.days[k].n);return `<li><div><div class="n">${R.s}</div><div class="d">${fmtDay(k)} · ${R.hits.length} badge${R.hits.length===1?'':'s'}</div></div><div class="t" style="color:${R.t[2]}">${R.t[1]}<div class="d">${R.ep} pts</div></div></li>`}).join(''):'<li class="none">No daily rolls yet. Pull the lever.</li>';
  }

  $('go').onclick=pull;
  const setMode=m=>{if(busy)return;mode=m;$('mDaily').setAttribute('aria-pressed',m==='daily');$('mFree').setAttribute('aria-pressed',m==='free');
    const d=G.days[dkey()];if(m==='daily'&&d){setReels(score(d.n).s)}else setReels('??????');$('res').classList.remove('show');refresh()};
  $('mDaily').onclick=()=>setMode('daily');$('mFree').onclick=()=>setMode('free');
  $('filt').onclick=e=>{const b=e.target.closest('button');if(b){filter=b.dataset.f;refresh()}};
  const tab=t=>{$('tColl').setAttribute('aria-selected',t==='c');$('tHist').setAttribute('aria-selected',t==='h');$('pColl').hidden=t!=='c';$('pHist').hidden=t!=='h'};
  $('tColl').onclick=()=>tab('c');$('tHist').onclick=()=>tab('h');
  $('share').onclick=()=>{if(!last)return;const sq={Mythic:'🟥',Legendary:'🟧',Epic:'🟪',Rare:'🟦',Uncommon:'🟩',Common:'⬜'};
    copyText(`Petdle · Odds On · ${fmtDay(dkey())}\n${last.s} · ${last.t[1]} · ${last.ep} pts\n${last.hits.map(h=>sq[h.r[0]]).join('')||'(no badges)'}`,$('share'))};
  const onKey=e=>{const t=e.target.closest?e.target:document.body;if(e.code==='Space'&&!t.closest('input,textarea,button')){e.preventDefault();pull()}};
  document.addEventListener('keydown',onKey);
  const iv=setInterval(refresh,30000);
  setMode('daily');
  const d=G.days[dkey()];if(d){const R=score(d.n);R.rw=d.rw;reveal(R)}
  return ()=>{alive=false;document.removeEventListener('keydown',onKey);clearInterval(iv)};
}
