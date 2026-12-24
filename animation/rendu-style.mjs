import http from 'http';import fs from 'fs';import path from 'path';import {createRequire} from 'module';
const {chromium}=createRequire('/')('playwright');const root=import.meta.dirname,out=process.argv[2];
const T={'.html':'text/html','.js':'text/javascript'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
for(const s of ['fiche','rue','calin']){const p=await b.newPage({viewport:s==='fiche'?{width:1920,height:1080}:{width:1080,height:1920}});p.on('pageerror',e=>console.log(s,e.message));p.on('console',m=>m.type()==='error'&&console.log(s,m.text()));
await p.goto(`http://localhost:${srv.address().port}/src/style.html?s=${s}`);await p.waitForFunction(()=>document.title==='ok',null,{timeout:100000}).catch(e=>console.log(s,'timeout'));await p.screenshot({path:`${out}/style-${s}.png`,timeout:90000});await p.close()}
await b.close();srv.close();
