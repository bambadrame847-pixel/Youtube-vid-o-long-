// node rendu-film.mjs <dossier> <début> <fin> [ouvriers] | ou : <dossier> liste 12,40,...
import http from 'http';import fs from 'fs';import path from 'path';import {createRequire} from 'module';
const {chromium}=createRequire('/')('playwright');const root=import.meta.dirname,[out,a,b,w]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const T={'.html':'text/html','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const list=a==='liste'?b.split(',').map(Number):Array.from({length:b-a},(_,i)=>+a+i),N=+(w||1),size=Math.ceil(list.length/N);
await Promise.all(Array.from({length:N},async(_,k)=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await br.newPage();p.on('pageerror',e=>console.log(e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));
await p.goto(`http://localhost:${srv.address().port}/src/film.html`);await p.waitForFunction(()=>window.ready,null,{timeout:60000});p.setDefaultTimeout(0);
for(const n of list.slice(k*size,(k+1)*size)){const d=await p.evaluate(n=>window.frame(n),n);fs.writeFileSync(`${out}/${String(n).padStart(5,'0')}.jpg`,Buffer.from(d,'base64'))}await br.close()}));srv.close();
