// ---------- navigation ----------
let cleanup=null,curView='pet';
function viewGames(el){
  const k=dkey(),done=doneToday(k).length;
  el.innerHTML=`<section class="hub"><div class="daily"><div><b>Today’s games</b><span>${done}/${GAMES.length}</span></div>
    <div class="meter"><i style="width:${done/GAMES.length*100}%;background:var(--mint)"></i></div>
    <p>${S.bonus[k]?'All done! Bonus claimed ✓ New games in '+untilMidnight()+'.':`Play all ${GAMES.length} for a +25 coin bonus.`}</p></div>
    <div class="gcards">${GAMES.map(g=>{const s=g.status(k);return `<button class="gc ${s&&s.done?'done':''}" data-g="${g.id}"><span class="gi">${g.icon}</span><span class="gt"><b>${g.name}</b><small>${g.blurb}</small><span class="wins">Wins: ${g.reward}</span></span><span class="gs">${s&&s.done?'✓ '+esc(s.line):'Play'}</span></button>`}).join('')}</div>
    <p class="note">Snackword and Fetch are the same for everyone each day, so you can compare results with friends.</p></section>`;
  el.onclick=e=>{const b=e.target.closest('[data-g]');if(b)show('play',b.dataset.g)};
}
function viewPlay(el,id){
  const g=GAMES.find(x=>x.id===id);
  el.innerHTML=`<div class="playhead"><button class="back" data-go="games" aria-label="Back to games">←</button><h2>${g.icon} ${g.name}</h2><span class="wins">Wins: ${g.reward}</span></div><div id="gameBox"></div>`;
  el.onclick=null;
  return g.mount($('gameBox'));
}
function show(v,arg){
  if(cleanup){try{cleanup()}catch(e){}cleanup=null}
  curView=v;const el=$('view');el.onclick=null;el.scrollTop=0;
  cleanup=({pet:viewPet,games:viewGames,shop:viewShop,stable:viewStable,play:viewPlay,ranks:viewRanks})[v](el,arg)||null;
  document.querySelectorAll('.nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.go===(v==='play'?'games':v)?'page':'false'));
  window.scrollTo(0,0);updateChrome();
}
function updateChrome(){
  $('coins').textContent=S.coins;$('streak').textContent=streak();
  const left=GAMES.length-doneToday().length;
  $('navGames').textContent=left||'';$('navGames').hidden=!left;
  sim();$('navPet').hidden=!needsCare();
  $('dust').textContent=fmtDust(S.dust||0);$('navStable').hidden=!(S.pets.length&&(pendingAll()>=5||goalsReady()||travellers().some(p=>p.trip.end<=Date.now())));
}
document.addEventListener('click',e=>{const sb=e.target.closest('[data-stab]');if(sb){show('stable',sb.dataset.stab);return}const b=e.target.closest('[data-go]');if(b){e.preventDefault();if(b.dataset.go==='shop'&&b.closest('.drawer'))shopTab='supplies';show(b.dataset.go)}});
setInterval(updateChrome,60000);
trimHistory();show('pet');cloudStart();
