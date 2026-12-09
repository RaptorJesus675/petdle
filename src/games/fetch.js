// ---------- game: Fetch (daily higher/lower number hunt) -> toys + soap ----------
const FETCH_MAX=500,FETCH_TRIES=9;
const fetchTarget=k=>1+Math.floor(daily(77,k)()*FETCH_MAX);
const warmth=d=>d===0?['Found it!','#2ee6c5']:d<=5?['Scorching','#ff3d7f']:d<=20?['Hot','#ff8a00']:d<=60?['Warm','#ffc107']:d<=150?['Cool','#6cb8ff']:['Cold','#8a84a0'];
const FETCH_RW=n=>n<=4?{console:1,bubble:1}:n<=6?{kite:1,soap:1}:n<=8?{yarn:1,soap:1}:{ball:1,soap:1};
function fetchReward(won,n){
  const rw={coins:10,xp:won?30:20,items:won?FETCH_RW(n):{ball:1}};
  if(won&&n<=5&&!S.owned.a_bandana)rw.cosm=['a_bandana'];
  return rareRoll(rw,'fetch',won&&n<=5);
}

GAMES.push({id:'fetch',name:'Fetch',icon:'🦴',blurb:`Your pet buried a bone at a number from 1 to ${FETCH_MAX}. Dig it up in ${FETCH_TRIES} tries.`,reward:'Toys & soap',great:'finding it in 5 digs or fewer',
  status(k){const d=gs('fetch').days[k];return d&&d.done?{done:1,line:d.won?`Found in ${d.g.length}/${d.max||FETCH_TRIES}`:'Bone stayed buried'}:null},
  mount:mountFetch});

function mountFetch(el){
  const G=gs('fetch'),k=dkey(),T=fetchTarget(k);
  const st=G.days[k]||{g:[]};
  // Digby (mole) gives 1 extra dig; fixed when the day starts
  const TR=st.max||(st.g.length?FETCH_TRIES:FETCH_TRIES+(hasSpecies('mole')?1:0));st.max=TR;
  el.innerHTML=`<section class="fgame"><p class="gintro">Your pet buried today’s bone somewhere from <b>1</b> to <b>${FETCH_MAX}</b>. Each dig tells you higher or lower, and how warm you are.</p>
  <div class="field" id="field" aria-hidden="true"></div>
  <div class="frange" id="frange"></div>
  <form id="fForm" class="fform"><input id="fIn" type="number" inputmode="numeric" min="1" max="${FETCH_MAX}" placeholder="1–${FETCH_MAX}" aria-label="Your guess" autocomplete="off"><button class="go sm">Dig</button></form>
  <p class="wmsg" id="fmsg" role="status"></p>
  <ol class="flist" id="flist"></ol><div id="fEnd"></div></section>`;
  function bounds(){let lo=1,hi=FETCH_MAX;for(const g of st.g){if(g<T)lo=Math.max(lo,g+1);else if(g>T)hi=Math.min(hi,g-1)}return [lo,hi]}
  function draw(){
    const [lo,hi]=bounds(),pc=v=>((v-1)/(FETCH_MAX-1))*100;
    $('field').innerHTML=`<div class="dirt"><i class="zone" style="left:${pc(lo)}%;width:${Math.max(.6,pc(hi)-pc(lo))}%"></i>${st.g.map(g=>`<span class="hole" style="left:${pc(g)}%;background:${warmth(Math.abs(g-T))[1]}" title="${g}"></span>`).join('')}${st.done?`<span class="bone" style="left:${pc(T)}%">🦴</span>`:''}</div><div class="ends"><span>1</span><span>${FETCH_MAX}</span></div>`;
    $('frange').innerHTML=st.done?'':`It’s between <b>${lo}</b> and <b>${hi}</b> · <b>${TR-st.g.length}</b> digs left${TR>FETCH_TRIES?' (Digby helped: +1)':''}`;
    $('flist').innerHTML=st.g.map((g,i)=>{const d=Math.abs(g-T),w=warmth(d);return `<li><span class="fn">${g}</span><span class="fw" style="background:${w[1]}">${w[0]}</span><span class="fd">${d===0?'🦴':g<T?'⬆ Higher':'⬇ Lower'}</span></li>`}).reverse().join('');
    $('fForm').style.display=st.done?'none':'';
  }
  function end(fresh){
    const won=st.g[st.g.length-1]===T;
    if(fresh){st.done=1;st.won=won;st.rw=fetchReward(won,st.g.length);G.days[k]=st;grant(st.rw);gameFinished();
      if(won){chord([523,659,784,1047]);confetti(100,'#ff8a00')}else tone(160,.5,'sawtooth',.05);draw()}
    $('fEnd').innerHTML=`<div class="res show"><div class="tier"><h2>${st.won?(st.g.length<=4?'Super sniffer!':'Good dog-gone job!'):'Still buried…'}</h2></div>
      <p class="pct">${st.won?`Found the bone in ${st.g.length}/${TR} digs.`:`The bone was at <b class="ans">${T}</b>.`}</p>${rewardCard(st.rw)}
      <div class="acts"><button class="btn" id="fShare">Copy result</button></div><p class="note">A new bone gets buried in ${untilMidnight()}.</p></div>`;
    const em={Scorching:'🟥',Hot:'🟧',Warm:'🟨',Cool:'🟦',Cold:'⬜','Found it!':'🦴'};
    $('fShare').onclick=()=>copyText(`Petdle · Fetch · ${fmtDay(k)}\n${st.won?st.g.length:'X'}/${TR}\n${st.g.map(g=>em[warmth(Math.abs(g-T))[0]]).join('')}`,$('fShare'));
  }
  $('fForm').onsubmit=e=>{
    e.preventDefault();if(st.done)return;
    const v=Math.round(Number($('fIn').value));
    if(!v||v<1||v>FETCH_MAX){$('fmsg').textContent=`Pick a whole number from 1 to ${FETCH_MAX}.`;return}
    if(st.g.includes(v)){$('fmsg').textContent='You already dug there.';return}
    $('fmsg').textContent='';st.g.push(v);G.days[k]=st;save();$('fIn').value='';
    const d=Math.abs(v-T);tone(d===0?1047:d<=20?784:d<=60?587:330,.12,'triangle',.07);
    draw();
    if(d===0||st.g.length>=TR)end(true);else $('fIn').focus();
  };
  draw();if(st.done)end(false);else setTimeout(()=>$('fIn')&&$('fIn').focus({preventScroll:true}),50);
}
