const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [dir,out,list]=[process.argv[2],process.argv[3],process.argv[4]];const FPS=30;
const b=await chromium.launch({args:['--allow-file-access-from-files']});
let fr=list.startsWith('n')?[...Array(+list.slice(1)).keys()]:list.split(',').map(x=>Math.round(x*FPS));const N=4;
await Promise.all([...Array(N).keys()].map(async w=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+dir+'/index.html');await p.evaluate(()=>window.ready);
for(let i=w;i<fr.length;i+=N){await p.evaluate(t=>{render(t);return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},fr[i]/FPS);await p.screenshot({path:`${out}/${String(fr[i]).padStart(5,'0')}.jpg`,type:'jpeg',quality:96})}}));await b.close()})()
