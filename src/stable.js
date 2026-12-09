// ---------- stable: your pets, their jobs, and the Workshop ----------
let stableTab='pets';
function viewStable(el,arg){
  if(arg)stableTab=arg;
  let confirmSell=null,iv=null;
  function petsPanel(box){
    box.innerHTML=`<p class="note">Your active pet lives in your room. Pets resting here are looked after, so their needs don’t drop.</p>
    <div class="slist">${S.pets.map(p=>{
      const sp=SPECIES[p.species],st=stageOf(p.xp),on=p.id===S.active,v=sellValue(p);
      const sell=on?'':confirmSell===p.id?`<button class="btn sm danger" data-sell="${p.id}">Sell for 🪙 ${v}? Tap to confirm</button><button class="btn sm" data-cancel="1">Keep</button>`:`<button class="btn sm" data-ask="${p.id}">Sell · 🪙 ${v}</button>`;
      return `<div class="sp ${on?'on':''}"><span class="mini big ${p.room}">${petSVG(p,{m:on?mood(p):80,asleep:on&&p.asleep})}</span>
        <div class="spi"><b>${esc(p.name)}</b><small>${sp.n} (${sp.kind}) · ${st[1]} · ${p.xp} XP</small><small>${on?'Active · mood '+Math.round(mood(p))+'%':'Resting in the stable'}${p.work?` · ${JOBS[p.species].e} working`:''}</small>
        <div class="acts">${on?'<span class="tag">★ Active</span><button class="btn sm" data-go="pet">Visit</button>':`<button class="btn sm" data-use="${p.id}">Bring out</button>`}${sell}</div></div></div>`}).join('')}</div>
    <div class="acts"><button class="btn" data-shop="pets">Adopt more pets</button></div>
    <p class="note">Selling returns half the adoption price plus 1 coin per 10 XP, and collects any Stardust it earned. Your active pet can’t be sold: bring out another first.</p>`;
  }
  function render(){
    clearInterval(iv);iv=null;sim();
    if(!S.pets.length){el.innerHTML=`<section class="stable"><h2 class="ht">Stable</h2><p class="note">No pets yet. Hatch your first one on the Pet tab.</p><button class="btn" data-go="pet">Get a pet</button></section>`;return}
    const ready=pendingAll();
    el.innerHTML=`<section class="stable"><div class="shophead"><h2>Stable</h2><span class="chip">${S.pets.length} pet${S.pets.length>1?'s':''}</span></div>
    <div class="tabs" role="tablist">${[['pets','Pets'],['jobs','Jobs'+(ready>=1?' ✨':'')],['shop','Workshop']].map(([t,l])=>`<button role="tab" data-st="${t}" aria-selected="${stableTab===t}">${l}</button>`).join('')}</div>
    <div id="stBox"></div></section>`;
    const box=$('stBox');
    if(stableTab==='jobs')iv=jobsPanel(box);else if(stableTab==='shop')workshopPanel(box);else petsPanel(box);
    updateChrome();
  }
  el.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.st){stableTab=b.dataset.st;confirmSell=null;render();return}
    if(b.dataset.use){setActive(b.dataset.use);tone(660,.08,'triangle',.06);toast(`${S.pet.name} is out of the stable!`);confirmSell=null;render();return}
    if(b.dataset.ask){confirmSell=b.dataset.ask;render();return}
    if(b.dataset.cancel){confirmSell=null;render();return}
    if(b.dataset.sell){const p=S.pets.find(x=>x.id===b.dataset.sell);if(!p||p.id===S.active)return;const v=sellValue(p);
      if(p.work)collect([p]);
      S.pets=S.pets.filter(x=>x!==p);S.coins+=v;save();tone(988,.1,'triangle',.06);toast(`Sold ${p.name} for ${v} coins.`);confirmSell=null;render();return}
    if(b.dataset.shop){shopTab=b.dataset.shop;show('shop');return}
    if(b.dataset.start){if(workers().length>=workSlots())return;const p=S.pets.find(x=>x.id===b.dataset.start);p.work=Date.now();save();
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
