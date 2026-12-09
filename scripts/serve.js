// Tiny static server for local play: node scripts/serve.js [port]
const http=require('http'),fs=require('fs'),p=require('path');
const root=p.join(__dirname,'..'),port=+process.argv[2]||5173;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  let f=p.normalize(p.join(root,decodeURIComponent(req.url.split('?')[0])));
  if(!f.startsWith(root)){res.writeHead(403).end();return}
  if(f.endsWith(p.sep))f=p.join(f,'index.html');
  fs.readFile(f,(e,b)=>{if(e){res.writeHead(404).end('Not found');return}res.writeHead(200,{'Content-Type':types[p.extname(f)]||'application/octet-stream','Cache-Control':'no-store'}).end(b)});
}).listen(port,()=>console.log(`Petdle on http://localhost:${port}`));
