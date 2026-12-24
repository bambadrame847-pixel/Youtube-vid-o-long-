s=open('web2/index.html').read()
css=s[:s.index('<div class=s id=s1>')].replace('</style>','''.ice{background:linear-gradient(#fff 8%,#b9e6ff 50%,#4c9ff0 95%);-webkit-background-clip:text;color:transparent}
.fir{background:linear-gradient(#fff0b8 8%,#ff9a2e 50%,#e2260c 95%);-webkit-background-clip:text;color:transparent}
.plate{width:940px;height:250px;border-radius:26px;background:linear-gradient(#eef2f6,#8b96a3 45%,#4b545f);box-shadow:0 30px 50px #0009}
.plate:after{content:"";position:absolute;left:0;right:0;height:52px;background:repeating-linear-gradient(-45deg,#f5b81c 0 40px,#15171a 40px 80px)}
.col{font:58px An;letter-spacing:3px;color:#8d1220;white-space:nowrap}</style>''')
hp=s[s.index("const $=i=>"):s.index("// damask") if "// damask" in s else s.index("let h=''")]
grid=s[s.index("let h=''"):s.index("$('lines')")]; rope=s[s.index("const ropeY"):s.index("const F=[")]; tx=s[s.index("const EM="):s.index("window.ready")]; rdy=s[s.index("window.ready"):s.index("const C=[")]
i=s.index("L.forEach((l,i)=>{const y=ropeY(X[i])");cards=s[i:s.index("}\n if(n==8)")].replace("t-l[2])","t-l[2]+[0,1,.3][i])",1)
def bg(i,c): return f'<div class=bg style="background:radial-gradient(circle at 60% 38%,{c[0]},{c[1]} 48%,{c[2]} 100%)"></div><div class=a id=ray{i} style="left:-1000px;top:-600px;width:3000px;height:3000px;background:repeating-conic-gradient(#ffffff0e 0 6deg,transparent 6deg 18deg);-webkit-mask:radial-gradient(circle,#000,transparent 60%)"></div>'
FL=lambda top:f'<div class=a style="left:0;right:0;top:{top}px;bottom:0;background:linear-gradient(#cfc8bd,#eee9e1);box-shadow:0 -3px 14px #0002"></div>'
SHD=lambda i,w=700:f'<div class=a id={i} style="width:{w}px;height:90px;border-radius:50%;background:#1a1006"></div>'
body='''
<div class=s id=s1><img class=bg src=plaster.png>'''+FL(1560)+'''<div class=t id=tu style="font:700 100px Sy;color:#0c0c0c">Tu as</div><div class="t gold" id=ech data-w=970 style="font:400px LG">ÉCHOUÉ ?</div>'''+SHD('k1s',800)+'''<img id=k1 src=king.png><div class=t id=par style="font:190px An;color:#0d8a4a;border:18px solid #0d8a4a;border-radius:30px;padding:0 44px;line-height:1.3">PARFAIT.</div></div>
<div class=s id=s2><img class=bg src=paper.png>'''+FL(1690)+'''<div class=t id=tom style="font:190px GV;color:#b3121d">Tombe</div><div class="t gold" id=n7 style="font:620px LG">7 FOIS</div><div class=t id=rel style="font:190px GV;color:#b3121d">Relève-toi</div><div class="t gold" id=n8 style="font:620px LG">8 FOIS</div>'''+SHD('das')+'''<img id=da src=daruma.png></div>
<div class=s id=s3>'''+bg(3,('#2f6fa8','#0c2747','#030a16'))+'''<div class=t id=ld style="font:175px GV;color:#fff">Le diamant naît</div><div class="t ice" id=sl style="font:170px LG">sous la</div><div class="t ice" id=pr data-w=980 style="font:340px LG">PRESSION</div><div class="a plate" id=pl1><style>#pl1:after{bottom:0}#pl2:after{top:0}</style></div><div class="a plate" id=pl2></div><img id=di src=diamond.png><div id=gl class=a></div><img id=c1 src=coal.png><img id=c2 src=coal.png></div>
<div class=s id=s4><div class=bg style="background:radial-gradient(circle at 50% 80%,#8a1c04,#2c0603 50%,#090101)"></div><div class=t id=la style="font:800 112px Sy;color:#fff">L'acier,</div><div class="t fir" id=dl data-w=990 style="font:330px LG">DANS LE FEU</div><canvas class=bg id=f1 width=540 height=960></canvas><img id=sw src=sword.png><canvas class=bg id=f2 width=540 height=960></canvas></div>
<div class=s id=s5><img class=bg src=dark.png><svg class=bg id=grid></svg><div id=cam style="inset:0"><svg id=rope class=a width=3200 height=700 style="left:-300px;top:0"><path d="M0 330 Q800 520 1600 430 T3200 330" stroke="#ddd" stroke-width=5 fill=none /></svg></div><div class=bg style="background:radial-gradient(ellipse 760px 980px at 50% 40%,transparent 45%,#000d 100%)"></div></div>
<div class=s id=s6><div class=bg style="background:radial-gradient(circle at 50% 60%,#ff9d2b,#c9420d 55%,#4d0f04)"></div><div class=bg id=b6 style="background:radial-gradient(circle at 50% 60%,#3f7bff,#142f8f 55%,#050b2c)"></div>'''+bg(6,('#0000','#0000','#0000'))+'''<div id=em6 class=a></div><div class=t id=cq style="font:170px GV;color:#fff">Ceux qui</div><div class="t amb" id=ri data-w=900 style="font:400px LG">RIENT</div><div class=t id=auj style="font:800 92px Sy;color:#fff">aujourd'hui,</div><div class=t id=td style="font:155px GV;color:#fff">te demanderont demain</div><div class="t ice" id=co6 data-w=990 style="font:330px LG">COMMENT</div><div class=t id=taf style="font:800 92px Sy;color:#fff">tu as fait.</div></div>
<div class=s id=s7><img class=bg src=plaster.png><div class=bg style="background:#1b2430;mix-blend-mode:multiply;opacity:.35" id=dk></div>'''+FL(1660)+'''<div class=t id=up style="font:800 92px Sy;color:#0c0c0c">Une porte</div><div class="t gold" id=sf data-w=980 style="font:330px LG">SE FERME ?</div><div class=t id=cs style="font:800 92px Sy;color:#8d1220">Construis</div><div class="t gold" id=lt data-w=980 style="font:330px LG">LA TIENNE</div>
<div class=a id=spill style="left:0;top:1640px;width:1080px;height:280px;background:linear-gradient(#ffd884,#ffd88422);clip-path:polygon(31% 0,72% 0,100% 100%,0 100%)"></div><div class=a id=dr style="width:700px;height:1150px"><div class=a id=lit style="left:118px;top:140px;width:466px;height:912px;background:radial-gradient(circle at 50% 60%,#fffbe8,#ffd466 60%,#ff9f1f)"></div><div class=a id=dkk style="left:118px;top:140px;width:466px;height:912px;background:#0b0705"></div><img class=a id=dimg style="left:0;top:0" src=door_00.png></div></div>
<div class=s id=s8>'''+bg(8,('#14855a','#063a2b','#010c09'))+'''<div class="t grn" id=l8 data-w=640 style="font:290px LG">L'ÉCHEC</div><div class=t id=np style="font:165px GV;color:#fff">n'est pas la fin.</div><div class="t grn" id=mar data-w=960 style="font:290px LG">UNE MARCHE</div><div class=t id=ces style="font:165px GV;color:#fff">C'est</div><div class=a id=st style="width:1300px;height:1300px"><div class=a id=halo style="left:830px;top:-330px;width:560px;height:560px;background:radial-gradient(circle,#ffe08a,#ffc24555 40%,transparent 70%)"></div><img class=a id=cup src=cup.png style="left:893px;top:-164px;width:434px"><div class=a style="left:69px;top:1165px;width:1162px;height:420px;background:linear-gradient(#d9d2ca,#b9b0a5)"></div><img class=a style="left:0;top:0" src=stairs.png>'''+''.join(f'<div class="a col" id=lb{i} style="left:{180+232*i-116}px;top:{1066}px;width:232px;height:60px;display:flex;align-items:center;justify-content:center;transform-origin:50% 0">ÉCHEC</div>' for i in range(4))+'''<img class=a id=pw src=pawn.png style="left:0;top:0;width:250px"></div></div>
<div class=s id=s9>'''+bg(9,('#3d6fb8','#122a55','#040a18'))+'''<div class="t ice" id=rl data-w=1000 style="font:300px LG">RELÈVE-TOI</div><div class=t id=al9 style="font:185px GV;color:#fff">Alors</div><img id=wo src=wolf.png style="width:1080px"><div class=bg style="background:linear-gradient(transparent 72%,#040a18 100%)"></div></div>
<div class=s id=s10><img class=bg src=plaster.png><div class=bg id=sun style="background:radial-gradient(circle at 50% 65%,#ffd98a,#ffb84266 40%,transparent 70%)"></div>'''+FL(1690)+'''<div class=t id=ls style="font:800 96px Sy;color:#0c0c0c">Le seul</div><div class="t gold" id=ec2 data-w=760 style="font:330px LG">ÉCHEC,</div><div class=t id=cd style="font:800 84px Sy;color:#0c0c0c">c'est</div><div class=t id=ab2 data-w=1000 style="font:260px LG;color:#c0141f">D'ABANDONNER</div><div class=a id=stk style="height:26px;border-radius:14px;background:#0c0c0c"></div>'''+SHD('k2s',800)+'''<img id=k2 src=king.png></div>
<img id=grain src=grain.png>
'''
js='''<script>
'''+hp+grid+'''const L=[['1f914','Essayer.',9.9,0,8],['1f62d','Rater.',11.02,0,0],['1f4a1','Apprendre.',12.08,0,-9]];
'''+rope.replace('[88,78,74][i]','[88,96,78][i]')+r'''const mk=(p,n,f)=>{for(let i=0;i<n;i++)$(p).insertAdjacentHTML('beforeend',f(i))};
mk('em6',14,i=>`<img class=a id=m${i} src="e_1f923_0.png" style="width:300px">`);
mk('gl',7,i=>`<div class=a id=g${i} style="width:150px;height:150px;background:#fff;clip-path:polygon(50% 0,54% 46%,100% 50%,54% 54%,50% 100%,46% 54%,0 50%,46% 46%)"></div>`);
const em={};['1f914','1f62d','1f4a1','1f923','1f602','1f605','1f631'].forEach(k=>{em[k]=[...Array(48)].map((_,i)=>{const m=new Image;m.src=`e_${k}_${i}.png`;return m})});
em.door=[...Array(16)].map((_,i)=>{const m=new Image;m.src=`door_${String(i).padStart(2,'0')}.png`;return m});
'''+tx+rdy+r'''
const fire=(id,t,N,k0,a)=>{const c=$(id).getContext('2d');c.globalCompositeOperation='source-over';c.clearRect(0,0,540,960);c.globalCompositeOperation='lighter';for(let i=0;i<N;i++){const life=.7+rn(i,k0)*.7,q=((t/life+rn(i,k0+1))%1),x=270+(rn(i,k0+2)-.5)*620*(1-q*.45)+Math.sin(t*5+i)*14*q,y=1000-q*(330+rn(i,k0+3)*330),r=(70+rn(i,k0+4)*60)*(1-q*.85),g=c.createRadialGradient(x,y,0,x,y,r),o=a*(1-q)*.42;g.addColorStop(0,`rgba(255,${190-q*140|0},${70-q*70|0},${o})`);g.addColorStop(1,'rgba(180,20,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
 for(let i=0;i<34;i++){const q=(t*(.5+rn(i,40)*.6)+rn(i,41))%1;c.fillStyle=`rgba(255,200,90,${(1-q)*a})`;c.beginPath();c.arc(270+(rn(i,42)-.5)*520+Math.sin(t*3+i)*22,960-q*900,1.2+rn(i,43)*2.4,0,7);c.fill()}};
// pion d'echecs qui pivote sur le coin de sa base
const KG=(id,px,py,s,th)=>{const a=th*Math.PI/180,x=-223*s,y=-530*s;P(id,px+x*Math.cos(a)-y*Math.sin(a),py+x*Math.sin(a)+y*Math.cos(a),{s,r:th,f:'drop-shadow(-22px 20px 20px #0006)'})};
const C=[0,2.75,5.85,7.85,9.75,13.0,16.9,20.05,23.3,25.5];
window.render=t=>{let n=C.filter(c=>t>=c-1e-6).length-1;for(let i=0;i<10;i++)$('s'+(i+1)).style.display=i==n?'block':'none';
 $('grain').style.transform=`scale(1.3) translate(${(t*977%60)-30}px,${(t*1511%60)-30}px)`;
 const u=t-C[n],RY=i=>$('ray'+i).style.transform=`rotate(${u*9}deg)`;let sh=[0,0];
 if(n==0){sh=SH(t,.74,30);if(t>1.7)sh=SH(t,1.72,18);TS('tu',t,.05,540,190);TB('ech',t,.40,540,440,{sy:1.0});
  const q=cl((t-.12)/.62),im=t-.74,th=94*q*q-(im>0?Math.abs(Math.sin(im*13))*9*Math.exp(-im*6):0);KG('k1',mix(700,150,q),1680,.76,th);P('k1s',540,1668,{o:.45*q,b:18,s:mix(.5,1,q)});
  const g=eo(t,1.66,.16);P('par',540,1010,{s:mix(2.6,1.05,g),r:-9,o:t<1.66?0:cl(g*2),b:(1-g)*14})}
 if(n==1){const up=t>=4.42;TS('tom',t,2.92,540,200,{r:-4});if(up)$('tom').style.opacity=0;
  const c=Math.min(7,Math.max(1,Math.floor((t-3.0)/.15)+1));$('n7').textContent=c+' FOIS';TB('n7',t,3.0,540,540,{s:.86});if(up)$('n7').style.opacity=0;
  TS('rel',t,4.46,540,200,{r:-4});TB('n8',t,5.12,540,540,{s:.86});sh=SH(t,5.2,16);
  let r;if(t<4.42){const w=Math.max(0,t-2.95);r=Math.sin(w/.15*Math.PI)*mix(20,66,cl(w/1.1));if(t>4.0)r=mix(r,82,eo(t,4.0,.2))}else{const w=t-4.5;r=w<0?82:82*Math.cos(w*9)*Math.exp(-w*3.4)}
  const k=eo(u,0,.45),s=.84,a=r*Math.PI/180,d=300*s,x=540-a*60,y=mix(2600,1700-90*s,k)-Math.abs(Math.sin(a))*70;P('da',x+Math.sin(a)*d,y-Math.cos(a)*d,{s,r,b:(1-k)*10,f:DS});P('das',x+Math.sin(a)*120,1725,{o:.5*k,b:16})}
 if(n==2){RY(3);sh=[Math.sin(t*90)*5*cl((t-6.6)*2),Math.cos(t*77)*5*cl((t-6.6)*2)];TS('ld',t,5.96,540,180,{r:-3});TS('sl',t,6.78,540,330);TB('pr',t,7.05,540,560,{sy:1.1});
  const k=eo(u,0,.55),q=io(t,6.35,.7);P('di',540,mix(2500,1270,k),{s:.80,r:Math.sin(t*2)*2,b:(1-k)*12,f:'brightness(1.22) contrast(1.3) saturate(1.7) drop-shadow(0 0 60px #7cc8ffaa)'});P('pl1',540,mix(-200,905,q));P('pl2',540,mix(2300,1630,q));
  for(let i=0;i<7;i++){const f=Math.max(0,Math.sin(t*5+i*1.7));P('g'+i,250+rn(i,1)*580,1120+rn(i,2)*260,{s:f*(.5+rn(i,3)),o:f*k,r:t*30})}
  P('c1',80,1800-u*14,{s:.8,b:10,r:12});P('c2',1030,1760-u*20,{s:.62,b:14,r:-20})}
 if(n==3){sh=SH(t,8.32,22);TS('la',t,8.0,540,200);TB('dl',t,8.72,540,450,{sy:1.15});const k=cl(u/.45);P('sw',540,mix(-1000,1190,k*k)+(k>=1?Math.sin(t*70)*3*Math.exp(-(t-8.3)*5):0),{s:.76,b:(1-k)*8,f:`drop-shadow(0 0 50px #ff6a1a) brightness(${1.05+.07*Math.sin(t*17)})`});fire('f1',t,120,10,.9);fire('f2',t+3,75,20,.75)}
 if(n==4){const X=[540,1160,1780],m1=io(t,10.62,.42),m2=io(t,11.68,.42),cx=mix(mix(540,1160,m1),1780,m2),zoom=1.5+.02*u;
  $('cam').style.transformOrigin='540px 700px';$('cam').style.transform=`scale(${zoom}) translate(${540-cx}px,90px)`;const v=(Math.sin(m1*Math.PI)+Math.sin(m2*Math.PI))*5;$('cam').style.filter=v>.3?`blur(${v}px)`:'none';$('grid').style.transform=`translateX(${-(cx-540)*.12}px)`;
  '''+cards+r'''}
 if(n==5){RY(6);const f=t>=14.62;$('b6').style.opacity=io(t,14.55,.3);
  TS('cq',t,13.12,540,180,{r:-4});TB('ri',t,13.38,540,440,{});TS('auj',t,13.72,540,700);TS('td',t,14.76,540,190,{r:-3});TB('co6',t,15.55,540,450,{sy:1.15});TS('taf',t,15.95,540,700);['cq','ri','auj'].forEach(e=>{if(f)$(e).style.opacity=0});
  for(let i=0;i<14;i++){const c=i%3,r=Math.floor(i/3),fl=14.5+rn(i,1)*.35,q=cl((t-fl)/.3),w=Math.abs(Math.cos(q*Math.PI)),lk=q>.5,a=eo(t,13.0+i*.03,.4);EM('m'+i,lk?'1f631':['1f923','1f602','1f605'][i%3],t-13+i*.21-(lk?1:0));
   P('m'+i,190+c*350+(r%2?60:-10),950+r*235+Math.sin(t*(lk?2:9)+i)*(lk?6:20),{sx:Math.max(.05,w),s:(1.0+rn(i,3)*.2)*a,r:lk?0:Math.sin(t*8+i*2)*13,f:'drop-shadow(-10px 14px 12px #0006)'})}}
 if(n==6){sh=SH(t,17.88,26);const cl1=io(t,17.42,.46),op=io(t,18.95,.8),o=t<18.5?1-cl1:op,two=t>=18.52;TS('up',t,17.02,540,180);TB('sf',t,17.42,540,398,{sy:1.1});TS('cs',t,18.56,540,180);TB('lt',t,18.9,540,398,{sy:1.1});if(two){$('up').style.opacity=0;$('sf').style.opacity=0}
  const k=eo(u,0,.45);P('dr',540,mix(2700,1120,k),{b:(1-k)*10,f:'drop-shadow(-30px 20px 26px #0006)'});const im=em.door[Math.round(o*15)];if($('dimg').src!=im.src)$('dimg').src=im.src;$('dkk').style.opacity=two?1-io(t,18.95,.35):1;$('spill').style.opacity=two?op*.9:0;$('dk').style.opacity=two?.35*(1-op):.35*cl1}
 if(n==7){RY(8);const f=t>=21.78;TB('l8',t,20.42,540,210,{sy:1.05,d:90});TS('np',t,20.85,540,440,{r:-4});TS('ces',t,21.95,540,140,{r:-4});TB('mar',t,22.2,540,370,{sy:1.1});if(f){$('l8').style.opacity=0;$('np').style.opacity=0}
  const k=eo(u,0,.55);P('st',540,mix(2900,1430,k),{s:.82,b:(1-k)*10});let i=0,fr=0;[20.55,21.0,21.95].forEach(a=>{const q=cl((t-a)/.38);i+=q;fr=q>0&&q<1?q:fr});
  $('pw').style.transform=`translate(${180+232*i-125}px,${950-184*i-287-Math.sin(fr*Math.PI)*120}px) rotate(${Math.sin(fr*Math.PI)*10}deg)`;$('halo').style.opacity=eo(t,22.0,.6);$('halo').style.transform=`scale(${1+.06*Math.sin(t*4)})`;
  for(let j=0;j<4;j++)$('lb'+j).style.opacity=eo(t,20.5+j*.1,.3)}
 if(n==8){RY(9);const k=eo(u,0,.65);P('wo',540,mix(2500,1420,k),{s:1.08+.03*u,b:(1-k)*12,f:'drop-shadow(-20px 20px 40px #000a)'});TS('al9',t,23.5,540,170,{r:-4});TB('rl',t,23.88,540,485,{sy:1.3})}
 if(n==9){sh=SH(t,28.6,14);TS('ls',t,25.75,540,145);TB('ec2',t,26.1,540,390,{d:90});TS('cd',t,27.1,540,580);TB('ab2',t,27.3,540,750,{sy:1.05,d:90});
  const z=eo(t,28.42,.22);$('stk').style.width=1040*z+'px';$('stk').style.left='20px';$('stk').style.top='745px';$('stk').style.transform='rotate(-5deg)';
  const k=eo(u,0,.4),q=io(t,27.0,.75),w=t-27.75,th=94*(1-q)+(w>0?Math.sin(w*12)*4*Math.exp(-w*4):0),s=mix(.76,.86,q);KG('k2',mix(150,540+223*s,q)+(1-k)*900,1780,s,th);P('k2s',540,1772,{o:.45*k,b:18,s:mix(1,.55,q)});
  const g=eo(t,27.5,1.2);$('sun').style.opacity=g;$('sun').style.transform=`scale(${mix(.3,1.3,g)+.03*Math.sin(t*3)})`}
 $('s'+(n+1)).style.transform=`translate(${sh[0]}px,${sh[1]}px) scale(${Math.abs(sh[0])+Math.abs(sh[1])>.3?1.03:1})`;
}
</script>
'''
open('web3/index.html','w').write(css+body+js)
