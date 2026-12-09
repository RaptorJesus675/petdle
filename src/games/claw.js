// ---------- game: Claw Crane (per-player luck + timing) -> toys, shop cosmetics, rare exclusive ----------
// Each player gets their own random machine for the day (saved on first look, so reloading can't reroll it).
// Two drops: aim the moving claw over a prize. Dead centre grips best; the edge of a slot usually slips.
const CLAW_SLOTS=6,CLAW_DROPS=2,CLAW_JP=.1;
// toy prizes and their weights; a 🎁 capsule holds one unowned shop hat or accessory worth up to 110 coins
const CLAW_TOYS=[['ball',30],['yarn',24],['frisbee',18],['plush',18],['kite',10],['puzzle',8],['console',3],['guitar',2]];
const CLAW_CAP=6,CLAW_CAP_MAX=110;
const clawCaps=()=>COSM.filter(c=>!c.ex&&c.price>0&&c.price<=CLAW_CAP_MAX&&(c.slot==='hat'||c.slot==='acc')&&!S.owned[c.id]);
// prize codes: an ITEMS id, 'c:<cosm id>', or 'jp' (the exclusive Prize plushie hat)
function clawBoard(){
  const caps=clawCaps(),pool=[...CLAW_TOYS,...(caps.length?[['cap',CLAW_CAP]]:[])],tot=pool.reduce((s,p)=>s+p[1],0);
  const pick=()=>{let r=Math.random()*tot;for(const [id,w] of pool)if((r-=w)<0)return id;return 'ball'};
  const b=Array.from({length:CLAW_SLOTS},()=>{const p=pick();return p==='cap'?'c:'+caps[Math.floor(Math.random()*caps.length)].id:p});
  if(!S.owned.h_claw&&Math.random()<CLAW_JP)b[Math.floor(Math.random()*CLAW_SLOTS)]='jp';
  return b;
}
const clawEmoji=p=>p==='jp'?'🐻':p.startsWith('c:')?'🎁':ITEMS[p].e;
const clawName=p=>p==='jp'?'Prize plushie hat (exclusive)':p.startsWith('c:')?`${cosm(p.slice(2)).n} ${cosm(p.slice(2)).slot==='hat'?'hat':'accessory'}`:ITEMS[p].n;
// grip chance from how far off the slot's centre the claw dropped (0 = dead centre, 1 = slot edge)
const clawGrip=(off,p)=>clamp((.92-.72*Math.pow(off,1.5))*(p==='jp'?.6:1),0,1);
const clawAim=off=>off<.25?'Dead centre!':off<.55?'Good aim.':'Right on the edge…';
const clawReward=p=>rareRoll(clawPrize(p),'claw',!!p);
function clawPrize(p){
  if(!p)return {coins:10,xp:20,items:{ball:1}};
  const rw={coins:10,xp:30};
  if(p==='jp'){rw.cosm=['h_claw'];rw.items={plush:1}}
  else if(p.startsWith('c:')){const id=p.slice(2);if(S.owned[id])rw.items={kite:1};else rw.cosm=[id]}
  else rw.items={[p]:1};
  return rw;
}

GAMES.push({id:'claw',name:'Claw Crane',icon:'🕹️',blurb:`Your own prize machine each day. Time the drop: ${CLAW_DROPS} tries to grab something.`,reward:'Toys & cosmetics',great:'grabbing a prize',
  status(k){const d=gs('claw').days[k];return d&&d.done?{done:1,line:d.won?`Grabbed ${clawEmoji(d.won)}`:'Came up empty'}:null},
  mount:mountClaw});

function mountClaw(el){
  const G=gs('claw'),k=dkey();
  const st=G.days[k]||(G.days[k]={board:clawBoard(),d:[],drops:CLAW_DROPS+(hasSpecies('crab')?1:0)});save();
  const DR=st.drops||CLAW_DROPS; // Pinchy (crab) gives 1 extra drop
  const W=100/CLAW_SLOTS,ctr=i=>(i+.5)*W,quick=matchMedia('(prefers-reduced-motion:reduce)').matches;
  el.innerHTML=`<section class="cgame"><p class="gintro">The claw slides back and forth. Tap <b>Drop</b> when it’s right over a prize. Dead centre grips best; near the edge it often slips. You get <b>${DR}</b> drops${DR>CLAW_DROPS?' (Pinchy lent a claw: +1)':''}.</p>
  <div class="crane" id="crane"><div class="rail"></div>
    <div class="claw" id="claw" style="left:50%"><i class="cable" id="cable"></i><span class="hand"><span class="held" id="held"></span><svg viewBox="0 0 40 30" aria-hidden="true"><rect x="14" y="0" width="12" height="8" rx="2" fill="#c9c3e0"/><path d="M16 8L6 26M24 8L34 26M20 8V28" stroke="#c9c3e0" stroke-width="4" stroke-linecap="round" fill="none"/></svg></span></div>
    <div class="pile">${st.board.map((p,i)=>`<span class="prize ${p==='jp'?'jp':''}" id="cp${i}" style="left:${ctr(i)}%" title="${esc(clawName(p))}">${clawEmoji(p)}</span>`).join('')}</div>
    <div class="chute">PRIZE</div></div>
  <p class="cin">In the machine: ${[...new Set(st.board)].map(p=>`${clawEmoji(p)} ${esc(clawName(p))}`).join(' · ')}</p>
  <button class="go" id="cDrop">Drop</button>
  <p class="wmsg" id="cmsg" role="status"></p><div id="cEnd"></div></section>`;
  const claw=$('claw'),cable=$('cable'),held=$('held');
  let x=50,ph=.25,t0=0,raf=0,busy=false,gone=false;
  // triangle wave with a speed that drifts, so the rhythm isn't perfectly predictable
  const tri=p=>{p=((p%2)+2)%2;return p<1?p:2-p};
  function tick(t){if(gone)return;const dt=t0?Math.min(.05,(t-t0)/1000):0;t0=t;
    ph+=dt*(.42+.18*Math.sin(t/650));x=4+92*tri(ph);claw.style.left=x+'%';raf=requestAnimationFrame(tick)}
  const wait=ms=>sleep(quick?Math.min(ms,80):ms);
  const left=()=>DR-st.d.length;
  function btn(){const b=$('cDrop');b.style.display=st.done?'none':'';b.disabled=busy;b.textContent=busy?'…':`Drop (${left()} left)`}
  async function drop(){
    if(busy||st.done||gone)return;busy=true;cancelAnimationFrame(raf);btn();
    const i=Math.min(CLAW_SLOTS-1,Math.floor(x/W)),off=Math.abs(x-ctr(i))/(W/2),p=st.board[i];
    const ok=Math.random()<clawGrip(off,p);
    st.d.push({x:Math.round(x*10)/10,i,ok:ok?1:0});if(ok)st.won=p;save();
    $('cmsg').textContent=clawAim(off);tone(330,.1,'triangle',.06);
    cable.style.height='var(--down)';await wait(650);if(gone)return;
    held.textContent=clawEmoji(p);$('cp'+i).classList.add('up');tone(523,.08,'square',.05);
    await wait(250);cable.style.height='';
    if(!ok){await wait(300);if(gone)return;held.textContent='';const pr=$('cp'+i);pr.classList.remove('up');pr.classList.add('fall');setTimeout(()=>pr.classList.remove('fall'),700);
      tone(196,.3,'sawtooth',.05);$('cmsg').textContent=`${clawAim(off)} The ${clawName(p)} slipped out!`}
    await wait(ok?650:450);if(gone)return;
    // carry the prize over to the chute
    if(ok){claw.classList.add('home');claw.style.left='7%';await wait(700);held.textContent=''}
    busy=false;
    if(ok||!left())end(true);else{btn();t0=0;raf=requestAnimationFrame(tick)}
  }
  function end(fresh){
    if(fresh){st.done=1;st.won=st.won||null;st.rw=clawReward(st.won);grant(st.rw);gameFinished();
      if(st.won){chord([523,659,784,1047]);confetti(st.won==='jp'?160:90,'#ff8fb8')}}
    btn();cancelAnimationFrame(raf);
    if(st.won)$('cp'+st.d[st.d.length-1].i).classList.add('taken');
    const slips=st.d.filter(d=>!d.ok).length;
    $('cEnd').innerHTML=`<div class="res show"><div class="tier"><h2>${st.won==='jp'?'JACKPOT!':st.won?'Got it!':'So close…'}</h2></div>
      <p class="pct">${st.won?`You grabbed the <b>${esc(clawName(st.won))}</b>${slips?` after ${slips} slip`:' on the first try'}.`:'Every drop slipped. Here’s a consolation ball.'}</p>${rewardCard(st.rw)}
      <div class="acts"><button class="btn" id="cShare">Copy result</button></div><p class="note">The machine restocks in ${untilMidnight()}.</p></div>`;
    $('cShare').onclick=()=>copyText(`Petdle · Claw Crane · ${fmtDay(k)}\n${st.d.map(d=>d.ok?clawEmoji(st.board[d.i]):'💨').join('')} ${st.won?`${clawEmoji(st.won)} grabbed${slips?` (slipped ${slips}×)`:' first try'}`:'came up empty'}`,$('cShare'));
  }
  $('cDrop').onclick=drop;
  $('crane').onclick=drop;
  if(st.done)end(false);
  else if(st.won||!left())end(true); // left mid-drop: settle what was already rolled
  else{btn();raf=requestAnimationFrame(tick)}
  return ()=>{gone=true;cancelAnimationFrame(raf)};
}
