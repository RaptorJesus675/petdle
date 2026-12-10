// ---------- stable: your pets, their jobs, and the Workshop ----------
let stableTab='pets';
function viewStable(el,arg){
  if(arg)stableTab=arg;
  let confirmSell=null,confirmRetire=null,iv=null;
  function petsPanel(box){
    box.innerHTML=`<p class="note">Your active pet lives in your room. Pets resting here are looked after, so their needs don’t drop.</p>
    <div class="slist">${S.pets.map(p=>{
      const sp=SPECIES[p.species],st=stageOf(p.xp),on=p.id===S.active,v=sellValue(p);
      if(p.trip)return `<div class="sp"><span class="mini big">${petSVG(p)}</span><div class="spi"><b>${esc(p.name)}</b><small>${esc(petKindName(p))} (${sp.kind}) · ${stageLabel(p.xp)}</small><small>${DEST[p.trip.d].e} Away at ${DEST[p.trip.d].n}</small><div class="acts"><button class="btn sm" data-st="trips">See trip</button></div></div></div>`;
      const ls=legacyFor(p),canRetire=ls&&S.pets.length>1;
      const ret=!canRetire?'':confirmRetire===p.id?`<button class="btn sm gold" data-retire="${p.id}">Retire for ⭐ ${ls}? Tap to confirm</button><button class="btn sm" data-cancel="1">Not yet</button>`:`<button class="btn sm gold" data-askr="${p.id}">Retire · ⭐ ${ls}</button>`;
      const sell=on?'':confirmSell===p.id?`<button class="btn sm danger" data-sell="${p.id}">Sell for 🪙 ${v}? Tap to confirm</button><button class="btn sm" data-cancel="1">Keep</button>`:`<button class="btn sm" data-ask="${p.id}">Sell · 🪙 ${v}</button>`;
      return `<div class="sp ${on?'on':''}"><span class="mini big ${p.room}">${petSVG(p,{m:on?mood(p):80,asleep:on&&p.asleep})}</span>
        <div class="spi"><b>${esc(p.name)}${isFound(p)?' <span class="rtag">🌟 Rare</span>':p.wild?' <span class="rtag w">🌾 Wild</span>':''}</b><small>${esc(petKindName(p))} (${sp.kind}) · ${stageLabel(p.xp)} · ${p.xp} XP</small>${sp.rare?`<small class="perk">${esc(sp.perk)}</small>`:''}<small class="hearts" aria-label="Bond: ${bondLv(p)} of 5 hearts">${hearts(p)}</small><small>${on?'Active · mood '+Math.round(mood(p))+'%':'Resting in the stable'}${p.work?` · ${JOBS[p.species].e} working`:''}</small>
        <div class="acts">${on?'<span class="tag">★ Active</span><button class="btn sm" data-go="pet">Visit</button>':`<button class="btn sm" data-use="${p.id}">Bring out</button>`}${sell}${ret}</div></div></div>`}).join('')}</div>
    <div class="acts"><button class="btn" data-shop="pets">Adopt more pets</button></div>
    <p class="note">Selling returns half the adoption price plus 1 coin per 10 XP (rare and wild pets: 10 coins plus XP), and collects any Stardust it earned. Your active pet can’t be sold: bring out another first.</p>${hallSection()}`;
  }
  function render(){
    clearInterval(iv);iv=null;sim();
    if(!S.pets.length){el.innerHTML=`<section class="stable"><h2 class="ht">Stable</h2><p class="note">No pets yet. Hatch your first one on the Pet tab.</p><button class="btn" data-go="pet">Get a pet</button></section>`;return}
    const ready=pendingAll(),back=travellers().some(p=>p.trip.end<=Date.now()),gr=goalsReady();
    el.innerHTML=`<section class="stable"><div class="shophead"><h2>Stable</h2><span class="chip">${S.pets.length} pet${S.pets.length>1?'s':''}</span></div>
    <div class="tabs scroll" role="tablist">${[['pets','Pets'],['jobs','Jobs'+(ready>=1?' ✨':'')],['trips','Trips'+(back?' 🎒':'')],['shop','Workshop'],['goals','Goals'+(gr?` (${gr})`:'')]].map(([t,l])=>`<button role="tab" data-st="${t}" aria-selected="${stableTab===t}">${l}</button>`).join('')}</div>
    <div id="stBox"></div></section>`;
    const box=$('stBox');
    if(stableTab==='jobs')iv=jobsPanel(box);else if(stableTab==='shop')workshopPanel(box);else if(stableTab==='trips'){tripsPanel(box);iv=setInterval(()=>{if(stableTab==='trips')tripsPanel(box)},30000)}else if(stableTab==='goals')goalsPanel(box);else petsPanel(box);
    updateChrome();
  }
  el.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.st){stableTab=b.dataset.st;confirmSell=confirmRetire=null;render();return}
    if(b.dataset.use){setActive(b.dataset.use);tone(660,.08,'triangle',.06);toast(`${S.pet.name} is out of the stable!`);confirmSell=null;render();return}
    if(b.dataset.ask){confirmSell=b.dataset.ask;render();return}
    if(b.dataset.cancel){confirmSell=confirmRetire=null;render();return}
    if(b.dataset.askr){confirmRetire=b.dataset.askr;confirmSell=null;render();return}
    if(b.dataset.retire){const p=S.pets.find(x=>x.id===b.dataset.retire);if(!p||S.pets.length<2)return;const n=retire(p);if(!n)return;
      chord([523,659,784,1047,1319],.5);confetti(220,'#ffd23f');toast(`${p.name} retired a legend! +⭐ ${n} Legacy star${n>1?'s':''}: Stardust is now +${S.stars*5}%.`);confirmRetire=null;render();return}
    if(b.dataset.trip){const [pid,d]=b.dataset.trip.split(':'),p=S.pets.find(x=>x.id===pid);if(!p||p.id===S.active||p.trip||travellers().length>=tripSlots()||!canGo(p,d))return;
      sendTrip(p,d);chord([523,784],.2);toast(`${p.name} set off for ${DEST[d].n} ${DEST[d].e}. Back in ${fmtLeft(p.trip.end-Date.now())}.`);render();return}
    if(b.dataset.unpack){const p=S.pets.find(x=>x.id===b.dataset.unpack);if(!p||!p.trip||p.trip.end>Date.now())return;const rw=claimTrip(p);
      dustBurst(b,14);chord([659,784,988,1319],.35);if(rw.cosm.length)confetti(160,'#ffd23f');
      toast(`${rw.rare?rw.rare+' ':''}${p.name} brought back ✨ ${fmtDust(rw.dust)} · ${Object.entries(rw.items).map(([k,n])=>ITEMS[k].e+(n>1?'×'+n:'')).join(' ')}${rw.cosm.length?' · 🧭 Explorer hat!':''} · +${rw.xp} XP`);render();return}
    if(b.dataset.goal){const g=claimGoal(b.dataset.goal);if(!g)return;dustBurst(b,10);chord([523,659,784,1047],.35);confetti(90,'#9b5cff');toast(`Goal complete: ${g[1]}! ${rewardText(g[4])}`);render();return}
    if(b.dataset.decor){const id=b.dataset.decor;S.decor=S.decor||[];if(S.decor.includes(id))S.decor=S.decor.filter(x=>x!==id);else if(S.decor.length<DECOR_MAX)S.decor.push(id);save();tone(660,.08,'triangle',.06);render();return}
    if(b.dataset.dbuyd){const id=b.dataset.dbuyd,d=DECOR[id];if((S.dust||0)<d.dust)return;S.dust-=d.dust;S.owned[id]=1;S.decor=S.decor||[];if(S.decor.length<DECOR_MAX)S.decor.push(id);save();chord([659,784,988],.3);toast(`${d.e} ${d.n} is in your room!`);render();return}
    if(b.dataset.sell){const p=S.pets.find(x=>x.id===b.dataset.sell);if(!p||p.id===S.active||p.trip)return;const v=sellValue(p);
      if(p.work)collect([p]);
      S.pets=S.pets.filter(x=>x!==p);S.coins+=v;save();tone(988,.1,'triangle',.06);toast(`Sold ${p.name} for ${v} coins.`);confirmSell=null;render();return}
    if(b.dataset.shop){shopTab=b.dataset.shop;show('shop');return}
    if(b.dataset.start){if(workers().length>=workSlots())return;const p=S.pets.find(x=>x.id===b.dataset.start);if(!p||p.trip)return;p.work=Date.now();save();
      chord([523,659],.15);toast(`${p.name} clocked in as ${JOBS[p.species].n.toLowerCase()} ${JOBS[p.species].e}`);render();return}
    if(b.dataset.stop){const p=S.pets.find(x=>x.id===b.dataset.stop);doCollect([p],b);p.work=null;save();render();return}
    if(b.id==='colAll'){doCollect(workers(),b);render();return}
    if(b.dataset.up){const id=b.dataset.up,c=upCost(id);if((S.dust||0)<c||lvl(id)>=UPG[id].max)return;
      S.dust-=c;S.up=S.up||{};S.up[id]=lvl(id)+1;save();chord([523,659,784,1047],.3);confetti(70,'#9b5cff');toast(`${UPG[id].e} ${UPG[id].n} is now level ${S.up[id]}!`);render();return}
    if(b.dataset.dbuy){const c=cosm(b.dataset.dbuy);if((S.dust||0)<c.dust)return;S.dust-=c.dust;S.owned[c.id]=1;if(S.pet)S.pet[c.slot]=c.id;save();chord([659,784,988],.3);toast(`Got the ${c.n}!`);render();return}
  };
  render();
  return ()=>clearInterval(iv);
}
