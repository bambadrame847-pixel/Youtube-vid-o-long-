import json,re
E='episodes/ep01/'
# words from Fish timestamps (raw audio) / 0.9
sil=open(E+'script.txt').read().split()
seg=json.load(open('episodes/ep01/fish_timestamps.json'))
W=[];j=0;n=lambda s:re.sub(r'[^\w]','',s.lower())
for tok in sil:
    s=seg[j][1];acc='';
    while n(acc)!=n(tok): acc+=seg[j][0]; e=seg[j][2]; j+=1
    W.append({'w':tok,'s':round(s/.9,3),'e':round(e/.9,3)})
assert j==len(seg); json.dump(W,open(E+'words.json','w'),ensure_ascii=False,indent=0)
f=lambda a,b,s:{'from':a,'to':b,'speed':s}; z=lambda d:{'freeze':d}
edl=[f(.3,1.6,.42),z(.2), f(3.88,4.1,.25),z(1.6),f(4.1,4.55,.42), f(4.55,4.9,.35),z(1.2),f(4.9,5.14,.25),z(2.2),f(5.14,5.46,.25),z(.5),f(5.46,5.9,.25),z(2.6),f(5.9,6.0,.25),
 f(6.0,7.3,.305),f(7.3,7.9,.35),z(2.4),f(7.9,8.1,.25),z(1.5), f(0,.36,.25),z(2.6),f(.36,1.0,.25),z(.55), f(8.3,9.1,.28),f(9.1,9.42,.25),z(2.6),f(9.42,9.6,.25),z(.9),f(9.6,9.9,.25), f(1.2,2.0,.25),f(2.0,3.3,.43),z(1.2)]
t=0;last=None
for x in edl:
    d=x.get('freeze') or round((x['to']-x['from'])/x['speed']*60)/60
    cut=('from' in x and last is not None and abs(x['from']-last)>.05)
    print(f"{t:6.2f} {'CUT' if cut else '   '} {x}"); t+=d
    if 'to' in x: last=x['to']
print('total',t); total=t
k=lambda t,**a:dict(t=t,**a)
L=dict(w=880,band=1300)
cam=[k(0,follow='mane_a',dx=-60,body=.42,**L),k(3.27,follow='mane_a',dx=-60,body=.42,**L),
k(3.3,follow='coman',dx=-60,body=.45,cut=True,**L),k(4.8,follow='coman',dx=-60,body=.45,**L),k(5.5,follow='coman',dx=480,body=.45,**L),k(6.0,follow='coman',dx=480,body=.45,**L),
k(7.2,follow='ibanez',dx=-150,body=.42,**L),k(10.0,follow='ibanez',dx=-150,body=.42,**L),k(10.7,follow='coman',dx=60,body=.45,**L),k(14.6,follow='coman',dx=60,body=.45,**L),k(15.6,follow='ibanez',dx=-120,body=.45,**L),k(18.6,follow='ibanez',dx=-120,body=.45,**L),
k(19.6,follow='ball',dx=40,body=0,dy=-220,**L),k(21.6,follow='ball',dx=40,body=0,dy=-220,**L),k(23.3,x=520,y=450,**L),k(24.1,follow='mane',dx=200,body=.6,w=900,band=1280),k(29.35,follow='mane',dx=200,body=.6,w=900,band=1280),
k(29.4,follow='mendy',dx=-20,body=.3,cut=True,**L),k(33.2,follow='mendy',dx=-20,body=.3,**L),k(34.2,follow='mane_a',dx=170,body=.45,**L),k(36.5,follow='mane_a',dx=170,body=.45,**L),
k(36.55,follow='ball',dx=260,body=0,dy=-200,cut=True,**L),k(39.2,follow='ball',dx=200,body=0,dy=-200,**L),k(40.4,follow='hamdan',dx=-40,body=.45,**L),k(46.05,follow='hamdan',dx=-40,body=.45,**L),
k(46.1,follow='mendy',dx=-250,body=.25,cut=True,**L),k(49.6,follow='mendy',dx=-250,body=.25,**L),k(50.6,x=780,y=600,**L),k(54,x=780,y=600,**L)]
def tag(i,n,p,ph,cl,co,a,b): return dict(type='tag',id=i,name=n,pos=p,photo=ph,club=cl,color=co,**{'from':a,'to':b})
MA=lambda i,a,b:tag(i,'Mané','LW','mane','nassr','red',a,b); CO=lambda a,b:tag('coman','Coman','RW','coman','nassr','red',a,b)
IB=lambda a,b:tag('ibanez','Ibañez','CB','ibanez','ahli','pink',a,b); ME=lambda a,b:tag('mendy','Mendy','GK','mendy','ahli','pink',a,b); HA=lambda a,b:tag('hamdan','Al-Hamdan','ST','hamdan','nassr','red',a,b)
sp=lambda i,a,b,rx=95,ry=125:dict(type='spotlight',id=i,rx=rx,ry=ry,**{'from':a,'to':b}); mk=lambda i,c,a,b:dict(type='marker',id=i,color=c,**{'from':a,'to':b})
ch=lambda i,an,a,b,**q:dict(type='chevrons',id=i,angle=an,**{'from':a,'to':b},**q)
fx=[MA('mane_a',.3,3.15),sp('mane_a',0,3.3), CO(3.8,5.3),ch('coman',180,3.6,5.0,off=70,at=.97),mk('coman','red',5.35,6.9),mk('ibanez','blue',4.9,7.35),
IB(7.45,10.0),sp('ibanez',7.2,10.1),mk('coman','red',7.0,10.3),CO(10.5,13.3),sp('coman',10.3,14.6),mk('ibanez','blue',10.2,16.8),mk('coman','red',13.4,15.0),IB(17.05,18.75),sp('ibanez',16.6,18.8),
ch('ball',180,19.0,21.6,off=95,at=0),MA('mane',23.85,26.9),sp('mane',23.8,27.2,rx=110,ry=130),{'type':'zone','x':1060,'y':815,'rx':330,'ry':70,'from':25.0,'to':27.1},mk('mane','red',27.0,27.85),MA('mane',27.95,29.38),
ME(29.8,32.2),sp('mendy',29.6,33.3,rx=100,ry=125),mk('def_a','blue',30.6,33.6),mk('mendy','blue',32.3,33.6),MA('mane_a',33.8,36.5),{'type':'flash','at':33.35,'dur':1.05},
mk('def_b','blue',37.4,39.6),mk('def_c','blue',38.7,40.1),HA(40.3,43.95),sp('hamdan',40.2,46.0),mk('hamdan','red',44.0,46.05),
ME(46.2,49.7),sp('mendy',46.2,49.8,rx=130,ry=125),{'type':'flash','at':49.75,'dur':1.2},{'type':'subscribe','at':round(total-2.6,2),'dur':2.6}]
json.dump({'source':'src/source.mp4','interp':[{'file':f'i_{a}{i}.mkv','start':round(b+1.2*i,2)} for a,b,c in (('A',0,3),('B',3.8,6)) for i in range(c)],
'tracks':'tracks.json','handle':'@BAMBIX','voice':'voice.wav','words_file':'words.json','final_name':'BAMBIX_ep01_mane_al_ahli.mp4','tag_max':1.15,
'mask_rects':[[1712,32,1842,132]],'mask_text':{'y':[872,932],'w':245,'segs':[[0,4.7,1251,75.3],[3.7,11.2,-73,75.3]]},'edl':edl,'camera':cam,'fx':fx},open(E+'episode.json','w'),indent=1,ensure_ascii=False)
