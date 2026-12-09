// ---------- species, drawing, cosmetics art ----------
// Every species is drawn in the same 200x200 frame: head top ~y66, eyes ~y108, neck ~y150, feet ~y170,
// so hats and accessories fit all of them.
const HATS={
  h_bow:'<g transform="translate(130 76) rotate(20)"><path d="M0 0L-16-10V10ZM0 0L16-10V10Z" fill="#ff3d7f"/><circle r="5" fill="#d81b60"/></g>',
  h_flower:'<g transform="translate(130 78)">'+[0,72,144,216,288].map(a=>`<circle cy="-9" r="7" fill="#fff" transform="rotate(${a})"/>`).join('')+'<circle r="6" fill="#ffc107"/></g>',
  h_cap:'<path d="M62 84Q66 44 100 42Q134 44 138 84Z" fill="#2f80ff"/><path d="M126 80H164Q168 88 156 90H126Z" fill="#1c5fd1"/><circle cx="100" cy="42" r="4" fill="#1c5fd1"/>',
  h_beanie:'<path d="M60 86Q62 38 100 36Q138 38 140 86Z" fill="#ff8a00"/><rect x="56" y="76" width="88" height="14" rx="7" fill="#e06e00"/><circle cx="100" cy="32" r="9" fill="#fff"/>',
  h_party:'<path d="M100 14L78 78H122Z" fill="#9b5cff"/><path d="M89 46H111M84 62H116" stroke="#ffd23f" stroke-width="5"/><circle cx="100" cy="14" r="7" fill="#ffd23f"/>',
  h_top:'<rect x="74" y="22" width="52" height="50" rx="4" fill="#1d1631"/><rect x="58" y="68" width="84" height="10" rx="5" fill="#1d1631"/><rect x="74" y="56" width="52" height="8" fill="#ff3d7f"/>',
  h_wizard:'<path d="M100 6L70 78H130Z" fill="#3949ab"/><ellipse cx="100" cy="78" rx="44" ry="8" fill="#283593"/><path d="M96 34l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#ffd23f"/><circle cx="110" cy="60" r="3" fill="#ffd23f"/>',
  h_crown:'<path d="M68 80L70 44L85 60L100 38L115 60L130 44L132 80Z" fill="#ffc107" stroke="#e09b00" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="66" r="5" fill="#ff3d7f"/><circle cx="82" cy="70" r="4" fill="#2ee6c5"/><circle cx="118" cy="70" r="4" fill="#2ee6c5"/>',
  h_clover:'<g transform="translate(130 72) rotate(15)">'+[0,90,180,270].map(a=>`<path d="M0 0C-12-4-12-18 0-14C12-18 12-4 0 0Z" fill="#2e9d4f" transform="rotate(${a})"/>`).join('')+'<path d="M0 0Q4 14 10 20" stroke="#2e9d4f" stroke-width="3" fill="none"/></g>',
  h_grad:'<rect x="78" y="58" width="44" height="20" rx="3" fill="#1d1631"/><path d="M56 58L100 42L144 58L100 74Z" fill="#2b2250"/><path d="M100 58L136 62V82" stroke="#ffd23f" stroke-width="3" fill="none"/><circle cx="136" cy="84" r="4" fill="#ffd23f"/>',
  h_ears:'<g fill="#fff" stroke="#1d163133" stroke-width="2"><ellipse cx="82" cy="40" rx="11" ry="30" transform="rotate(-12 82 40)"/><ellipse cx="118" cy="40" rx="11" ry="30" transform="rotate(12 118 40)"/></g><g fill="#ff8fb8"><ellipse cx="82" cy="42" rx="5" ry="20" transform="rotate(-12 82 42)"/><ellipse cx="118" cy="42" rx="5" ry="20" transform="rotate(12 118 42)"/></g><path d="M66 74Q100 56 134 74" stroke="#ff3d7f" stroke-width="6" fill="none" stroke-linecap="round"/>',
  h_chef:'<path d="M74 82V64Q58 60 64 46Q70 32 88 38Q96 22 112 36Q128 30 136 46Q142 60 126 64V82Z" fill="#fff" stroke="#1d163155" stroke-width="2"/><path d="M74 72H126" stroke="#1d163133" stroke-width="2"/>',
  h_santa:'<path d="M62 84Q70 38 110 38Q142 42 152 70L140 76Q130 58 118 58Q132 70 138 84Z" fill="#e53935"/><rect x="58" y="76" width="84" height="12" rx="6" fill="#fff"/><circle cx="150" cy="72" r="8" fill="#fff"/>',
  h_phones:'<path d="M54 108Q54 48 100 48Q146 48 146 108" stroke="#1d1631" stroke-width="7" fill="none"/><rect x="42" y="94" width="20" height="30" rx="9" fill="#ff3d7f"/><rect x="138" y="94" width="20" height="30" rx="9" fill="#ff3d7f"/>',
  h_cowboy:'<path d="M70 80Q70 44 88 48Q100 56 112 48Q130 44 130 80Z" fill="#b87333"/><rect x="70" y="68" width="60" height="8" fill="#6d3f1a"/><ellipse cx="100" cy="80" rx="62" ry="10" fill="#a0632e"/>',
  h_horns:'<path d="M74 78Q58 52 72 34Q72 58 88 72Z" fill="#e53935"/><path d="M126 78Q142 52 128 34Q128 58 112 72Z" fill="#e53935"/>',
  h_pirate:'<path d="M54 82Q100 24 146 82Q100 70 54 82Z" fill="#1d1631"/><circle cx="100" cy="62" r="7" fill="#fff"/><path d="M93 70L107 76M107 70L93 76" stroke="#fff" stroke-width="2.5"/>',
  h_claw:'<g transform="translate(100 48)"><g fill="#c68a5a"><circle cx="-15" cy="-15" r="8"/><circle cx="15" cy="-15" r="8"/><circle r="20"/><ellipse cx="-18" cy="20" rx="7" ry="5"/><ellipse cx="18" cy="20" rx="7" ry="5"/></g><g fill="#ffcfa8"><circle cx="-15" cy="-15" r="4"/><circle cx="15" cy="-15" r="4"/><ellipse cy="7" rx="9" ry="7"/></g><circle cx="-7" cy="-3" r="3" fill="#1d1631"/><circle cx="7" cy="-3" r="3" fill="#1d1631"/><path d="M-3 4h6l-3 3z" fill="#1d1631"/><path d="M0-20v8" stroke="#8d5a3b" stroke-width="1.5" stroke-dasharray="2 2"/><path d="M-9 18L0 14L9 18L0 22Z" fill="#ff3d7f"/></g>',
  h_star:'<path d="M100 18l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z" fill="#ffd23f" stroke="#fff6" stroke-width="2"/><circle cx="70" cy="58" r="3" fill="#fff"/><circle cx="132" cy="50" r="2.5" fill="#fff"/><circle cx="124" cy="74" r="2" fill="#ffd23f"/>',
  h_explorer:'<path d="M64 84Q66 44 100 42Q134 44 136 84Z" fill="#d8c08a"/><rect x="64" y="70" width="72" height="8" fill="#8d5a3b"/><ellipse cx="100" cy="84" rx="56" ry="8" fill="#c9ae73"/><circle cx="100" cy="42" r="3" fill="#8d5a3b"/>',
  h_laurel:'<g fill="#4caf50">'+[-1,1].map(sd=>[0,1,2,3,4].map(i=>`<ellipse cx="${100+sd*(20+i*8)}" cy="${74-i*2+i*i*1.2}" rx="8" ry="4" transform="rotate(${sd*(30-i*14)} ${100+sd*(20+i*8)} ${74-i*2+i*i*1.2})"/>`).join('')).join('')+'</g><circle cx="100" cy="72" r="4" fill="#ffd23f"/>',
  h_duck:'<g transform="translate(102 52)"><ellipse cx="-2" cy="10" rx="24" ry="14" fill="#ffd23f"/><path d="M-26 6Q-34-2-26-6Q-22 2-18 4Z" fill="#ffd23f"/><circle cx="10" cy="-8" r="13" fill="#ffd23f"/><path d="M21-9L32-5L21-1Z" fill="#ff8a00"/><circle cx="13" cy="-11" r="2.6" fill="#1d1631"/><path d="M-12 8Q-2 16 8 8" stroke="#e0b000" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>',
  h_leaf:[-60,-35,-12,12,35,60].map((a,i)=>`<ellipse cx="100" cy="40" rx="8" ry="18" fill="${i%2?'#6cc04a':'#2e9d4f'}" transform="rotate(${a} 100 80)"/>`).join('')+'<path d="M60 80Q100 66 140 80" stroke="#5d8a2e" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="100" cy="68" r="5" fill="#ff3d7f"/>',
  h_halo:'<ellipse cx="100" cy="40" rx="32" ry="9" fill="none" stroke="#ffd23f" stroke-width="7"/><ellipse cx="100" cy="40" rx="32" ry="9" fill="none" stroke="#fff6" stroke-width="2"/>',
};
const ACCS={
  a_bowtie:'<path d="M100 156L84 146V166ZM100 156L116 146V166Z" fill="#ff3d7f"/><circle cx="100" cy="156" r="5" fill="#d81b60"/>',
  a_glasses:'<g fill="none" stroke="#1d1631" stroke-width="4"><circle cx="80" cy="108" r="13"/><circle cx="120" cy="108" r="13"/><path d="M93 108H107M67 106L56 102M133 106L144 102"/></g>',
  a_scarf:'<path d="M50 140Q100 162 150 140L152 154Q100 176 48 154Z" fill="#e53935"/><path d="M124 152L132 184H116L112 156Z" fill="#c62828"/>',
  a_shades:'<g fill="#1d1631"><rect x="64" y="98" width="32" height="20" rx="8"/><rect x="104" y="98" width="32" height="20" rx="8"/><rect x="94" y="102" width="12" height="4"/></g><path d="M70 104h10M110 104h10" stroke="#fff" stroke-width="3" opacity=".5"/>',
  a_monocle:'<circle cx="120" cy="108" r="14" fill="#fff" fill-opacity=".15" stroke="#c9a227" stroke-width="4"/><path d="M132 116Q140 140 128 160" stroke="#c9a227" stroke-width="2" fill="none"/>',
  a_medal:'<path d="M86 140L100 160L114 140" stroke="#ff3d7f" stroke-width="6" fill="none"/><circle cx="100" cy="166" r="11" fill="#ffd23f" stroke="#c9a227" stroke-width="2.5"/><path d="M100 159l2 4.5 5 .5-3.7 3.3 1 4.9-4.3-2.5-4.3 2.5 1-4.9-3.7-3.3 5-.5z" fill="#c9a227"/>',
  a_bandana:'<path d="M54 142Q100 160 146 142L140 156Q100 170 60 156Z" fill="#ff3d7f"/><path d="M84 156L100 182L116 156Z" fill="#ff3d7f"/><circle cx="92" cy="160" r="2" fill="#fff"/><circle cx="106" cy="164" r="2" fill="#fff"/>',
  a_mask:'<path d="M52 104Q100 92 148 104" stroke="#3949ab" stroke-width="4" fill="none"/><path d="M64 100Q100 90 136 100Q140 118 120 120Q106 120 100 112Q94 120 80 120Q60 118 64 100Z" fill="#5c6bc0"/><path d="M72 108Q80 113 88 108M112 108Q120 113 128 108" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
  a_heart:'<path d="M128 156C120 148 116 158 128 166C140 158 136 148 128 156Z" fill="#ff3d7f" stroke="#fff" stroke-width="1.5"/>',
  a_stache:'<path d="M100 124Q90 114 80 120Q72 126 64 120Q68 134 84 131Q94 129 100 126Q106 129 116 131Q132 134 136 120Q128 126 120 120Q110 114 100 124Z" fill="#5d3a1a"/>',
  a_tie:'<path d="M94 148H106L104 154H96Z" fill="#1c5fd1"/><path d="M96 154L91 178L100 186L109 178L104 154Z" fill="#2f80ff"/>',
  a_star:'<path d="M128 146l3.5 7 7.5 1-5.5 5 1.5 7.5-7-3.8-7 3.8 1.5-7.5-5.5-5 7.5-1z" fill="#ffd23f" stroke="#c9a227" stroke-width="1.5"/>',
  a_lei:[[60,144,'#ff3d7f'],[72,151,'#ffd23f'],[86,155,'#2ee6c5'],[100,157,'#ff8a00'],[114,155,'#ff3d7f'],[128,151,'#ffd23f'],[140,144,'#2ee6c5']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join(''),
  a_moon:'<path d="M66 144Q100 162 134 144" stroke="#c9c3e0" stroke-width="2" fill="none"/><path d="M106 154A12 12 0 1 0 106 174A9 9 0 1 1 106 154Z" fill="#ffe58a" stroke="#c9a227" stroke-width="1.5"/>',
  a_ribbon:'<g transform="translate(128 152)"><path d="M-6 4L-10 22L-2 17L2 24L4 4Z" fill="#2f80ff"/><path d="M4 4L10 22L2 17L-2 24Z" fill="#1c5fd1"/><circle r="9" fill="#ffd23f" stroke="#c9a227" stroke-width="2"/><path d="M0-4l1.2 2.6 2.8.3-2.1 1.9.6 2.8L0 2.2-2.5 3.6l.6-2.8-2.1-1.9 2.8-.3z" fill="#fff"/></g>',
  a_pearls:Array.from({length:11},(_,i)=>{const t=i/10,x=66+68*t,y=144+16*Math.sin(Math.PI*t);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#fffdf5" stroke="#d6cfc0"/>`}).join(''),
};

// ---- shared parts ----
const BLOB='M100 66C140 66 162 96 162 126C162 156 140 170 100 170C60 170 38 156 38 126C38 96 60 66 100 66Z';
const bodyP=(c,d=BLOB)=>`<path d="${d}" fill="${c}" stroke="#0002" stroke-width="2"/>`;
const shade=(d,o=.18)=>`<path d="${d}" fill="#000" opacity="${o}"/>`;
const belly='<ellipse cx="100" cy="142" rx="36" ry="22" fill="#fff" opacity=".3"/>';
const feet=c=>[78,122].map(x=>`<ellipse cx="${x}" cy="168" rx="15" ry="8" fill="${c}"/><ellipse cx="${x}" cy="168" rx="15" ry="8" fill="#000" opacity=".18"/>`).join('');
const mirror=svg=>`${svg}<g transform="translate(200 0) scale(-1 1)">${svg}</g>`;
const mouthPath=(m,asleep)=>asleep?'M95 130Q100 133 105 130':m>70?'M86 126Q100 142 114 126':m>45?'M90 130Q100 136 110 130':m>22?'M90 133H110':'M88 138Q100 126 112 138';
// eyes + mouth + cheeks. o: ex (eye x pair), ey, r, my (mouth y shift), noEyes, noCheeks
function face({m,asleep,eye},o={}){
  const [x1,x2]=o.ex||[80,120],y=o.ey||108,r=o.r||8;
  // eye = iris colour (rare variants): coloured eye with a dark pupil
  const ball=x=>eye?`<circle cx="${x}" cy="${y}" r="${r}" fill="${eye}"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="#1d1631"/>`:`<circle cx="${x}" cy="${y}" r="${r}" fill="#1d1631"/>`;
  const eyes=o.noEyes?'':asleep?`<path d="M${x1-8} ${y+2}Q${x1} ${y+8} ${x1+8} ${y+2}M${x2-8} ${y+2}Q${x2} ${y+8} ${x2+8} ${y+2}" stroke="#1d1631" stroke-width="4" fill="none" stroke-linecap="round"/>`
    :`<g class="eyes">${ball(x1)}${ball(x2)}<circle cx="${x1+3}" cy="${y-3}" r="${r*.38}" fill="#fff"/><circle cx="${x2+3}" cy="${y-3}" r="${r*.38}" fill="#fff"/></g>`;
  const cheeks=o.noCheeks?'':`<ellipse cx="66" cy="124" rx="9" ry="5" fill="#ff3d7f" opacity=".35"/><ellipse cx="134" cy="124" rx="9" ry="5" fill="#ff3d7f" opacity=".35"/>`;
  return cheeks+eyes+`<path d="${mouthPath(m,asleep)}" transform="translate(0 ${o.my||0})" stroke="#1d1631" stroke-width="4" fill="none" stroke-linecap="round"/>`;
}

// rates multiply the base hourly change (full, fun, clean, energy drain, rest = energy gain asleep, poop frequency)
const SPECIES={
  blob:{n:'Blobby',kind:'Monster',price:0,c:'#2ee6c5',perk:'Easygoing. No special needs.',
    draw:(c,st)=>`<circle cx="66" cy="84" r="13" fill="${c}"/><circle cx="134" cy="84" r="13" fill="${c}"/><circle cx="66" cy="84" r="6" fill="#ff3d7f" opacity=".3"/><circle cx="134" cy="84" r="6" fill="#ff3d7f" opacity=".3"/>${feet(c)}${bodyP(c)}${belly}${face(st)}`},
  cat:{n:'Kitty',kind:'Cat',price:150,c:'#ffb347',perk:'Grooms itself: stays clean longer. Gets bored a bit faster.',rates:{clean:.6,fun:1.25},
    draw:(c,st)=>`<path d="M146 152Q190 146 178 100" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/>${mirror(`<path d="M56 100L60 48L98 74Z" fill="${c}" stroke="#0002" stroke-width="2"/><path d="M64 88L66 60L88 76Z" fill="#ff8fb8"/>`)}${feet(c)}${bodyP(c)}<path d="M84 70Q90 80 86 90M100 68V84M116 70Q110 80 114 90" stroke="#0002" stroke-width="5" fill="none" stroke-linecap="round"/>${belly}${face(st)}<path d="M95 118H105L100 124Z" fill="#ff8fb8"/>${mirror('<path d="M58 122H36M58 129L38 137" stroke="#1d1631" stroke-width="2" opacity=".5"/>')}`},
  dog:{n:'Puppy',kind:'Dog',price:150,c:'#d9a066',perk:'Loves pats: they give double fun. Gets hungry faster.',rates:{full:1.25},pat:2,
    draw:(c,st)=>`<path d="M150 150Q178 140 172 112" stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round" class="wag"/>${feet(c)}${bodyP(c)}<ellipse cx="124" cy="90" rx="14" ry="10" fill="#000" opacity=".12"/>${belly}<ellipse cx="100" cy="130" rx="24" ry="16" fill="#fff" opacity=".55"/>${face(st)}<ellipse cx="100" cy="120" rx="8" ry="5.5" fill="#1d1631"/>${mirror(`<path d="M62 78Q34 80 38 128Q50 134 66 108Z" fill="${c}"/>${shade('M62 78Q34 80 38 128Q50 134 66 108Z',.22)}`)}`},
  bunny:{n:'Bunny',kind:'Bunny',price:120,c:'#f4f0ff',perk:'Light eater, but poops more often.',rates:{full:.7,poop:1.5},
    draw:(c,st)=>`${mirror(`<ellipse cx="80" cy="46" rx="13" ry="36" fill="${c}" stroke="#0002" stroke-width="2" transform="rotate(-10 80 46)"/><ellipse cx="80" cy="48" rx="6" ry="24" fill="#ff8fb8" transform="rotate(-10 80 48)"/>`)}<circle cx="160" cy="150" r="13" fill="#fff" stroke="#0002" stroke-width="2"/>${feet(c)}${bodyP(c)}${belly}${face(st)}<path d="M96 120H104L100 125Z" fill="#ff8fb8"/>${st.asleep?'':'<rect x="95" y="133" width="10" height="8" rx="2" fill="#fff" stroke="#1d163155" stroke-width="1.5"/>'}`},
  bear:{n:'Cub',kind:'Bear',price:180,c:'#a0714f',perk:'Deep sleeper: recharges energy 50% faster.',rates:{rest:1.5},
    draw:(c,st)=>`${mirror(`<circle cx="64" cy="76" r="17" fill="${c}" stroke="#0002" stroke-width="2"/><circle cx="64" cy="76" r="8" fill="#000" opacity=".18"/>`)}${feet(c)}${bodyP(c)}${belly}<ellipse cx="100" cy="128" rx="22" ry="15" fill="#fff" opacity=".45"/>${face(st)}<ellipse cx="100" cy="119" rx="8" ry="5.5" fill="#1d1631"/>`},
  frog:{n:'Froggy',kind:'Frog',price:120,c:'#6cc04a',perk:'Loves water: washing also gives fun.',bath:15,
    draw:(c,st)=>`${[64,136].map(x=>`<ellipse cx="${x}" cy="170" rx="20" ry="8" fill="${c}"/><ellipse cx="${x}" cy="170" rx="20" ry="8" fill="#000" opacity=".18"/>`).join('')}${bodyP(c,'M100 84C146 84 166 106 166 132C166 158 142 170 100 170C58 170 34 158 34 132C34 106 54 84 100 84Z')}${[78,122].map(x=>`<circle cx="${x}" cy="94" r="21" fill="${c}" stroke="#0002" stroke-width="2"/><circle cx="${x}" cy="94" r="14" fill="#fff"/>`).join('')}<ellipse cx="100" cy="148" rx="40" ry="18" fill="#fff" opacity=".35"/>${face(st,{ex:[78,122],ey:95,r:7,my:6})}`},
  fuzzy:{n:'Fuzzy',kind:'Monster',price:200,c:'#a77bff',perk:'Hardy little monster: every need drops 15% slower.',rates:{full:.85,fun:.85,clean:.85,energy:.85},
    draw:(c,st)=>`<path d="M90 78L100 34L110 78Z" fill="#ffe9a8" stroke="#0002" stroke-width="2"/>${feet(c)}${bodyP(c)}${[[70,92,7],[136,104,9],[60,140,6],[140,146,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#000" opacity=".14"/>`).join('')}${belly}${face(st)}${st.asleep?'':'<path d="M89 130L92 139L95 131ZM105 131L108 139L111 130Z" fill="#fff"/>'}`},
  peepers:{n:'Peepers',kind:'Monster',price:220,c:'#ff8fb8',perk:'Wide awake: energy drains half as fast.',rates:{energy:.5},
    draw:(c,st)=>`${mirror(`<path d="M84 72L72 38" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="72" cy="36" r="7" fill="#ffd23f"/>`)}${feet(c)}${bodyP(c)}${belly}${st.asleep?'<path d="M84 106Q100 118 116 106" stroke="#1d1631" stroke-width="4" fill="none" stroke-linecap="round"/>':`<g class="eyes"><circle cx="100" cy="104" r="23" fill="#fff" stroke="#0002" stroke-width="2"/><circle cx="100" cy="106" r="13" fill="${st.eye||'#2f80ff'}"/><circle cx="100" cy="106" r="7" fill="#1d1631"/><circle cx="105" cy="100" r="4" fill="#fff"/></g>`}${face(st,{noEyes:1,my:6})}`},
  ghost:{n:'Boo',kind:'Ghost',price:260,c:'#eef0ff',perk:'Barely eats and never poops.',rates:{full:.6,poop:0},
    draw:(c,st)=>`${bodyP(c,'M100 60C142 60 160 92 160 124V172L146 160L132 172L116 160L100 172L84 160L68 172L54 160L40 172V124C40 92 58 60 100 60Z')}${face(st)}${mirror('<path d="M42 128Q26 132 30 116" stroke="#0002" stroke-width="3" fill="none"/>')}`},
  dragon:{n:'Dragonet',kind:'Dragon',price:400,c:'#ff7043',perk:'Grows fast: earns 50% more XP. Always hungry.',rates:{full:1.5},xp:1.5,
    draw:(c,st)=>`${mirror(`<path d="M50 112L12 74L22 110L4 118L44 134Z" fill="${c}"/>${shade('M50 112L12 74L22 110L4 118L44 134Z',.25)}`)}<path d="M150 154Q184 160 186 132" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M186 120L194 136L180 136Z" fill="${c}"/>${mirror('<path d="M78 76Q70 52 84 42Q80 60 90 72Z" fill="#ffe9a8" stroke="#0002" stroke-width="1.5"/>')}${feet(c)}${bodyP(c)}<path d="M76 134H124M80 146H120M86 157H114" stroke="#ffd23f" stroke-width="5" stroke-linecap="round" opacity=".6"/>${face(st)}<circle cx="95" cy="120" r="2" fill="#1d1631"/><circle cx="105" cy="120" r="2" fill="#1d1631"/>`},
  idol:{n:'Idol',kind:'Anime',price:500,c:'#ff8fb8',perk:'A cheerful anime-style pal. Loves to play, so fun drops a bit faster.',rates:{fun:1.2},
    draw:(c,st)=>{const skin='#ffe3d1';
      const eyes=st.asleep?'<path d="M74 114Q84 120 94 114M106 114Q116 120 126 114" stroke="#1d1631" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
        :`<g class="eyes">${[84,116].map(x=>`<ellipse cx="${x}" cy="112" rx="8" ry="11" fill="#1d1631"/><ellipse cx="${x}" cy="114" rx="6" ry="8" fill="${st.eye||'#9b5cff'}"/><circle cx="${x-2}" cy="108" r="3.2" fill="#fff"/><circle cx="${x+3}" cy="118" r="1.6" fill="#fff"/>`).join('')}<path d="M73 101Q84 95 95 101M105 101Q116 95 127 101" stroke="#1d1631" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
      const mp=st.asleep?'M97 134Q100 136 103 134':st.m>70?'M93 132Q100 140 107 132':st.m>45?'M95 134Q100 137 105 134':st.m>22?'M95 135H105':'M94 138Q100 132 106 138';
      return `<path d="M100 44C148 44 164 84 162 122C160 152 154 170 150 178H50C46 170 40 152 38 122C36 84 52 44 100 44Z" fill="${c}"/>
<path d="M54 178C56 160 76 150 100 150C124 150 144 160 146 178Z" fill="#2b2250"/><path d="M88 150L100 166L112 150Z" fill="#fff"/><path d="M95 158L100 165L105 158L100 154Z" fill="#ff3d7f"/>
<rect x="92" y="136" width="16" height="18" fill="${skin}"/><ellipse cx="100" cy="110" rx="36" ry="38" fill="${skin}"/>
<path d="M62 106C58 70 78 54 100 54C122 54 142 70 138 106C132 92 124 84 116 80L110 94L102 78L92 94L86 80C76 84 66 94 62 106Z" fill="${c}"/>
<ellipse cx="74" cy="126" rx="7" ry="4" fill="#ff3d7f" opacity=".3"/><ellipse cx="126" cy="126" rx="7" ry="4" fill="#ff3d7f" opacity=".3"/>${eyes}<path d="${mp}" stroke="#1d1631" stroke-width="3" fill="none" stroke-linecap="round"/>`}},
  // ---- rare species: never sold, found only through one daily game (rare = that game's id). Each helps in its game. ----
  tanuki:{n:'Tanoo',kind:'Tanuki',price:0,rare:'slots',c:'#a98467',perk:'Odds On: your daily roll pays +2 coins per badge it hits (up to +8).',rates:{fun:.9},
    draw:(c,st)=>`<g transform="rotate(-28 166 128)"><ellipse cx="166" cy="128" rx="15" ry="30" fill="${c}" stroke="#0002" stroke-width="2"/><path d="M152 118H180M152 134H180" stroke="#4a3426" stroke-width="6" opacity=".7"/></g>${mirror(`<circle cx="66" cy="78" r="15" fill="${c}" stroke="#0002" stroke-width="2"/><circle cx="66" cy="78" r="7" fill="#4a3426"/>`)}${feet(c)}${bodyP(c)}${belly}${mirror('<ellipse cx="80" cy="109" rx="18" ry="12" fill="#4a3426" opacity=".75" transform="rotate(-14 80 109)"/>')}<ellipse cx="100" cy="127" rx="18" ry="11" fill="#fff" opacity=".5"/>${face(st,{r:7,my:4})}<ellipse cx="100" cy="121" rx="6" ry="4.5" fill="#1d1631"/><g transform="translate(100 72) rotate(-20)"><path d="M0-14Q12-4 0 12Q-12-4 0-14Z" fill="#6cc04a" stroke="#2e9d4f" stroke-width="1.5"/><path d="M0-12V10" stroke="#2e9d4f" stroke-width="2"/></g>`},
  owl:{n:'Hoot',kind:'Owl',price:0,rare:'word',c:'#8d6e63',perk:'Snackword: if you miss the word, Hoot still finds you the snacks for a 6-guess solve.',rates:{energy:.8},
    draw:(c,st)=>`${[78,122].map(x=>`<path d="M${x-10} 170h20M${x-6} 164l-4 8M${x+6} 164l4 8" stroke="#ff9f43" stroke-width="5" stroke-linecap="round"/>`).join('')}${mirror(`<path d="M68 84L58 50L90 72Z" fill="${c}" stroke="#0002" stroke-width="2"/>`)}${bodyP(c)}${mirror(`<path d="M42 116Q28 150 62 166Q50 140 56 114Z" fill="${c}" stroke="#0002" stroke-width="2"/>${shade('M42 116Q28 150 62 166Q50 140 56 114Z',.2)}`)}<ellipse cx="100" cy="148" rx="30" ry="19" fill="#fff" opacity=".35"/><path d="M88 142l4 4 4-4M104 142l4 4 4-4M96 154l4 4 4-4" stroke="#0003" stroke-width="2.5" fill="none"/>${mirror('<circle cx="80" cy="106" r="17" fill="#fff6e0" stroke="#0002" stroke-width="2"/>')}${face(st,{my:10,noCheeks:1})}<path d="M93 117L100 130L107 117Z" fill="#ffb02e" stroke="#0002" stroke-width="1.5"/>`},
  mole:{n:'Digby',kind:'Mole',price:0,rare:'fetch',c:'#6d5a73',perk:'Fetch: if the bone stays buried, Digby still digs up the toys for a 9-dig find.',rates:{clean:1.15},
    draw:(c,st)=>`${feet('#ffb3c7')}${bodyP(c)}${belly}${face(st,{r:5,ey:104,my:12})}<g transform="translate(100 121)">${[0,45,90,135,180,225,270,315].map(a=>`<ellipse cy="-7" rx="3" ry="5.5" fill="#ff8fb8" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#ff6f9f"/></g>${mirror('<g transform="translate(50 142) rotate(-25)"><ellipse rx="15" ry="11" fill="#ffb3c7" stroke="#0002" stroke-width="2"/><path d="M-13-5l-9-4M-14 1h-10M-12 7l-9 4" stroke="#ffb3c7" stroke-width="4.5" stroke-linecap="round"/></g>')}`},
  crab:{n:'Pinchy',kind:'Crab',price:0,rare:'claw',c:'#ff6b5a',perk:'Claw Crane: Pinchy lends a claw, so you get 1 extra drop.',bath:10,
    draw:(c,st)=>`${mirror(`<path d="M46 146L18 154M48 156L22 170M54 164L36 180" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M46 124Q22 104 30 76" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><g transform="translate(30 64) rotate(-18)"><path d="M0 12C-18 10-20-14-4-20L0-6L7-22C20-14 16 10 0 12Z" fill="${c}" stroke="#0002" stroke-width="2"/></g><path d="M86 100V82" stroke="${c}" stroke-width="7" stroke-linecap="round"/><circle cx="86" cy="78" r="12" fill="#fff" stroke="#0002" stroke-width="2"/>`)}${bodyP(c,'M100 94C150 94 170 118 168 140C166 162 140 172 100 172C60 172 34 162 32 140C30 118 50 94 100 94Z')}<ellipse cx="100" cy="150" rx="38" ry="14" fill="#fff" opacity=".25"/>${face(st,{ex:[86,114],ey:78,r:6,my:4})}`},
  sloth:{n:'Snoozle',kind:'Sloth',price:0,rare:'nap',c:'#b59a7a',perk:'Nap Timer: energy treats count you 0.5s closer.',rates:{energy:.7,full:.85},
    draw:(c,st)=>`${feet(c)}${bodyP(c)}${belly}<ellipse cx="100" cy="114" rx="40" ry="30" fill="#f3e3c8"/>${mirror('<path d="M64 106Q76 96 94 108Q88 122 72 118Z" fill="#5a4636" opacity=".85"/>')}${face(st,{r:6,ey:109,my:2})}<ellipse cx="100" cy="121" rx="6" ry="4" fill="#3d2b1f"/>${mirror(`<path d="M44 118Q30 150 66 158" stroke="${c}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M64 150l8 10M68 146l10 8" stroke="#f3e3c8" stroke-width="3.5" stroke-linecap="round"/>`)}`},
  puffer:{n:'Puffle',kind:'Fish',price:0,rare:'bubbles',c:'#ffd166',perk:'Bubble Count: bath items count your score 50 points higher.',bath:15,rates:{clean:.8},
    draw:(c,st)=>`${Array.from({length:16},(_,i)=>{const a=i/16*Math.PI*2,x=100+Math.cos(a)*60,y=118+Math.sin(a)*54,x2=100+Math.cos(a)*72,y2=118+Math.sin(a)*66,p=.12;return `<path d="M${(100+Math.cos(a-p)*58).toFixed(1)} ${(118+Math.sin(a-p)*52).toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${(100+Math.cos(a+p)*58).toFixed(1)} ${(118+Math.sin(a+p)*52).toFixed(1)}Z" fill="#ff9f1c"/>`}).join('')}<path d="M88 66Q100 42 112 66Z" fill="#ff9f1c"/>${bodyP(c,'M100 64C134 64 160 90 160 120C160 152 134 172 100 172C66 172 40 152 40 120C40 90 66 64 100 64Z')}${[[70,90],[132,92],[58,138],[142,140],[100,78]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#000" opacity=".15"/>`).join('')}<ellipse cx="100" cy="148" rx="34" ry="18" fill="#fff" opacity=".4"/>${mirror('<path d="M42 124Q22 110 24 138Q34 142 44 134Z" fill="#ff9f1c"/>')}${face(st)}<circle cx="168" cy="58" r="6" fill="none" stroke="#9fd8ff" stroke-width="2.5"/><circle cx="178" cy="40" r="4" fill="none" stroke="#9fd8ff" stroke-width="2"/>`},
  chameleon:{n:'Peekaleon',kind:'Lizard',price:0,rare:'seek',c:'#4cc9a0',perk:'Hide & Seek: treats count 3 more found.',rates:{fun:.85},
    draw:(c,st)=>`<path d="M148 156Q192 162 188 128Q184 106 166 114Q152 122 162 134Q170 140 174 130" stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round"/>${feet(c)}<path d="M66 82Q100 34 134 82Q100 66 66 82Z" fill="${c}" stroke="#0002" stroke-width="2"/>${bodyP(c)}<path d="M54 128Q100 144 146 128M60 146Q100 160 140 146" stroke="#fff" opacity=".35" stroke-width="6" fill="none"/>${mirror(`<circle cx="80" cy="106" r="17" fill="${c}" stroke="#0002" stroke-width="2"/><circle cx="80" cy="106" r="17" fill="#000" opacity=".1"/>`)}${face(st,{r:7,my:6})}`},
  golem:{n:'Pebblet',kind:'Golem',price:0,rare:'rumble',c:'#9e9e9e',perk:'Pet Rumble: +10 coins and a bonus cookie every battle.',rates:{full:.8,clean:1.2},
    draw:(c,st)=>{const B='M64 74L100 62L138 72L160 112L154 160L112 172L70 170L42 150L40 106Z';return `${[[70,166],[130,166]].map(([x,y])=>`<rect x="${x-14}" y="${y-6}" width="28" height="14" rx="4" fill="${c}"/><rect x="${x-14}" y="${y-6}" width="28" height="14" rx="4" fill="#000" opacity=".2"/>`).join('')}${bodyP(c,B)}${mirror(`<path d="M26 120L46 112L56 132L44 148L26 140Z" fill="${c}" stroke="#0002" stroke-width="2"/>${shade('M26 120L46 112L56 132L44 148L26 140Z',.15)}`)}<path d="M84 66Q90 50 100 62Q108 48 120 68Z" fill="#6cc04a"/><path d="M128 86L118 100L128 110M66 136L80 148" stroke="#0003" stroke-width="3" fill="none"/><path d="M100 142l9 9-9 9-9-9z" fill="#2ee6c5" stroke="#fff8" stroke-width="2"/>${face(st)}`}},
  moth:{n:'Lumoth',kind:'Moth',price:0,rare:'wild',c:'#c9b6ff',perk:'Wild Friends: Lumoth’s glow calms wild pets, so the heart zone is 30% wider.',rates:{energy:.85},
    draw:(c,st)=>`${mirror(`<path d="M62 110Q8 56 12 110Q14 142 58 134Z" fill="${c}" stroke="#0002" stroke-width="2"/><path d="M60 138Q20 148 28 174Q48 180 66 150Z" fill="${c}" stroke="#0002" stroke-width="2"/>${shade('M60 138Q20 148 28 174Q48 180 66 150Z',.12)}<circle cx="34" cy="106" r="10" fill="#fff59d"/><circle cx="34" cy="106" r="4.5" fill="#7e57c2"/><path d="M90 70Q78 42 62 34" stroke="#5e4b8b" stroke-width="3" fill="none"/><ellipse cx="64" cy="38" rx="7" ry="14" fill="#fff3c4" transform="rotate(-50 64 38)"/>`)}${feet(c)}${bodyP(c)}${belly}<path d="M58 148Q70 136 80 150Q90 136 100 150Q110 136 120 150Q130 136 142 148Q122 170 100 168Q78 170 58 148Z" fill="#fff" opacity=".8"/>${face(st)}`},
};
const STARTERS=['blob','cat','dog'];
const isRare=id=>!!(SPECIES[id]&&SPECIES[id].rare);

// ---- rare variants: a game-themed look for an existing species. Only found in that game. ----
// tile = pattern drawn over the pet's colour (20x20 repeat), aura = glow behind, eye = iris colour, fx = sparkles drawn on top
const twinkle=(x,y,s,c)=>`<path class="vtw" d="M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z" fill="${c}"/>`;
const two=f=>f(5,5)+f(15,15);
const VARIANTS={
  v_lucky:{n:'Lucky Kitty',sp:'cat',game:'slots',eye:'#2e9d4f',aura:'#ffd23f',say:'Clover coat, golden glow and emerald eyes',
    tile:two((x,y)=>`<g fill="#2e9d4f" opacity=".42"><circle cx="${x}" cy="${y-2}" r="2.2"/><circle cx="${x}" cy="${y+2}" r="2.2"/><circle cx="${x-2}" cy="${y}" r="2.2"/><circle cx="${x+2}" cy="${y}" r="2.2"/></g>`),
    fx:twinkle(30,60,9,'#ffd23f')+twinkle(172,84,7,'#ffd23f')+twinkle(160,30,5,'#fff')+twinkle(22,150,6,'#ffd23f')},
  v_story:{n:'Storybook Bunny',sp:'bunny',game:'word',eye:'#7e57c2',aura:'#b388ff',say:'Letter-print fur, floating letters and violet eyes',
    tile:two((x,y)=>`<text x="${x}" y="${y+3}" font-size="8" font-family="Georgia,serif" font-weight="700" text-anchor="middle" fill="#7e57c2" opacity=".4">${x<10?'a':'z'}</text>`),
    fx:[[26,70,'A',-12],[172,96,'Z',10],[160,40,'?',8]].map(([x,y,t,r])=>`<g class="vtw" transform="translate(${x} ${y}) rotate(${r})"><rect x="-10" y="-10" width="20" height="20" rx="4" fill="#fff" stroke="#7e57c2" stroke-width="2"/><text y="6" font-size="15" font-weight="700" font-family="Georgia,serif" text-anchor="middle" fill="#7e57c2">${t}</text></g>`).join('')},
  v_bone:{n:'Bonepatch Pup',sp:'dog',game:'fetch',eye:'#ff9f1c',aura:'#ffcf87',say:'Bone-print coat, a trail of paw prints and amber eyes',
    tile:two((x,y)=>`<g fill="#fff" opacity=".55" transform="rotate(-30 ${x} ${y})"><rect x="${x-3.5}" y="${y-1}" width="7" height="2" rx="1"/><circle cx="${x-3.5}" cy="${y-1.3}" r="1.5"/><circle cx="${x-3.5}" cy="${y+1.3}" r="1.5"/><circle cx="${x+3.5}" cy="${y-1.3}" r="1.5"/><circle cx="${x+3.5}" cy="${y+1.3}" r="1.5"/></g>`),
    fx:[[18,188,-20],[40,178,-10],[166,186,15],[188,174,25]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})" fill="#8d5a3b" opacity=".55"><ellipse rx="5" ry="4"/><circle cx="-5" cy="-6" r="2"/><circle cx="0" cy="-8" r="2"/><circle cx="5" cy="-6" r="2"/></g>`).join('')},
  v_plush:{n:'Plushie Cub',sp:'bear',game:'claw',eye:'#ff3d7f',aura:'#ff8fb8',say:'Stitched patchwork fur, a heart patch and button-pink eyes',
    tile:`<path d="M0 10H20M10 0V20" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 2" opacity=".5"/><rect x="11.5" y="11.5" width="7" height="7" fill="#ff8fb8" opacity=".35"/>`,
    fx:'<path d="M132 146C124 138 118 148 132 158C146 148 140 138 132 146Z" fill="#ff3d7f" stroke="#fff" stroke-width="2" stroke-dasharray="3 2"/><path d="M100 70V168" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" opacity=".55"/>'+twinkle(30,64,7,'#ff8fb8')+twinkle(174,70,6,'#fff')},
  v_starlit:{n:'Starlit Blobby',sp:'blob',game:'nap',eye:'#6cb8ff',aura:'#7c6cff',say:'A starry-night coat, a moon halo and sky-blue eyes',
    tile:two((x,y)=>`<path d="M${x} ${y-3}l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="#fff" opacity=".7"/>`)+'<rect width="20" height="20" fill="#1a1050" opacity=".25"/>',
    fx:'<path d="M168 30A16 16 0 1 0 168 62A12 12 0 1 1 168 30Z" fill="#ffe58a"/>'+twinkle(30,50,6,'#fff')+twinkle(22,120,5,'#ffe58a')+'<text class="vtw" x="150" y="96" font-size="16" font-weight="700" fill="#b3a8ff">z</text>'},
  v_bubbly:{n:'Bubbly Froggy',sp:'frog',game:'bubbles',eye:'#00bcd4',aura:'#9fd8ff',say:'Bubble-ring skin, rising bubbles and aqua eyes',
    tile:two((x,y)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="1" opacity=".75"/>`),
    fx:[[24,80,8],[34,54,5],[176,66,9],[166,36,5],[180,130,6]].map(([x,y,r])=>`<g class="vtw"><circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff55" stroke="#9fd8ff" stroke-width="2"/><circle cx="${x-r*.35}" cy="${y-r*.35}" r="${r*.25}" fill="#fff"/></g>`).join('')},
  v_mossy:{n:'Mossy Fuzzy',sp:'fuzzy',game:'seek',eye:'#8bc34a',aura:'#8bc34a',say:'Leaf-camo fur, drifting leaves and moss-green eyes',
    tile:two((x,y)=>`<path d="M${x-4} ${y+3}Q${x-3} ${y-4} ${x+4} ${y-3}Q${x+3} ${y+4} ${x-4} ${y+3}Z" fill="#2e7d32" opacity=".4"/>`),
    fx:[[26,62,-30,'#6cc04a'],[176,90,40,'#2e9d4f'],[160,34,10,'#8bc34a']].map(([x,y,r,c])=>`<path class="vtw" transform="translate(${x} ${y}) rotate(${r})" d="M-9 5Q-7-8 9-6Q7 8-9 5Z" fill="${c}"/>`).join('')},
  v_blaze:{n:'Blaze Dragonet',sp:'dragon',game:'rumble',eye:'#ff3d00',aura:'#ff6a3d',say:'Flame-striped scales, a fiery aura and ember eyes',
    tile:two((x,y)=>`<path d="M${x-4} ${y+4}Q${x-3} ${y-1} ${x} ${y-5}Q${x+1} ${y} ${x+4} ${y+4}Z" fill="#ffd23f" opacity=".45"/>`),
    fx:[[28,70,'#ffd23f'],[174,60,'#ff8a00'],[20,130,'#ff6a3d'],[184,110,'#ffd23f']].map(([x,y,c])=>`<circle class="vtw" cx="${x}" cy="${y}" r="3.5" fill="${c}"/>`).join('')},
  v_aurora:{n:'Aurora Boo',sp:'ghost',game:'wild',eye:'#2ee6c5',aura:'#2ee6c5',say:'Shimmering northern-lights body and glowing teal eyes',
    tile:'<path d="M0 6Q5 2 10 6T20 6" stroke="#2ee6c5" stroke-width="3" fill="none" opacity=".45"/><path d="M0 14Q5 10 10 14T20 14" stroke="#c77dff" stroke-width="3" fill="none" opacity=".4"/>',
    fx:twinkle(28,58,7,'#2ee6c5')+twinkle(176,74,6,'#c77dff')+twinkle(164,30,5,'#fff')+twinkle(24,140,5,'#c77dff')},
};
// name of what a pet is, e.g. "Lucky Kitty" or "Kitty"
const petKindName=p=>p.variant&&VARIANTS[p.variant]?VARIANTS[p.variant].n:SPECIES[p.species].n;
const isFound=p=>!!(p.variant||isRare(p.species));
// which game a rare pet comes from, its signature sparkle, and the treats it brings back from trips
// rare pets earn this much more Stardust from jobs and trips; the extra is kept out of the leaderboard (S.dustRare)
const RARE_WORK=1.25,RARE_TRIP=1.3;
const findGame=p=>p.variant&&VARIANTS[p.variant]?VARIANTS[p.variant].game:(SPECIES[p.species]||{}).rare||null;
const RARE_FX={slots:'🍀',word:'🔤',fetch:'🦴',claw:'🧸',nap:'⭐',bubbles:'🫧',seek:'🍃',rumble:'🔥',wild:'✨'};
const RARE_LOOT={slots:['cake','cookie'],word:['sushi','pizza'],fetch:['frisbee','ball'],claw:['plush','puzzle'],nap:['milk','boba'],bubbles:['bubble','shampoo'],seek:['cake','berry'],rumble:['burger','ramen'],wild:['spa','kite']};

// look = {species, color, hat, acc, variant}
function petSVG(look,{m=80,asleep=false}={}){
  const sp=SPECIES[look.species]||SPECIES.blob,cc=cosm(look.color),c=(cc&&cc.v)||sp.c,V=VARIANTS[look.variant];
  const top=`${ACCS[look.acc]||''}${HATS[look.hat]||''}`,shadow='<ellipse cx="100" cy="178" rx="54" ry="7" fill="#000" opacity=".15"/>';
  if(!V)return `<svg viewBox="0 0 200 200" aria-hidden="true">${shadow}${sp.draw(c,{m,asleep})}${top}</svg>`;
  // ids are shared by every copy of the same variant + colour, and those copies are identical, so reuse is safe
  const id=look.variant+'-'+c.replace(/[^a-z0-9]/gi,'');
  return `<svg viewBox="0 0 200 200" aria-hidden="true" class="vpet"><defs><pattern id="vp-${id}" patternUnits="userSpaceOnUse" width="20" height="20"><rect width="20" height="20" fill="${c}"/>${V.tile}</pattern><radialGradient id="va-${look.variant}"><stop offset=".35" stop-color="${V.aura}" stop-opacity=".55"/><stop offset="1" stop-color="${V.aura}" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="114" r="96" fill="url(#va-${look.variant})"/>${shadow}${sp.draw(`url(#vp-${id})`,{m,asleep,eye:V.eye})}${V.fx}${top}</svg>`;
}
// rare finds and wild friends sell for pocket change, so they can't be farmed for coins
const sellValue=p=>Math.max(10,Math.round((isFound(p)||p.wild?10:SPECIES[p.species].price*.5)+p.xp*.1));
