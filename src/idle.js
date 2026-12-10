// ---------- idle extras: adult levels, retirement + Legacy stars, room decor, expeditions, goals ----------

// ---- adult levels: XP past Adult keeps counting ----
const ADULT_XP=800,ADULT_STEP=400;
const adultLv=xp=>xp>=ADULT_XP?1+Math.floor((xp-ADULT_XP)/ADULT_STEP):0;
const stageLabel=xp=>{const l=adultLv(xp);return l?`Adult Lv ${l}`:stageOf(xp)[1]};

// ---- room decor (Stardust): placed in your room, each gives the active pet a small boost ----
const DECOR={
  d_plant:{n:'Potted plant',e:'🪴',dust:40,fx:{clean:.1},say:'Clean drops 10% slower'},
  d_beanbag:{n:'Beanbag',e:'🛋️',dust:40,fx:{energy:.1},say:'Energy drops 10% slower'},
  d_fridge:{n:'Snack fridge',e:'🧊',dust:60,fx:{full:.1},say:'Food drops 10% slower'},
  d_tank:{n:'Fish tank',e:'🐠',dust:60,fx:{fun:.1},say:'Fun drops 10% slower'},
  d_nest:{n:'Cozy nest',e:'🪺',dust:70,fx:{rest:.2},say:'Sleep recharges 20% faster'},
  d_shower:{n:'Rain shower',e:'🚿',dust:70,fx:{bath:.25},say:'Baths clean 25% more'},
  d_lamp:{n:'Star lamp',e:'💡',dust:80,fx:{dust:.05},say:'+5% Stardust'},
  d_globe:{n:'Globe',e:'🌍',dust:90,fx:{trip:.1},say:'Expeditions 10% faster'},
  d_arcade:{n:'Arcade cabinet',e:'🕹️',dust:100,fx:{toy:.2},say:'Toys give 20% more fun'},
  d_trophy:{n:'Trophy shelf',e:'🏆',dust:150,fx:{dust:.08},say:'+8% Stardust'},
};
const DECOR_MAX=6;
const DECOR_SPOTS=[['left:3%;bottom:30%'],['right:3%;bottom:30%'],['left:9%;top:18%'],['right:9%;top:18%'],['left:24%;bottom:4%'],['right:24%;bottom:4%']];
const decorFx=k=>(S.decor||[]).reduce((a,id)=>a+((DECOR[id]&&DECOR[id].fx[k])||0),0);
const decorHTML=()=>(S.decor||[]).map((id,i)=>`<span class="decor" style="${DECOR_SPOTS[i]}" title="${DECOR[id].n}">${DECOR[id].e}</span>`).join('');

// ---- Stardust multiplier from everything permanent ----
const dustMult=()=>(1+.05*(S.stars||0))*(goalDone('m_dust1000')?1.1:1)*(1+decorFx('dust'));

// ---- retirement ----
// max bond (5 hearts) adds one more star
const legacyFor=p=>p.xp>=ADULT_XP?1+Math.floor((p.xp-ADULT_XP)/800)+(bondLv(p)>=5?1:0):0;
function retire(p){
  const n=legacyFor(p);if(!n)return 0;
  if(p.work)collect([p]);
  S.hall=S.hall||[];S.hall.unshift({name:p.name,species:p.species,variant:p.variant||null,color:p.color,hat:p.hat,acc:p.acc,room:p.room,xp:p.xp,stars:n,when:dkey()});
  S.stars=(S.stars||0)+n;S.retired=(S.retired||0)+1;
  S.pets=S.pets.filter(x=>x!==p);
  if(S.active===p.id){const next=S.pets.find(x=>!x.trip)||S.pets[0];S.active=next?next.id:null;if(S.pet)S.pet.last=Date.now()}
  save();return n;
}

// ---- expeditions ----
const DEST={
  park:{n:'Sunny park',e:'🌳',h:4,min:'Baby',dust:[6,12],pool:['apple','cookie','ball','carrot','yarn'],rolls:2,xp:20,ex:0},
  beach:{n:'Seaside',e:'🏖️',h:8,min:'Kid',dust:[16,30],pool:['fish','boba','bubble','frisbee','sushi'],rolls:3,xp:50,ex:.03},
  peaks:{n:'Misty peaks',e:'🏔️',h:12,min:'Teen',dust:[30,55],pool:['ramen','kite','spa','puzzle','burger'],rolls:3,xp:80,ex:.06},
  moon:{n:'The Moon',e:'🌙',h:24,min:'Adult',dust:[70,120],pool:['console','guitar','spa','sushi','cake'],rolls:4,xp:160,ex:.1},
};
const STAGE_ORDER=['Baby','Kid','Teen','Adult'];
const canGo=(p,d)=>STAGE_ORDER.indexOf(stageOf(p.xp)[1])>=STAGE_ORDER.indexOf(DEST[d].min);
const tripSlots=()=>2+(goalDone('m_retire')?1:0);
const travellers=()=>S.pets.filter(p=>p.trip);
const tripHours=d=>DEST[d].h*(1-decorFx('trip'));
function sendTrip(p,d){if(p.work){collect([p]);p.work=null}p.trip={d,start:Date.now(),end:Date.now()+tripHours(d)*36e5};save()}
function claimTrip(p){
  const D=DEST[p.trip.d],loot=goalDone('m_exp10')?1.25:1;
  const rw={dust:(D.dust[0]+Math.random()*(D.dust[1]-D.dust[0]))*dustMult()*loot,items:{},cosm:[],xp:D.xp};
  for(let i=0;i<Math.round(D.rolls*loot);i++){const it=D.pool[Math.floor(Math.random()*D.pool.length)];rw.items[it]=(rw.items[it]||0)+1}
  const g=findGame(p);
  if(g){const extra=rw.dust*(RARE_TRIP-1);rw.dust+=extra;S.dustRare=(S.dustRare||0)+extra}
  if(g){rw.rare=RARE_FX[g];for(let i=0;i<2;i++){const it=RARE_LOOT[g][Math.floor(Math.random()*2)];rw.items[it]=(rw.items[it]||0)+1}}
  if(D.ex&&!S.owned.h_explorer&&Math.random()<D.ex*(g?2:1))rw.cosm.push('h_explorer');
  S.dust=(S.dust||0)+rw.dust;S.dustTotal=(S.dustTotal||0)+rw.dust;p.xp+=rw.xp;
  for(const [k,n] of Object.entries(rw.items))S.inv[k]=(S.inv[k]||0)+n;
  for(const c of rw.cosm)S.owned[c]=1;
  S.trips=(S.trips||0)+1;p.trip=null;p.last=Date.now();save();return rw;
}
const fmtLeft=ms=>{const m=Math.max(0,Math.ceil(ms/6e4));return m>=60?`${Math.floor(m/60)}h ${m%60}m`:`${m}m`};

// ---- goals ----
const gamesFinished=()=>((S.hist&&S.hist.games)||0)+GAMES.reduce((a,g)=>a+Object.keys(gs(g.id).days).filter(k=>{const s=g.status(k);return s&&s.done}).length,0);
const GOALS=[
  ['m_job','Clocking in','Collect Stardust for the first time',()=>[Math.min(1,Math.ceil(S.dustTotal||0)),1],{dust:10}],
  ['m_trip','Bon voyage','Finish an expedition',()=>[S.trips||0,1],{dust:20}],
  ['m_pets3','Full house','Own 3 pets at once',()=>[S.pets.length,3],{perk:'+1 work slot, forever'}],
  ['m_hats10','Mad hatter','Own 10 hats',()=>[COSM.filter(c=>c.slot==='hat'&&S.owned[c.id]).length,10],{dust:50}],
  ['m_decor5','Interior designer','Place 5 decorations in your room',()=>[(S.decor||[]).length,5],{dust:40}],
  ['m_adult','All grown up','Raise a pet to Adult',()=>[Math.max(0,...S.pets.map(p=>p.xp),...(S.hall||[]).map(h=>h.xp))>=ADULT_XP?1:0,1],{dust:50}],
  ['m_species','Collector','Own 6 different species (ever)',()=>[Object.keys(S.seen||{}).length,6],{cosm:'a_ribbon'}],
  ['m_streak7','Regular','Play 7 days in a row',()=>[streak(),7],{dust:60}],
  ['m_badges50','Badge hunter','Find 50 Odds On badges',()=>[Object.keys(gs('slots').found||{}).length,50],{dust:75}],
  ['m_dust100','Stardust sprinkle','Earn 100 Stardust all-time',()=>[Math.floor(S.dustTotal||0),100],{dust:25}],
  ['m_games50','Game on','Finish 50 daily games',()=>[gamesFinished(),50],{dust:100}],
  ['m_retire','Hall of Famer','Retire a pet',()=>[S.retired||0,1],{perk:'+1 expedition slot, forever'}],
  ['m_exp10','Globetrotter','Finish 10 expeditions',()=>[S.trips||0,10],{perk:'Expeditions bring back 25% more'}],
  ['m_dust1000','Stardust storm','Earn 1,000 Stardust all-time',()=>[Math.floor(S.dustTotal||0),1000],{perk:'+10% Stardust, forever'}],
  ['m_species11','Zookeeper',`Own all ${Object.keys(SPECIES).filter(id=>!isRare(id)).length} pet store species (ever)`,()=>{const all=Object.keys(SPECIES).filter(id=>!isRare(id));return [all.filter(id=>(S.seen||{})[id]).length,all.length]},{dust:300}],
  ['m_rare','Lucky find','Find a rare pet in a daily game or befriend a wild one',()=>[Object.keys(S.finds||{}).length?1:0,1],{dust:50}],
  ['m_wish10','Wish granter','Grant 10 of your pets’ daily wishes',()=>[S.wishes||0,10],{dust:40}],
  ['m_tricks3','Trick star','Master 3 tricks with one pet',()=>[Math.max(0,...S.pets.map(p=>knownTricks(p).length)),3],{dust:50}],
  ['m_bond5','Best friends','Reach 5 bond hearts with a pet',()=>[Math.max(0,...S.pets.map(bondLv)),5],{dust:75}],
  ['m_streak30','Devoted','Play 30 days in a row',()=>[streak(),30],{cosm:'h_laurel'}],
];
const goalDone=id=>!!(S.claimed&&S.claimed[id]);
const goalReady=g=>{const [c,n]=g[3]();return !goalDone(g[0])&&c>=n};
const goalsReady=()=>GOALS.filter(goalReady).length;
function claimGoal(id){
  const g=GOALS.find(x=>x[0]===id);if(!g||!goalReady(g))return null;
  S.claimed=S.claimed||{};S.claimed[id]=1;const r=g[4];
  if(r.dust){S.dust=(S.dust||0)+r.dust;}
  if(r.cosm)S.owned[r.cosm]=1;
  save();return g;
}
const rewardText=r=>r.dust?`✨ ${r.dust}`:r.cosm?`✨ ${cosm(r.cosm).n} (exclusive)`:`⭐ ${r.perk}`;

// ---------- panels ----------
function tripsPanel(el){
  const now=Date.now(),used=travellers().length,slots=tripSlots();
  el.innerHTML=`<p class="note">Send pets that are resting in the stable on a trip. They’re away the whole time (no work, no care) and come back with Stardust, items, XP and sometimes a rare Explorer hat. 🌟 Rare pets bring back 30% more Stardust, 2 extra treats from home, and have double the Explorer hat odds. ${used}/${slots} trips going.</p>
  <div class="dgrid">${Object.entries(DEST).map(([id,D])=>`<div class="dest"><span class="de">${D.e}</span><b>${D.n}</b><small>${tripHours(id)%1?tripHours(id).toFixed(1):tripHours(id)}h · ${D.min}+</small><small>✨ ${D.dust[0]}–${D.dust[1]} · ${D.rolls} items${D.ex?` · ${Math.round(D.ex*100)}% 🧭`:''}</small></div>`).join('')}</div>
  <div class="jlist">${S.pets.map(p=>{
    if(p.trip){const D=DEST[p.trip.d],left=p.trip.end-now,done=left<=0,pc=Math.min(100,(now-p.trip.start)/(p.trip.end-p.trip.start)*100);
      return `<div class="job busy"><span class="mini">${petSVG(p)}</span><div class="ji"><b>${esc(p.name)} <span class="jt">${D.e} ${D.n}</span></b><small class="jl">${done?'Back home with a full backpack!':'Exploring…'}</small><div class="jbar"><i style="width:${pc}%"></i></div><small>${done?'Ready to unpack':fmtLeft(left)+' left'}</small></div>
      <div class="jact">${done?`<button class="buy" data-unpack="${p.id}">Unpack 🎒</button>`:'<span class="tag soft">Away</span>'}</div></div>`}
    if(p.id===S.active)return `<div class="job"><span class="mini">${petSVG(p,{m:mood(p)})}</span><div class="ji"><b>${esc(p.name)}</b><small>Your active pet stays home. Bring out another pet to send ${esc(p.name)} exploring.</small></div><div></div></div>`;
    return `<div class="job"><span class="mini">${petSVG(p)}</span><div class="ji"><b>${esc(p.name)} <span class="jt">${stageLabel(p.xp)}</span></b><small>${p.work?'Working now: sending them collects their Stardust first.':'Resting in the stable'}</small>
      <div class="dpick">${Object.entries(DEST).map(([id,D])=>`<button class="btn sm" data-trip="${p.id}:${id}" ${!canGo(p,id)||used>=slots?'disabled':''} title="${D.n}">${D.e} ${tripHours(id)%1?tripHours(id).toFixed(1):tripHours(id)}h</button>`).join('')}</div></div><div></div></div>`}).join('')}</div>
  ${S.pets.length<2?'<p class="note">You need at least 2 pets: one stays home while the other travels. Adopt more in the shop.</p>':''}`;
}
function goalsPanel(el){
  const order=g=>goalReady(g)?0:goalDone(g[0])?2:1;
  el.innerHTML=`<p class="note">Milestones pay out once. ⭐ perks last forever.</p><div class="glist">${GOALS.slice().sort((a,b)=>order(a)-order(b)).map(g=>{const [c,n]=g[3](),done=goalDone(g[0]),ready=goalReady(g);
    return `<div class="goal ${done?'done':ready?'ready':''}"><div><b>${done?'✅ ':''}${g[1]}</b><small>${g[2]}</small><div class="jbar"><i style="width:${Math.min(100,c/n*100)}%"></i></div><small>${Math.min(c,n).toLocaleString()} / ${n.toLocaleString()} · Reward: ${rewardText(g[4])}</small></div>
    ${ready?`<button class="buy dust" data-goal="${g[0]}">Claim</button>`:done?'<span class="owned">Claimed</span>':''}</div>`}).join('')}</div>`;
}
function decorSection(){
  const placed=S.decor||[];
  return `<h3 class="sh">Room decor <small class="cnt">${placed.length}/${DECOR_MAX} placed</small></h3><p class="note">Decor shows up in your room and boosts whichever pet is out.</p>
  <div class="sgrid">${Object.entries(DECOR).map(([id,d])=>{const own=S.owned[id],on=placed.includes(id);
    return `<div class="si"><span class="e">${d.e}</span><b>${d.n}</b><small>${d.say}</small>${own?(on?`<button class="buy on" data-decor="${id}">Placed ✓</button>`:`<button class="buy" data-decor="${id}" ${placed.length>=DECOR_MAX?'disabled':''}>Place</button>`):`<button class="buy dust" data-dbuyd="${id}" ${(S.dust||0)<d.dust?'disabled':''}>✨ ${d.dust}</button>`}</div>`}).join('')}</div>`;
}
function hallSection(){
  const H=S.hall||[];
  const ready=S.pets.filter(p=>legacyFor(p));
  return `<h3 class="sh">Hall of Fame <small class="cnt">⭐ ${S.stars||0} Legacy star${(S.stars||0)===1?'':'s'} · +${(S.stars||0)*5}% Stardust</small></h3>
  <p class="note">Retire an Adult pet and it moves into the Hall of Fame for good, wearing its favorite outfit. You earn ⭐ Legacy stars (1, plus 1 for every 800 XP past Adult). Each star gives +5% Stardust forever.${ready.length?'':' None of your pets is an Adult yet.'}</p>
  ${H.length?`<div class="hall">${H.map(h=>`<div class="hof"><span class="mini big ${h.room}">${petSVG(h)}</span><b>${esc(h.name)}</b><small>${esc(petKindName(h))}${h.variant?' 🌟':''} · ${stageLabel(h.xp)}</small><small>⭐ ${h.stars} · retired ${fmtDay(h.when)}</small></div>`).join('')}</div>`:'<p class="none">No legends yet.</p>'}`;
}
