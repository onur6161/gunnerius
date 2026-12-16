// Kullanım: npm run pdf -- sunumlar/ornek-brifing   (sunum -> PDF)
//           npm run pdf -- brifing/ornek-brifing.html --a4   (brifing -> A4 PDF)
import {chromium} from 'playwright';import http from 'node:http';import fs from 'node:fs';import path from 'node:path';
const [,, hedef='sunumlar/ornek-brifing', ...bay]=process.argv;
const kok=path.resolve(import.meta.dirname,'..');
const a4=bay.includes('--a4')||hedef.endsWith('.html');
const sunucu=http.createServer((q,s)=>{let f=path.join(kok,decodeURIComponent(q.url.split('?')[0]));
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
  if(!fs.existsSync(f)){s.writeHead(404).end();return;}
  const t={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png'}[path.extname(f)]||'application/octet-stream';
  s.writeHead(200,{'Content-Type':t});fs.createReadStream(f).pipe(s);}).listen(0);
await new Promise(r=>sunucu.once('listening',r));
const port=sunucu.address().port;
const b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}:{});const p=await b.newPage();
const url=`http://localhost:${port}/${hedef.replace(/\/?$/,a4?"":"/")}${a4?'':'?print-pdf'}`;
await p.goto(url,{waitUntil:'networkidle'});await p.waitForTimeout(1200);
const cikti=path.join(kok,'cikti',path.basename(hedef,'.html')+(a4?'':'-sunum')+'.pdf');
if(a4)await p.pdf({path:cikti,format:'A4',printBackground:true,preferCSSPageSize:true});
else await p.pdf({path:cikti,width:'1280px',height:'720px',printBackground:true,preferCSSPageSize:true});
console.log('Oluşturuldu:',cikti);await b.close();sunucu.close();
