// ---------- game: Pet Rumble (daily turn-based battle vs a rival trainer's 3 pets) -> coins, treats, XP ----------
// Element triangle: Spark beats Sprout, Sprout beats Splash, Splash beats Spark.
const ELEM={spark:{n:'Spark',e:'🔥',beats:'sprout',move:'Ember Puff',c:'#ff6a3d'},splash:{n:'Splash',e:'💧',beats:'spark',move:'Bubble Burst',c:'#3da2ff'},sprout:{n:'Sprout',e:'🌱',beats:'splash',move:'Leaf Flurry',c:'#3ecf6e'}};
const PET_ELEM={blob:'splash',cat:'spark',dog:'sprout',bunny:'sprout',bear:'sprout',frog:'splash',fuzzy:'spark',peepers:'splash',ghost:'spark',dragon:'spark',idol:'splash',tanuki:'sprout',owl:'splash',mole:'sprout',crab:'splash',sloth:'sprout',puffer:'splash',chameleon:'sprout',golem:'spark',moth:'spark'};
const SIG={blob:'Jelly Bounce',cat:'Pounce',dog:'Zoomies',bunny:'Thump',bear:'Bear Hug',frog:'Tongue Snap',fuzzy:'Fluff Storm',peepers:'Stare Down',ghost:'Boo!',dragon:'Hoard Slam',idol:'Encore',tanuki:'Lucky Leaf',owl:'Night Swoop',mole:'Burrow Burst',crab:'Pinch Grip',sloth:'Lazy Slam',puffer:'Puff Up',chameleon:'Sneak Snap',golem:'Boulder Bash',moth:'Dust Glow'};
const elemOf=sp=>PET_ELEM[sp]||'splash';
const typeMult=(a,d)=>ELEM[a].beats===d?1.5:ELEM[d].beats===a?.67:1;
const powerOf=xp=>Math.round(10+Math.sqrt(Math.max(0,xp)));
const maxHp=p=>30+2*p;
const RIVALS=['Rival Rory','Trainer Tam','Coach Kiki','Ace Ollie','Champ Juno','Captain Pip','Sly Sasha','Big Bo'];
const FOE_NAMES=['Nibbles','Sparky','Puddle','Clover','Biscuit','Zap','Mossy','Bubbles','Waffles','Pickle','Gizmo','Sprinkles'];
const FOE_SCALE=[.75,.9,1.05];
const RUMBLE_SNACKS=2,RUMBLE_SIGS=2;

function rumbleRival(k){
  const r=daily(91,k),pick=a=>a[Math.floor(r()*a.length)];
  const sp=Object.keys(SPECIES).filter(id=>!isRare(id)),cols=COSM.filter(c=>c.slot==='color'&&c.v),hats=COSM.filter(c=>c.slot==='hat');
  const names=FOE_NAMES.slice();
  return {name:pick(RIVALS),team:FOE_SCALE.map(sc=>{const s=pick(sp);const i=Math.floor(r()*names.length);
    return {species:s,name:names.splice(i,1)[0],color:pick(cols).id,hat:r()<.4?pick(hats).id:null,acc:null,sc}})};
}
function rumbleReward(kos,flawless){
  const rw={coins:[10,25,40,60][kos],xp:15+15*kos,items:kos>=3?{burger:1,cookie:1}:kos>=2?{cookie:1}:{berry:1}};
  if(kos===3&&flawless&&!S.owned.a_medal)rw.cosm=['a_medal'];
  return rareRoll(rw,'rumble',kos===3);
}

GAMES.push({id:'rumble',name:'Pet Rumble',icon:'🥊',blurb:'Pick a champion and battle today’s rival trainer and their 3 pets. Fire beats leaf, leaf beats water, water beats fire.',reward:'Coins, treats & XP',great:'beating all 3',
  status(k){const d=gs('rumble').days[k];return d&&d.done?{done:1,line:d.kos===3?'Beat the whole team!':`${d.kos}/3 knocked out`}:null},
  mount:mountRumble});

function mountRumble(el){
  const G=gs('rumble'),k=dkey(),R=rumbleRival(k);
  let st=G.days[k]||null,busy=false;
  const foeStats=i=>{const f=R.team[i],P=Math.round(powerOf(st.cxp)*f.sc);return {P,hp:maxHp(P),el:elemOf(f.species)}};
  const champ=()=>S.pets.find(p=>p.id===st.pick);
  const elTag=e=>`<span class="etag" style="background:${ELEM[e].c}">${ELEM[e].e} ${ELEM[e].n}</span>`;

  function pickScreen(){
    const avail=S.pets.filter(p=>!p.trip);
    el.innerHTML=`<section class="rgame"><p class="gintro"><b>${R.name}</b> challenges you! Pick one champion to fight all 3 of their pets in a row. HP carries over between fights, and you have ${RUMBLE_SNACKS} snacks to heal.</p>
    <h3 class="sh">Today’s rival team</h3><div class="rteam">${R.team.map((f,i)=>`<div class="rfoe"><span class="mini">${petSVG(f)}</span><b>${f.name}</b><small>${SPECIES[f.species].n}</small>${elTag(elemOf(f.species))}</div>`).join('')}</div>
    <h3 class="sh">Choose your champion</h3>${avail.length?`<div class="rpick">${avail.map(p=>{const e=elemOf(p.species),P=powerOf(p.xp),good=R.team.filter(f=>typeMult(e,elemOf(f.species))>1).length,bad=R.team.filter(f=>typeMult(elemOf(f.species),e)>1).length;
      return `<button class="rchamp" data-champ="${p.id}"><span class="mini">${petSVG(p,{m:p.id===S.active?mood(p):80})}</span><span class="rci"><b>${esc(p.name)}</b>${elTag(e)}<small>Power ${P} · ${maxHp(P)} HP${p.id===S.active&&mood(p)>=70?' · 😊 Happy +10%':''}</small><small>${good?`Strong vs ${good}`:''}${good&&bad?' · ':''}${bad?`Weak vs ${bad}`:''}${!good&&!bad?'Even matchups':''}</small></span></button>`}).join('')}</div>
      <p class="note">Pets grow stronger with XP. Your active pet fights 10% harder when it’s happy (mood 70%+).</p>`:'<p class="note">All your pets are away on trips. Come back when one is home!</p>'}</section>`;
    el.onclick=e=>{const b=e.target.closest('[data-champ]');if(!b)return;const p=S.pets.find(x=>x.id===b.dataset.champ);if(!p||p.trip)return;
      const P=powerOf(p.xp),happy=p.id===S.active&&mood(p)>=70;
      st={pick:p.id,cxp:p.xp,P,happy:happy?1:0,hp:maxHp(P),max:maxHp(P),foe:0,fhp:0,snacks:RUMBLE_SNACKS,sigs:RUMBLE_SIGS,fsigs:1,guard:0,fguard:0,kos:0,walls:hasSpecies('golem')?1:0,log:[`${R.name} sends out ${R.team[0].name}!`],marks:[]};
      st.fhp=foeStats(0).hp;G.days[k]=st;save();tone(523,.1,'square',.05);battle()};
  }

  function battle(){
    const p=champ()||{name:'Champion',species:'blob'},f=R.team[st.foe],fs=foeStats(Math.min(st.foe,2)),pe=elemOf(p.species),fe=fs.el;
    const bar=(v,m)=>{const pc=Math.max(0,v/m*100);return `<div class="hpb"><i style="width:${pc}%;background:${pc>50?'#2ee6c5':pc>20?'#ffc107':'#ff3d7f'}"></i></div><small>${Math.max(0,Math.ceil(v))}/${m} HP</small>`};
    const moves=[['tackle','Tackle','Reliable hit',''],['elem',ELEM[pe].move,`${ELEM[pe].n} move · ${typeMult(pe,fe)>1?'super effective!':typeMult(pe,fe)<1?'not very effective':'normal'}`,''],
      ['sig',SIG[p.species],`Big hit, can miss · ${st.sigs} left`,st.sigs?'':'disabled'],['guard','Guard','Halve the next hit, heal a little',''],...(st.walls!=null&&(st.walls||st.wallUsed)?[['wall','Rock Wall 🪨',`Block the next hit completely · ${st.walls} left`,st.walls?'':'disabled']]:[]),['snack','Snack 🍪',`Heal 40% · ${st.snacks} left`,st.snacks&&st.hp<st.max?'':'disabled']];
    el.innerHTML=`<section class="rgame"><div class="arena">
      <div class="rside foe" id="rFoe"><div class="rinfo"><b>${f.name}</b> ${elTag(fe)}<small class="rnum">${st.foe+1}/3 · Power ${fs.P}</small>${bar(st.fhp,fs.hp)}</div><span class="rpet">${petSVG(f)}</span><span class="dmg" id="dFoe"></span></div>
      <div class="rside me" id="rMe"><span class="rpet">${petSVG(p,{m:80})}</span><span class="dmg" id="dMe"></span><div class="rinfo"><b>${esc(p.name)}</b> ${elTag(pe)}${st.happy?'<small>😊 Happy +10%</small>':''}${bar(st.hp,st.max)}</div></div>
    </div>
    <p class="rlog" id="rLog" role="status">${st.log.slice(-2).map(esc).join('<br>')}</p>
    <div class="rmoves">${moves.map(([id,n,d,dis])=>`<button class="rmove ${id}" data-mv="${id}" ${dis} ${id==='elem'?`style="background:${ELEM[pe].c}"`:''}><b>${n}</b><small>${d}</small></button>`).join('')}</div>
    <p class="note">${R.name}’s team: ${R.team.map((t,i)=>i<st.foe?'💫':i===st.foe?'⚔️':'⚪').join(' ')}</p></section>`;
    el.onclick=e=>{const b=e.target.closest('[data-mv]');if(!b||b.disabled||busy)return;turn(b.dataset.mv)};
  }

  const wait=ms=>sleep(matchMedia('(prefers-reduced-motion:reduce)').matches?Math.min(ms,120):ms);
  function hit(atkP,pow,aEl,dEl,guarded){
    const crit=Math.random()<1/16,m=ELEM[aEl]&&ELEM[dEl]?typeMult(aEl,dEl):1;
    const d=Math.max(1,Math.round(atkP*pow/10*m*(.85+Math.random()*.15)*(crit?1.5:1)*(guarded?.5:1)));
    return {d,crit,m};
  }
  function float(id,txt,cls){const n=$(id);if(!n)return;n.textContent=txt;n.className='dmg show '+(cls||'');}
  function shake(id){const n=$(id);if(n){n.classList.remove('hit');void n.offsetWidth;n.classList.add('hit')}}
  async function act(who,mv){
    // who: 'me' or 'foe'. Returns log lines.
    const p=champ()||{species:'blob',name:'Champion'},f=R.team[st.foe],fs=foeStats(st.foe);
    const me=who==='me',aEl=me?elemOf(p.species):fs.el,dEl=me?fs.el:elemOf(p.species);
    const atkP=me?st.P*(st.happy?1.1:1):fs.P,aName=me?p.name:f.name,tgt=me?'rFoe':'rMe',dTgt=me?'dFoe':'dMe';
    if(mv==='guard'){if(me){st.guard=1;st.hp=Math.min(st.max,st.hp+Math.round(st.max*.08))}else{st.fguard=1;st.fhp=Math.min(fs.hp,st.fhp+Math.round(fs.hp*.08))}
      tone(440,.12,'triangle',.05);return `${aName} braces for impact! 🛡️`}
    if(mv==='wall'){st.walls=0;st.wallUsed=1;st.guard=2;tone(196,.2,'square',.05);return `${aName} raises a Rock Wall! 🪨`}
    if(mv==='snack'){const h=Math.round(st.max*.4);st.hp=Math.min(st.max,st.hp+h);st.snacks--;chord([659,880],.15);float('dMe','+'+h,'heal');return `${aName} munches a snack and heals ${h} HP 🍪`}
    const name=mv==='tackle'?'Tackle':mv==='elem'?ELEM[aEl].move:SIG[me?p.species:f.species];
    const pow=mv==='tackle'?8:mv==='elem'?10:15,acc=mv==='tackle'?1:mv==='elem'?.95:.75,typed=mv!=='tackle';
    if(mv==='sig'){if(me)st.sigs--;else st.fsigs--}
    if(Math.random()>acc){tone(200,.15,'sine',.04);float(dTgt,'Miss','miss');return `${aName} used ${name}… but missed!`}
    if(!me&&st.guard===2){st.guard=0;shake(tgt);float(dTgt,'Blocked','miss');tone(150,.15,'square',.05);return `${aName} used ${name}… the Rock Wall blocks it! 🪨`}
    const guarded=me?st.fguard:st.guard;
    const r=hit(atkP,pow,typed?aEl:'_',typed?dEl:'_',guarded);
    if(me){st.fhp-=r.d;st.fguard=0}else{st.hp-=r.d;st.guard=0}
    shake(tgt);float(dTgt,'-'+r.d,r.crit?'crit':'');tone(r.m>1?220:160,.12,'square',.06);
    return `${aName} used ${name}!${r.crit?' Critical hit!':''}${typed&&r.m>1?' It’s super effective!':typed&&r.m<1?' Not very effective…':''}`+(guarded?' (guarded)':'');
  }
  function foeMove(){
    const fs=foeStats(st.foe),low=st.fhp<fs.hp*.3,r=Math.random();
    if(st.fsigs&&r<.18)return 'sig';
    if(low&&!st.fguard&&r<.4)return 'guard';
    return r<.7?'elem':'tackle';
  }
  async function turn(mv){
    busy=true;$('rLog').innerHTML='';document.querySelectorAll('.rmove').forEach(b=>b.disabled=true);
    const log=async line=>{st.log.push(line);$('rLog').innerHTML=st.log.slice(-2).map(esc).join('<br>');await wait(750)};
    await log(await act('me',mv));
    if(st.fhp<=0){st.kos++;st.marks.push('🟩');chord([523,659,784],.25);await log(`${R.team[st.foe].name} fainted! 💫`);
      if(st.foe<2){st.foe++;st.fhp=foeStats(st.foe).hp;st.fguard=0;st.fsigs=1;st.log.push(`${R.name} sends out ${R.team[st.foe].name}!`);save();busy=false;battle();return}
      return finish()}
    save();battle();busy=true;document.querySelectorAll('.rmove').forEach(b=>b.disabled=true);await wait(350);
    await log(await act('foe',foeMove()));
    if(st.hp<=0){st.marks.push('🟥');await log(`${champ()?champ().name:'Your champion'} is out of energy… 😵`);return finish()}
    save();busy=false;battle();
  }
  function finish(){
    const fresh=!st.done;
    if(fresh){st.done=1;const flawless=st.kos===3&&st.hp>=st.max*.5;st.rw=rumbleReward(st.kos,flawless);
      const xp=st.rw.xp,p=champ();grant({...st.rw,xp:0});if(p)p.xp+=Math.round(xp*((SPECIES[p.species].xp)||1));
      save();gameFinished();if(st.kos===3){chord([523,659,784,1047,1319],.5);confetti(150,'#ff3d7f')}}
    busy=false;
    const p=champ(),win=st.kos===3;
    el.innerHTML=`<section class="rgame"><div class="res show"><div class="tier"><h2>${win?(st.rw.cosm?'Flawless champion!':'Rival defeated!'):st.kos?'Good fight!':'Tough rival…'}</h2></div>
      <p class="pct">${p?esc(p.name):'Your champion'} knocked out <b>${st.kos}/3</b> of ${R.name}’s pets.${win?'':` ${R.team.slice(st.kos).map(t=>t.name).join(' and ')} ${3-st.kos>1?'are':'is'} still standing.`}</p>
      ${rewardCard(st.rw)}<p class="note">XP goes to your champion${p?`, ${esc(p.name)}`:''}. Win all 3 with half your HP left for the exclusive Rumble medal.</p>
      <div class="acts"><button class="btn" id="rShare">Copy result</button></div><p class="note">A new rival shows up in ${untilMidnight()}.</p></div></section>`;
    $('rShare').onclick=e=>copyText(`Pet Rumble 🥊 ${fmtDay(k)}\n${st.kos}/3 KOs ${R.team.map((t,i)=>i<st.kos?'💫':'⚔️').join('')}\nhttps://raptorjesus675.github.io/petdle/`,e.target);
  }

  if(!S.pets.length){el.innerHTML='<section class="rgame"><p class="note">Hatch a pet first, then come back to battle!</p><button class="btn" data-go="pet">Get a pet</button></section>';return}
  if(!st)pickScreen();else if(st.done)finish();else battle();
}
