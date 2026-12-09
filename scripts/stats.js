const {B}=require('../src/badges.js');
const N=1e6,c=new Array(B.length).fill(0),hits=[];
// sanity: unique ids
const ids=B.map(b=>b[0]),dup=ids.filter((x,i)=>ids.indexOf(x)!==i);if(dup.length)throw new Error('Duplicate badge ids: '+dup);
let zero=0,minHits=99;
for(let n=0;n<N;n++){const s=String(n).padStart(6,'0');const h=[];B.forEach((b,i)=>{if(b[3](n,s)){c[i]++;h.push(i)}});hits.push(h);if(!h.length)zero++;minHits=Math.min(minHits,h.length)}
const never=B.filter((b,i)=>!c[i]).map(b=>b[0]);if(never.length)throw new Error('Badges no number can earn: '+never);
if(zero)throw new Error(`${zero} numbers earn no badge at all. Every roll must earn at least one.`);
const ep=c.map(x=>Math.max(1,Math.round(10*Math.log2(N/x))));
const tot=hits.map(h=>h.reduce((a,i)=>a+ep[i],0));
const sorted=Float64Array.from(tot).sort();
const q=p=>sorted[Math.min(N-1,Math.floor(p*N))];
console.log(`${B.length} badges · every number earns at least ${minHits}`);
console.log('points by percentile',[.1,.25,.5,.75,.9,.97,.995,.9995].map(p=>`${p*100}%:${q(p)}`).join(' '),'max',sorted[N-1]);
// cumulative: fraction of rolls with total <= x, for unique values
const m=new Map();for(const t of tot)m.set(t,(m.get(t)||0)+1);
const keys=[...m.keys()].sort((a,b)=>a-b);let acc=0;const cdf=keys.map(k=>{acc+=m.get(k);return [k,acc]});
require('fs').writeFileSync('build/cdf.json',JSON.stringify(cdf));
require('fs').writeFileSync('build/counts.json',JSON.stringify(B.map((b,i)=>[b[0],c[i],ep[i]])));
