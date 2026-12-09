// ---------- game: Snackword (daily five-letter word) -> food ----------
const WORDS=[...new Set(`about above abuse actor acute admit adopt adult after again agent agree ahead alarm album alert alien align alike alive allow alone along alter amber amend among ample angel anger angle angry ankle apart apple apply apron arena argue arise armor aroma arrow aside asset atlas audio audit avoid awake award aware awful
bacon badge badly bagel baker balmy banjo basic basil basin batch beach beard beast began begin being belly below bench berry bingo birth black blade blame bland blank blast blaze bleak blend bless blimp blind blink bliss block blond blood bloom blown blues bluff blunt blurt blush board boast bonus boost booth boots bored bossy bound boxer brain brake brand brass brave bread break breed brick bride brief bring brink brisk broad broke brook broom broth brown brush buddy budge build built bulky bunch bunny burst buyer
cabin cable cacao cadet camel candy canoe cargo carry carve catch cause cedar chain chair chalk champ chant chaos charm chart chase cheap cheat check cheek cheer chess chest chick chief child chill chimp china chirp choir chord chose chunk cider cigar cinch civic civil claim clamp clash clasp class clean clear clerk click cliff climb cling cloak clock clone close cloth cloud clown coach coast cobra cocoa colon color comet comic coral couch cough could count court cover crack craft crane crash crate crawl crazy cream creek crept crest crisp croak crowd crown crumb crush crust cubic curly curry curve cycle
daily dairy daisy dance dandy dealt death debut decal decay decor delay delta demon dense depth derby devil diary digit diner dirty disco ditch diver dizzy dodge doing donor donut doubt dough dozen draft drain drama drank drawn dread dream dress dried drift drill drink drive drone drool droop drove drown drums dryer dusty dwarf
eager eagle early earth easel eaten ebony eight elbow elder elect elite elves email ember empty enemy enjoy enter entry equal equip erase error erupt essay event every exact exile exist extra
fable facet faint fairy faith false fancy fatal fault feast fence ferry fetch fever fiber field fiery fifth fifty fight final first fishy flair flake flame flank flare flash flask fleet flesh flick fling flint float flock flood floor flora flour fluff fluid fluke flung flush flute focal focus foggy folks force forge forth forty forum found frame frank fraud freak fresh fried frill frisk frock frost frown froze fruit fudge fully funky funny furry fuzzy
gamer gauge gecko genie genre ghost giant giddy given giver glade gland glare glass gleam glide glint globe gloom glory gloss glove glued gnome goose gourd grace grade grain grand grant grape graph grasp grass grave gravy great greed green greet grief grill grime grind grins gripe groan groom gross group grove growl grown gruff grunt guard guava guess guest guide guild guilt guppy gusty
habit hairy handy happy hardy harsh haste hasty hatch haunt haven heart heavy hedge hefty hello hence heron hippo hobby hoist holly honey honor horde horse hotel hound house hover human humid humor hurry husky hyena
icing ideal idiom igloo image imply inbox index inner input irony issue itchy ivory jazzy jelly jewel jiffy joint joker jolly judge juice juicy jumbo jumpy kayak kebab khaki kiosk kitty knack knead kneel knife knock knoll known koala
label lance large laser latch later laugh layer leafy leapt learn lease least leave ledge lemon lemur level lever light lilac limit linen liner lingo lions lived liver llama lobby local lodge lofty logic loopy loose lotus lover lower loyal lucky lumpy lunar lunch lunge lyric
macaw magic major maker mango manor maple march marry marsh match mayor medal media melon mercy merit merry messy metal meter midst might mimic mince minor minty minus mirth misty mixer model moist molar money month moody moose moral mossy motel motor motto mound mount mourn mouse mouth movie muddy mummy munch mural music musty
naive nanny nasty naval nerdy nerve never newer niche niece night ninja noble noise noisy north notch noted novel nudge nurse nutty nylon
oasis ocean offer often olive omega onion onset opera orbit order organ other otter ought ounce outer owner oxide ozone
paddy paint panda panel panic pansy pants paper party pasta paste patch pause peace peach pearl pecan pedal penny perch peril perky pesky petal phase phone photo piano picky piece piggy pilot pinch pinky pixel pizza place plaid plain plane plank plant plate plaza plead pleat pluck plumb plume plump plush poach point poise poker polar polka pooch poppy porch posse pouch pound power prank prawn press price pride prime print prior prism prize probe prone proof proud prove prowl prune puffy pulse punch pupil puppy purse pushy
quack quail quake qualm query quest queue quick quiet quilt quirk quite quota quote
rabid radar radio rainy raise rally ranch range rapid raven razor reach react ready realm rebel recap refer reign relax relay relic remix renew repay reply rerun resin retro rhino rhyme rider ridge rifle right rigid rinse ripen risen risky rival river roast robin robot rocky rodeo rogue roomy roost rough round route rowdy royal rugby ruler rumba rumor rusty
sadly saint salad salon salsa salty sandy sassy satin sauce saucy sauna savor scale scalp scaly scarf scare scary scene scent scone scoop scoot scope score scout scrap scrub seize sense serve setup seven shade shady shaft shake shaky shall shame shape share shark sharp shave shawl sheep sheet shelf shell shift shine shiny shirt shock shore short shout shove shown showy shrub shrug sight silky silly since siren skate skill skirt skull skunk slate sleek sleep sleet slept slice slide slime slimy sling sloth slurp smack small smart smash smear smell smile smirk smoke snack snail snake snare sneak sniff snore snowy soapy sober solar solid solve sonic sorry sound south space spade spare spark spawn speak spear speed spell spend spice spicy spike spill spine spoke spoon sport spray spree sprig squad squid stack staff stage stain stair stake stale stalk stamp stand stare stark start stash state steak steam steel steep steer stern stick stiff still sting stink stock stomp stone stony stood stool stoop store stork storm story stout stove strap straw stray strip stuck study stuff stump stung stunt style sugar suite sunny super surge swamp swans swarm swear sweat sweep sweet swell swept swift swing swirl sword syrup
table tabby tacky taffy taken tally talon tango tangy taper tardy taste tasty taunt teach teary teddy teeth tempo tense tenth thank theme there thick thief thing think third thorn those three threw throw thumb thump tiara tidal tiger tight timer tipsy tired title toast today token tonic tooth topaz topic torch total totem touch tough towel tower toxic track trade trail train trait tramp trash tread treat trend trial tribe trick tried troll troop trout truck truly trunk trust truth tulip tummy tuner tunic turbo tutor twang tweak tweet twice twirl twist
udder ultra uncle under unfit unify union unite unity untie until upper upset urban usage usher usual utter vague valid value valve vapor vault vegan venom venue verse video vigor vinyl viola viper viral virus visit visor vital vivid vocal voice voter vowel
wacky wafer wagon waist waltz waste watch water waver weary weave wedge weird whale wheat wheel where which while whiff whirl whisk white whole whose widen width wield windy wiser witch witty woken woman world worry worse worst worth would wound woven wrath wreck wrist write wrong wrote yacht yearn yeast yield young yours youth yummy zebra zesty zippy`.split(/\s+/))].filter(w=>/^[a-z]{5}$/.test(w));
const WSET=new Set(WORDS);
// fixed shuffle so the daily order isn't alphabetical; same for everyone
const WORD_ORDER=(()=>{const a=WORDS.slice(),r=rng(20261208);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a})();
const wordOf=k=>WORD_ORDER[((dayNum(k)%WORD_ORDER.length)+WORD_ORDER.length)%WORD_ORDER.length];
function judge(g,a){const r=Array(5).fill('a'),left={};
  for(let i=0;i<5;i++){if(g[i]===a[i])r[i]='c';else left[a[i]]=(left[a[i]]||0)+1}
  for(let i=0;i<5;i++)if(r[i]!=='c'&&left[g[i]]){r[i]='p';left[g[i]]--}
  return r}
const WORD_RW=[null,{sushi:2,cake:1},{sushi:1,cake:1},{pizza:2,cake:1},{pizza:1,rice:1},{rice:2},{apple:2}];
function wordReward(won,n){
  const rw={coins:10,xp:won?30:20,items:won?WORD_RW[n]:{berry:2}};
  if(won&&n<=3&&!S.owned.h_grad)rw.cosm=['h_grad'];
  return rareRoll(rw,'word',won&&n<=3);
}

GAMES.push({id:'word',name:'Snackword',icon:'🔤',blurb:'Guess the five-letter word in six tries.',reward:'Food',great:'solving in 3 or fewer',
  status(k){const d=gs('word').days[k];return d&&d.done?{done:1,line:d.won?`Solved in ${d.g.length}/6`:'Missed it'}:null},
  mount:mountWord});

function mountWord(el){
  const G=gs('word'),k=dkey(),ans=wordOf(k);
  const st=G.days[k]||{g:[]};
  let cur='',busy=false;
  el.innerHTML=`<section class="wgame"><p class="gintro">Guess today’s word in six tries. <span class="lg c">In place</span> <span class="lg p">Wrong spot</span> <span class="lg a">Not in word</span></p>
  <div class="wgrid" id="wg" aria-live="polite"></div><p class="wmsg" id="wmsg" role="status"></p><p class="whint" id="wHint"></p><div class="kb" id="kb"></div><div id="wEnd"></div></section>`;
  const rows=['qwertyuiop','asdfghjkl','⏎zxcvbnm⌫'];
  function keyState(){const m={};const rank={c:3,p:2,a:1};st.g.forEach(g=>judge(g,ans).forEach((r,i)=>{if((rank[r]||0)>(rank[m[g[i]]]||0))m[g[i]]=r}));return m}
  function draw(flipRow=-1){
    $('wg').innerHTML=Array.from({length:6},(_,r)=>{
      const g=st.g[r],res=g?judge(g,ans):null,txt=g||(r===st.g.length?cur:'');
      return `<div class="wrow" id="wr${r}">${Array.from({length:5},(_,i)=>`<div class="wt ${res?res[i]:''} ${txt[i]?'f':''} ${r===flipRow?'flip':''}" style="animation-delay:${i*.18}s">${txt[i]||''}</div>`).join('')}</div>`}).join('');
    const ks=keyState();
    // Hoot (owl): after the 3rd miss, name the first letter of the word you haven't found yet
    const hl=!st.done&&st.g.length>=3&&hasSpecies('owl')?[...ans].find(c=>!ks[c]):null;
    $('wHint').textContent=hl?`🦉 Hoot hoots: the word has the letter “${hl.toUpperCase()}” in it.`:'';
    $('kb').innerHTML=rows.map(r=>`<div class="kr">${[...r].map(c=>`<button class="key ${ks[c]||''} ${c==='⏎'||c==='⌫'?'wide':''}" data-key="${c}" aria-label="${c==='⏎'?'Enter':c==='⌫'?'Delete':c}">${c==='⏎'?'Enter':c}</button>`).join('')}</div>`).join('');
  }
  const msg=(t,ms=1600)=>{$('wmsg').textContent=t;if(ms)setTimeout(()=>{if($('wmsg')&&$('wmsg').textContent===t)$('wmsg').textContent=''},ms)};
  const shake=()=>{const r=$('wr'+st.g.length);if(r){r.classList.remove('shake');void r.offsetWidth;r.classList.add('shake')}tone(140,.15,'sawtooth',.05)};
  function end(fresh){
    const won=st.g[st.g.length-1]===ans;
    if(fresh){st.done=1;st.won=won;st.rw=wordReward(won,st.g.length);G.days[k]=st;grant(st.rw);gameFinished();
      if(won){chord([523,659,784,1047]);confetti(100,'#2ee6c5')}else tone(160,.5,'sawtooth',.05)}
    const sq={c:'🟩',p:'🟧',a:'⬛'};
    $('wEnd').innerHTML=`<div class="res show"><div class="tier"><h2>${st.won?['','Genius!','Brilliant!','Great!','Nice!','Phew!','Just made it!'][st.g.length]:'So close'}</h2></div>
      <p class="pct">${st.won?`Solved in ${st.g.length}/6.`:'The word was'} <b class="ans">${ans.toUpperCase()}</b></p>${rewardCard(st.rw)}
      <div class="acts"><button class="btn" id="wShare">Copy result</button></div><p class="note">Next word in ${untilMidnight()}.</p></div>`;
    $('wShare').onclick=()=>copyText(`Petdle · Snackword · ${fmtDay(k)}\n${st.won?st.g.length:'X'}/6\n${st.g.map(g=>judge(g,ans).map(r=>sq[r]).join('')).join('\n')}`,$('wShare'));
  }
  async function press(c){
    if(st.done||busy)return;
    if(c==='⌫'||c==='Backspace'){cur=cur.slice(0,-1);draw();return}
    if(c==='⏎'||c==='Enter'){
      if(cur.length<5){msg('Not enough letters');shake();return}
      if(!WSET.has(cur)){msg('Not in the word list');shake();return}
      st.g.push(cur);cur='';G.days[k]=st;save();busy=true;draw(st.g.length-1);
      judge(st.g[st.g.length-1],ans).forEach((r,i)=>tone(r==='c'?784:r==='p'?587:330,.1,'triangle',.06,i*.18));
      await sleep(1100);busy=false;
      if(st.g[st.g.length-1]===ans||st.g.length===6){draw();end(true)}else draw();
      return}
    if(/^[a-z]$/i.test(c)&&cur.length<5){cur+=c.toLowerCase();draw();tone(500,.03,'square',.02)}
  }
  $('kb').onclick=e=>{const b=e.target.closest('[data-key]');if(b)press(b.dataset.key)};
  const onKey=e=>{if(e.ctrlKey||e.metaKey||e.altKey||(e.target.closest&&e.target.closest('input,textarea')))return;if(e.key==='Enter'||e.key==='Backspace'||/^[a-z]$/i.test(e.key)){e.preventDefault();press(e.key)}};
  document.addEventListener('keydown',onKey);
  draw();if(st.done)end(false);
  return ()=>document.removeEventListener('keydown',onKey);
}
