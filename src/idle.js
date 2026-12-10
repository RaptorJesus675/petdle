// ---------- idle extras: adult levels, retirement + Legacy stars, room decor, expeditions, goals ----------

// ---- adult levels: XP past Adult keeps counting ----
const ADULT_XP=800,ADULT_STEP=400;
const adultLv=xp=>xp>=ADULT_XP?1+Math.floor((xp-ADULT_XP)/ADULT_STEP):0;
const stageLabel=xp=>{const l=adultLv(xp);return l?`Adult Lv ${l}`:stageOf(xp)[1]};

// ---- room decor (Stardust): placed in your room, each gives the active pet a small boost ----
const DECOR={
  d_plant:{n:'Potted plant',e:'🪴',dust:40,fx:{clean:.1},say:'Clean drops 10% slower'},
  d_beanbag:{n:'Beanbag',e:'🛋️',dust:40,fx:{energy:.1},say:'Energy drops 10% slower'},
  d_fridge:{n:'Snack fridge',e:'🧊',dust:60,fx:{full:.1},say:'Food drops 10% slower'},
  d_tank:{n:'Fish tank',e:'🐠',dust:60,fx:{fun:.1},say:'Fun drops 10% slower'},
  d_nest:{n:'Cozy nest',e:'🪺',dust:70,fx:{rest:.2},say:'Sleep recharges 20% faster'},
  d_shower:{n:'Rain shower',e:'🚿',dust:70,fx:{bath:.25},say:'Baths clean 25% more'},
  d_lamp:{n:'Star lamp',e:'💡',dust:80,fx:{dust:.05},say:'+5% Stardust'},
  d_globe:{n:'Globe',e:'🌍',dust:90,fx:{trip:.1},say:'Expeditions 10% faster'},
  d_arcade:{n:'Arcade cabinet',e:'🕹️',dust:100,fx:{toy:.2},say:'Toys give 20% more fun'},
  d_trophy:{n:'Trophy shelf',e:'🏆',dust:150,fx:{dust:.08},say:'+8% Stardust'},
};
const DECOR_MAX=6;
// ---- decor art: hand-drawn SVG, same flat style as the pets ----
// k: where it goes (wall = hung on the wall, back = stands against the wall, front = on the floor near you)
// h: height as % of the room, vb: viewBox size
const dsh=(cx,cy,rx)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx/9}" fill="#000" opacity=".2"/>`;
const DART={
  d_plant:{k:'front',h:42,vb:[80,120],a:`${dsh(40,115,26)}
    <g fill="#3fa34d"><path d="M40 72C20 62 6 42 12 20C28 28 38 48 40 72Z"/><path d="M40 72C60 60 74 38 68 14C52 24 42 46 40 72Z"/></g>
    <g fill="#5cc46a"><path d="M40 74C33 50 35 26 44 6C53 28 49 52 40 74Z"/><path d="M40 74C26 68 14 58 3 56C12 72 27 79 40 74Z"/><path d="M40 74C54 70 67 62 78 62C68 76 53 80 40 74Z"/></g>
    <path d="M40 72Q30 46 16 26M40 72Q50 44 64 20M40 74Q43 40 44 12" stroke="#2c7a37" stroke-width="1.5" fill="none" opacity=".55"/>
    <path d="M18 74H62L56 114H24Z" fill="#e07a4f"/><path d="M48 74H62L56 114H45Z" fill="#000" opacity=".12"/>
    <rect x="13" y="67" width="54" height="12" rx="4" fill="#f39668"/><path d="M18 70H50" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".4"/>`},
  d_beanbag:{k:'front',h:27,vb:[120,80],a:`${dsh(60,75,54)}
    <path d="M10 68C2 48 18 20 48 16C72 12 100 22 111 46C119 63 112 74 96 76H22C15 76 12 73 10 68Z" fill="#ff5c8a"/>
    <path d="M84 20C100 28 110 40 112 52C114 66 108 74 96 76H70C92 66 98 44 84 20Z" fill="#000" opacity=".1"/>
    <path d="M30 46C44 34 74 34 90 48C80 57 42 59 30 46Z" fill="#000" opacity=".13"/>
    <path d="M58 16Q56 44 62 76" stroke="#0002" stroke-width="2" fill="none"/>
    <path d="M22 34C30 24 42 20 52 20" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45" fill="none"/>`},
  d_fridge:{k:'back',h:54,vb:[70,130],a:`${dsh(35,127,33)}
    <rect x="8" y="118" width="8" height="9" rx="2" fill="#3a2f68"/><rect x="54" y="118" width="8" height="9" rx="2" fill="#3a2f68"/>
    <rect x="4" y="4" width="62" height="118" rx="15" fill="#7fe0c9"/>
    <path d="M50 4H51Q66 4 66 19V107Q66 122 51 122H50Z" fill="#000" opacity=".1"/>
    <path d="M4 46H66" stroke="#2c8a76" stroke-width="2.5" opacity=".6"/>
    <rect x="50" y="18" width="5" height="20" rx="2.5" fill="#f3fffb" stroke="#0002"/><rect x="50" y="56" width="5" height="36" rx="2.5" fill="#f3fffb" stroke="#0002"/>
    <rect x="11" y="14" width="5" height="98" rx="2.5" fill="#fff" opacity=".35"/>
    <path d="M26 18L28 23L33 23L29 26L30.5 31L26 28L21.5 31L23 26L19 23L24 23Z" fill="#ffd23f"/>
    <rect x="22" y="62" width="16" height="12" rx="1.5" fill="#fff" transform="rotate(-7 30 68)"/><path d="M24 66H34M24 70H31" stroke="#1d163155" stroke-width="1.4" transform="rotate(-7 30 68)"/>
    <circle cx="30" cy="61" r="3.2" fill="#ff3d7f"/><circle cx="40" cy="86" r="4" fill="#ff8a00"/><path d="M38 84L42 88" stroke="#fff" stroke-width="1.2" opacity=".6"/>`},
  d_tank:{k:'back',h:44,vb:[110,120],a:`${dsh(55,117,50)}
    <rect x="8" y="72" width="94" height="44" rx="4" fill="#8a5a3c"/><rect x="14" y="80" width="38" height="30" rx="3" fill="#000" opacity=".13"/><rect x="58" y="80" width="38" height="30" rx="3" fill="#000" opacity=".13"/>
    <circle cx="47" cy="95" r="2.6" fill="#ffd23f"/><circle cx="63" cy="95" r="2.6" fill="#ffd23f"/><rect x="4" y="67" width="102" height="8" rx="3" fill="#a87250"/>
    <rect x="12" y="12" width="86" height="56" rx="3" fill="#cdefff"/><rect x="14" y="20" width="82" height="46" fill="#4fb8f0"/><rect x="14" y="20" width="82" height="10" fill="#fff" opacity=".18"/>
    <path d="M14 58Q30 53 46 58T80 56T96 58V66H14Z" fill="#f2d28a"/><circle cx="64" cy="60" r="4" fill="#ff8fb8"/><circle cx="70" cy="62" r="3" fill="#b9a6ff"/>
    <path d="M24 60Q18 50 26 42Q20 34 26 26" stroke="#2fae5a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M32 60Q36 52 31 44" stroke="#47c46e" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M86 60Q92 50 86 40" stroke="#2fae5a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g class="dswim"><ellipse cx="54" cy="38" rx="11" ry="7" fill="#ff8a00"/><path d="M44 38L35 31V45Z" fill="#ff8a00"/><path d="M52 32V44" stroke="#fff" stroke-width="2" opacity=".7"/><circle cx="59.5" cy="36.5" r="1.8" fill="#1d1631"/></g>
    <g class="dswim2"><ellipse cx="74" cy="50" rx="6" ry="4" fill="#ffd23f"/><path d="M80 50L86 45V55Z" fill="#ffd23f"/><circle cx="71" cy="49" r="1.2" fill="#1d1631"/></g>
    <g class="dbub" fill="#fff" opacity=".85"><circle cx="66" cy="30" r="2"/><circle cx="69" cy="24" r="1.4"/><circle cx="40" cy="28" r="1.6"/></g>
    <path d="M19 26V46" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>
    <rect x="10" y="9" width="90" height="6" rx="2" fill="#3a2f68"/><rect x="10" y="64" width="90" height="5" fill="#3a2f68"/>`},
  d_nest:{k:'front',h:22,vb:[120,60],a:`${dsh(60,56,56)}
    <ellipse cx="60" cy="40" rx="56" ry="16" fill="#b8784a"/><ellipse cx="60" cy="33" rx="56" ry="18" fill="#dca06c"/>
    <path d="M8 34Q22 46 38 48M112 34Q98 46 82 48M20 24Q36 18 52 17M100 24Q84 18 68 17" stroke="#a06c48" stroke-width="2" fill="none"/>
    <ellipse cx="60" cy="34" rx="42" ry="11" fill="#fff2d6"/><ellipse cx="60" cy="36" rx="38" ry="8" fill="#000" opacity=".05"/>
    <path d="M64 30C78 21 98 25 101 33C93 40 76 41 64 30Z" fill="#a77bff"/><path d="M70 30C80 26 92 27 96 32" stroke="#fff" stroke-width="2" opacity=".4" fill="none"/>
    <circle cx="36" cy="31" r="7" fill="#ffd1e8"/><circle cx="34" cy="29" r="2" fill="#fff" opacity=".6"/>`},
  d_shower:{k:'wall',h:28,vb:[90,90],a:`
    <g class="drops" fill="#4fb8f0"><path d="M28 56C31 62 31 65 28 65C25 65 25 62 28 56Z"/><path d="M46 62C49 68 49 71 46 71C43 71 43 68 46 62Z"/><path d="M64 56C67 62 67 65 64 65C61 65 61 62 64 56Z"/><path d="M37 74C40 80 40 83 37 83C34 83 34 80 37 74Z"/><path d="M56 76C59 82 59 85 56 85C53 85 53 82 56 76Z"/></g>
    <g fill="#f3f8ff"><circle cx="28" cy="32" r="16"/><circle cx="48" cy="24" r="20"/><circle cx="68" cy="34" r="14"/><rect x="14" y="32" width="66" height="16" rx="8"/></g>
    <path d="M14 42Q16 48 24 48H72Q80 48 80 40" stroke="#0001" stroke-width="5" fill="none"/>
    <circle cx="40" cy="34" r="2.4" fill="#1d1631"/><circle cx="56" cy="34" r="2.4" fill="#1d1631"/><path d="M44 39Q48 43 52 39" stroke="#1d1631" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="35" cy="39" r="3" fill="#ff8fb8" opacity=".5"/><circle cx="61" cy="39" r="3" fill="#ff8fb8" opacity=".5"/>`},
  d_lamp:{k:'wall',h:42,top:0,vb:[60,100],a:`
    <path d="M30 0V44" stroke="#3a2f68" stroke-width="2"/>
    <circle class="dglow" cx="30" cy="70" r="29" fill="#ffd23f" opacity=".18"/><circle cx="30" cy="70" r="19" fill="#ffe680" opacity=".3"/>
    <rect x="26" y="41" width="8" height="7" rx="2" fill="#3a2f68"/>
    <path d="M30 48L35.3 62.7L51 63.2L38.6 72.8L43 87.8L30 79L17 87.8L21.4 72.8L9 63.2L24.7 62.7Z" fill="#ffe066" stroke="#f0b400" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M24 64L28 56" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>`},
  d_globe:{k:'front',h:34,vb:[70,100],a:`${dsh(35,96,22)}
    <ellipse cx="35" cy="92" rx="18" ry="5" fill="#8a5a3c"/><rect x="32" y="70" width="6" height="22" fill="#a87250"/>
    <circle cx="35" cy="42" r="24" fill="#4fb8f0"/>
    <g fill="#6cc04a"><path d="M20 30C26 24 34 26 36 32C38 38 30 40 28 46C26 52 20 50 18 44C16 38 16 34 20 30Z"/><path d="M42 44C48 40 56 44 54 52C52 58 44 60 42 54Z"/><path d="M40 22C44 20 50 22 50 26C46 28 42 26 40 22Z"/></g>
    <path d="M46 24A24 24 0 0 1 46 60" stroke="#000" stroke-width="8" opacity=".08" fill="none"/>
    <path d="M22 28Q26 22 32 20" stroke="#fff" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/>
    <path d="M13 32A26 26 0 0 0 52 66" stroke="#e0a800" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="35" cy="42" r="2.5" fill="#e0a800"/>`},
  d_arcade:{k:'back',h:58,vb:[70,140],a:`${dsh(35,136,33)}
    <path d="M8 22H62V134H8Z" fill="#6c3fd1"/><rect x="52" y="22" width="10" height="112" fill="#000" opacity=".16"/>
    <rect x="4" y="4" width="62" height="22" rx="5" fill="#ff3d7f"/><rect x="14" y="10" width="42" height="9" rx="3" fill="#ffd23f"/><path d="M18 14.5H52" stroke="#ff3d7f" stroke-width="3" stroke-dasharray="4 3"/>
    <rect x="10" y="28" width="50" height="42" rx="3" fill="#1d1631"/><rect class="dscreen" x="15" y="32" width="40" height="32" rx="3" fill="#2ee6c5"/>
    <g fill="#1d1631"><rect x="27" y="40" width="16" height="4"/><rect x="23" y="44" width="24" height="4"/><rect x="23" y="48" width="4" height="4"/><rect x="31" y="48" width="8" height="4"/><rect x="43" y="48" width="4" height="4"/><rect x="27" y="52" width="4" height="4"/><rect x="39" y="52" width="4" height="4"/></g>
    <path d="M18 35H30" stroke="#fff" stroke-width="2" opacity=".5"/>
    <path d="M6 72H64L68 88H2Z" fill="#8a5ce6"/><rect x="20" y="70" width="3" height="10" fill="#1d1631"/><circle cx="21.5" cy="70" r="4.5" fill="#ff3d7f"/>
    <circle cx="42" cy="80" r="3.6" fill="#ffd23f"/><circle cx="52" cy="80" r="3.6" fill="#2ee6c5"/>
    <rect x="28" y="100" width="14" height="12" rx="2" fill="#1d1631"/><rect x="34" y="102" width="2" height="8" fill="#ff8a00"/>`},
  d_trophy:{k:'wall',h:26,vb:[110,72],a:`
    <rect x="6" y="62" width="98" height="5" fill="#000" opacity=".12"/><path d="M14 62V71L25 62Z" fill="#8a5a3c"/><path d="M96 62V71L85 62Z" fill="#8a5a3c"/>
    <rect x="2" y="54" width="106" height="9" rx="2" fill="#a87250"/><path d="M4 56H106" stroke="#fff" stroke-width="1.5" opacity=".3"/>
    <path d="M40 8H70V20C70 32 62 38 55 38C48 38 40 32 40 20Z" fill="#ffd23f"/><path d="M60 8H70V20C70 30 64 36 58 38C63 30 62 18 60 8Z" fill="#000" opacity=".1"/>
    <path d="M40 12H32Q30 26 42 28M70 12H78Q80 26 68 28" stroke="#ffd23f" stroke-width="4" fill="none"/>
    <rect x="52" y="38" width="6" height="7" fill="#e0a800"/><rect x="43" y="45" width="24" height="9" rx="2" fill="#6b4630"/><rect x="49" y="47.5" width="12" height="4" rx="1" fill="#ffd23f"/>
    <path d="M46 12V24" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/>
    <path d="M12 30H28V36C28 42 24 44 20 44C16 44 12 42 12 36Z" fill="#d6dcec"/><rect x="18" y="44" width="4" height="4" fill="#aab2c8"/><rect x="13" y="48" width="14" height="6" rx="1.5" fill="#3a2f68"/>
    <path d="M84 18L90 34L96 18Z" fill="#ff3d7f"/><path d="M87 18L90 26L93 18Z" fill="#2f80ff"/><circle cx="90" cy="45" r="9" fill="#ff8a00"/><circle cx="90" cy="45" r="5" fill="#ffd23f"/>`},
};
const decorSVG=id=>{const A=DART[id];return `<svg viewBox="0 0 ${A.vb[0]} ${A.vb[1]}" aria-hidden="true">${A.a}</svg>`};
const decorFx=k=>(S.decor||[]).reduce((a,id)=>a+((DECOR[id]&&DECOR[id].fx[k])||0),0);
// two spots of each kind, left and right; an item takes a spot of its own kind first, then any spot left
function decorHTML(){
  const free={wall:['l','r'],back:['l','r'],front:['l','r']},out=[];
  const ids=(S.decor||[]).filter(id=>DART[id]),late=[];
  for(const id of ids){const k=DART[id].k;if(free[k].length)out.push([id,k,free[k].shift()]);else late.push(id)}
  for(const id of late){const k=['front','back','wall'].find(k=>free[k].length);if(k)out.push([id,k,free[k].shift()])}
  return out.map(([id,k,side])=>{const A=DART[id];
    return `<span class="decor dk-${k} ${side}" style="height:${A.h}%;aspect-ratio:${A.vb[0]}/${A.vb[1]}${A.top!=null&&k==='wall'?`;top:${A.top}%`:''}" title="${DECOR[id].n}">${decorSVG(id)}</span>`}).join('');
}
// extra scenery drawn into a room (the bedroom gets a window and a rug)
const RUG=`<svg class="rug" viewBox="0 0 200 50" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="25" rx="99" ry="24" fill="#ff8fb8"/><ellipse cx="100" cy="25" rx="88" ry="19" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 6" opacity=".7"/><ellipse cx="100" cy="25" rx="70" ry="13" fill="#ffb3d1"/></svg>`;
const ROOMART={
  r_bedroom:`<svg class="win" viewBox="0 0 100 86" aria-hidden="true">
    <rect x="10" y="4" width="80" height="70" rx="6" fill="#fff"/><rect x="16" y="10" width="68" height="58" rx="3" fill="#8fd3ff"/>
    <circle cx="66" cy="28" r="9" fill="#fff6a0"/><g fill="#fff"><circle cx="30" cy="44" r="7"/><circle cx="38" cy="40" r="9"/><circle cx="46" cy="45" r="6"/></g>
    <path d="M16 56Q34 48 50 54T84 52V68H16Z" fill="#7ed37a"/>
    <path d="M50 10V68M16 39H84" stroke="#fff" stroke-width="4"/>
    <path d="M4 2H40Q30 30 34 70H4Z" fill="#ff8fb8"/><path d="M96 2H60Q70 30 66 70H96Z" fill="#ff8fb8"/>
    <path d="M14 6Q16 40 12 68M24 6Q24 40 22 68M86 6Q84 40 88 68M76 6Q76 40 78 68" stroke="#000" stroke-width="2" opacity=".08" fill="none"/>
    <rect x="0" y="0" width="100" height="5" rx="2.5" fill="#8a5a3c"/><rect x="6" y="72" width="88" height="7" rx="2" fill="#f4e3c4"/><rect x="6" y="78" width="88" height="3" fill="#000" opacity=".1"/></svg>${RUG}`,
  r_arcade:RUG,r_castle:RUG,r_candy:RUG,
};
const roomArtHTML=room=>ROOMART[room]||'';

// ---- Stardust multiplier from everything permanent ----
const dustMult=()=>(1+.05*(S.stars||0))*(goalDone('m_dust1000')?1.1:1)*(1+decorFx('dust'));

// ---- retirement ----
// max bond (5 hearts) adds one more star
const legacyFor=p=>p.xp>=ADULT_XP?1+Math.floor((p.xp-ADULT_XP)/800)+(bondLv(p)>=5?1:0):0;
function retire(p){
  const n=legacyFor(p);if(!n)return 0;
  if(p.work)collect([p]);
  S.hall=S.hall||[];S.hall.unshift({name:p.name,species:p.species,variant:p.variant||null,color:p.color,hat:p.hat,acc:p.acc,room:p.room,xp:p.xp,stars:n,when:dkey()});
  S.stars=(S.stars||0)+n;S.retired=(S.retired||0)+1;
  S.pets=S.pets.filter(x=>x!==p);
  if(S.active===p.id){const next=S.pets.find(x=>!x.trip)||S.pets[0];S.active=next?next.id:null;if(S.pet)S.pet.last=Date.now()}
  save();return n;
}

// ---- expeditions ----
const DEST={
  park:{n:'Sunny park',e:'🌳',h:4,min:'Baby',dust:[6,12],pool:['apple','cookie','ball','carrot','yarn'],rolls:2,xp:20,ex:0},
  beach:{n:'Seaside',e:'🏖️',h:8,min:'Kid',dust:[16,30],pool:['fish','boba','bubble','frisbee','sushi'],rolls:3,xp:50,ex:.03},
  peaks:{n:'Misty peaks',e:'🏔️',h:12,min:'Teen',dust:[30,55],pool:['ramen','kite','spa','puzzle','burger'],rolls:3,xp:80,ex:.06},
  moon:{n:'The Moon',e:'🌙',h:24,min:'Adult',dust:[70,120],pool:['console','guitar','spa','sushi','cake'],rolls:4,xp:160,ex:.1},
};
const STAGE_ORDER=['Baby','Kid','Teen','Adult'];
const canGo=(p,d)=>STAGE_ORDER.indexOf(stageOf(p.xp)[1])>=STAGE_ORDER.indexOf(DEST[d].min);
const tripSlots=()=>2+(goalDone('m_retire')?1:0);
const travellers=()=>S.pets.filter(p=>p.trip);
const tripHours=d=>DEST[d].h*(1-decorFx('trip'));
function sendTrip(p,d){if(p.work){collect([p]);p.work=null}p.trip={d,start:Date.now(),end:Date.now()+tripHours(d)*36e5};save()}
function claimTrip(p){
  const D=DEST[p.trip.d],loot=goalDone('m_exp10')?1.25:1;
  const rw={dust:(D.dust[0]+Math.random()*(D.dust[1]-D.dust[0]))*dustMult()*loot,items:{},cosm:[],xp:D.xp};
  for(let i=0;i<Math.round(D.rolls*loot);i++){const it=D.pool[Math.floor(Math.random()*D.pool.length)];rw.items[it]=(rw.items[it]||0)+1}
  const g=findGame(p);
  if(g){const extra=rw.dust*(RARE_TRIP-1);rw.dust+=extra;S.dustRare=(S.dustRare||0)+extra}
  if(g){rw.rare=RARE_FX[g];for(let i=0;i<2;i++){const it=RARE_LOOT[g][Math.floor(Math.random()*2)];rw.items[it]=(rw.items[it]||0)+1}}
  if(D.ex&&!S.owned.h_explorer&&Math.random()<D.ex*(g?2:1))rw.cosm.push('h_explorer');
  S.dust=(S.dust||0)+rw.dust;S.dustTotal=(S.dustTotal||0)+rw.dust;p.xp+=rw.xp;
  for(const [k,n] of Object.entries(rw.items))S.inv[k]=(S.inv[k]||0)+n;
  for(const c of rw.cosm)S.owned[c]=1;
  S.trips=(S.trips||0)+1;p.trip=null;p.last=Date.now();save();return rw;
}
const fmtLeft=ms=>{const m=Math.max(0,Math.ceil(ms/6e4));return m>=60?`${Math.floor(m/60)}h ${m%60}m`:`${m}m`};

// ---- goals ----
const gamesFinished=()=>((S.hist&&S.hist.games)||0)+GAMES.reduce((a,g)=>a+Object.keys(gs(g.id).days).filter(k=>{const s=g.status(k);return s&&s.done}).length,0);
const GOALS=[
  ['m_job','Clocking in','Collect Stardust for the first time',()=>[Math.min(1,Math.ceil(S.dustTotal||0)),1],{dust:10}],
  ['m_trip','Bon voyage','Finish an expedition',()=>[S.trips||0,1],{dust:20}],
  ['m_pets3','Full house','Own 3 pets at once',()=>[S.pets.length,3],{perk:'+1 work slot, forever'}],
  ['m_hats10','Mad hatter','Own 10 hats',()=>[COSM.filter(c=>c.slot==='hat'&&S.owned[c.id]).length,10],{dust:50}],
  ['m_decor5','Interior designer','Place 5 decorations in your room',()=>[(S.decor||[]).length,5],{dust:40}],
  ['m_adult','All grown up','Raise a pet to Adult',()=>[Math.max(0,...S.pets.map(p=>p.xp),...(S.hall||[]).map(h=>h.xp))>=ADULT_XP?1:0,1],{dust:50}],
  ['m_species','Collector','Own 6 different species (ever)',()=>[Object.keys(S.seen||{}).length,6],{cosm:'a_ribbon'}],
  ['m_streak7','Regular','Play 7 days in a row',()=>[streak(),7],{dust:60}],
  ['m_badges50','Badge hunter','Find 50 Odds On badges',()=>[Object.keys(gs('slots').found||{}).length,50],{dust:75}],
  ['m_dust100','Stardust sprinkle','Earn 100 Stardust all-time',()=>[Math.floor(S.dustTotal||0),100],{dust:25}],
  ['m_games50','Game on','Finish 50 daily games',()=>[gamesFinished(),50],{dust:100}],
  ['m_retire','Hall of Famer','Retire a pet',()=>[S.retired||0,1],{perk:'+1 expedition slot, forever'}],
  ['m_exp10','Globetrotter','Finish 10 expeditions',()=>[S.trips||0,10],{perk:'Expeditions bring back 25% more'}],
  ['m_dust1000','Stardust storm','Earn 1,000 Stardust all-time',()=>[Math.floor(S.dustTotal||0),1000],{perk:'+10% Stardust, forever'}],
  ['m_species11','Zookeeper',`Own all ${Object.keys(SPECIES).filter(id=>!isRare(id)).length} pet store species (ever)`,()=>{const all=Object.keys(SPECIES).filter(id=>!isRare(id));return [all.filter(id=>(S.seen||{})[id]).length,all.length]},{dust:300}],
  ['m_rare','Lucky find','Find a rare pet in a daily game or befriend a wild one',()=>[Object.keys(S.finds||{}).length?1:0,1],{dust:50}],
  ['m_wish10','Wish granter','Grant 10 of your pets’ daily wishes',()=>[S.wishes||0,10],{dust:40}],
  ['m_tricks3','Trick star','Master 3 tricks with one pet',()=>[Math.max(0,...S.pets.map(p=>knownTricks(p).length)),3],{dust:50}],
  ['m_bond5','Best friends','Reach 5 bond hearts with a pet',()=>[Math.max(0,...S.pets.map(bondLv)),5],{dust:75}],
  ['m_streak30','Devoted','Play 30 days in a row',()=>[streak(),30],{cosm:'h_laurel'}],
];
const goalDone=id=>!!(S.claimed&&S.claimed[id]);
const goalReady=g=>{const [c,n]=g[3]();return !goalDone(g[0])&&c>=n};
const goalsReady=()=>GOALS.filter(goalReady).length;
function claimGoal(id){
  const g=GOALS.find(x=>x[0]===id);if(!g||!goalReady(g))return null;
  S.claimed=S.claimed||{};S.claimed[id]=1;const r=g[4];
  if(r.dust){S.dust=(S.dust||0)+r.dust;}
  if(r.cosm)S.owned[r.cosm]=1;
  save();return g;
}
const rewardText=r=>r.dust?`✨ ${r.dust}`:r.cosm?`✨ ${cosm(r.cosm).n} (exclusive)`:`⭐ ${r.perk}`;

// ---------- panels ----------
function tripsPanel(el){
  const now=Date.now(),used=travellers().length,slots=tripSlots();
  el.innerHTML=`<p class="note">Send pets that are resting in the stable on a trip. They’re away the whole time (no work, no care) and come back with Stardust, items, XP and sometimes a rare Explorer hat. 🌟 Rare pets bring back 30% more Stardust, 2 extra treats from home, and have double the Explorer hat odds. ${used}/${slots} trips going.</p>
  <div class="dgrid">${Object.entries(DEST).map(([id,D])=>`<div class="dest"><span class="de">${D.e}</span><b>${D.n}</b><small>${tripHours(id)%1?tripHours(id).toFixed(1):tripHours(id)}h · ${D.min}+</small><small>✨ ${D.dust[0]}–${D.dust[1]} · ${D.rolls} items${D.ex?` · ${Math.round(D.ex*100)}% 🧭`:''}</small></div>`).join('')}</div>
  <div class="jlist">${S.pets.map(p=>{
    if(p.trip){const D=DEST[p.trip.d],left=p.trip.end-now,done=left<=0,pc=Math.min(100,(now-p.trip.start)/(p.trip.end-p.trip.start)*100);
      return `<div class="job busy"><span class="mini">${petSVG(p)}</span><div class="ji"><b>${esc(p.name)} <span class="jt">${D.e} ${D.n}</span></b><small class="jl">${done?'Back home with a full backpack!':'Exploring…'}</small><div class="jbar"><i style="width:${pc}%"></i></div><small>${done?'Ready to unpack':fmtLeft(left)+' left'}</small></div>
      <div class="jact">${done?`<button class="buy" data-unpack="${p.id}">Unpack 🎒</button>`:'<span class="tag soft">Away</span>'}</div></div>`}
    if(p.id===S.active)return `<div class="job"><span class="mini">${petSVG(p,{m:mood(p)})}</span><div class="ji"><b>${esc(p.name)}</b><small>Your active pet stays home. Bring out another pet to send ${esc(p.name)} exploring.</small></div><div></div></div>`;
    return `<div class="job"><span class="mini">${petSVG(p)}</span><div class="ji"><b>${esc(p.name)} <span class="jt">${stageLabel(p.xp)}</span></b><small>${p.work?'Working now: sending them collects their Stardust first.':'Resting in the stable'}</small>
      <div class="dpick">${Object.entries(DEST).map(([id,D])=>`<button class="btn sm" data-trip="${p.id}:${id}" ${!canGo(p,id)||used>=slots?'disabled':''} title="${D.n}">${D.e} ${tripHours(id)%1?tripHours(id).toFixed(1):tripHours(id)}h</button>`).join('')}</div></div><div></div></div>`}).join('')}</div>
  ${S.pets.length<2?'<p class="note">You need at least 2 pets: one stays home while the other travels. Adopt more in the shop.</p>':''}`;
}
function goalsPanel(el){
  const order=g=>goalReady(g)?0:goalDone(g[0])?2:1;
  el.innerHTML=`<p class="note">Milestones pay out once. ⭐ perks last forever.</p><div class="glist">${GOALS.slice().sort((a,b)=>order(a)-order(b)).map(g=>{const [c,n]=g[3](),done=goalDone(g[0]),ready=goalReady(g);
    return `<div class="goal ${done?'done':ready?'ready':''}"><div><b>${done?'✅ ':''}${g[1]}</b><small>${g[2]}</small><div class="jbar"><i style="width:${Math.min(100,c/n*100)}%"></i></div><small>${Math.min(c,n).toLocaleString()} / ${n.toLocaleString()} · Reward: ${rewardText(g[4])}</small></div>
    ${ready?`<button class="buy dust" data-goal="${g[0]}">Claim</button>`:done?'<span class="owned">Claimed</span>':''}</div>`}).join('')}</div>`;
}
function decorSection(){
  const placed=S.decor||[];
  return `<h3 class="sh">Room decor <small class="cnt">${placed.length}/${DECOR_MAX} placed</small></h3><p class="note">Decor shows up in your room and boosts whichever pet is out.</p>
  <div class="sgrid">${Object.entries(DECOR).map(([id,d])=>{const own=S.owned[id],on=placed.includes(id);
    return `<div class="si"><span class="dthumb">${decorSVG(id)}</span><b>${d.n}</b><small>${d.say}</small>${own?(on?`<button class="buy on" data-decor="${id}">Placed ✓</button>`:`<button class="buy" data-decor="${id}" ${placed.length>=DECOR_MAX?'disabled':''}>Place</button>`):`<button class="buy dust" data-dbuyd="${id}" ${(S.dust||0)<d.dust?'disabled':''}>✨ ${d.dust}</button>`}</div>`}).join('')}</div>`;
}
function hallSection(){
  const H=S.hall||[];
  const ready=S.pets.filter(p=>legacyFor(p));
  return `<h3 class="sh">Hall of Fame <small class="cnt">⭐ ${S.stars||0} Legacy star${(S.stars||0)===1?'':'s'} · +${(S.stars||0)*5}% Stardust</small></h3>
  <p class="note">Retire an Adult pet and it moves into the Hall of Fame for good, wearing its favorite outfit. You earn ⭐ Legacy stars (1, plus 1 for every 800 XP past Adult). Each star gives +5% Stardust forever.${ready.length?'':' None of your pets is an Adult yet.'}</p>
  ${H.length?`<div class="hall">${H.map(h=>`<div class="hof"><span class="mini big ${h.room}">${petSVG(h)}</span><b>${esc(h.name)}</b><small>${esc(petKindName(h))}${h.variant?' 🌟':''} · ${stageLabel(h.xp)}</small><small>⭐ ${h.stars} · retired ${fmtDay(h.when)}</small></div>`).join('')}</div>`:'<p class="none">No legends yet.</p>'}`;
}
