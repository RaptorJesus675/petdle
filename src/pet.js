// ---------- pet: simulation, drawing, care screen ----------

// ---------- simulation ----------
// rates are per hour
function sim(){
  const P=S.pet;if(!P)return;
  const now=Date.now(),h=Math.min(72,(now-P.last)/36e5);P.last=now;if(h<=0)return;
  // Pantry (Workshop) slows every drain a little
  const s=P.stats,rt=SPECIES[P.species].rates||{},pf=1-.06*((S.up&&S.up.pantry)||0),R=k=>k==='rest'?(rt[k]??1)*(1+decorFx('rest')):k==='poop'?(rt[k]??1):(rt[k]??1)*pf*(1-decorFx(k));
  s.full-=5*h*R('full');s.fun-=4*h*R('fun');
  if(P.asleep){s.energy+=20*h*R('rest');if(s.energy>=100)P.asleep=false}else s.energy-=3*h*R('energy');
  if(R('poop')>0){P.poopT+=h*(P.asleep?.5:1)*R('poop');while(P.poopT>=4){P.poopT-=4;if(P.poops<4)P.poops++}}
  s.clean-=(1.5*R('clean')+4*P.poops)*h;
  for(const k in s)s[k]=clamp(s[k]);
  save();
}
const mood=P=>{const s=P.stats;return (s.full+s.fun+s.clean+s.energy)/4};
const needsCare=()=>{if(!S.pet)return true;const s=S.pet.stats;return S.pet.poops>0||Object.values(s).some(v=>v<30)};
// creates a pet; the first one becomes active and takes any XP earned before it existed
function newPet(name,species){
  const first=!S.pets.length;
  const p={id:'p'+Date.now().toString(36)+Math.floor(Math.random()*1e3),species,name,xp:first?S.bankXp:0,born:Date.now(),last:Date.now(),stats:{full:80,fun:80,clean:90,energy:90},poops:0,poopT:0,asleep:false,color:'c_natural',hat:null,acc:null,room:'r_bedroom',patT:0};
  if(first)S.bankXp=0;
  S.pets.push(p);S.seen=S.seen||{};S.seen[species]=1;if(first||!S.active)S.active=p.id;save();return p;
}
// stored pets are frozen: bring the outgoing pet up to date, then restart the clock for the incoming one
function setActive(id){const t=S.pets.find(p=>p.id===id);if(!t||t.trip)return;sim();S.active=id;const p=S.pet;if(p)p.last=Date.now();save()}
function bubbleLine(P){
  const s=P.stats;
  if(P.asleep)return 'Zzz…';
  const low=Object.entries(s).sort((a,b)=>a[1]-b[1])[0];
  if(low[1]<30)return {full:'I’m so hungry…',fun:'I’m bored. Play with me?',clean:'I feel icky. Bath time?',energy:'So… sleepy…'}[low[0]];
  if(P.poops)return 'Um… could you clean that up?';
  const m=mood(P);
  if(m>80)return ['Best day ever!','I love you!','Did you play today’s games?','Wheee!','Life is good.'][Math.floor(Date.now()/9e4)%5];
  if(m>55)return 'Feeling pretty good.';
  return 'I could use some attention.';
}

// ---------- care screen ----------
function viewPet(el){
  sim();
  if(!S.pet)return hatchScreen(el);
  let drawer=null;
  el.innerHTML=`<section class="petcard">
  <div class="pethead"><div><h2 id="pName"></h2><div class="lvl" id="pLvl"></div></div><div class="phr"><div class="xp"><i id="xpI"></i></div>${S.pets.length>1?'<button class="btn sm" data-go="stable">Switch pet</button>':''}</div></div>
  <div class="stage" id="stage">
    <div class="bubble" id="bubble"></div>
    <div id="decor" aria-hidden="true"></div><div id="poops"></div>
    <button class="petbtn" id="petBtn" aria-label="Pat your pet"><div class="petwrap" id="petWrap"></div></button>
    <div id="fxl" aria-hidden="true"></div><div class="night" aria-hidden="true"></div>
  </div>
  <div class="bars" id="bars"></div>
  <div class="acts4" role="group" aria-label="Care">
    <button data-k="food"><span>🍎</span>Feed</button><button data-k="toy"><span>⚽</span>Play</button><button data-k="care"><span>🧼</span>Wash</button><button data-k="sleep" id="slpB"><span>🌙</span>Sleep</button>
  </div>
  <div class="drawer" id="drawer" hidden></div>
  </section>
  <section class="today" id="today"></section><section class="today work" id="work"></section>`;

  function render(){
    const P=S.pet,st=stageOf(S.xp),nx=STAGES[STAGES.indexOf(st)+1];
    $('pName').textContent=P.name;
    $('pLvl').textContent=`${P.variant?petKindName(P)+' 🌟':SPECIES[P.species].kind} · ${stageLabel(S.xp)} · ${S.xp} XP`+(nx?` · ${nx[0]-S.xp} to ${nx[1]}`:` · ${ADULT_XP+adultLv(S.xp)*ADULT_STEP-S.xp} to Lv ${adultLv(S.xp)+1}`);
    $('xpI').style.width=(nx?(S.xp-st[0])/(nx[0]-st[0])*100:100)+'%';
    const stage=$('stage');stage.className=`stage ${P.room} ${P.asleep?'asleep':''}`;
    $('petWrap').style.setProperty('--sc',st[2]);$('petWrap').classList.toggle('rarepet',isFound(P));
    $('petWrap').innerHTML=petSVG(P,{m:mood(P),asleep:P.asleep});
    $('bubble').textContent=bubbleLine(P);
    $('decor').innerHTML=decorHTML();
    $('poops').innerHTML=Array.from({length:P.poops},(_,i)=>`<button class="poop" style="left:${[10,78,22,66][i]}%" data-i="${i}" aria-label="Clean up poop">💩</button>`).join('');
    $('bars').innerHTML=[['full','Food','#ff8a00'],['fun','Fun','#ff3d7f'],['clean','Clean','#2f80ff'],['energy','Energy','#1fbf8f']].map(([k,l,c])=>{const v=Math.round(P.stats[k]);return `<div class="bar ${v<30?'low':''}"><span>${l}</span><div class="track" role="meter" aria-label="${l}" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100"><i style="width:${v}%;background:${c}"></i></div><b>${v}</b></div>`}).join('');
    $('slpB').innerHTML=P.asleep?'<span>☀️</span>Wake':'<span>🌙</span>Sleep';
    if(drawer)openDrawer(drawer);
    const k=dkey(),left=GAMES.filter(g=>{const s=g.status(k);return !(s&&s.done)});
    const wk=workers(),pd=pendingAll();
    $('work').innerHTML=wk.length?`<div><b>✨ ${fmtDust(pd)} Stardust ready</b><p>${wk.map(p=>JOBS[p.species].e+' '+esc(p.name)).join(' · ')} ${wk.length>1?'are':'is'} at work.</p></div><button class="btn" data-stab="jobs">Collect</button>`
      :`<div><b>Put ${esc(P.name)} to work ✨</b><p>Pets earn Stardust while you’re away, as ${JOBS[P.species].e} ${JOBS[P.species].n.toLowerCase()}.</p></div><button class="btn" data-stab="jobs">Jobs</button>`;
    $('today').innerHTML=left.length?`<div><b>${left.length} daily game${left.length>1?'s':''} left today</b><p>${left.map(g=>g.icon+' '+g.name).join(' · ')}: win food, toys and coins.</p></div><button class="btn" data-go="games">Play</button>`
      :`<div><b>All of today’s games are done ✓</b><p>New games in ${untilMidnight()}.</p></div>`;
    updateChrome();
  }
  function fl(txt,cls=''){const s=document.createElement('span');s.className='float '+cls;s.textContent=txt;s.style.left=(40+Math.random()*20)+'%';$('fxl').append(s);setTimeout(()=>s.remove(),1300)}
  function bounce(c='hop'){const w=$('petWrap');w.classList.remove('hop','chomp','shake','twirl');void w.offsetWidth;w.classList.add(c)}
  function openDrawer(kind){
    drawer=kind;const d=$('drawer');d.hidden=false;
    const list=Object.entries(ITEMS).filter(([id,it])=>it.k===kind&&S.inv[id]>0);
    const title={food:'Feed',toy:'Play with',care:'Wash with'}[kind];
    d.innerHTML=`<div class="dh"><b>${title}…</b><button class="x" aria-label="Close">✕</button></div>`+(list.length?`<div class="inv">${list.map(([id,it])=>`<button data-use="${id}"><span class="e">${it.e}</span><span class="n">${it.n}</span><span class="c">×${S.inv[id]}</span><small>${effectText(it)}</small></button>`).join('')}</div>`
      :`<p class="empty">You don’t have any. Win some in today’s games or buy them in the shop.</p><div class="acts"><button class="btn sm" data-go="games">Games</button><button class="btn sm" data-go="shop">Shop</button></div>`);
  }
  function use(id){
    sim();const P=S.pet,it=ITEMS[id],s=P.stats;
    if(P.asleep)return toast(`Shh, ${P.name} is sleeping.`);
    if(it.k==='food'&&s.full>=97)return toast(`${P.name} is too full to eat.`);
    if(it.k==='toy'&&s.energy<12)return toast(`${P.name} is too tired to play. Try a nap.`);
    S.inv[id]--;
    for(const k of ['full','fun','clean','energy'])if(it[k])s[k]=clamp(s[k]+it[k]);
    if(it.k==='food'){P.poopT+=.5;S.xp+=2;bounce('chomp');tone(520,.08,'triangle',.08);tone(660,.08,'triangle',.08,.12)}
    if(it.k==='toy'){S.xp+=3;bounce('hop');chord([523,659,784],.25)}
    if(it.k==='toy'&&decorFx('toy'))s.fun=clamp(s.fun+Math.round(it.fun*decorFx('toy')));
    if(it.k==='care'&&decorFx('bath'))s.clean=clamp(s.clean+Math.round(it.clean*decorFx('bath')));
    if(it.k==='care'&&SPECIES[P.species].bath)s.fun=clamp(s.fun+SPECIES[P.species].bath);
    if(it.k==='care'){bounce('shake');for(let i=0;i<5;i++)setTimeout(()=>fl('🫧'),i*120);tone(880,.15,'sine',.06)}
    fl(it.e,'big');save();render();
    if(!S.inv[id]&&!Object.entries(ITEMS).some(([i,x])=>x.k===it.k&&S.inv[i]>0))openDrawer(it.k);
  }
  el.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.use)return use(b.dataset.use);
    if(b.classList.contains('x')){drawer=null;$('drawer').hidden=true;return}
    if(b.classList.contains('poop')){sim();S.pet.poops=Math.max(0,S.pet.poops-1);S.pet.stats.clean=clamp(S.pet.stats.clean+8);S.xp+=1;save();tone(700,.08,'sine',.06);fl('✨');render();return}
    if(b.id==='petBtn'){sim();const P=S.pet;if(P.asleep){fl('💤');return}fl('❤️');bounce('hop');tone(880,.1,'triangle',.05);
      if(Date.now()-(P.patT||0)>2e4){P.patT=Date.now();P.stats.fun=clamp(P.stats.fun+3*(SPECIES[P.species].pat||1));save();render()}return}
    const k=b.dataset.k;if(!k)return;
    if(k==='sleep'){sim();S.pet.asleep=!S.pet.asleep;save();render();toast(S.pet.asleep?`Lights out. ${S.pet.name} recharges while asleep.`:`Good morning, ${S.pet.name}!`);return}
    if(drawer===k){drawer=null;$('drawer').hidden=true}else openDrawer(k);
  };
  render();
  const iv=setInterval(()=>{sim();render()},30000);
  let tk=0;const iv2=setInterval(()=>{const P=S.pet;if(!P||P.asleep||!isFound(P)||!$('petWrap'))return;tk++;fl(RARE_FX[findGame(P)]||'✨');if(tk%3===0)bounce('twirl')},3500);
  return ()=>{clearInterval(iv);clearInterval(iv2)};
}

function hatchScreen(el){
  let pick='blob';
  el.innerHTML=`<section class="petcard hatch">
  <h2 class="ht">Choose your first pet</h2>
  <div class="starters" role="radiogroup" aria-label="Starter pet">${STARTERS.map(id=>`<button role="radio" aria-checked="${id===pick}" data-sp="${id}"><span class="mini">${petSVG({species:id})}</span><b>${SPECIES[id].n}</b><small>${SPECIES[id].perk}</small></button>`).join('')}</div>
  <form id="hatchF" class="hatchf"><label for="pn">Name your pet</label><div class="row"><input id="pn" maxlength="14" autocomplete="off" placeholder="e.g. Biscuit" required><button class="go sm">Hatch</button></div></form>
  <p class="note">Your pet gets hungry, bored, dirty and sleepy over real time. Play the daily games to win food, toys and coins to take care of it. You can adopt more pets later in the shop.</p></section>`;
  el.onclick=e=>{const b=e.target.closest('[data-sp]');if(!b)return;pick=b.dataset.sp;el.querySelectorAll('[data-sp]').forEach(x=>x.setAttribute('aria-checked',x===b));tone(520,.06,'triangle',.05)};
  $('hatchF').onsubmit=async e=>{e.preventDefault();const n=$('pn').value.trim();if(!n)return;
    chord([523,659,784,1047]);newPet(n,pick);confetti(120,'#2ee6c5');show('pet')};
}
