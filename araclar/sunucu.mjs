// Basit yerel sunucu: npm run sunum  ->  http://localhost:8080/sunumlar/ornek-brifing/
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const kok=path.resolve(import.meta.dirname,'..');
const tur={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
http.createServer((q,s)=>{
  let f=path.join(kok,decodeURIComponent(q.url.split('?')[0]));
  if(!f.startsWith(kok)){s.writeHead(403).end();return;}
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
  if(!fs.existsSync(f)){s.writeHead(404).end('yok');return;}
  s.writeHead(200,{'Content-Type':tur[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s);
}).listen(8080,()=>console.log('http://localhost:8080/sunumlar/ornek-brifing/'));
