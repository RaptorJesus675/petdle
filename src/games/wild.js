// ---------- game: Wild Friends (daily timing game) -> befriend a wild pet ----------
// Three wild pets wander into the meadow each day (the same three for everyone). Pick one and win its trust:
// a paw slides along the trust bar; toss a treat while it's over the heart. 3 good tosses befriend it,
// 3 bad ones scare it off. The shyer the pet, the smaller the heart and the faster the paw.
// Some days the third pet is a wild-only find (Lumoth or Aurora Boo) that no other game gives.
const WILD_TREATS=5,WILD_NEED=3,WILD_SCARE=3;
const WILD_TIERS=[{n:'Friendly',e:'🟢',zone:24,speed:.6,c:'#1fbf8f'},{n:'Shy',e:'🔵',zone:16,speed:.9,c:'#2f80ff'},{n:'Rare',e:'🌟',zone:10,speed:1.3,c:'#ff3d7f'}];
const WILD_NAMES=['Bramble','Dewdrop','Thistle','Pipkin','Fern','Puddle','Willow','Acorn','Clover','Breeze','Hazel','Moss','Sorrel','Bracken','Tansy','Rowan','Nettle','Juniper'];
function wildSlate(k){
  const r=daily(4243,k),pick=a=>a[Math.floor(r()*a.length)];
  const store=Object.keys(SPECIES).filter(id=>!isRare(id)),cheap=store.filter(id=>SPECIES[id].price<=150),dear=store.filter(id=>SPECIES[id].price>150);
  const cols=COSM.filter(c=>c.slot==='color'&&c.v&&c.price&&c.price<=100).map(c=>c.id);
  const names=WILD_NAMES.slice(),nm=()=>names.splice(Math.floor(r()*names.length),1)[0];
  const a={species:pick(cheap),color:r()<.5?pick(cols):'c_natural',name:nm()};
  const b={species:pick(dear),color:r()<.6?pick(cols):'c_natural',name:nm()};
  const roll=r();
  // the rare slot: 15% Lumoth, 20% Aurora Boo, otherwise a pricey species in a coat you can't normally get on a wild pet
  const c=roll<.15?{species:'moth',color:'c_natural',name:nm(),only:1}:roll<.35?{species:'ghost',variant:'v_aurora',color:'c_natural',name:nm(),only:1}
    :{species:pick(dear),color:pick(['c_gold','c_galaxy','c_shadow']),name:nm()};
  return [a,b,c];
}
const wildLabel=w=>`${w.color&&w.color!=='c_natural'&&!w.variant?cosm(w.color).n+' ':''}${petKindName(w)}${w.only?' (wild-only)':''}`;
const wildZone=t=>WILD_TIERS[t].zone*(hasSpecies('moth')?1.3:1); // Lumoth's perk
function wildReward(won,tier){
  return {coins:won?10+5*tier:5,xp:won?25:15,items:won?{berry:1,cookie:1}:{berry:1}};
}

GAMES.push({id:'wild',name:'Wild Friends',icon:'🌾',blurb:'Three wild pets wander into the meadow. Toss treats with good timing to win one over and take it home.',reward:'A new pet',
  status(k){const d=gs('wild').days[k];if(!d||!d.done)return null;const w=wildSlate(k)[d.pick];return {done:1,line:d.won?`Befriended ${w.name}`:`${w.name} ran off`}},
  mount:mountWild});

function mountWild(el){
  const G=gs('wild'),k=dkey(),W=wildSlate(k);
  let st=G.days[k]||null,raf=0,gone=false,busy=false,x=0,ph=Math.random()*2,t0=0,zc=50;
  const hits=()=>st.t.filter(Boolean).length,miss=()=>st.t.filter(h=>!h).length;
  const tierTag=i=>`<span class="etag" style="background:${WILD_TIERS[i].c}">${WILD_TIERS[i].e} ${WILD_TIERS[i].n}</span>`;

  function pickScreen(){
    el.innerHTML=`<section class="mgame"><p class="gintro">Three wild pets wandered into the meadow today. Pick one to befriend. A paw slides along the trust bar: toss a treat when it’s over the ❤️. <b>${WILD_NEED}</b> good tosses and it’s yours; <b>${WILD_SCARE}</b> bad ones and it runs off. You get one try a day.</p>
    <div class="wpick">${W.map((w,i)=>`<button class="wcard" data-w="${i}"><span class="mini big">${petSVG(w)}</span><b>${esc(w.name)}</b><small>${esc(wildLabel(w))}</small>${tierTag(i)}<small>Heart ${Math.round(wildZone(i))}% wide</small></button>`).join('')}</div>
    <p class="note">Friendly pets are easy to win over; rare ones have a tiny heart and a fast paw. ${hasSpecies('moth')?'Your Lumoth’s glow makes every heart 30% wider.':'Same three pets for everyone today.'}</p></section>`;
    el.onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;st={pick:+b.dataset.w,t:[]};G.days[k]=st;save();tone(523,.1,'triangle',.05);meadow()};
  }

  function meadow(){
    const w=W[st.pick];
    el.innerHTML=`<section class="mgame"><div class="meadow" id="mdw"><span class="tuft" style="left:6%">🌿</span><span class="tuft" style="right:8%">🌾</span><span class="tuft" style="left:30%;bottom:2%">🌱</span>
      <div class="mpet" id="mPet">${petSVG(w,{m:60})}</div><span class="mtreat" id="mTreat">🍪</span><span class="mbub" id="mBub"></span></div>
      <p class="mname"><b>${esc(w.name)}</b> · ${esc(wildLabel(w))} ${tierTag(st.pick)}</p>
      <div class="trust" id="trust" aria-hidden="true"><i class="zone" id="mZone"></i><span class="paw" id="mPaw">🐾</span></div>
      <div class="mstat"><span id="mTrust"></span><span id="mLeft"></span></div>
      <button class="go" id="mToss">Toss a treat 🍪</button>
      <p class="wmsg" id="mmsg" role="status"></p><div id="mEnd"></div></section>`;
    el.onclick=null;
    $('mToss').onclick=toss;$('mdw').onclick=toss;
    newZone();paint();
    if(st.done)return end(false);
    t0=0;raf=requestAnimationFrame(tick);
  }
  function newZone(){const z=wildZone(st.pick);zc=z/2+4+Math.random()*(92-z);$('mZone').style.left=(zc-z/2)+'%';$('mZone').style.width=z+'%'}
  function paint(){
    const h=hits();
    $('mPet').style.setProperty('--s',(.6+.13*h).toFixed(2));
    $('mTrust').innerHTML=`Trust ${'❤️'.repeat(h)}${'🤍'.repeat(Math.max(0,WILD_NEED-h))}`;
    $('mLeft').innerHTML=`Treats ${'🍪'.repeat(WILD_TREATS-st.t.length)}${'·'.repeat(st.t.length)} · Scares ${miss()}/${WILD_SCARE}`;
    $('mToss').style.display=st.done?'none':'';$('mToss').disabled=busy;
    $('trust').style.display=st.done?'none':'';
  }
  // triangle wave whose speed wobbles a little, so you have to watch it rather than count
  const tri=p=>{p=((p%2)+2)%2;return p<1?p:2-p};
  function tick(t){if(gone)return;const dt=t0?Math.min(.05,(t-t0)/1000):0;t0=t;
    ph+=dt*WILD_TIERS[st.pick].speed*(1+.15*Math.sin(t/500));x=2+96*tri(ph);$('mPaw').style.left=x+'%';raf=requestAnimationFrame(tick)}
  async function toss(){
    if(busy||!st||st.done||gone)return;
    const z=wildZone(st.pick),ok=Math.abs(x-zc)<=z/2;
    busy=true;st.t.push(ok?1:0);G.days[k]=st;save();paint();
    const tr=$('mTreat');tr.classList.remove('fly');void tr.offsetWidth;tr.classList.add('fly');
    const bub=$('mBub'),pet=$('mPet');
    if(ok){tone(784,.1,'triangle',.07);tone(988,.12,'triangle',.07,.1);bub.textContent='❤️';$('mmsg').textContent=['Nom! It inches closer.','It likes you!','Crunch! Its tail wiggles.'][hits()-1]||'Nom!'}
    else{tone(180,.2,'sawtooth',.05);bub.textContent='❗';pet.classList.remove('scared');void pet.offsetWidth;pet.classList.add('scared');$('mmsg').textContent=Math.abs(x-zc)<=z?'Just missed! It flinches.':'Whoosh, wide of the mark. It backs away.'}
    bub.classList.remove('pop');void bub.offsetWidth;bub.classList.add('pop');
    await sleep(500);if(gone)return;busy=false;
    if(hits()>=WILD_NEED||miss()>=WILD_SCARE||st.t.length>=WILD_TREATS)return end(true);
    newZone();paint();
  }
  function end(fresh){
    cancelAnimationFrame(raf);
    const w=W[st.pick];
    if(fresh){st.done=1;st.won=hits()>=WILD_NEED?1:0;st.rw=wildReward(st.won,st.pick);G.days[k]=st;grant(st.rw);gameFinished();
      if(st.won){chord([523,659,784,1047]);confetti(110,'#8bc34a')}else tone(150,.5,'sawtooth',.05)}
    paint();
    if(!st.won)$('mPet').classList.add('gone');
    const ask=st.won&&!st.choice;
    const kept=st.choice==='adopt'&&S.pets.find(p=>p.id===st.pid);
    $('mEnd').innerHTML=`<div class="res show"><div class="tier"><h2>${st.won?(w.only?'A rare friend!':'New friend!'):'It ran off…'}</h2></div>
      <p class="pct">${st.won?`${esc(w.name)} the ${esc(petKindName(w))} trusts you.`:`${esc(w.name)} scampered back into the long grass.`}</p>
      ${ask?`<form class="adoptw" id="mAdopt"><label for="mName">Take ${esc(w.name)} home? You can rename them.</label><div class="row"><input id="mName" maxlength="14" value="${esc(w.name)}" autocomplete="off" required><button class="go sm">Take home</button></div><button type="button" class="btn sm" id="mFree">Wave goodbye instead (+2 berries)</button></form>`
        :st.choice==='adopt'?`<p class="note">${kept?`${esc(kept.name)} is settling into your stable.`:'They went home with you.'}</p><div class="acts"><button class="btn sm" data-stab="pets">See them in the stable</button></div>`
        :st.choice==='free'?'<p class="note">You waved goodbye. They left you some berries as thanks.</p>':''}
      ${rewardCard(st.rw)}
      <div class="acts"><button class="btn" id="mShare">Copy result</button></div><p class="note">New visitors in the meadow in ${untilMidnight()}.</p></div>`;
    $('mShare').onclick=()=>copyText(`Petdle · Wild Friends · ${fmtDay(k)}\n${WILD_TIERS[st.pick].e} ${st.t.map(h=>h?'💚':'💨').join('')} ${st.won?'befriended!':'ran off'}`,$('mShare'));
    if(ask){
      $('mAdopt').onsubmit=e=>{e.preventDefault();if(st.choice)return;const n=$('mName').value.trim();if(!n)return;
        const p=adoptFind({species:w.species,variant:w.variant,color:w.color,wild:1},n);st.choice='adopt';st.pid=p.id;G.days[k]=st;save();
        chord([523,659,784,1047]);confetti(120,SPECIES[w.species].c);toast(`${p.name} joined your stable!`);end(false)};
      $('mFree').onclick=()=>{if(st.choice)return;st.choice='free';G.days[k]=st;grant({items:{berry:2}});tone(660,.12,'triangle',.06);end(false)};
    }
  }
  if(!st)pickScreen();else meadow();
  const kd=e=>{if((e.code==='Space'||e.key===' ')&&st&&!st.done&&!(e.target.closest&&e.target.closest('input,textarea,button'))){e.preventDefault();toss()}};
  addEventListener('keydown',kd);
  return ()=>{gone=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd)};
}
