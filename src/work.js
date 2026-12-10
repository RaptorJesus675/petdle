// ---------- work: pet jobs, Stardust and Workshop upgrades (the idle layer) ----------
// Earnings are worked out from elapsed time when you collect, like pet needs, so nothing runs while the app is closed.
// rate/hour = stage rate × job bonus × Cozy beds × where the pet is (active: by mood, stable: steady) × today's game boost
const JOBS={
  blob:{n:'Jelly tester',e:'🍮',lines:['Taste-testing jelly…','Wobbling with purpose…','Rating jelly 10/10…'],drops:['cookie','cake']},
  cat:{n:'Pantry patrol',e:'🐭',lines:['Patrolling the pantry…','Staring at a wall (important)…','Guarding the fish…'],drops:['fish']},
  dog:{n:'Mail carrier',e:'📬',lines:['Delivering parcels…','Wagging at the postbox…','Fetching the mail…'],drops:['ball','frisbee']},
  bunny:{n:'Gardener',e:'🥕',lines:['Tending the carrots…','Hopping between rows…','Pulling weeds…'],drops:['carrot','apple']},
  bear:{n:'Honey forager',e:'🍯',lines:['Sniffing out honey…','Climbing a tree…','Napping (still counts)…'],drops:['cake','cookie']},
  frog:{n:'Lifeguard',e:'🛟',lines:['Watching the pond…','Practising the backstroke…','Blowing the whistle…'],drops:['soap','bubble']},
  fuzzy:{n:'Toy-box guard',e:'🔦',lines:['Guarding the toy box…','Checking under the bed…','Growling softly…'],drops:['plush','puzzle']},
  peepers:{n:'Stargazer',e:'🔭',lines:['Counting stars…','Spotting a comet…','Catching stardust…'],drops:[],mult:1.3},
  ghost:{n:'Spooky tour guide',e:'🕯️',lines:['Spooking tourists…','Floating through walls…','Telling ghost stories…'],drops:['cookie','boba']},
  dragon:{n:'Treasure keeper',e:'💎',lines:['Hoarding gems…','Polishing gold…','Counting coins twice…'],drops:[],mult:1.25},
  idol:{n:'Pop star',e:'🎤',lines:['Rehearsing a show…','Signing autographs…','Practising a dance…'],drops:['boba','guitar']},
  tanuki:{n:'Shopkeeper',e:'🏮',lines:['Counting the till…','Haggling politely…','Polishing lucky coins…'],drops:['rice','cookie']},
  owl:{n:'Librarian',e:'📚',lines:['Shelving books…','Shushing the crowd…','Reading by moonlight…'],drops:['puzzle','milk']},
  mole:{n:'Tunnel digger',e:'⛏️',lines:['Digging a tunnel…','Finding buried treasure…','Sniffing the soil…'],drops:['carrot','ball']},
  crab:{n:'Beachcomber',e:'🐚',lines:['Combing the shore…','Collecting shells…','Pinching seaweed…'],drops:['fish','sushi']},
  sloth:{n:'Hammock tester',e:'🛌',lines:['Testing a hammock…','Still testing…','Thorough testing (asleep)…'],drops:['milk','boba']},
  puffer:{n:'Bubble maker',e:'🫧',lines:['Blowing bubbles…','Puffing up proudly…','Testing the bath…'],drops:['bubble','soap']},
  chameleon:{n:'Secret agent',e:'🕵️',lines:['Blending in…','Spying on snacks…','Hiding in plain sight…'],drops:['berry','apple']},
  golem:{n:'Stonemason',e:'🧱',lines:['Stacking stones…','Building a wall…','Chiselling a statue…'],drops:[],mult:1.15},
  moth:{n:'Lamplighter',e:'💡',lines:['Lighting lanterns…','Glowing softly…','Dancing round a lamp…'],drops:[],mult:1.2},
};
const STAGE_RATE={Baby:1,Kid:2,Teen:3,Adult:5};
const UPG={
  beds:{n:'Cozy beds',e:'🛏️',max:10,base:10,grow:1.6,fx:l=>`+${l*15}% Stardust`},
  slots:{n:'Bigger stable',e:'🏡',max:4,base:40,grow:3,fx:l=>`${2+l} pets can work at once`},
  overtime:{n:'Overtime',e:'⏰',max:4,base:25,grow:2.2,fx:l=>`Pets work up to ${8+l*4}h between collections`},
  magnet:{n:'Lucky finds',e:'🧲',max:5,base:20,grow:1.9,fx:l=>`${6+l*4}% chance per hour to find an item`},
  pantry:{n:'Pantry',e:'🥫',max:5,base:30,grow:2,fx:l=>`Needs drop ${l*6}% slower`},
  charm:{n:'Lucky charm',e:'🍀',max:5,base:50,grow:2.1,fx:l=>`+${l*10}% coins from daily games`},
};
const lvl=id=>(S.up&&S.up[id])||0;
const upCost=id=>Math.round(UPG[id].base*Math.pow(UPG[id].grow,lvl(id)));
const workSlots=()=>2+lvl('slots')+(goalDone('m_pets3')?1:0);
const capHours=()=>8+lvl('overtime')*4;
const workers=()=>S.pets.filter(p=>p.work);
const gameBoost=()=>1+.25*doneToday().length;
const placeMult=p=>p.id===S.active?.5+mood(p)/100:.8;
// adult levels add +10% each; Legacy stars, goal perks and decor come in through dustMult()
const workRate=p=>STAGE_RATE[stageOf(p.xp)[1]]*(1+.1*Math.max(0,adultLv(p.xp)-1))*(JOBS[p.species].mult||1)*(1+.15*lvl('beds'))*placeMult(p)*gameBoost()*dustMult()*(isFound(p)?RARE_WORK:1)*bondDust(p);
function pending(p){if(!p.work)return {dust:0,h:0};const h=Math.min(capHours(),(Date.now()-p.work)/36e5);return {dust:workRate(p)*h,h}}
const pendingAll=()=>workers().reduce((a,p)=>a+pending(p).dust,0);

// collect from the given pets; returns {dust, items, golden:[names]}
function collect(pets){
  const out={dust:0,items:{},golden:[]};
  for(const p of pets){
    const {dust,h}=pending(p);if(dust<=0)continue;
    let d=dust;
    if(h>=1&&Math.random()<1/15){d*=3;out.golden.push(p.name)} // Golden shift
    out.dust+=d;if(isFound(p))out.rare=(out.rare||0)+d*(1-1/RARE_WORK);
    const drops=JOBS[p.species].drops;
    if(drops.length)for(let i=0;i<Math.floor(h);i++)if(Math.random()<.06+.04*lvl('magnet')){const it=drops[Math.floor(Math.random()*drops.length)];out.items[it]=(out.items[it]||0)+1}
    p.work=Date.now();
  }
  S.dust=(S.dust||0)+out.dust;S.dustTotal=(S.dustTotal||0)+out.dust;S.dustRare=(S.dustRare||0)+(out.rare||0);
  for(const [k,n] of Object.entries(out.items))S.inv[k]=(S.inv[k]||0)+n;
  save();return out;
}
// little ✨ that fly from an element to the Stardust chip
function dustBurst(from,n=12){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const a=from.getBoundingClientRect(),b=$('dustChip').getBoundingClientRect();
  for(let i=0;i<n;i++){const s=document.createElement('span');s.className='flyd';s.textContent='✨';document.body.append(s);
    const x0=a.left+a.width/2+(Math.random()-.5)*a.width*.6,y0=a.top+a.height/2;s.style.left=x0+'px';s.style.top=y0+'px';
    const mx=(Math.random()-.5)*160,my=-60-Math.random()*80;
    s.animate([{transform:'translate(0,0) scale(.6)',opacity:1},{transform:`translate(${mx}px,${my}px) scale(1.2)`,opacity:1,offset:.35},{transform:`translate(${b.left+b.width/2-x0}px,${b.top+b.height/2-y0}px) scale(.5)`,opacity:.9}],{duration:900+i*40,easing:'cubic-bezier(.3,.6,.4,1)'}).onfinish=()=>s.remove();
    setTimeout(()=>tone(1200+i*60,.05,'triangle',.03),300+i*40)}
  setTimeout(()=>{const c=$('dustChip');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')},950);
}
const fmtDust=v=>v<10?v.toFixed(1):Math.floor(v).toLocaleString();

// ---------- Jobs tab ----------
function jobsPanel(el){
  const k=dkey(),done=doneToday(k).length;
  const used=workers().length,slots=workSlots();
  el.innerHTML=`<div class="dustbar"><div><span class="big">✨ <b id="dustNow">${fmtDust(S.dust||0)}</b></span><small>Stardust</small></div>
    ${dustMult()>1.001?`<div class="boost"><b>×${dustMult().toFixed(2)}</b><small>permanent bonus</small></div>`:''}<div class="boost"><b>×${gameBoost().toFixed(2).replace(/\.?0+$/,'')}</b><small>today’s boost · ${done}/${GAMES.length} games</small></div></div>
    ${done<GAMES.length?`<p class="hint">🎮 Each daily game you finish adds +25% to everything your pets earn today. <button class="lnk" data-go="games">Play now</button></p>`:'<p class="hint">🔥 Max boost today: all games done!</p>'}
    <div class="collect"><button class="go" id="colAll"><span>Collect</span> <span>✨ <b id="pendAll">0</b></span></button></div>
    <p class="note">${used}/${slots} working · pets work up to ${capHours()}h between collections. Your active pet works harder when it’s happy (up to ×1.5); pets in the stable work at a steady ×0.8.</p>
    <div class="jlist">${S.pets.map(p=>{const J=JOBS[p.species],on=p.id===S.active;
      return `<div class="job ${p.work?'busy':''}" data-pid="${p.id}"><span class="mini">${petSVG(p,{m:on?mood(p):80,asleep:false})}</span>
      <div class="ji"><b>${esc(p.name)} <span class="jt">${J.e} ${J.n}</span></b>
      <small class="jl" id="jl_${p.id}">${p.trip?'Away on an expedition':p.work?J.lines[0]:'Off duty'}</small>
      <div class="jbar"><i id="jb_${p.id}"></i></div>
      <small><span id="jr_${p.id}"></span>${J.drops.length?` · finds ${[...new Set(J.drops)].map(d=>ITEMS[d].e).join('')}`:` · ${J.mult}× Stardust`}</small></div>
      <div class="jact">${p.trip?'<span class="tag soft">On a trip</span>':p.work?`<b class="jp">✨ <span id="jp_${p.id}">0</span></b><button class="btn sm" data-stop="${p.id}">Stop</button>`:`<button class="buy" data-start="${p.id}" ${used>=slots?'disabled':''}>Start job</button>`}</div></div>`}).join('')}</div>
    ${used>=slots&&S.pets.length>slots?'<p class="note">All work slots are full. Build a <b>Bigger stable</b> in the Workshop to put more pets to work.</p>':''}
    ${S.pets.length<2?'<p class="note">Tip: adopt more pets in the shop. Pets resting in the stable can work too.</p>':''}`;
  let tick=0;
  function live(){
    tick++;let tot=0;
    for(const p of S.pets){if(!p.work)continue;const {dust,h}=pending(p);tot+=dust;
      const pe=$('jp_'+p.id);if(!pe)continue;pe.textContent=fmtDust(dust);
      $('jb_'+p.id).style.width=(h/capHours()*100)+'%';
      $('jr_'+p.id).textContent=h>=capHours()?'Shift full! Collect to keep earning':`${workRate(p).toFixed(1)}/h · ${Math.floor(h)}h ${Math.floor(h%1*60)}m worked`;
      if(tick%4===0){const L=JOBS[p.species].lines;$('jl_'+p.id).textContent=L[(tick/4)%L.length]}}
    for(const p of S.pets)if(!p.work&&!p.trip){const r=$('jr_'+p.id);if(r)r.textContent=`Would earn ${workRate(p).toFixed(1)}/h`}
    $('pendAll').textContent=fmtDust(tot);$('colAll').disabled=tot<.1;
  }
  live();
  return setInterval(live,1000);
}
function doCollect(pets,btn){
  sim();const r=collect(pets);if(r.dust<.05)return;
  dustBurst(btn,Math.min(24,6+Math.floor(r.dust/3)));
  const items=Object.entries(r.items).map(([k,n])=>`${ITEMS[k].e}${n>1?'×'+n:''}`).join(' ');
  if(r.golden.length){chord([784,988,1175,1568],.4);confetti(140,'#ffd23f');toast(`🌟 Golden shift! ${r.golden.join(' & ')} earned triple. +${fmtDust(r.dust)} ✨${items?' · found '+items:''}`)}
  else{chord([659,784,988],.25);toast(`+${fmtDust(r.dust)} Stardust${items?' · found '+items:''}`)}
}

// ---------- Workshop tab ----------
function workshopPanel(el){
  el.innerHTML=`<div class="dustbar"><div><span class="big">✨ <b>${fmtDust(S.dust||0)}</b></span><small>Stardust · ${fmtDust(S.dustTotal||0)} earned all-time</small></div></div>
  <div class="ugrid">${Object.entries(UPG).map(([id,u])=>{const l=lvl(id),max=l>=u.max,c=upCost(id);
    return `<div class="up ${max?'max':''}"><span class="ue">${u.e}</span><div><b>${u.n}</b><small class="lv">Level ${l}/${u.max}</small>
      <div class="pips">${Array.from({length:u.max},(_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</div>
      <small>${l?u.fx(l):'Not built yet'}${max?'':` → <b>${u.fx(l+1)}</b>`}</small></div>
      ${max?'<span class="owned">MAX</span>':`<button class="buy dust" data-up="${id}" ${(S.dust||0)<c?'disabled':''}>✨ ${c}</button>`}</div>`}).join('')}</div>
  ${decorSection()}
  <h3 class="sh">Stardust specials</h3>
  <div class="sgrid">${COSM.filter(c=>c.dust).map(c=>`<div class="si">${c.slot==='color'?`<span class="sw" style="background:${c.v}"></span>`:c.slot==='room'?`<span class="sw room ${c.id}"></span>`:`<span class="mini">${petSVG({species:(S.pet||{}).species||'blob',color:(S.pet||{}).color,hat:c.slot==='hat'?c.id:null,acc:c.slot==='acc'?c.id:null})}</span>`}<b>${esc(c.n)}</b>${S.owned[c.id]?'<span class="owned">Owned · use it in Shop → Style</span>':`<button class="buy dust" data-dbuy="${c.id}" ${(S.dust||0)<c.dust?'disabled':''}>✨ ${c.dust}</button>`}</div>`).join('')}</div>`;
}
