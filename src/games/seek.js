// ---------- game: Hide & Seek (daily spatial memory) -> pet XP + a treat ----------
// Your pet hides treats in the garden one at a time, then the bushes close up: tap where they went.
// Five rounds of 3–7 treats, same spots for everyone each day.
const SEEK_N=5,SEEK_ROUNDS=[3,4,5,6,7],SEEK_MAX=SEEK_ROUNDS.reduce((a,b)=>a+b,0),SEEK_STEP=650;
const SEEK_TREATS=['🦴','🍪','🥕','🐟','🍎','🧀','🫐'];
function seekSpots(k,i){const r=daily(700+i,k),a=[...Array(SEEK_N*SEEK_N).keys()];
  for(let j=a.length-1;j>0;j--){const m=Math.floor(r()*(j+1));[a[j],a[m]]=[a[m],a[j]]}
  return a.slice(0,SEEK_ROUNDS[i])}
const seekScore=st=>st.taps.reduce((s,t,i)=>s+t.filter(c=>st.spots[i].includes(c)).length,0);
function seekReward(raw){
  const sc=hasSpecies('chameleon')?Math.min(SEEK_MAX,raw+3):raw; // Peekaleon: rewards count 3 more treats (not the leaf crown or the leaderboard)
  const rw={coins:5,xp:20+raw*2,items:sc>=22?{cake:1}:sc>=15?{cookie:2}:{cookie:1}};
  if(raw===SEEK_MAX&&!S.owned.h_leaf)rw.cosm=['h_leaf'];
  return rareRoll(rw,'seek',raw>=22);
}

GAMES.push({id:'seek',name:'Hide & Seek',icon:'🌳',blurb:'Watch where your pet hides the treats, then find them all. Same garden for everyone.',reward:'Lots of pet XP',great:'finding 22 or more',
  status(k){const d=gs('seek').days[k];return d&&d.done?{done:1,line:`Found ${seekScore(d)}/${SEEK_MAX}`}:null},
  mount:mountSeek});

function mountSeek(el){
  const G=gs('seek'),k=dkey();
  const st=G.days[k]||{taps:[],seen:0};st.spots=SEEK_ROUNDS.map((_,i)=>seekSpots(k,i));
  el.innerHTML=`<section class="sgame"><p class="gintro">Watch closely: treats pop out of the bushes one at a time, then hide. Tap every bush that has a treat. Each round has one more.</p>
  <div class="nrounds" id="sRounds"></div>
  <div class="garden" id="garden" style="--n:${SEEK_N}">${Array.from({length:SEEK_N*SEEK_N},(_,c)=>`<button class="bush" data-c="${c}" aria-label="Bush ${Math.floor(c/SEEK_N)+1}-${c%SEEK_N+1}" disabled><span></span></button>`).join('')}</div>
  <button class="go" id="sGo">Start round 1</button>
  <p class="wmsg" id="smsg" role="status"></p><div id="sEnd"></div></section>`;
  const bush=c=>$('garden').children[c];let gone=false,busy=false;
  const cur=()=>st.taps.length&&st.taps[st.taps.length-1].length<SEEK_ROUNDS[st.taps.length-1]?st.taps.length-1:st.taps.length;
  // review = show a finished round's taps (no input, no start button)
  function paint(review){
    const i=review??cur(),picking=review==null&&!st.done&&st.seen>i&&!busy,taps=st.taps[i]||[];
    for(let c=0;c<SEEK_N*SEEK_N;c++){const b=bush(c),hit=taps.includes(c),good=hit&&st.spots[i]&&st.spots[i].includes(c);
      const miss=review!=null&&!hit&&st.spots[i].includes(c);
      b.disabled=!picking||hit;b.className='bush'+(hit?good?' good':' bad':miss?' missed':'');
      b.firstChild.textContent=hit?good?SEEK_TREATS[i]:'✗':miss?SEEK_TREATS[i]:''}
    $('sRounds').innerHTML=SEEK_ROUNDS.map((n,j)=>{const t=st.taps[j];const f=t?t.filter(c=>st.spots[j].includes(c)).length:null;
      return `<div class="nr ${j===i&&!st.done?'on':''}"><b>${n} treats</b><span>${f==null?'–':`${f}/${n}`}</span></div>`}).join('');
    $('sGo').style.display=review==null&&!st.done&&st.seen<=i&&!busy?'':'none';$('sGo').textContent=`Start round ${i+1}`;
    $('smsg').textContent=picking?`Find ${SEEK_ROUNDS[i]-taps.length} more`:'';
  }
  async function play(){
    const i=cur();if(busy||st.seen>i||gone)return;
    busy=true;st.seen=i+1;G.days[k]=st;save();paint();
    for(let c=0;c<SEEK_N*SEEK_N;c++){bush(c).className='bush';bush(c).firstChild.textContent=''}
    $('smsg').textContent='Watch…';await sleep(500);
    for(const c of st.spots[i]){if(gone)return;const b=bush(c);b.classList.add('peek');b.firstChild.textContent=SEEK_TREATS[i];tone(600+40*c%400,.1,'triangle',.05);
      await sleep(SEEK_STEP);b.classList.remove('peek');b.firstChild.textContent='';await sleep(120)}
    if(gone)return;busy=false;st.taps[i]=st.taps[i]||[];G.days[k]=st;save();paint();
  }
  $('sGo').onclick=play;
  $('garden').onclick=e=>{
    const b=e.target.closest('.bush');if(!b||b.disabled||busy||st.done)return;
    const i=cur(),c=+b.dataset.c;if(st.seen<=i)return;
    (st.taps[i]=st.taps[i]||[]).push(c);G.days[k]=st;save();
    const ok=st.spots[i].includes(c);tone(ok?880:180,.12,ok?'triangle':'sawtooth',.06);
    paint(st.taps[i].length>=SEEK_ROUNDS[i]?i:undefined);
    if(st.taps[i].length>=SEEK_ROUNDS[i]){
      const f=st.taps[i].filter(x=>st.spots[i].includes(x)).length;
      $('smsg').textContent=f===SEEK_ROUNDS[i]?'Found them all!':`Found ${f} of ${SEEK_ROUNDS[i]}.`;
      busy=true;setTimeout(()=>{busy=false},900);   // keep the finished round on screen briefly
      if(st.taps.length>=SEEK_ROUNDS.length)setTimeout(()=>!gone&&end(true),700);
      else setTimeout(()=>{if(!gone){paint();$('smsg').textContent=f===SEEK_ROUNDS[i]?'Found them all!':`Found ${f} of ${SEEK_ROUNDS[i]}.`}},900);
    }
  };
  function end(fresh){
    const sc=seekScore(st);
    if(fresh){st.done=1;st.rw=seekReward(sc);G.days[k]=st;grant(st.rw);gameFinished();if(sc>=22){chord([523,659,784,1047]);confetti(90,'#8bc34a')}}
    paint(SEEK_ROUNDS.length-1);
    $('sEnd').innerHTML=`<div class="res show"><div class="tier"><h2>${sc===SEEK_MAX?'Nothing gets past you!':sc>=22?'Sharp memory':sc>=15?'Good nose':'Lost a few'}</h2></div>
      <p class="pct">Found <b>${sc}</b> of ${SEEK_MAX} treats.</p>${rewardCard(st.rw)}
      <div class="acts"><button class="btn" id="sShare">Copy result</button></div><p class="note">New hiding spots in ${untilMidnight()}.</p></div>`;
    $('sShare').onclick=()=>copyText(`Petdle · Hide & Seek · ${fmtDay(k)}\n${st.taps.map((t,i)=>t.map(c=>st.spots[i].includes(c)?'🟩':'🟥').join('')).join('\n')}\n${sc}/${SEEK_MAX}`,$('sShare'));
  }
  if(st.done)end(false);else paint();
  return ()=>{gone=true};
}
