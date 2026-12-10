// ---------- bond: personality + favorites, bond hearts, daily wish, tricks ----------

// ---- personality: 2 traits, a favorite food and a toy it dislikes ----
const TRAITS={
  glutton:{n:'Foodie',e:'🍩',say:'Food fills 20% more'},
  playful:{n:'Playful',e:'🎈',say:'Toys give 20% more fun'},
  sleepy:{n:'Sleepyhead',e:'💤',say:'Sleep recharges 20% faster'},
  tidy:{n:'Tidy',e:'🫧',say:'Baths clean 20% more'},
  cuddly:{n:'Cuddly',e:'🤗',say:'Pats build bond twice as fast'},
  showoff:{n:'Show-off',e:'🌟',say:'Tricks are easier to learn (wider timing)'},
};
const ofKind=k=>Object.keys(ITEMS).filter(id=>ITEMS[id].k===k);
const pick=a=>a[Math.floor(Math.random()*a.length)];
// rolled the first time a pet is looked at, so older saves get one too
function pal(p){
  if(!p.pers){p.pers={t:Object.keys(TRAITS).sort(()=>Math.random()-.5).slice(0,2),fav:pick(ofKind('food')),dis:pick(ofKind('toy')),kf:0,kd:0};p.bond=p.bond||0;save()}
  return p.pers;
}
const hasTrait=(p,t)=>!!p&&pal(p).t.includes(t);

// ---- bond hearts ----
const BOND=[0,20,60,120,200,300];
const BOND_PERK=['','Chats about you more','+5% Stardust at work','Tells you their favorite food','+10% Stardust at work','+1 Legacy star when they retire'];
const BOND_CARE_CAP=20;   // bond from everyday care (pats, feeding, playing, washing) per pet per day
const bondLv=p=>BOND.filter(x=>((p&&p.bond)||0)>=x).length-1;
const bondDust=p=>bondLv(p)>=4?1.1:bondLv(p)>=2?1.05:1;
const hearts=p=>{const l=bondLv(p);return '❤️'.repeat(l)+'🤍'.repeat(5-l)};
function addBond(p,n,care){
  if(!p||n<=0)return 0;
  if(care){const k=dkey();if(!p.bd||p.bd.k!==k)p.bd={k,n:0};n=Math.min(n,BOND_CARE_CAP-p.bd.n);if(n<=0)return 0;p.bd.n+=n}
  const before=bondLv(p);p.bond=(p.bond||0)+n;const after=bondLv(p);
  if(after>before){
    if(after>=3&&!pal(p).kf)p.pers.kf=1;
    setTimeout(()=>{toast(`💗 ${p.name} now has ${after} bond heart${after>1?'s':''}: ${BOND_PERK[after].toLowerCase()}!`);chord([659,880,1047],.4)},700);
  }
  save();return n;
}

// ---- daily wish: one per day, for the pet that's out ----
const FOODS=ofKind('food');
const WISHES={
  sweet:{e:'🍰',say:'I want something sweet!',ev:'feed',ids:['cake','cookie','berry','boba']},
  hearty:{e:'🍜',say:'I could eat a big meal…',ev:'feed',ids:FOODS.filter(id=>ITEMS[id].full>=35)},
  fishy:{e:'🐟',say:'I’m craving fish.',ev:'feed',ids:['fish','sushi']},
  fresh:{e:'🥕',say:'Got any fruit or veggies?',ev:'feed',ids:['apple','carrot','berry']},
  chase:{e:'⚽',say:'Throw something for me to chase!',ev:'play',ids:['ball','frisbee','kite']},
  quiet:{e:'🧩',say:'Let’s play something quiet.',ev:'play',ids:['puzzle','yarn','plush']},
  bath:{e:'🛁',say:'Can I have a bath today?',ev:'wash'},
  pats:{e:'🤚',say:'Pat me lots! (10 pats)',ev:'pat',n:10},
  nap:{e:'🌙',say:'Tuck me in for a nap?',ev:'sleep'},
  hat:{e:'🎩',say:'I want to wear a hat!',check:p=>!!p.hat,ok:p=>!p.hat&&COSM.some(c=>c.slot==='hat'&&S.owned[c.id])},
  trick:{e:'🎓',say:'Teach me a trick?',ev:'lesson',ok:p=>lessonsLeft(p)>0&&!!treatFor()},
  game:{e:'🎮',check:(p,w)=>{const g=GAMES.find(x=>x.id===w.g),s=g&&g.status(dkey());return !!(s&&s.done)}},
};
const wishSay=w=>w.id==='game'?`Play ${(GAMES.find(g=>g.id===w.g)||{}).name||'a game'} for me today?`:WISHES[w.id].say;
const wishIcon=w=>w.id==='game'?(GAMES.find(g=>g.id===w.g)||{}).icon||'🎮':WISHES[w.id].e;
const wishPay=()=>{const r=S.wishRun;const y=new Date();y.setDate(y.getDate()-1);const run=r&&r.k===dkey(y)?r.n:0;return 10+5*Math.min(run,4)};
function newWish(p){
  const k=dkey(),has=ids=>ids.some(id=>S.inv[id]>0),left=GAMES.filter(g=>{const s=g.status(k);return !(s&&s.done)});
  const opts=Object.keys(WISHES).filter(id=>{const W=WISHES[id];if(id==='game')return left.length;if(W.ids)return has(W.ids);return !W.ok||W.ok(p)});
  const id=pick(opts.length?opts:['pats','nap','bath']);
  S.wish={k,pid:p.id,id,g:id==='game'?pick(left).id:null,p:0,done:0};save();return S.wish;
}
// today's wish for the active pet; it moves to whichever pet is out until you've started on it
function curWish(){
  const p=S.pet;if(!p)return null;const w=S.wish;
  if(!w||w.k!==dkey()||(!w.done&&!w.p&&w.pid!==p.id))return newWish(p);
  return w;
}
function wishEvent(ev,id){
  const w=curWish();if(!w||w.done||w.pid!==S.active)return;const W=WISHES[w.id];
  if(W.ev!==ev||(W.ids&&!W.ids.includes(id)))return;
  w.p=(w.p||0)+1;if(w.p>=(W.n||1))grantWish();else save();
}
// for wishes about state (wearing a hat, finishing a game): checked whenever the pet screen draws
function wishCheck(){const w=curWish();if(w&&!w.done&&w.pid===S.active&&WISHES[w.id].check&&WISHES[w.id].check(S.pet,w))grantWish()}
function grantWish(){
  const w=S.wish,p=S.pet,coins=wishPay();w.done=1;
  const y=new Date();y.setDate(y.getDate()-1);const r=S.wishRun;S.wishRun={k:dkey(),n:r&&r.k===dkey(y)?r.n+1:1};
  S.wishes=(S.wishes||0)+1;
  addBond(p,5);grant({coins,xp:15});
  setTimeout(()=>{toast(`💭 Wish granted! ${p.name} is thrilled: +${coins} coins, +15 XP, +5 bond.`);confetti(90,'#ff8fb8');chord([784,988,1175],.35)},300);
}
function wishHTML(){
  const w=curWish();if(!w)return '';
  const p=S.pets.find(x=>x.id===w.pid)||S.pet,W=WISHES[w.id],run=S.wishRun&&S.wishRun.k===dkey()?S.wishRun.n:0;
  if(w.done)return `<div class="wish done"><span class="we">💗</span><div><p><b>Wish granted</b>${run>1?` · ${run}-day streak`:''}</p><small>${esc(p.name)} will have a new wish tomorrow.</small></div></div>`;
  return `<div class="wish"><span class="we">${wishIcon(w)}</span><div><p><b>${esc(p.name)}’s wish:</b> ${esc(wishSay(w))}${W.n?` <b>${w.p||0}/${W.n}</b>`:''}</p><small>Grant it for 🪙 ${wishPay()} · ⭐ 15 XP · 💗 5 bond${wishPay()<30?' · more each day in a row':''}</small></div></div>`;
}

// ---- tricks: daily lessons, tap the beats in time ----
const TRICKS=[
  {id:'sit',n:'Sit',e:'🪑',a:'t_sit',dur:2400,beats:[.25,.5,.75]},
  {id:'paw',n:'High five',e:'✋',a:'t_paw',dur:2400,beats:[.2,.4,.75]},
  {id:'spin',n:'Spin',e:'🌀',a:'t_spin',dur:2400,beats:[.15,.3,.45,.8]},
  {id:'roll',n:'Roll over',e:'🔄',a:'t_roll',dur:2600,beats:[.2,.3,.55,.65,.85]},
  {id:'dance',n:'Dance',e:'💃',a:'t_dance',dur:2800,beats:[.1,.25,.35,.5,.65,.75,.9]},
  {id:'flop',n:'Play dead',e:'💫',a:'t_flop',dur:2400,beats:[.12,.2,.45,.53,.78,.86]},
];
const TRICK_ANIMS=TRICKS.map(t=>t.a);
const LESSONS_PER_DAY=3,LESSON_ENERGY=6,MASTER=3;
const stars=(p,id)=>((p.tricks||{})[id])||0;
const knownTricks=p=>TRICKS.filter(t=>stars(p,t.id)>=MASTER);
const lessonsLeft=p=>LESSONS_PER_DAY-(p.lessons&&p.lessons.k===dkey()?p.lessons.n:0);
// a lesson's treat is the cheapest food you have
const treatFor=()=>FOODS.filter(id=>S.inv[id]>0).sort((a,b)=>ITEMS[a].price-ITEMS[b].price)[0]||null;
function tricksHTML(p){
  const left=lessonsLeft(p),tr=treatFor();
  return `<div class="dh"><b>🎓 Tricks</b><button class="x" aria-label="Close">✕</button></div>
  <p class="tnote">Tap along with the beats. ${MASTER} good lessons master a trick. Each lesson uses one treat${tr?` (${ITEMS[tr].e} ${ITEMS[tr].n})`:''} and ${LESSON_ENERGY} Energy. <b>Lessons left today: ${left}/${LESSONS_PER_DAY}</b></p>
  <div class="tlist">${TRICKS.map((t,i)=>{const s=stars(p,t.id),open=i===0||stars(p,TRICKS[i-1].id)>=MASTER;
    const st='★'.repeat(s)+'☆'.repeat(MASTER-s);
    const act=s>=MASTER?`<button class="btn sm" data-do="${t.id}">Show me</button>`:open?`<button class="btn sm" data-learn="${t.id}" ${left>0?'':'disabled'}>Practice</button>`:'';
    return `<div class="trick ${open?'':'lock'}"><span class="te">${t.e}</span><div><b>${t.n}</b><small>${s>=MASTER?'Mastered ★★★':open?st:`🔒 Learn ${TRICKS[i-1].n} first`}</small></div>${act}</div>`}).join('')}</div>`;
}
let lessonOn=false,lessonHold=false;
// runs one lesson inside box: a demo pass, then your pass. Calls done({hits,n,pass})
// (a timer, not requestAnimationFrame, so a paused or hidden page can't leave a lesson stuck half-way)
function runLesson(box,p,T,done){
  lessonOn=true;lessonHold=true;
  const win=hasTrait(p,'showoff')?190:140,dur=T.dur,beats=T.beats.map(f=>({t:f*dur,hit:0,shown:0}));let strays=0,phase='demo',t0=0;
  box.innerHTML=`<div class="dh"><b>${T.e} Teaching ${esc(T.n)}</b></div><p class="tnote" id="lsay" aria-live="polite">Watch and listen first…</p>
    <div class="ltrack" id="ltrack">${beats.map((b,i)=>`<i class="lbeat" id="lb${i}" style="left:${b.t/dur*100}%"></i>`).join('')}<span class="lcur" id="lcur"></span></div>
    <button class="go ltap" id="ltap" disabled>Wait…</button>`;
  const tap=()=>{
    if(phase!=='go')return;const t=performance.now()-t0;
    const b=beats.filter(b=>!b.hit&&Math.abs(b.t-t)<=win).sort((a,c)=>Math.abs(a.t-t)-Math.abs(c.t-t))[0];
    if(b){b.hit=1;$('lb'+beats.indexOf(b)).classList.add('ok');tone(880,.08,'triangle',.07)}else{strays++;tone(200,.08,'square',.04)}
  };
  $('ltap').onpointerdown=e=>{e.preventDefault();tap()};
  $('ltap').onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)tap()}};
  const start=ph=>{phase=ph;t0=performance.now();setTimeout(frame,16)};
  function frame(){
    const tr=$('ltrack');if(!tr){lessonOn=false;return}
    const t=performance.now()-t0;$('lcur').style.left=Math.min(100,t/dur*100)+'%';
    if(phase==='demo')beats.forEach((b,i)=>{if(!b.shown&&t>=b.t){b.shown=1;const d=$('lb'+i);d.classList.add('on');tone(660,.1,'triangle',.07);setTimeout(()=>d.classList.remove('on'),180)}});
    if(t<dur+win)return setTimeout(frame,16);
    if(phase==='demo'){
      phase='wait';$('lsay').textContent='Your turn! Tap when the line reaches each dot.';const b=$('ltap');b.disabled=false;b.textContent='Tap!';b.focus();
      setTimeout(()=>{if($('ltrack'))start('go')},900);return;
    }
    phase='end';lessonOn=false;
    const hits=beats.filter(b=>b.hit).length,n=beats.length;
    beats.forEach((b,i)=>{if(!b.hit)$('lb'+i).classList.add('miss')});
    $('ltap').disabled=true;
    done({hits,n,pass:hits>=Math.ceil(n*.75)&&strays<=1,strays});
  }
  setTimeout(()=>{if($('ltrack'))start('demo')},500);
}

// ---- About drawer: personality, likes, bond ----
function aboutHTML(p){
  const pe=pal(p),l=bondLv(p),nx=BOND[l+1],care=p.bd&&p.bd.k===dkey()?p.bd.n:0;
  const like=(known,id,hint)=>known?`${ITEMS[id].e} ${ITEMS[id].n}`:`❓ <span class="mute">${hint}</span>`;
  return `<div class="dh"><b>💗 About ${esc(p.name)}</b><button class="x" aria-label="Close">✕</button></div>
  <div class="about">
    <div class="bondrow"><span class="hearts big" aria-label="Bond: ${l} of 5 hearts">${hearts(p)}</span><small>${nx?`${Math.floor(p.bond||0)}/${nx} to the next heart`:'Best friends: max bond!'}</small></div>
    <small class="mute">Bond grows from pats and care (up to ${BOND_CARE_CAP} a day, ${care} so far today), granted wishes, favorite food and trick lessons.</small>
    <h4>Personality</h4><div class="tchips">${pe.t.map(t=>`<span class="tchip">${TRAITS[t].e} <b>${TRAITS[t].n}</b> · ${TRAITS[t].say}</span>`).join('')}</div>
    <h4>Likes</h4><div class="tchips"><span class="tchip">😍 Favorite food: <b>${like(pe.kf,pe.fav,'try different foods, or reach 3 hearts')}</b></span><span class="tchip">😒 Dislikes: <b>${like(pe.kd,pe.dis,'try different toys')}</b></span></div>
    <h4>Bond perks</h4><ul class="perks">${BOND_PERK.slice(1).map((t,i)=>`<li class="${l>i?'on':''}">${l>i?'✅':'🔒'} ${'❤️'.repeat(i+1)} ${t}</li>`).join('')}</ul>
    ${knownTricks(p).length?`<h4>Tricks</h4><div class="tchips">${knownTricks(p).map(t=>`<span class="tchip">${t.e} ${t.n}</span>`).join('')}</div>`:''}
  </div>`;
}
