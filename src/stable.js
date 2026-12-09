// ---------- stable: all your pets, switch and sell ----------
function viewStable(el){
  let confirmSell=null;
  function render(){
    sim();
    if(!S.pets.length){el.innerHTML=`<section class="stable"><h2 class="ht">Stable</h2><p class="note">No pets yet. Hatch your first one on the Pet tab.</p><button class="btn" data-go="pet">Get a pet</button></section>`;return}
    el.innerHTML=`<section class="stable"><div class="shophead"><h2>Stable</h2><span class="chip">${S.pets.length} pet${S.pets.length>1?'s':''}</span></div>
    <p class="note">Your active pet lives in your room. Pets resting here are looked after, so their needs don’t drop.</p>
    <div class="slist">${S.pets.map(p=>{
      const sp=SPECIES[p.species],st=stageOf(p.xp),on=p.id===S.active,v=sellValue(p);
      const sell=on?'':confirmSell===p.id?`<button class="btn sm danger" data-sell="${p.id}">Sell for 🪙 ${v}? Tap to confirm</button><button class="btn sm" data-cancel="1">Keep</button>`:`<button class="btn sm" data-ask="${p.id}">Sell · 🪙 ${v}</button>`;
      return `<div class="sp ${on?'on':''}"><span class="mini big ${p.room}">${petSVG(p,{m:on?mood(p):80,asleep:on&&p.asleep})}</span>
        <div class="spi"><b>${esc(p.name)}</b><small>${sp.n} (${sp.kind}) · ${st[1]} · ${p.xp} XP</small><small>${on?'Active · mood '+Math.round(mood(p))+'%':'Resting in the stable'}</small>
        <div class="acts">${on?'<span class="tag">★ Active</span><button class="btn sm" data-go="pet">Visit</button>':`<button class="btn sm" data-use="${p.id}">Bring out</button>`}${sell}</div></div></div>`}).join('')}</div>
    <div class="acts"><button class="btn" data-shop="pets">Adopt more pets</button></div>
    <p class="note">Selling returns half the adoption price plus 1 coin per 10 XP. Your active pet can’t be sold: bring out another first.</p></section>`;
  }
  el.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.use){setActive(b.dataset.use);tone(660,.08,'triangle',.06);toast(`${S.pet.name} is out of the stable!`);confirmSell=null;render();updateChrome();return}
    if(b.dataset.ask){confirmSell=b.dataset.ask;render();return}
    if(b.dataset.cancel){confirmSell=null;render();return}
    if(b.dataset.sell){const p=S.pets.find(x=>x.id===b.dataset.sell);if(!p||p.id===S.active)return;const v=sellValue(p);
      S.pets=S.pets.filter(x=>x!==p);S.coins+=v;save();tone(988,.1,'triangle',.06);toast(`Sold ${p.name} for ${v} coins.`);confirmSell=null;render();updateChrome();return}
    if(b.dataset.shop){shopTab=b.dataset.shop;show('shop')}
  };
  render();
}
