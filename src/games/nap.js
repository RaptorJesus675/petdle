// ---------- game: Nap Timer (daily time-feel game, no clock) -> energy items ----------
// Tuck your pet in by holding the pad, then let go when you think the target time has passed.
// The screen goes dark while you hold, so there's nothing to count along with. Same 3 targets for everyone.
const NAP_ROUNDS=3;
const napTargets=k=>{const r=daily(313,k);return Array.from({length:NAP_ROUNDS},()=>Math.round(20+r()*60)/10)}; // 2.0–8.0 s
const napSq=e=>e<=.2?'🟩':e<=.6?'🟨':e<=1.2?'🟧':'🟥';
const napTotal=st=>st.r.reduce((s,x,i)=>s+Math.abs(x-st.t[i]),0);
function napReward(raw){
  const err=hasSpecies('sloth')?Math.max(0,raw-.5):raw; // Snoozle's perk: rewards only, not the mask or the leaderboard
  const rw={coins:5,xp:raw<=1.2?30:20,items:err<=.6?{milk:2,boba:1}:err<=1.5?{milk:1,boba:1}:err<=3?{milk:1}:{boba:1}};
  if(raw<=.3&&!S.owned.a_mask)rw.cosm=['a_mask'];
  return rareRoll(rw,'nap',err<=1.2);
}

GAMES.push({id:'nap',name:'Nap Timer',icon:'😴',blurb:`Hold to tuck your pet in, let go when the time is up. No clock. ${NAP_ROUNDS} naps, same for everyone.`,reward:'Energy treats',great:'being 1.2s off or less',
  status(k){const d=gs('nap').days[k];return d&&d.done?{done:1,line:`Off by ${napTotal(d).toFixed(1)}s`}:null},
  mount:mountNap});

function mountNap(el){
  const G=gs('nap'),k=dkey(),T=napTargets(k);
  const st=G.days[k]||{t:T,r:[]};st.t=T;
  const look=S.pet||{species:'blob'};
  el.innerHTML=`<section class="ngame"><p class="gintro">Press and hold the bed to tuck your pet in. The lights go out and there’s no clock. Let go when you think the time is up.</p>
  <div class="nrounds" id="nRounds"></div>
  <div class="bed" id="bed" role="button" tabindex="0" aria-describedby="nTarget"><div class="bpet" id="bPet"></div><p class="btarget" id="nTarget"></p><p class="bhint" id="nHint"></p></div>
  <p class="wmsg" id="nmsg" role="status"></p><div id="nEnd"></div></section>`;
  const bed=$('bed');let t0=0,gone=false,lock=false;
  function draw(holding){
    const i=st.r.length;
    $('nRounds').innerHTML=st.t.map((t,j)=>{const h=st.r[j];return `<div class="nr ${j===i&&!st.done?'on':''}"><b>${t.toFixed(1)}s</b><span>${h==null?'–':`${h.toFixed(2)}s ${napSq(Math.abs(h-t))}`}</span></div>`}).join('');
    bed.classList.toggle('dark',!!holding);
    $('bPet').innerHTML=petSVG(look,{m:80,asleep:!!holding});
    $('nTarget').innerHTML=st.done?'Sweet dreams!':holding?'Zzz…':`Nap ${i+1} of ${NAP_ROUNDS}: hold for <b>${st.t[i].toFixed(1)} seconds</b>`;
    $('nHint').textContent=st.done||holding?'':'Press and hold (or hold Space)';
    bed.setAttribute('aria-label',st.done?'Done':`Hold for ${st.t[i].toFixed(1)} seconds`);
  }
  function down(e){if(st.done||t0||lock||gone)return;if(e)e.preventDefault();t0=performance.now();tone(220,.2,'sine',.05);draw(true)}
  function up(e){
    if(!t0)return;if(e)e.preventDefault();
    const h=Math.round((performance.now()-t0)/10)/100;t0=0;
    const i=st.r.length,err=Math.abs(h-st.t[i]);st.r.push(h);G.days[k]=st;save();
    tone(err<=.2?988:err<=.6?784:err<=1.2?523:262,.15,'triangle',.07);
    $('nmsg').textContent=`${h.toFixed(2)}s. ${err<=.05?'Perfect!':err<=.2?'So close!':h<st.t[i]?`Woke up ${err.toFixed(2)}s early.`:`Overslept by ${err.toFixed(2)}s.`}`;
    if(st.r.length>=NAP_ROUNDS){end(true);return}
    lock=true;draw(false);setTimeout(()=>{lock=false},400);   // a short pause so a double-tap can't start the next nap
  }
  function end(fresh){
    const err=napTotal(st);
    if(fresh){st.done=1;st.rw=napReward(err);G.days[k]=st;grant(st.rw);gameFinished();if(err<=1.2){chord([392,523,659,784]);confetti(80,'#6cb8ff')}}
    draw(false);
    $('nEnd').innerHTML=`<div class="res show"><div class="tier"><h2>${err<=.3?'Clockwork!':err<=1.2?'Well rested':err<=3?'A bit groggy':'Jet-lagged'}</h2></div>
      <p class="pct">Off by <b>${err.toFixed(2)}s</b> across ${NAP_ROUNDS} naps.</p>${rewardCard(st.rw)}
      <div class="acts"><button class="btn" id="nShare">Copy result</button></div><p class="note">New nap times in ${untilMidnight()}.</p></div>`;
    $('nShare').onclick=()=>copyText(`Petdle · Nap Timer · ${fmtDay(k)}\n${st.t.map((t,i)=>`${t.toFixed(1)}s→${st.r[i].toFixed(1)} ${napSq(Math.abs(st.r[i]-t))}`).join(' | ')}\nOff by ${err.toFixed(1)}s total`,$('nShare'));
  }
  bed.addEventListener('pointerdown',e=>{try{bed.setPointerCapture(e.pointerId)}catch(_){}down(e)});
  bed.addEventListener('pointerup',up);bed.addEventListener('pointercancel',up);
  bed.addEventListener('contextmenu',e=>e.preventDefault());
  const kd=e=>{if((e.code==='Space'||e.key===' ')&&!e.repeat&&(document.activeElement===bed||document.activeElement===document.body)){down(e)}};
  const ku=e=>{if(e.code==='Space'||e.key===' ')up(e)};
  addEventListener('keydown',kd);addEventListener('keyup',ku);
  if(st.done)end(false);else draw(false);
  return ()=>{gone=true;removeEventListener('keydown',kd);removeEventListener('keyup',ku)};
}
