s=open('web/index.html').read()
css=s[:s.index('<div class=s id=s1>')]; help_=s[s.index("const $=i=>"):s.index("// damask")]
css=css.replace('</style>','''.sky{background:linear-gradient(#e8f1ff 8%,#7fa6ff 50%,#2a4cc0 95%);-webkit-background-clip:text;color:transparent}
.grn{background:linear-gradient(#f3ffd9 8%,#8fe08a 50%,#1f8f56 95%);-webkit-background-clip:text;color:transparent}
.vio{background:linear-gradient(#fff 8%,#e59bff 50%,#8a2be8 95%);-webkit-background-clip:text;color:transparent}
.amb{background:linear-gradient(#fff3cf 8%,#ffc14d 50%,#d9700b 95%);-webkit-background-clip:text;color:transparent}
.bad{background:#f0222f;color:#fff;border-radius:99px;font:700 84px Fr;padding:22px 40px;box-shadow:0 20px 40px #0005}
.post{left:0;width:715px;height:1565px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.cal{width:640px;height:720px;background:#fff;border-radius:26px;box-shadow:-30px 34px 50px #0005;overflow:hidden;text-align:center}
.cal i{position:absolute;left:0;right:0;top:0;height:160px;background:#c0141f;font:700 76px/160px Un;color:#fff}.cal b{position:absolute;left:0;right:0;top:150px;font:430px/1.32 An;color:#141414}
.ck{width:142px;height:142px;border:7px solid #1a1a1a;border-radius:26px;background:#fff}.ck svg{position:absolute;left:-12px;top:-26px}
#ce,#dm,#pa2,#sj{z-index:4}#per{z-index:5}</style>''')
def bg(i,c): return f'<div class=bg style="background:radial-gradient(circle at 60% 38%,{c[0]},{c[1]} 48%,{c[2]} 100%)"></div><div class=a id=ray{i} style="left:-1000px;top:-600px;width:3000px;height:3000px;background:repeating-conic-gradient(#ffffff0e 0 6deg,transparent 6deg 18deg);-webkit-mask:radial-gradient(circle,#000,transparent 60%)"></div>'
body='''
<div class=s id=s1><img class=bg src=plaster.png><div class="t gold" id=enn data-w=960 style="font:400px LG">ENNEMI</div><div class=t id=ton style="font:700 96px Sy;color:#8d1220">Ton pire</div>
<img id=ev src=evil.png><div class="a bad" id=b1>99+</div><div class="a bad" id=b2>12</div><div class="a bad" id=b3>3</div>
<div class=a id=poc style="width:1000px;height:760px"><div class=a style="inset:0;background:url(denim.png);clip-path:polygon(0 0,100% 0,97% 80%,50% 100%,3% 80%);"></div><div class=a style="left:0;right:0;top:0;height:120px;background:linear-gradient(#ffffff22,#0000 70%,#0007)"></div>
<svg class=a width=1000 height=760 fill=none stroke="#f0a63a" stroke-width=7 stroke-dasharray="26 13"><path d="M24 26H976M28 104H972M28 104L54 592L500 726L946 592L972 104M56 130L80 574L500 700L920 574L944 130"/></svg>
<div class=a id=dtp style="left:0;right:0;top:235px;text-align:center;font:800 84px/1.15 Sy;color:#ffe2ad;text-shadow:0 5px 0 #0c1a38">est dans<br>ta poche</div></div></div>
<div class=s id=s2>'''+bg(2,('#14855a','#063a2b','#010c09'))+'''<div class="t grn" id=qh data-w=970 style="font:400px LG">4 HEURES</div><div class=t id=pj style="font:190px GV;color:#fff">par jour,</div>
<div class=a id=ck style="width:1100px;height:1300px"><img class=a style="left:0;top:0" src=clock.png><svg class=a style="left:0;top:0" width=1100 height=1300><g id=hh><path d="M550 712V520" stroke="#111" stroke-width=26 stroke-linecap=round /></g><g id=mh><path d="M550 722V440" stroke="#111" stroke-width=15 stroke-linecap=round /></g><circle cx=550 cy=683 r=24 fill="#b8791f"/></svg></div></div>
<div class=s id=s3><img class=bg src=paper.png><svg class=bg id=lines viewBox="0 0 1080 1920" fill=none stroke=#111 stroke-width=2.5></svg><div class=t id=ce style="font:700 60px Un">C'EST</div><div class="t gold" id=dm data-w=900 style="font:400px LG">2 MOIS</div><div class=t id=pa2 style="font:170px GV;color:#8d1220">par an</div>
<div class="t gold" id=sj data-w=980 style="font:400px LG">60 JOURS</div><div id=pages class=a></div><div class="a cal" id=cal><i>JOUR</i><b id=cn>1</b></div><div class=t id=per style="font:230px An;color:#d3101c;border:20px solid #d3101c;border-radius:30px;padding:0 44px;line-height:1.3">PERDUS</div></div>
<div class=s id=s4>'''+bg(4,('#5a1b9a','#230a4a','#07020f'))+'''<div class="t vio" id=v0 style="font:300px LG">UN SCROLL</div><div class="t vio" id=v1 style="font:300px LG">UNE VIDÉO</div><div class="t vio" id=v2 style="font:300px LG">ENCORE UNE</div>
<div class=a id=ph style="width:900px;height:1800px"><img class=a style="left:0;top:0" src=front.png><div class=a style="left:92px;top:117px;width:715px;height:1565px;border-radius:85px;overflow:hidden"><div class=a id=feed style="left:0;top:0"></div></div><div class=a style="left:345px;top:163px;width:210px;height:55px;border-radius:30px;background:#000"></div></div><div id=hearts class=a></div></div>
<div class=s id=s5><img class=bg src=plaster.png><div class=a style="left:0;right:0;top:1130px;height:790px;perspective:900px;overflow:hidden;background:#d9d2c6"><div class=a id=brd style="left:-1000px;top:0;width:3080px;height:2400px;transform-origin:50% 0;transform:rotateX(62deg);background:conic-gradient(#2a2119 25%,#e9dcc4 0 50%,#2a2119 0 75%,#e9dcc4 0) 0 0/440px 440px"></div><div class=a style="inset:0;background:linear-gradient(#d9d2c6 0,#d9d2c600 45%)"></div></div>
<div class=t id=pct style="font:700 82px Sy;color:#0c0c0c">Pendant ce temps,</div><div class="t gold" id=la style="font:170px LG">les autres</div><div class="t gold" id=av data-w=980 style="font:300px LG">AVANCENT</div>
<img id=g0 src=pawn.png><img id=g1 src=pawn.png><img id=g2 src=pawn.png><img id=bp src=pawn.png></div>
<div class=s id=s6>'''+bg(6,('#1c3f9c','#0a1a4d','#02040f'))+'''<div class=t id=etr style="font:180px GV;color:#fff">Et tes rêves</div><div class="t sky" id=att data-w=990 style="font:300px LG">ATTENDENT</div><div class=a style="left:0;top:0;width:1080px;height:1920px;background:linear-gradient(#fff5d633,transparent 85%);clip-path:polygon(40% 0,60% 0,95% 100%,5% 100%)"></div><img id=tr src=trophy.png><div id=dust class=a></div></div>
<div class=s id=s7><img class=bg src=plaster.png><div class=t id=alo style="font:700 96px Sy;color:#8d1220">Alors</div><div class="t gold" id=pt data-w=900 style="font:360px LG">POSE TON</div><div class="t gold" id=tel data-w=990 style="font:300px LG">TÉLÉPHONE</div><div class=a id=dsh style="width:760px;height:110px;border-radius:50%;background:#1a1006"></div><img id=de src=dead.png></div>
<div class=s id=s8><img class=bg src=dark.png><svg class=bg id=grid></svg><div id=cam style="inset:0"><svg id=rope class=a width=3200 height=700 style="left:-300px;top:0"><path d="M0 330 Q800 520 1600 430 T3200 330" stroke="#ddd" stroke-width=5 fill=none /></svg></div><div class=bg style="background:radial-gradient(ellipse 760px 980px at 50% 40%,transparent 45%,#000d 100%)"></div></div>
<div class=s id=s9><img class=bg src=paper.png><div class=t id=fl2 style="font:200px GV;color:#8d1220">Fais-le</div><div class="t gold" id=tj data-w=980 style="font:400px LG">30 JOURS</div><div id=cks class=a></div></div>
<div class=s id=s10>'''+bg(10,('#c26a12','#4a2106','#0c0401'))+'''<div class="t amb" id=ctl data-w=1000 style="font:340px LG">CONTRÔLE</div><div class=t id=erl style="font:165px GV;color:#fff">Et reprends le</div><img id=li src=lion.png style="width:1080px"><div class=bg style="background:linear-gradient(transparent 72%,#0c0401 100%)"></div></div>
<div class=s id=s11><img class=bg src=plaster.png><div class=bg id=sun style="background:radial-gradient(circle at 50% 62%,#ffd98a,#ffb84266 40%,transparent 70%)"></div><div class=t id=tv style="font:800 120px Sy;color:#0c0c0c">Ta vie</div><div class="t gold" id=cm data-w=990 style="font:300px LG">COMMENCE</div><div class=t id=qe style="font:700 70px Sy;color:#0c0c0c">quand l'écran <span id=set style="color:#c0141f">s'éteint.</span></div>
<div class=a id=ph2 style="width:900px;height:1800px"><img class=a style="left:0;top:0" src=front.png><div class=a style="left:92px;top:117px;width:715px;height:1565px;border-radius:85px;overflow:hidden"><img class=a id=scr style="left:0;top:0" src=scr_evil_s.png><div class=a id=crt style="left:0;right:0;top:777px;height:10px;background:#fff;box-shadow:0 0 50px 14px #ff9a7a"></div></div></div></div>
<img id=grain src=grain.png>
'''
js='''<script>
'''+help_+r'''
let h='';for(let i=1;i<7;i++)h+=`<path d="M${i*170} 0V1920" stroke="#ffffff16" stroke-width=2 />`;for(let i=1;i<12;i++)h+=`<path d="M0 ${i*170}H1080" stroke="#ffffff16" stroke-width=2 />`;$('grid').innerHTML=h;
$('lines').innerHTML=['M250 -20Q360 420 640 1000T1100 1580','M-20 760Q500 940 1100 930','M-20 1420Q560 1180 1100 600'].map(d=>`<path pathLength=1 stroke-dasharray=1 d="${d}"/>`).join('');
const L=[['23f3','Une heure.',19.15,0,8],['1f3af','Un objectif.',20.28,0,0],['1f525','Zéro excuse.',21.56,0,-9]];
const ropeY=x=>{x+=300;const q=(a,b,c,t)=>(1-t)**2*a+2*t*(1-t)*b+t*t*c;return x<1600?q(330,520,430,x/1600):q(430,340,330,(x-1600)/1600)};
L.forEach((l,i)=>{const d=document.createElement('div');d.className='a pap';d.id='p'+i;d.innerHTML=`<img class=a id=e${i} src="e_${l[0]}_0.png" style="left:85px;top:120px;width:300px"><div class=a id=w${i} style="left:0;right:0;top:455px;font-size:${[88,78,74][i]}px">${l[1]}</div>`;$('cam').append(d);
 const p=new Image;p.src='pin.png';p.className='a';p.id='q'+i;p.style.width='150px';$('cam').append(p)});
const F=[['1f602','#ffb02e,#ff5b3a'],['1f60d','#ff4f9a,#8b2be2'],['1f92f','#22c1ff,#3a35d8'],['1f602','#28d17c,#0a7d6d']];
F.forEach((f,i)=>{$('feed').insertAdjacentHTML('beforeend',`<div class="a post" style="top:${i*1565}px;background:linear-gradient(160deg,${f[1]})"><img id=f${i} src="e_${f[0]}_0.png" style="width:470px"><div class=a style="left:46px;bottom:150px;width:380px;height:30px;border-radius:20px;background:#fffc"></div><div class=a style="left:46px;bottom:95px;width:270px;height:30px;border-radius:20px;background:#fff8"></div><div class=a style="right:36px;bottom:300px;font:92px Fr;color:#fff;text-align:center;line-height:1.5">♥<br>●<br>➤</div></div>`)});
const mk=(p,n,f)=>{for(let i=0;i<n;i++)$(p).insertAdjacentHTML('beforeend',f(i))};
mk('hearts',12,i=>`<div class="a t" id=h${i} style="font:110px Fr;color:#ff2e63">♥</div>`);
mk('dust',26,i=>`<div class=a id=d${i} style="width:12px;height:12px;border-radius:9px;background:#fff3cf"></div>`);
mk('pages',7,i=>`<div class="a cal" id=pg${i}><i>JOUR</i><b>${[4,11,19,27,36,45,54][i]}</b></div>`);
mk('cks',30,i=>`<div class="a ck" id=k${i}><svg width=180 height=170 fill=none stroke="#e2a42c" stroke-width=30 stroke-linecap=round stroke-linejoin=round><path id=kp${i} pathLength=1 stroke-dasharray=1 d="M36 92L78 134L156 34"/></svg></div>`);
const em={};[...L,...F].forEach(l=>{em[l[0]]??=[...Array(48)].map((_,i)=>{const m=new Image;m.src=`e_${l[0]}_${i}.png`;return m})});
const EM=(id,k,t)=>{const g=em[k][Math.floor(Math.max(0,t)*20)%48],e=$(id);if(e.src!=g.src)e.src=g.src};
const DS='drop-shadow(-34px 26px 22px #0006)',rn=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5;return x-Math.floor(x)};
// text entrances
const TB=(id,t,a,x,y,o={})=>{const k=eo(t,a,.38);P(id,x,y+(1-k)*(o.d??150),{...o,b:(1-k)*30,o:cl(k*1.6)*(o.o??1)})};
const TS=(id,t,a,x,y,o={})=>{const k=eo(t,a,.35);P(id,x,y,{...o,s:mix(1.3,1,k),b:(1-k)*18,o:cl(k*1.4)})};
const SH=(t,a,A)=>t<a?[0,0]:[Math.sin(t*95)*A*Math.exp(-(t-a)*9),Math.cos(t*81)*A*Math.exp(-(t-a)*9)];
window.ready=(async()=>{await document.fonts.load('20px LG');for(const f of['An','GV','Sy','Fr','Un'])await document.fonts.load('700 20px '+f);await Promise.all([...document.images,...Object.values(em).flat()].map(i=>i.decode()));
 document.querySelectorAll('.s').forEach(s=>s.style.display='block');document.querySelectorAll('[data-w]').forEach(e=>e._k=e.dataset.w/e.offsetWidth)})();
const C=[0,2.75,4.42,8.5,12.0,14.85,16.75,18.95,22.9,24.9,26.95];
window.render=t=>{let n=C.filter(c=>t>=c-1e-6).length-1;for(let i=0;i<11;i++)$('s'+(i+1)).style.display=i==n?'block':'none';
 $('grain').style.transform=`scale(1.3) translate(${(t*977%60)-30}px,${(t*1511%60)-30}px)`;
 const u=t-C[n],RY=i=>$('ray'+i).style.transform=`rotate(${u*9}deg)`;let sh=[0,0];
 if(n==0){const k=eo(t,.0,.75),z=io(t,1.0,.45);
  P('ev',560,mix(2300,mix(1130,1090,z),k)+Math.sin(t*3)*8,{s:mix(.98,.92,z),r:mix(14,-3,k)+Math.sin(t*2.2)*1.6,b:(1-k)*10,f:DS+` brightness(${1+.12*Math.sin(t*11)})`});
  TS('ton',t,.12,540,190);TB('enn',t,.52,540,430,{sy:1.02});
  const c=eo(t,.05,.8);P('b1',mix(-250,110,c),130+t*18,{r:-14+t*4,s:1.25,b:9});P('b2',mix(1300,1010,c),110+t*30,{r:16-t*5,s:1.15,b:13});P('b3',mix(1300,1010,c),900-t*24,{r:12,s:.8,b:5});
  const q=eo(t,.98,.55);P('poc',540,mix(2500,1610,q),{b:(1-q)*12,f:'drop-shadow(0 -16px 26px #0007)'});$('dtp').style.opacity=eo(t,1.22,.3);
 }
 if(n==1){RY(2);const k=eo(u,0,.6),j=Math.sin(t*60)*5;P('ck',540+j,mix(2400,1350,k),{s:.96,r:j*.35,b:(1-k)*12,f:'drop-shadow(-26px 26px 34px #000a)'});
  $('mh').setAttribute('transform',`rotate(${u*1150} 550 683)`);$('hh').setAttribute('transform',`rotate(${u*96-60} 550 683)`);
  TB('qh',t,2.93,540,400,{sy:1.05});TS('pj',t,3.52,560,700,{r:-4});}
 if(n==2){[...$('lines').children].forEach((p,i)=>p.style.strokeDashoffset=1-io(u,.05+i*.08,.8));
  const x=io(t,5.92,.3);TS('ce',t,4.48,540,130);if(x>0)$('ce').style.opacity=1-x;
  TB('dm',t,4.80,540,mix(400,250,x),{});if(x>0)$('dm').style.opacity=1-x;TS('pa2',t,5.18,540,690,{r:-4});if(x>0)$('pa2').style.opacity=1-x;
  TB('sj',t,6.12,540,390,{sy:1.05});
  sh=SH(t,7.52,26);const k=eo(u,.02,.6);P('cal',540,mix(2400,1220,k),{r:-3+Math.sin(t*2),b:(1-k)*10});
  const c=cl((t-4.75)/2.0);$('cn').textContent=Math.max(1,Math.round(60*(1-(1-c)**2)));
  for(let i=0;i<7;i++){const a=4.95+i*.24,q=cl((t-a)/.75),d=i%2?1:-1;P('pg'+i,540+d*q*950,1240-q*(60+rn(i,1)*200)+q*q*420,{r:d*q*80,o:t<a||q>=1?0:1,b:q*9,s:1-.2*q})}
  const g=eo(t,7.42,.16);P('per',540,1250,{s:mix(2.6,1.08,g),r:-14,o:t<7.42?0:cl(g*2),b:(1-g)*14});}
 if(n==3){RY(4);const k=eo(u,0,.6),T=[8.66,9.66,10.66];P('ph',540,mix(2700,1270,k),{s:.80,r:mix(10,-2,k)+Math.sin(t*1.5),b:(1-k)*12,f:'drop-shadow(-30px 26px 40px #000b)'});
  const f=T.reduce((s,a)=>s+io(t,a,.42),0),v=T.reduce((s,a)=>s+Math.sin(cl((t-a)/.42)*Math.PI),0);$('feed').style.transform=`translateY(${-f*1565}px)`;$('feed').style.filter=v>.05?`blur(${v*7}px)`:'none';
  F.forEach((l,i)=>EM('f'+i,l[0],t-[8.5,8.66,9.95,10.66][i]));
  [0,1,2].forEach(i=>{TB('v'+i,t,T[i]+.02,540,250,{sy:1.1});if(i<2){const z=eo(t,T[i+1]-.08,.2);if(z>0){P('v'+i,540,250-z*150,{o:1-z,b:z*20,sy:1.1})}}});
  for(let i=0;i<12;i++){const a=8.8+i*.24,q=cl((t-a)/1.3);P('h'+i,820+rn(i,2)*200+Math.sin(q*7+i)*30,1500-q*1000,{o:q<=0||q>=1?0:1-q,s:.6+rn(i,3)*.9,b:i%3==0?7:0})}}
 if(n==4){const k=eo(u,0,.5);TS('pct',t,12.08,540,180);TS('la',t,13.18,540,295);TB('av',t,13.88,540,570,{sy:1.25});
  [[330,1080,.40,0],[620,1090,.46,.12],[880,1110,.54,.24]].forEach(([x,y,s,d],i)=>{const st=(t-12.35-d)/.36,q=Math.max(0,Math.floor(st)),fr=st<0?0:io(st-q,0,.6),m=Math.min(q+fr,6);P('g'+i,mix(-300,x,k)+m*46-90,y-m*(8)-Math.abs(Math.sin(fr*Math.PI))*34*(q<6),{s:s*(1-m*.012),b:(1-k)*10,f:'drop-shadow(-14px 12px 12px #0007)'})});
  P('bp',270,mix(2500,1480,eo(u,.08,.6)),{s:.80,f:'grayscale(1) brightness(.42) contrast(1.25) drop-shadow(-24px 18px 20px #0008)'})}
 if(n==5){RY(6);const k=eo(u,0,.6);TS('etr',t,15.05,540,250,{r:-4});TB('att',t,15.66,540,500,{sy:1.25});P('tr',540,mix(2500,1290,k)+Math.sin(t*2)*6,{s:.95+.03*u,b:(1-k)*12,f:'drop-shadow(-24px 26px 34px #000a)'});
  for(let i=0;i<26;i++)P('d'+i,120+rn(i,1)*840+Math.sin(t+i)*30,300+((rn(i,2)*1500+t*60)%1500),{o:.25+.5*rn(i,3),b:rn(i,4)*5+.4,s:.5+rn(i,5)*1.2})}
 if(n==6){sh=SH(t,17.70,30);TS('alo',t,16.95,540,170);TB('pt',t,17.25,540,390);TB('tel',t,17.62,540,720,{sy:1.12});
  const q=cl((t-16.95)/.75),y=mix(-900,1405,q*q),im=t-17.70,bo=im>0?Math.abs(Math.sin(im*9))*70*Math.exp(-im*6):0;P('de',540,y-bo,{s:.82,r:mix(-75,-9,q)+(im>0?Math.sin(im*16)*5*Math.exp(-im*6):0),b:(q<1?q*6:0),f:DS});P('dsh',520,1810,{o:.5*q*q,b:20,s:mix(.4,1,q)})}
 if(n==7){const X=[540,1160,1780],m1=io(t,19.92,.42),m2=io(t,21.17,.42),cx=mix(mix(540,1160,m1),1780,m2),zoom=1.5+.02*u;
  $('cam').style.transformOrigin='540px 700px';$('cam').style.transform=`scale(${zoom}) translate(${540-cx}px,90px)`;const v=(Math.sin(m1*Math.PI)+Math.sin(m2*Math.PI))*5;$('cam').style.filter=v>.3?`blur(${v}px)`:'none';$('grid').style.transform=`translateX(${-(cx-540)*.12}px)`;
  L.forEach((l,i)=>{const y=ropeY(X[i]),sw=l[4]+Math.sin(t*2.6+i*2)*1.6+(m1>0&&m1<1||m2>0&&m2<1?Math.sin(t*14)*1.5:0),p=$('p'+i);p.style.left=X[i]-235+'px';p.style.top=y-20+'px';p.style.transformOrigin='235px 0';p.style.transform=`rotate(${sw}deg)`;
   const q=$('q'+i);q.style.left=X[i]-75+'px';q.style.top=y-255+'px';q.style.transformOrigin='75px 255px';q.style.transform=`rotate(${sw+2}deg)`;q.style.filter='drop-shadow(-8px 10px 8px #0008)';
   $('e'+i).style.transform=`scale(${t<l[2]-.08?0:Math.max(0,bk(t,l[2]-.08,.3))})`;EM('e'+i,l[0],t-l[2]);
   const w=$('w'+i),a=eo(t,l[2]+.02,.35);w.style.opacity=a;w.style.filter=a<.98?`blur(${(1-a)*20}px)`:'none';w.style.transform=`translateX(${(1-a)*-70}px)`})}
 if(n==8){TS('fl2',t,23.05,540,200,{r:-4});TB('tj',t,23.40,540,480,{sy:1.02});
  for(let i=0;i<30;i++){const c=i%5,r=Math.floor(i/5),a=eo(u,.02+(c+r)*.022,.4);P('k'+i,540+(c-2)*182,880+r*178,{s:a,o:a});$('kp'+i).style.strokeDashoffset=1-io(t,23.2+i*.045,.18);$('kp'+i).style.opacity=t>23.2+i*.045?1:0}}
 if(n==9){RY(10);const k=eo(u,0,.65);P('li',540,mix(2500,1400,k),{s:1.08+.035*u,b:(1-k)*12,f:'drop-shadow(-20px 20px 40px #000a)'});TS('erl',t,25.08,540,165,{r:-4});TB('ctl',t,25.62,540,500,{sy:1.25})}
 if(n==10){const k=eo(u,0,.65),o=28.44,q=cl((t-o)/.16),z=cl((t-o-.16)/.14);TS('tv',t,27.12,540,190);TB('cm',t,27.42,540,430,{sy:1.25});TS('qe',t,27.88,540,670);$('set').style.opacity=t>28.36?1:0;
  P('ph2',540,mix(2700,1370,k),{s:.62,r:mix(10,-3,k)+Math.sin(t*2)*1.2*(1-q),b:(1-k)*12,f:DS});$('scr').style.transform=`scaleY(${1-q*.995})`;$('scr').style.opacity=q<1?1:0;$('scr').style.filter=`brightness(${1.1+q*2+.15*Math.sin(t*13)})`;
  $('crt').style.opacity=q>.6&&z<1?1:0;$('crt').style.transform=`scaleX(${1-z})`;const s=eo(t,o+.2,.9);$('sun').style.opacity=s;$('sun').style.transform=`scale(${mix(.3,1.3,s)})`}
 $('s'+(n+1)).style.transform=`translate(${sh[0]}px,${sh[1]}px) scale(${Math.abs(sh[0])+Math.abs(sh[1])>.3?1.03:1})`;
}
</script>
'''
open('web2/index.html','w').write(css+body+js)
