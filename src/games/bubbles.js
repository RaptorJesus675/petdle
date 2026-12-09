// ---------- game: Bubble Count (daily flash-count estimation) -> soap & bath items ----------
// A bathtub full of bubbles appears for a moment, then the curtain closes: how many were there?
// Five tubs, each fuller than the last. Same bubbles for everyone each day.
const BUB_RANGES=[[5,9],[9,15],[14,22],[20,32],[28,45]],BUB_SHOW=1600;
function bubTub(k,i){
  const r=daily(500+i,k),[lo,hi]=BUB_RANGES[i],n=lo+Math.floor(r()*(hi-lo+1)),b=[];
  // place circles in a 200x100 tub without much overlap (gives up and allows overlap if the tub is crowded)
  for(let tries=0;b.length<n&&tries<4000;tries++){
    const rad=5+r()*(i<2?9:6),x=rad+r()*(200-2*rad),y=rad+r()*(100-2*rad);
    if(tries<3000&&b.some(c=>Math.hypot(c.x-x,c.y-y)<c.rad+rad+1))continue;
    b.push({x,y,rad});
  }
  return b;
}
const bubPts=(g,n)=>Math.round(100*Math.max(0,1-4*Math.abs(g-n)/n));
const bubSq=(g,n)=>g===n?'🫧':Math.abs(g-n)/n<=.1?'🟩':Math.abs(g-n)/n<=.25?'🟨':'🟥';
function bubReward(raw){
  const p=hasSpecies('puffer')?raw+50:raw; // Puffle: rewards count 50 more points (not the duck hat or the leaderboard)
  const rw={coins:5,xp:raw>=300?30:20,items:p>=400?{bubble:1,shampoo:1}:p>=300?{shampoo:1,soap:1}:p>=150?{soap:2}:{soap:1}};
  if(raw>=450&&!S.owned.h_duck)rw.cosm=['h_duck'];
  return rareRoll(rw,'bubbles',raw>=300);
}

GAMES.push({id:'bubbles',name:'Bubble Count',icon:'🫧',blurb:'A tub of bubbles flashes up for a moment. How many were there? 5 tubs, same for everyone.',reward:'Soap & bath items',great:'scoring 300 or more',
  status(k){const d=gs('bubbles').days[k];return d&&d.done?{done:1,line:`${d.g.reduce((s,g,i)=>s+bubPts(g,d.n[i]),0)}/500 points`}:null},
  mount:mountBubbles});

function mountBubbles(el){
  const G=gs('bubbles'),k=dkey(),tubs=BUB_RANGES.map((_,i)=>bubTub(k,i));
  const st=G.days[k]||{g:[],seen:0};st.n=tubs.map(t=>t.length);
  el.innerHTML=`<section class="bgame" id="bGame"><p class="gintro">Each tub shows its bubbles for just a moment. Count fast, or just estimate. Exactly right scores 100; a quarter off scores nothing.</p>
  <div class="nrounds" id="bRounds"></div>
  <div class="tub" id="tub"><svg viewBox="0 0 200 100" id="tubSvg" aria-hidden="true"></svg><div class="curtain" id="curtain"></div><span class="tubcap" id="tubCap" role="status"></span></div>
  <button class="go" id="bShow">Show tub 1</button>
  <form id="bForm" class="fform" style="display:none"><input id="bIn" type="number" inputmode="numeric" min="0" max="99" placeholder="How many?" aria-label="How many bubbles" autocomplete="off"><button class="go sm">Guess</button></form>
  <p class="wmsg" id="bmsg" role="status"></p><div id="bEnd"></div></section>`;
  let gone=false;
  const cap=t=>{$('tubCap').textContent=t;$('tubCap').hidden=!t};
  // close the curtain instantly (no slide) so the next tub is never seen before it's its turn
  const snapShut=()=>{const c=$('curtain');c.classList.add('snap');c.classList.remove('open');void c.offsetWidth;c.classList.remove('snap')};
  const svg=i=>tubs[i].map(c=>`<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${c.rad.toFixed(1)}" fill="#ffffffaa" stroke="#9fd8ff" stroke-width="1.2"/><circle cx="${(c.x-c.rad*.35).toFixed(1)}" cy="${(c.y-c.rad*.35).toFixed(1)}" r="${(c.rad*.25).toFixed(1)}" fill="#fff"/>`).join('');
  function draw(){
    const i=st.g.length;
    $('bRounds').innerHTML=st.n.map((n,j)=>{const g=st.g[j];return `<div class="nr ${j===i&&!st.done?'on':''}"><b>Tub ${j+1}</b><span>${g==null?'–':`${g} ${bubSq(g,n)}`}</span></div>`}).join('');
    // before guessing, the tub stays covered; once a round is seen it can't be shown again
    $('bShow').style.display=!st.done&&st.seen<=i?'':'none';$('bShow').textContent=`Show tub ${i+1}`;
    $('bForm').style.display=st.done||st.seen<=i?'none':'';
    $('bGame').classList.toggle('started',st.seen>0);
  }
  async function show(){
    const i=st.g.length;if(st.seen>i||gone)return;
    st.seen=i+1;G.days[k]=st;save();
    snapShut();$('bmsg').textContent='';draw();
    $('tubSvg').innerHTML=svg(i);cap(`Tub ${i+1}: count fast!`);
    $('tub').scrollIntoView({block:'nearest',behavior:'smooth'});
    await sleep(60);$('curtain').classList.add('open');tone(660,.08,'sine',.05);
    await sleep(BUB_SHOW);if(gone)return;
    $('curtain').classList.remove('open');cap('');tone(330,.08,'sine',.05);
    // auto-focus only with a real keyboard: on phones the pop-up keyboard would push the tub off screen
    if(matchMedia('(hover:hover)').matches)$('bIn').focus();
  }
  $('bShow').onclick=show;
  $('bForm').onsubmit=e=>{
    e.preventDefault();const i=st.g.length;if(st.done||st.seen<=i)return;
    const v=Math.round(Number($('bIn').value));
    if($('bIn').value===''||!(v>=0&&v<=99)){$('bmsg').textContent='Enter a number from 0 to 99.';return}
    const n=st.n[i],p=bubPts(v,n);st.g.push(v);G.days[k]=st;save();$('bIn').value='';
    $('bmsg').textContent=v===n?`Exactly ${n}! +100`:`You said ${v}, there were ${n}. +${p}`;$('bIn').blur();
    tone(p===100?1047:p>=60?784:p>0?523:262,.15,'triangle',.07);
    // show the answer (same tub, labelled) until the next tub is asked for, so players can calibrate
    $('tubSvg').innerHTML=svg(i);cap(`Tub ${i+1} had ${n} bubbles`);$('curtain').classList.add('open');
    if(st.g.length>=BUB_RANGES.length)end(true);else draw();
  };
  function end(fresh){
    const pts=st.g.reduce((s,g,i)=>s+bubPts(g,st.n[i]),0);
    if(fresh){st.done=1;st.rw=bubReward(pts);G.days[k]=st;grant(st.rw);gameFinished();if(pts>=300){chord([523,659,784,1047]);confetti(80,'#9fd8ff')}}
    draw();$('tubSvg').innerHTML=svg(BUB_RANGES.length-1);cap(`Tub ${BUB_RANGES.length} had ${st.n[BUB_RANGES.length-1]} bubbles`);$('curtain').classList.add('open');
    $('bEnd').innerHTML=`<div class="res show"><div class="tier"><h2>${pts>=450?'Eagle eyes!':pts>=300?'Squeaky clean':pts>=150?'Splashy':'All a blur'}</h2></div>
      <p class="pct"><b>${pts}</b>/500 points. ${st.g.filter((g,i)=>g===st.n[i]).length} exact.</p>${rewardCard(st.rw)}
      <div class="acts"><button class="btn" id="bShare">Copy result</button></div><p class="note">The tub refills in ${untilMidnight()}.</p></div>`;
    $('bShare').onclick=()=>copyText(`Petdle · Bubble Count · ${fmtDay(k)}\n${st.g.map((g,i)=>bubSq(g,st.n[i])).join('')} ${pts}/500`,$('bShare'));
  }
  cap('');
  if(st.done)end(false);else draw();
  return ()=>{gone=true};
}
