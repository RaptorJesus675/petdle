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
function face({m,asleep},o={}){
  const [x1,x2]=o.ex||[80,120],y=o.ey||108,r=o.r||8;
  const eyes=o.noEyes?'':asleep?`<path d="M${x1-8} ${y+2}Q${x1} ${y+8} ${x1+8} ${y+2}M${x2-8} ${y+2}Q${x2} ${y+8} ${x2+8} ${y+2}" stroke="#1d1631" stroke-width="4" fill="none" stroke-linecap="round"/>`
    :`<g class="eyes"><circle cx="${x1}" cy="${y}" r="${r}" fill="#1d1631"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#1d1631"/><circle cx="${x1+3}" cy="${y-3}" r="${r*.38}" fill="#fff"/><circle cx="${x2+3}" cy="${y-3}" r="${r*.38}" fill="#fff"/></g>`;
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
    draw:(c,st)=>`${mirror(`<path d="M84 72L72 38" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="72" cy="36" r="7" fill="#ffd23f"/>`)}${feet(c)}${bodyP(c)}${belly}${st.asleep?'<path d="M84 106Q100 118 116 106" stroke="#1d1631" stroke-width="4" fill="none" stroke-linecap="round"/>':'<g class="eyes"><circle cx="100" cy="104" r="23" fill="#fff" stroke="#0002" stroke-width="2"/><circle cx="100" cy="106" r="13" fill="#2f80ff"/><circle cx="100" cy="106" r="7" fill="#1d1631"/><circle cx="105" cy="100" r="4" fill="#fff"/></g>'}${face(st,{noEyes:1,my:6})}`},
  ghost:{n:'Boo',kind:'Ghost',price:260,c:'#eef0ff',perk:'Barely eats and never poops.',rates:{full:.6,poop:0},
    draw:(c,st)=>`${bodyP(c,'M100 60C142 60 160 92 160 124V172L146 160L132 172L116 160L100 172L84 160L68 172L54 160L40 172V124C40 92 58 60 100 60Z')}${face(st)}${mirror('<path d="M42 128Q26 132 30 116" stroke="#0002" stroke-width="3" fill="none"/>')}`},
  dragon:{n:'Dragonet',kind:'Dragon',price:400,c:'#ff7043',perk:'Grows fast: earns 50% more XP. Always hungry.',rates:{full:1.5},xp:1.5,
    draw:(c,st)=>`${mirror(`<path d="M50 112L12 74L22 110L4 118L44 134Z" fill="${c}"/>${shade('M50 112L12 74L22 110L4 118L44 134Z',.25)}`)}<path d="M150 154Q184 160 186 132" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M186 120L194 136L180 136Z" fill="${c}"/>${mirror('<path d="M78 76Q70 52 84 42Q80 60 90 72Z" fill="#ffe9a8" stroke="#0002" stroke-width="1.5"/>')}${feet(c)}${bodyP(c)}<path d="M76 134H124M80 146H120M86 157H114" stroke="#ffd23f" stroke-width="5" stroke-linecap="round" opacity=".6"/>${face(st)}<circle cx="95" cy="120" r="2" fill="#1d1631"/><circle cx="105" cy="120" r="2" fill="#1d1631"/>`},
  idol:{n:'Idol',kind:'Anime',price:500,c:'#ff8fb8',perk:'A cheerful anime-style pal. Loves to play, so fun drops a bit faster.',rates:{fun:1.2},
    draw:(c,st)=>{const skin='#ffe3d1';
      const eyes=st.asleep?'<path d="M74 114Q84 120 94 114M106 114Q116 120 126 114" stroke="#1d1631" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
        :`<g class="eyes">${[84,116].map(x=>`<ellipse cx="${x}" cy="112" rx="8" ry="11" fill="#1d1631"/><ellipse cx="${x}" cy="114" rx="6" ry="8" fill="#9b5cff"/><circle cx="${x-2}" cy="108" r="3.2" fill="#fff"/><circle cx="${x+3}" cy="118" r="1.6" fill="#fff"/>`).join('')}<path d="M73 101Q84 95 95 101M105 101Q116 95 127 101" stroke="#1d1631" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
      const mp=st.asleep?'M97 134Q100 136 103 134':st.m>70?'M93 132Q100 140 107 132':st.m>45?'M95 134Q100 137 105 134':st.m>22?'M95 135H105':'M94 138Q100 132 106 138';
      return `<path d="M100 44C148 44 164 84 162 122C160 152 154 170 150 178H50C46 170 40 152 38 122C36 84 52 44 100 44Z" fill="${c}"/>
<path d="M54 178C56 160 76 150 100 150C124 150 144 160 146 178Z" fill="#2b2250"/><path d="M88 150L100 166L112 150Z" fill="#fff"/><path d="M95 158L100 165L105 158L100 154Z" fill="#ff3d7f"/>
<rect x="92" y="136" width="16" height="18" fill="${skin}"/><ellipse cx="100" cy="110" rx="36" ry="38" fill="${skin}"/>
<path d="M62 106C58 70 78 54 100 54C122 54 142 70 138 106C132 92 124 84 116 80L110 94L102 78L92 94L86 80C76 84 66 94 62 106Z" fill="${c}"/>
<ellipse cx="74" cy="126" rx="7" ry="4" fill="#ff3d7f" opacity=".3"/><ellipse cx="126" cy="126" rx="7" ry="4" fill="#ff3d7f" opacity=".3"/>${eyes}<path d="${mp}" stroke="#1d1631" stroke-width="3" fill="none" stroke-linecap="round"/>`}},
};
const STARTERS=['blob','cat','dog'];

// look = {species, color, hat, acc}
function petSVG(look,{m=80,asleep=false}={}){
  const sp=SPECIES[look.species]||SPECIES.blob,cc=cosm(look.color),c=(cc&&cc.v)||sp.c;
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="178" rx="54" ry="7" fill="#000" opacity=".15"/>${sp.draw(c,{m,asleep})}${ACCS[look.acc]||''}${HATS[look.hat]||''}</svg>`;
}
const sellValue=p=>Math.max(10,Math.round(SPECIES[p.species].price*.5+p.xp*.1));
