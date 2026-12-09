// ---------- shop: supplies, style, pet store ----------
let shopTab='supplies';
function viewShop(el){
  let adopting=null;
  const look=()=>S.pet||{species:'blob',color:'c_natural',hat:null,acc:null,room:'r_bedroom'};
  function render(){
    const P=S.pet,L=look();
    const tabs=`<div class="tabs" role="tablist">${[['supplies','Supplies'],['style','Style'],['pets','Pet store']].map(([t,l])=>`<button role="tab" data-t="${t}" aria-selected="${shopTab===t}">${l}</button>`).join('')}</div>`;
    let body='';
    if(shopTab==='supplies'){
      const grp=[['food','Food'],['toy','Toys'],['care','Bath & spa']];
      body=grp.map(([k,l])=>`<h3 class="sh">${l}</h3><div class="sgrid">${Object.entries(ITEMS).filter(([,it])=>it.k===k).sort((a,b)=>a[1].price-b[1].price).map(([id,it])=>`<div class="si"><span class="e">${it.e}</span><b>${it.n}</b><small>${effectText(it)}</small><small>You have ${S.inv[id]||0}</small><button class="buy" data-buy="${id}" ${S.coins<it.price?'disabled':''}>🪙 ${it.price}</button></div>`).join('')}</div>`).join('');
    }else if(shopTab==='style'){
      const slots=[['color','Colors'],['hat','Hats'],['acc','Accessories'],['room','Rooms']];
      body=`<div class="preview ${L.room}"><div class="petwrap" style="--sc:.9">${petSVG(L)}</div></div>`+
        (P?`<p class="note">Styling <b>${esc(P.name)}</b>. Everything you buy can be used by all your pets.</p>`:'<p class="note">Get your first pet to dress it up. You can still buy things now.</p>')+
        slots.map(([sl,l])=>`<h3 class="sh">${l}</h3><div class="sgrid">${COSM.filter(c=>c.slot===sl).map(c=>{
          const own=S.owned[c.id],on=P&&(P[sl]===c.id||(sl==='color'&&!P.color&&c.id==='c_natural'));
          const pic=sl==='color'?`<span class="sw" style="background:${c.v||SPECIES[L.species].c}"></span>`:sl==='room'?`<span class="sw room ${c.id}"></span>`:`<span class="mini">${petSVG({species:L.species,color:L.color,hat:sl==='hat'?c.id:null,acc:sl==='acc'?c.id:null})}</span>`;
          const fixed=sl==='color'||sl==='room';
          const btn=own?(P?(on?`<button class="buy on" data-wear="${c.id}" ${fixed?'disabled':''}>${fixed?'In use':'Wearing ✓'}</button>`:`<button class="buy" data-wear="${c.id}">${sl==='room'?'Move in':'Use'}</button>`):'<span class="owned">Owned</span>')
            :c.dust?`<span class="lock">✨ ${c.dust} Stardust in the Workshop</span>`:c.ex?`<span class="lock">🔒 ${esc(c.ex)}</span>`:`<button class="buy" data-cbuy="${c.id}" ${S.coins<c.price?'disabled':''}>🪙 ${c.price}</button>`;
          return `<div class="si ${c.ex?'exc':''}">${pic}<b>${esc(c.n)}</b>${btn}</div>`}).join('')}</div>`).join('');
    }else{
      body=`<p class="note">Adopted pets go to your stable. Switch between them any time; pets in the stable are looked after and don’t get hungry.</p><div class="sgrid pets">${Object.entries(SPECIES).filter(([,sp])=>sp.price>0).sort((a,b)=>a[1].price-b[1].price).map(([id,sp])=>{
        const have=S.pets.filter(p=>p.species===id).length;
        const act=adopting===id?`<form class="adopt" data-adopt="${id}"><input maxlength="14" placeholder="Name" aria-label="Name your new ${sp.n}" required autocomplete="off"><button class="buy">Adopt</button></form>`
          :`<button class="buy" data-pick="${id}" ${S.coins<sp.price?'disabled':''}>🪙 ${sp.price}</button>`;
        return `<div class="si pet"><span class="mini big">${petSVG({species:id})}</span><b>${sp.n}</b><small class="kind">${sp.kind}${have?` · you have ${have}`:''}</small><small>${sp.perk}</small>${act}</div>`}).join('')}</div>`+rareShelf();
    }
    el.innerHTML=`<section class="shop"><div class="shophead"><h2>Shop</h2><span class="chip">🪙 <b>${S.coins}</b></span></div>${tabs}${body}<p class="note">Earn coins in Odds On and as a bonus in the other games.</p></section>`;
    const f=el.querySelector('.adopt input');if(f)f.focus();
  }
  el.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    const P=S.pet;
    if(b.dataset.t){shopTab=b.dataset.t;adopting=null;render();return}
    if(b.dataset.pick){adopting=b.dataset.pick;render();return}
    if(b.dataset.buy){const it=ITEMS[b.dataset.buy];if(S.coins<it.price)return;S.coins-=it.price;S.inv[b.dataset.buy]=(S.inv[b.dataset.buy]||0)+1;save();tone(988,.08,'triangle',.06);toast(`Bought ${it.n}`);render();updateChrome();return}
    if(b.dataset.cbuy){const c=cosm(b.dataset.cbuy);if(S.coins<c.price)return;S.coins-=c.price;S.owned[c.id]=1;if(P)P[c.slot]=c.id;save();chord([659,784,988],.3);toast(`Got the ${c.n}!`);render();updateChrome();return}
    if(b.dataset.wear&&P){const c=cosm(b.dataset.wear);P[c.slot]=(P[c.slot]===c.id&&(c.slot==='hat'||c.slot==='acc'))?null:c.id;save();tone(660,.08,'triangle',.06);render()}
  };
  el.onsubmit=e=>{
    const f=e.target.closest('[data-adopt]');if(!f)return;e.preventDefault();
    const id=f.dataset.adopt,sp=SPECIES[id],name=f.querySelector('input').value.trim();
    if(!name||S.coins<sp.price)return;
    S.coins-=sp.price;const p=newPet(name,id);adopting=null;save();
    chord([523,659,784,1047]);confetti(100,sp.c);toast(`Welcome, ${p.name}! Find them in your stable.`);render();updateChrome();
  };
  render();
}

// Pet store shelf of rare finds: not for sale, just shows where each one is found. Unfound ones are silhouettes.
function rareShelf(){
  const seen=S.finds||{},tot=GAMES.reduce((a,g)=>a+rareFinds(g.id).length,0),got=GAMES.reduce((a,g)=>a+rareFinds(g.id).filter(f=>seen[f.variant||f.species]).length,0);
  return `<h3 class="sh">Rare finds <small class="cnt">${got}/${tot} found</small></h3>
  <p class="note">Not for sale. Every daily game hides two: a 🌟 variant with a look nobody else can get, and a species found only there that helps you in that game. Finishing a game gives a ${Math.round(RARE_P*1000)/10}% chance (${RARE_GREAT_P*100}% for a great result). Wild Friends ones show up in the meadow instead.</p>
  <div class="sgrid pets rare">${GAMES.map(g=>rareFinds(g.id).map(f=>{
    const key=f.variant||f.species,ever=seen[key],own=ownsFind(f),sp=SPECIES[f.species];
    const how=g.id==='wild'?`Sometimes wanders into ${g.icon} ${g.name}`:`${g.icon} ${g.name} · best odds for ${g.great}`;
    return `<div class="si pet ${ever?'':'unk'}"><span class="mini big">${petSVG(f)}</span><b>${esc(petKindName(f))}</b><small class="kind">${f.variant?'🌟 Variant':'Rare species'} · ${sp.kind}</small><small>${esc(f.variant?VARIANTS[f.variant].say:sp.perk)}</small><small>${how}</small>${own?'<span class="owned">In your stable</span>':ever?'<span class="owned">Found before</span>':'<span class="lock">🔒 Not found yet</span>'}</div>`}).join('')).join('')}</div>`;
}
