"""Instruments, bruitages et moteur de musique (tout est synthétisé, sauf les sons de la bibliothèque tools/sons.json)."""
import numpy as np, json, subprocess, pathlib
from functools import lru_cache
from scipy.signal import butter, sosfilt, lfilter
SR=44100; R=np.random.default_rng(7); RAC=pathlib.Path(__file__).resolve().parent.parent
T=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def filt(x,lo=None,hi=None,o=2):
    if lo and hi: return sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
    return sosfilt(butter(o,lo or hi,'high' if lo else 'low',fs=SR,output='sos'),x)
noise=lambda d:R.standard_normal(int(d*SR))
def fade(x,a=.004,b=.02):
    x=np.array(x,dtype=float);n=max(1,int(a*SR));k=max(1,int(b*SR));x[:n]*=np.linspace(0,1,n)[:len(x)];x[-k:]*=np.linspace(1,0,k)[-len(x):];return x
def norm(x,g=1.): return x/(np.abs(x).max()+1e-9)*g
def gliss(f,d=None): return np.sin(2*np.pi*np.cumsum(f)/SR)
def env(d,pts): return np.interp(T(d),[p[0] for p in pts],[p[1] for p in pts])
# ------------------------------------------------ instruments (mis en cache par note)
def note(fn): return lru_cache(maxsize=4000)(lambda m,d=.5:fn(m,round(d,3)).astype(np.float32))
@note
def piano(m,d):
    d=max(d+.5,1.2); t=T(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*np.sqrt(1+.0004*k*k)*t+k)*np.exp(-t*(1.1+.55*k+(m-50)*.02))/k**1.25*(1-.6*(k==7)) for k in range(1,11) if f*k<9000)
    return fade(x+.12*filt(noise(d),300,2500)*np.exp(-t*90),.002,.3)*.5
@note
def epiano(m,d):
    d=d+.35; t=T(d);f=hz(m);return fade(np.sin(2*np.pi*f*t+1.6*np.exp(-t*3.2)*np.sin(2*np.pi*f*t)+.35*np.exp(-t*9)*np.sin(2*np.pi*f*14*t))*np.exp(-t*1.5)*(1+.12*np.sin(2*np.pi*4.6*t)),.004,.25)*.55
def ks(m,d,bright=.5,dec=.996):
    n=int(SR/hz(m)-.5); e=R.uniform(-1,1,n); e=lfilter([bright],[1,bright-1],e); x=np.zeros(int(d*SR)); x[:min(n,len(x))]=e[:len(x)]; a=np.zeros(n+2); a[0]=1; a[n]=-dec*.5; a[n+1]=-dec*.5; return norm(lfilter([1],a,x))
@note
def uke(m,d): return fade(filt(ks(m,d+.4,.6,.991),160),.001,.2)*.55
@note
def guit(m,d): return fade(filt(ks(m,d+.7,.45,.9965),80),.001,.3)*.6
@note
def harpe(m,d): return fade(ks(m,1.8,.35,.997)+.4*np.sin(2*np.pi*hz(m)*T(1.8))*np.exp(-T(1.8)*3),.001,.4)*.5
@note
def contre(m,d): x=ks(m,d+.25,.25,.995); t=T(len(x)/SR+1e-6)[:len(x)]; return fade(x*.6+np.sin(2*np.pi*hz(m)*t)*np.exp(-t*3.2),.002,.08)*.75
@note
def basse(m,d): t=T(d+.06);f=hz(m);return fade((np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*4)+.28*np.sin(6*np.pi*f*t)*np.exp(-t*7))*np.exp(-t*1.6),.004,.05)*.8
@note
def sub(m,d): t=T(d);f=hz(m);return fade(np.sin(2*np.pi*f*t)+.25*np.sin(4*np.pi*f*t),min(.4,d/3),min(.6,d/3))*.7
@note
def pizz(m,d): t=T(.45);f=hz(m);return fade(sum(np.sin(2*np.pi*f*k*t+k)*np.exp(-t*(9+5*k))/k**1.1 for k in range(1,8))+.25*filt(noise(.45),200,1800)*np.exp(-t*70),.002,.05)*.6
@note
def marim(m,d): t=T(.7);f=hz(m);return fade(np.sin(2*np.pi*f*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*24)+.1*np.sin(2*np.pi*f*9.2*t)*np.exp(-t*50),.001,.05)*.7
@note
def vibra(m,d): t=T(2.);f=hz(m);return fade((np.sin(2*np.pi*f*t)+.22*np.sin(2*np.pi*f*4*t)*np.exp(-t*5))*np.exp(-t*1.9)*(1+.25*np.sin(2*np.pi*5.2*t)),.002,.3)*.6
@note
def celes(m,d): t=T(1.8);f=hz(m);return fade(np.sin(2*np.pi*f*t)*np.exp(-t*2.6)+.35*np.sin(2*np.pi*f*3*t)*np.exp(-t*6)+.2*np.sin(2*np.pi*f*5.04*t)*np.exp(-t*12),.001,.3)*.55
@note
def boite(m,d): t=T(2.2);f=hz(m)*(1+R.normal()*.0015);return fade(np.sin(2*np.pi*f*t)*np.exp(-t*2.4)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*7)+.25*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*14)+.2*filt(noise(2.2),3000)*np.exp(-t*220),.0008,.4)*.5
@note
def cloche_(m,d): t=T(3.);f=hz(m);return fade(sum(g*np.sin(2*np.pi*f*r*t)*np.exp(-t*q) for r,g,q in((1,1,1.4),(2.76,.5,3),(5.4,.25,6),(.5,.3,1))),.001,.6)*.5
def scie(f,t,n=14,b=1.): return sum(np.sin(2*np.pi*f*k*t+k*k)/k**b for k in range(1,n+1) if f*k<10000)
@note
def corde(m,d):
    d=d+.45; t=T(d);f=hz(m); v=.0035*np.sin(2*np.pi*5.1*t)*np.clip(t/.6,0,1); ph=2*np.pi*np.cumsum(f*(1+v))/SR; x=sum(np.sin(k*ph*(1+e)+k*e*900)/k**1.35 for k in range(1,12) if f*k<7000 for e in(-.0016,.0016)); return fade(x,min(.22,d/4),min(.45,d/3))*.16
@note
def stacc(m,d): t=T(.32);return fade(filt(scie(hz(m),t,12,1.1),None,3800)*np.exp(-t*9),.012,.06)*.4
@note
def cuivre(m,d): d=d+.08;t=T(d);x=scie(hz(m),t,14,.9);y=filt(x,None,900)+filt(x,None,3800)*np.clip(t/.03,0,1)*np.exp(-t*5);return fade(y,.018,.07)*.22
@note
def choeur_(m,d): d=d+.6;t=T(d);f=hz(m);x=sum(scie(f*(1+e),t,16,.8) for e in(-.004,0,.004));x=sum(g*filt(x,a,b) for a,b,g in((550,900,1),(980,1350,.6),(2300,3000,.25)));return fade(x,min(.5,d/3),min(.7,d/3))*.16
@note
def siffl(m,d): d=d+.05;t=T(d);f=hz(m)*(1+.012*np.sin(2*np.pi*5.8*t)*np.clip(t/.25,0,1)-.05*np.exp(-t*45));return fade(gliss(f)+.05*filt(noise(d),1500,5000),.03,.06)*.42
@note
def clari(m,d): d=d+.05;t=T(d);f=hz(m);return fade(sum(np.sin(2*np.pi*f*k*t)/k**1.2 for k in(1,3,5,7,9) if f*k<8000)*(1+.05*np.sin(2*np.pi*5*t)),.025,.05)*.36
@note
def tuba(m,d): d=d+.04;t=T(d);return fade(filt(scie(hz(m),t,10,1.2),None,700),.02,.06)*.6
def _d(f): return lru_cache(maxsize=None)(lambda:f().astype(np.float32))
kick=_d(lambda:fade(gliss(48+110*np.exp(-T(.28)*32))*np.exp(-T(.28)*11),.001,.03))
caisse_=_d(lambda:fade((filt(noise(.2),1000,8000)*.7+np.sin(2*np.pi*190*T(.2))*np.exp(-T(.2)*20)*.6)*np.exp(-T(.2)*19),.001,.03)*.6)
clap=_d(lambda:fade(filt(noise(.24),900,5200)*(np.exp(-T(.24)*22)+sum(np.exp(-np.abs(T(.24)-a)*300) for a in(.0,.011,.022))),.001,.05)*.32)
rim=_d(lambda:fade((np.sin(2*np.pi*1750*T(.06))+np.sin(2*np.pi*480*T(.06)))*np.exp(-T(.06)*90),.0005,.01)*.5)
hh=_d(lambda:fade(filt(noise(.06),7500)*np.exp(-T(.06)*75),.0005,.01)*.55)
ho=_d(lambda:fade(filt(noise(.3),7000)*np.exp(-T(.3)*13),.0005,.05)*.4)
shak=_d(lambda:fade(filt(noise(.1),5000,11000)*np.sin(np.pi*T(.1)/.1)**2,.004,.01)*.45)
balais=_d(lambda:fade(filt(noise(.26),2500,9000)*np.interp(T(.26),[0,.03,.12,.26],[0,1,.4,0]),.004,.02)*.35)
timb=_d(lambda:fade(gliss(78+22*np.exp(-T(1.2)*9))*np.exp(-T(1.2)*3.4)+.2*filt(noise(1.2),80,500)*np.exp(-T(1.2)*20),.002,.2)*.9)
cymb=_d(lambda:fade(filt(noise(2.4),4500)*np.exp(-T(2.4)*1.8),.002,.5)*.4)
montcym=_d(lambda:fade(filt(noise(2.),3500)*(T(2.)/2)**2.4,.01,.03)*.45)
# ------------------------------------------------ voix de dessin animé (source glottique + formants)
VOY={'a':(780,1250,2600),'o':(480,850,2500),'e':(500,1800,2550),'i':(300,2300,3000),'u':(320,750,2300),'oe':(430,1200,2350),'n':(260,1100,2200)}
def bouche(src,vs,bw=(90,120,220)):
    """vs = [(instant, voyelle)...] : fondus entre voyelles"""
    d=len(src)/SR; t=np.arange(len(src))/SR; out=np.zeros(len(src)); ts=[a for a,_ in vs]
    for i,(a,v) in enumerate(vs):
        w=np.interp(t,ts,[1. if j==i else 0. for j in range(len(vs))]) if len(vs)>1 else np.ones(len(src))
        y=sum(g*filt(src,max(60,f-b),f+b,1) for f,b,g in zip(VOY[v],bw,(1,.62,.28))); out+=y*w
    return out
def glotte(f0,souf=.04,n=26,r=.006):
    f0=np.asarray(f0,float); N=len(f0); q=np.arange(0,N+2000,2000); f0=f0*(1+r*np.interp(np.arange(N),q,R.standard_normal(len(q)))); ph=2*np.pi*np.cumsum(f0)/SR; m=float(f0.mean())
    return sum(np.sin(k*ph)/k**.85 for k in range(1,n+1) if m*k<5500)+souf*8*R.standard_normal(N)
def crie(d,f,vs,souf=.05,ad=(.03,.12)): n=int(d*SR); f0=np.interp(np.arange(n)/SR,[a for a,_ in f],[b for _,b in f]); g=glotte(f0,souf)[:n]; return norm(fade(bouche(g,vs),*ad))
def babil(d,f=180,v=.2,rate=5.5):
    out=np.zeros(int(d*SR)+SR); t=0
    while t<d-.08:
        s=R.uniform(.09,.2)*5.5/rate; f0=f*R.uniform(.85,1.25); a,b=R.choice(list('aoeiu'),2); y=crie(s,[(0,f0),(s,f0*R.uniform(.85,1.12))],[(0,a),(s,b)],.05,(.015,.03)); i=int(t*SR); out[i:i+len(y)]+=y*R.uniform(.5,1); t+=s*R.uniform(.8,1.2)+(R.uniform(.1,.35) if R.random()<.14 else 0)
    return out[:int(d*SR)]
@lru_cache(maxsize=None)
def rumeur(d=4.,n=14): x=np.zeros((int(d*SR),2)); [x.__iadd__(np.outer(babil(d,R.uniform(110,260)),[np.sqrt(1-p),np.sqrt(p)])) for p in R.uniform(.1,.9,n)]; return x/np.abs(x).max()
# ------------------------------------------------ bibliothèque
SONS=json.load(open(RAC/'tools/sons.json'))
@lru_cache(maxsize=None)
def son(n):
    f=RAC/'assets/audio'/f'bruit_{n}.mp3'; f=f if f.exists() else RAC/'out/sons'/f'{n}.mp3'; f.parent.mkdir(parents=True,exist_ok=True)
    if not f.exists(): subprocess.run(['curl','-sSf','-o',f,f'https://platform.r2.fish.audio/sound_effect_library/{SONS[n]}.mp3'],check=True)
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout; return np.frombuffer(raw,np.float32).astype(float)
def ext(n,a,d,g=1.,at=.01,re=.08,v=1.):
    """extrait [a, a+d] de la bibliothèque, vitesse v (hauteur), normalisé"""
    x=son(n)[int(a*SR):int((a+d*v)*SR)]
    if v!=1: x=np.interp(np.arange(0,len(x)-1,v),np.arange(len(x)),x)
    return fade(norm(x,g),at,re)
