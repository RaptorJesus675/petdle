// Joins the src/ scripts, badge code and precomputed odds into src/template.html -> index.html
const fs=require('fs'),p=require('path'),r=f=>fs.readFileSync(p.join(__dirname,'..',f),'utf8');
// load order matters: core first, games register themselves, main starts the app last
const ORDER=['src/core.js','src/species.js','src/pet.js','src/shop.js','src/work.js','src/idle.js','src/stable.js','src/bond.js','src/games/slots.js','src/games/word.js','src/games/fetch.js','src/games/claw.js','src/games/nap.js','src/games/bubbles.js','src/games/seek.js','src/games/battle.js','src/games/wild.js','src/cloud.js','src/main.js'];
// badges.js is also used by Node (stats.js); wrap it so its helpers stay private
const badges='const BADGES=(()=>{\n'+r('src/badges.js').replace('module.exports={B};','return B;')+'\n})();';
const app=[badges,...ORDER.map(f=>`// ===== ${f} =====\n`+r(f))].join('\n')
  .replace('/*COUNTS*/[]',()=>r('build/counts.json'))
  .replace('/*CDF*/[]',()=>r('build/cdf.json'));
const html=r('src/template.html').replace('/*APP*/',()=>app);
fs.writeFileSync(p.join(__dirname,'..','index.html'),html);console.log('Built index.html');
