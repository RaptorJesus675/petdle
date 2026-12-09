// ---------- core: helpers, storage, items, rewards, sound, effects ----------
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const pad=x=>String(x).padStart(2,'0');
const dkey=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fmtDay=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})};
const dayNum=k=>{const [y,m,d]=k.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// same sequence for everyone on the same date
const daily=(salt,k=dkey())=>rng(dayNum(k)*7919+salt);
const untilMidnight=()=>{const t=new Date();t.setHours(24,0,0,0);const m=Math.ceil((t-new Date())/6e4);return `${Math.floor(m/60)}h ${m%60}m`};
const clamp=(v,a=0,b=100)=>Math.max(a,Math.min(b,v));

// ---------- storage ----------
const KEY='petdle.v1';
const fresh=()=>({coins:30,bankXp:0,inv:{apple:2,ball:1,soap:1},owned:{c_natural:1,c_mint:1,r_bedroom:1},pets:[],active:null,games:{},bonus:{},dust:0,dustTotal:0,up:{},hall:[],stars:0,claimed:{},seen:{},decor:[],trips:0,retired:0});
let S=fresh();
try{
  const s=JSON.parse(localStorage.getItem(KEY));
  if(s&&s.games){
    // v1 had a single pet in s.pet and account-wide s.xp: move both into s.pets
    if(s.pet){s.pets=[Object.assign({id:'p1',species:'blob',xp:s.xp||0},s.pet)];s.active='p1'}
    else if(s.xp&&!s.pets)s.bankXp=s.xp;
    delete s.pet;delete s.xp;
    S=Object.assign(fresh(),s);S.owned.c_natural=1;
  }
  else{const o=JSON.parse(localStorage.getItem('oddson.v1'));if(o&&o.days)S.games.slots={days:o.days,found:o.found||{}}}
}catch(e){}
if(S.pets.length&&!S.pets.some(p=>p.id===S.active))S.active=S.pets[0].id;
for(const p of S.pets)S.seen[p.species]=1;
// S.pet = the active pet; S.xp = its XP (or banked XP before the first pet). Not saved: they're views.
Object.defineProperty(S,'pet',{get(){return S.pets.find(p=>p.id===S.active)||null}});
Object.defineProperty(S,'xp',{get(){const p=S.pet;return p?p.xp:S.bankXp},set(v){const p=S.pet;if(p)p.xp=v;else S.bankXp=v}});
const gs=id=>S.games[id]||(S.games[id]={days:{}});
const save=()=>{S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}cloudDirty()};

// ---------- items ----------
const ITEMS={
  berry:{n:'Berries',e:'🫐',k:'food',full:10,price:5},
  apple:{n:'Apple',e:'🍎',k:'food',full:15,price:8},
  rice:{n:'Rice ball',e:'🍙',k:'food',full:25,price:12},
  pizza:{n:'Pizza',e:'🍕',k:'food',full:35,fun:5,price:20},
  cake:{n:'Cake',e:'🍰',k:'food',full:25,fun:15,price:25},
  sushi:{n:'Sushi feast',e:'🍣',k:'food',full:50,fun:5,price:35},
  carrot:{n:'Carrot',e:'🥕',k:'food',full:12,price:6},
  cookie:{n:'Cookie',e:'🍪',k:'food',full:8,fun:6,price:6},
  fish:{n:'Fish',e:'🐟',k:'food',full:20,price:12},
  boba:{n:'Bubble tea',e:'🧋',k:'food',full:10,energy:20,price:18},
  milk:{n:'Warm milk',e:'🥛',k:'food',full:5,energy:30,price:20},
  ramen:{n:'Ramen',e:'🍜',k:'food',full:40,price:26},
  burger:{n:'Burger',e:'🍔',k:'food',full:45,fun:5,price:30},
  ball:{n:'Ball',e:'⚽',k:'toy',fun:15,energy:-5,price:10},
  yarn:{n:'Yarn',e:'🧶',k:'toy',fun:22,energy:-6,price:15},
  kite:{n:'Kite',e:'🪁',k:'toy',fun:32,energy:-8,price:25},
  console:{n:'Game console',e:'🎮',k:'toy',fun:45,energy:-10,price:45},
  frisbee:{n:'Frisbee',e:'🥏',k:'toy',fun:28,energy:-10,price:18},
  plush:{n:'Plushie',e:'🧸',k:'toy',fun:25,energy:-3,price:20},
  puzzle:{n:'Puzzle',e:'🧩',k:'toy',fun:30,energy:-4,price:28},
  guitar:{n:'Guitar',e:'🎸',k:'toy',fun:50,energy:-8,price:60},
  soap:{n:'Soap',e:'🧼',k:'care',clean:40,price:10},
  bubble:{n:'Bubble bath',e:'🛁',k:'care',clean:100,fun:10,price:25},
  shampoo:{n:'Shampoo',e:'🧴',k:'care',clean:60,price:16},
  spa:{n:'Spa day',e:'🧖',k:'care',clean:100,fun:20,energy:20,price:60},
};
const effectText=it=>[['full','Food'],['fun','Fun'],['clean','Clean'],['energy','Energy']].filter(([s])=>it[s]).map(([s,l])=>`${it[s]>0?'+':''}${it[s]} ${l}`).join(' · ');

// cosmetics: color, hat, acc (accessory), room. ex = exclusive (earned, not sold)
const COSM=[
  {id:'c_natural',slot:'color',n:'Natural',price:0},
  {id:'c_mint',slot:'color',n:'Mint',v:'#2ee6c5',price:0},
  {id:'c_pink',slot:'color',n:'Bubblegum',v:'#ff8fb8',price:40},
  {id:'c_sky',slot:'color',n:'Sky',v:'#6cb8ff',price:40},
  {id:'c_sun',slot:'color',n:'Sunny',v:'#ffc83d',price:40},
  {id:'c_coral',slot:'color',n:'Coral',v:'#ff8a65',price:60},
  {id:'c_grape',slot:'color',n:'Grape',v:'#a77bff',price:60},
  {id:'c_moss',slot:'color',n:'Moss',v:'#8bc34a',price:60},
  {id:'c_shadow',slot:'color',n:'Shadow',v:'#5a5478',price:100},
  {id:'c_peach',slot:'color',n:'Peach',v:'#ffcba4',price:40},
  {id:'c_snow',slot:'color',n:'Snow',v:'#f4f0ff',price:60},
  {id:'c_ocean',slot:'color',n:'Ocean',v:'#1fb5c9',price:60},
  {id:'c_lava',slot:'color',n:'Lava',v:'#ff5252',price:80},
  {id:'c_cocoa',slot:'color',n:'Cocoa',v:'#8d5a3b',price:80},
  {id:'c_gold',slot:'color',n:'Gold',v:'#ffd700',price:250},
  {id:'c_galaxy',slot:'color',n:'Galaxy',v:'#4b3bbd',dust:60},
  {id:'h_bow',slot:'hat',n:'Bow',price:40},
  {id:'h_flower',slot:'hat',n:'Flower',price:50},
  {id:'h_cap',slot:'hat',n:'Ball cap',price:60},
  {id:'h_beanie',slot:'hat',n:'Beanie',price:70},
  {id:'h_party',slot:'hat',n:'Party hat',price:80},
  {id:'h_top',slot:'hat',n:'Top hat',price:140},
  {id:'h_wizard',slot:'hat',n:'Wizard hat',price:200},
  {id:'h_crown',slot:'hat',n:'Crown',price:350},
  {id:'h_ears',slot:'hat',n:'Bunny ears',price:60},
  {id:'h_chef',slot:'hat',n:'Chef hat',price:90},
  {id:'h_santa',slot:'hat',n:'Holiday hat',price:100},
  {id:'h_phones',slot:'hat',n:'Headphones',price:110},
  {id:'h_cowboy',slot:'hat',n:'Cowboy hat',price:120},
  {id:'h_horns',slot:'hat',n:'Devil horns',price:150},
  {id:'h_pirate',slot:'hat',n:'Pirate hat',price:160},
  {id:'h_halo',slot:'hat',n:'Halo',price:180},
  {id:'h_star',slot:'hat',n:'Star crown',dust:150},
  {id:'h_explorer',slot:'hat',n:'Explorer hat',ex:'Rare find on Seaside, Misty peaks or Moon expeditions'},
  {id:'h_laurel',slot:'hat',n:'Laurel wreath',ex:'Goal: play 30 days in a row'},
  {id:'h_clover',slot:'hat',n:'Lucky clover',ex:'Roll Epic or better in Odds On'},
  {id:'h_grad',slot:'hat',n:'Scholar cap',ex:'Solve Snackword in 3 guesses or fewer'},
  {id:'h_claw',slot:'hat',n:'Prize plushie',ex:'Grab the 🐻 jackpot in Claw Crane'},
  {id:'h_duck',slot:'hat',n:'Rubber duck',ex:'Score 450+ in Bubble Count'},
  {id:'h_leaf',slot:'hat',n:'Leaf crown',ex:'Find all 25 treats in Hide & Seek'},
  {id:'a_bowtie',slot:'acc',n:'Bow tie',price:40},
  {id:'a_glasses',slot:'acc',n:'Glasses',price:60},
  {id:'a_scarf',slot:'acc',n:'Scarf',price:60},
  {id:'a_shades',slot:'acc',n:'Shades',price:90},
  {id:'a_monocle',slot:'acc',n:'Monocle',price:150},
  {id:'a_heart',slot:'acc',n:'Heart pin',price:40},
  {id:'a_stache',slot:'acc',n:'Mustache',price:50},
  {id:'a_tie',slot:'acc',n:'Necktie',price:50},
  {id:'a_star',slot:'acc',n:'Sheriff star',price:60},
  {id:'a_lei',slot:'acc',n:'Flower lei',price:70},
  {id:'a_pearls',slot:'acc',n:'Pearls',price:90},
  {id:'a_moon',slot:'acc',n:'Moon pendant',dust:90},
  {id:'a_ribbon',slot:'acc',n:'Collector ribbon',ex:'Goal: own 6 different species'},
  {id:'a_medal',slot:'acc',n:'Rumble medal',ex:'Beat all 3 Pet Rumble rivals with half your HP left'},
  {id:'a_bandana',slot:'acc',n:'Fetch bandana',ex:'Win Fetch in 5 guesses or fewer'},
  {id:'a_mask',slot:'acc',n:'Sleep mask',ex:'Finish Nap Timer less than 0.3s off in total'},
  {id:'r_bedroom',slot:'room',n:'Bedroom',price:0},
  {id:'r_meadow',slot:'room',n:'Meadow',price:80},
  {id:'r_beach',slot:'room',n:'Beach',price:120},
  {id:'r_arcade',slot:'room',n:'Arcade',price:150},
  {id:'r_space',slot:'room',n:'Space',price:220},
  {id:'r_forest',slot:'room',n:'Forest',price:120},
  {id:'r_candy',slot:'room',n:'Candy land',price:160},
  {id:'r_under',slot:'room',n:'Under the sea',price:180},
  {id:'r_city',slot:'room',n:'Sunset city',price:200},
  {id:'r_castle',slot:'room',n:'Castle',price:250},
  {id:'r_observatory',slot:'room',n:'Observatory',dust:250},
];
const cosm=id=>COSM.find(c=>c.id===id);

// ---------- pet growth ----------
const STAGES=[[0,'Baby',.62],[120,'Kid',.76],[350,'Teen',.88],[800,'Adult',1]];
const stageOf=xp=>STAGES.filter(s=>xp>=s[0]).pop();

// ---------- rewards ----------
// rw = {coins, xp, items:{id:n}, cosm:[ids]}
function grant(rw){
  const before=stageOf(S.xp);
  // Lucky charm (Workshop) boosts game coins; adjust rw itself so the reward card shows the real amount
  if(rw.coins&&!rw.charmed&&S.up&&S.up.charm){rw.coins=Math.round(rw.coins*(1+.1*S.up.charm));rw.charmed=1}
  if(rw.coins)S.coins+=rw.coins;
  if(rw.xp)S.xp+=Math.round(rw.xp*((S.pet&&SPECIES[S.pet.species].xp)||1));
  for(const [k,n] of Object.entries(rw.items||{}))S.inv[k]=(S.inv[k]||0)+n;
  for(const c of rw.cosm||[])S.owned[c]=1;
  if(rw.find&&!rw.find.pid)adoptFind(rw.find);
  save();updateChrome();
  const after=stageOf(S.xp);
  if(S.pet&&after!==before)setTimeout(()=>toast(`${S.pet.name} grew into a ${after[1]}!`),900);
}
function rewardCard(rw,title='You earned'){
  const chips=[];
  if(rw.coins)chips.push(`<span class="rwc">🪙 ${rw.coins} coins</span>`);
  for(const [k,n] of Object.entries(rw.items||{}))chips.push(`<span class="rwc">${ITEMS[k].e} ${ITEMS[k].n}${n>1?' ×'+n:''}</span>`);
  for(const c of rw.cosm||[])chips.push(`<span class="rwc ex">✨ ${esc(cosm(c).n)} (exclusive)</span>`);
  if(rw.xp)chips.push(`<span class="rwc">⭐ ${rw.xp} XP</span>`);
  const f=rw.find,fp=f&&S.pets.find(p=>p.id===f.pid);
  const find=f?`<div class="rfind"><span class="mini">${petSVG(fp||f)}</span><div><b>🌟 Rare find!</b><p>${esc(f.name||'A rare pet')} the <b>${esc(petKindName(f))}</b> followed you home${fp?' and is in your stable':''}.</p><small>${esc(f.variant?VARIANTS[f.variant].say:SPECIES[f.species].perk)}</small></div></div>`:'';
  return `<div class="rw"><h3>${title}</h3><div class="rwl">${chips.join('')}</div>${find}<div class="acts"><button class="btn sm" data-go="pet">Visit your pet →</button>${f?'<button class="btn sm" data-stab="pets">See it in the stable</button>':''}</div></div>`;
}
// ---------- rare finds ----------
// Every daily game has two rare finds: a themed variant of an existing species (looks only) and a species
// found only there (a small perk in that game). One roll per finished game: 1.5%, or 5% for a great result.
// You can't find one you already own, so once you have both, that game stops dropping them.
const RARE_P=.015,RARE_GREAT_P=.05;
const rareFinds=game=>[...Object.keys(SPECIES).filter(id=>SPECIES[id].rare===game).map(id=>({species:id})),...Object.keys(VARIANTS).filter(id=>VARIANTS[id].game===game).map(id=>({species:VARIANTS[id].sp,variant:id}))];
const ownsFind=f=>S.pets.some(p=>f.variant?p.variant===f.variant:p.species===f.species&&!p.variant);
const hasSpecies=id=>S.pets.some(p=>p.species===id);
function rareRoll(rw,game,great){
  const opts=rareFinds(game).filter(f=>!ownsFind(f));
  if(opts.length&&Math.random()<(great?RARE_GREAT_P:RARE_P))rw.find=Object.assign({},opts[Math.floor(Math.random()*opts.length)]);
  return rw;
}
const FIND_NAMES=['Lucky','Pip','Mochi','Nova','Pebble','Sprout','Comet','Biscuit','Twinkle','Maple','Ziggy','Clover','Echo','Pudding','Juniper','Sunny'];
function adoptFind(f,name){
  const p=newPet(name||FIND_NAMES[Math.floor(Math.random()*FIND_NAMES.length)],f.species);
  if(f.variant)p.variant=f.variant;if(f.color)p.color=f.color;if(f.wild)p.wild=1;
  f.pid=p.id;f.name=p.name;S.finds=S.finds||{};const key=f.variant||f.species;S.finds[key]=(S.finds[key]||0)+1;
  if(!f.wild)setTimeout(()=>{toast(`🌟 Rare find! ${p.name} the ${petKindName(p)} joined your stable.`);confetti(160,'#ffd23f')},1600);
  save();return p;
}
const GAMES=[];
const doneToday=(k=dkey())=>GAMES.filter(g=>{const s=g.status(k);return s&&s.done});
// call after any game finishes: grants the all-games bonus once per day
function gameFinished(){
  const k=dkey();
  if(doneToday(k).length===GAMES.length&&!S.bonus[k]){S.bonus[k]=1;grant({coins:25,xp:20});setTimeout(()=>{toast('All games done today! Bonus +25 coins');confetti(120,'#2ee6c5')},1400)}
  updateChrome();
}
function streak(){const any=k=>GAMES.some(g=>{const s=g.status(k);return s&&s.done});let d=new Date(),c=0;if(!any(dkey(d)))d.setDate(d.getDate()-1);while(any(dkey(d))){c++;d.setDate(d.getDate()-1)}
  // the walk reached trimmed history: add the run that ended there
  const h=S.hist;if(h&&h.cut&&dkey(d)===h.cut)c+=h.run;return c}

// ---------- history trimming ----------
// Saves keep only the last HIST_DAYS days of game results so they stay small forever (they sync to the cloud).
// Anything older is folded into running totals in S.hist, so streaks, games played and Odds On stats don't change.
const HIST_DAYS=60;
function trimHistory(){
  const c=new Date();c.setDate(c.getDate()-HIST_DAYS);const cutoff=dkey(c);   // keep days >= cutoff
  const old=new Set();for(const G of Object.values(S.games))for(const k of Object.keys((G&&G.days)||{}))if(k<cutoff)old.add(k);
  if(!old.size)return;
  const h=S.hist=Object.assign({cut:null,run:0,games:0,slots:{rolls:0,best:0,coins:0}},S.hist||{});
  const done=(g,k)=>{try{const s=g.status(k);return !!(s&&s.done)}catch(e){return false}};
  const played=new Set();
  for(const g of GAMES)for(const k of old)if(done(g,k)){played.add(k);h.games++}
  const sl=(S.games.slots||{}).days||{};
  for(const k of old)if(sl[k]){h.slots.rolls++;h.slots.best=Math.max(h.slots.best,sl[k].ep||0);h.slots.coins+=((sl[k].rw||{}).coins)||0}
  // streak run ending on the last trimmed day (the day before cutoff), joined to any earlier trimmed run
  const d=new Date(c);d.setDate(d.getDate()-1);const last=dkey(d);let run=0;
  while(played.has(dkey(d))){run++;d.setDate(d.getDate()-1)}
  if(run&&h.cut&&dkey(d)===h.cut)run+=h.run;
  h.cut=last;h.run=run;
  for(const G of Object.values(S.games))for(const k of Object.keys((G&&G.days)||{}))if(k<cutoff)delete G.days[k];
  for(const k of Object.keys(S.bonus||{}))if(k<cutoff)delete S.bonus[k];
  for(const k of Object.keys(S.sub||{}))if(k.slice(0,10)<cutoff)delete S.sub[k];
  save();
}

// ---------- ui chrome ----------
let toastT;
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2600)}
async function copyText(txt,btn){const o=btn.textContent;try{await navigator.clipboard.writeText(txt);btn.textContent='Copied!'}catch(e){btn.textContent='Copy blocked here'}setTimeout(()=>btn.textContent=o,1600)}

// ---------- sound ----------
let AC;const tone=(f,d=.08,type='square',v=.06,at=0)=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02)}catch(e){}};
const chord=(fs,d=.5)=>fs.forEach((f,i)=>tone(f,d,'triangle',.07,i*.09));

// ---------- confetti ----------
const fx=$('fx'),cx=fx.getContext('2d');let parts=[];
function confetti(k,col){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;fx.width=innerWidth;fx.height=innerHeight;
  const cs=[col,'#ffd23f','#2ee6c5','#ff3d7f','#fff'];
  for(let i=0;i<k;i++)parts.push({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+4,c:cs[i%5],a:Math.random()*6,life:120});
  if(parts.length===k)requestAnimationFrame(step)}
function step(){cx.clearRect(0,0,fx.width,fx.height);parts=parts.filter(p=>p.life-->0);
  for(const p of parts){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.a+=.2;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.globalAlpha=Math.min(1,p.life/30);cx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);cx.restore()}
  if(parts.length)requestAnimationFrame(step);else cx.clearRect(0,0,fx.width,fx.height)}
