# Musique et bruitages synthétisés, mixés avec la voix : python3 son.py voix.mp3 sortie.wav durée
import sys, subprocess, numpy as np
SR=44100; voix,out,D=sys.argv[1],sys.argv[2],float(sys.argv[3]); N=int(SR*D); rng=np.random.default_rng(3)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',voix,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)[:N].copy()
v=np.pad(v,(0,N-len(v))); cut=int(16.62*SR)
if D<20: v[cut:]*=np.maximum(0,1-np.arange(N-cut)/(.06*SR))   # la phrase suivante commence à 16,88
mus=np.zeros(N); fx=np.zeros(N)
def put(b,x,t,g=1.):
    i=int(t*SR); n=min(len(x),N-i)
    if n>0 and i>=0: b[i:i+n]+=x[:n]*g
T=lambda d: np.arange(int(d*SR))/SR
hz=lambda m: 440*2**((m-69)/12)
def sweep(f0,f1,d): t=T(d); return np.sin(2*np.pi*(f0*t+(f1-f0)*t*t/(2*d)))
def pluck(m,d=.5): t=T(d); f=hz(m); return (np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*8)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*14))*np.exp(-t*7)*np.minimum(1,t*300)
def noise(d,lo,hi):
    n=int(d*SR); F=np.fft.rfft(rng.normal(size=n)); f=np.fft.rfftfreq(n,1/SR); F[(f<lo)|(f>hi)]=0; x=np.fft.irfft(F,n); return x/np.abs(x).max()
def pad(ms,d):
    t=T(d); return sum(np.sin(2*np.pi*hz(m)*t+.6*np.sin(2*np.pi*.4*t+m)) for m in ms)/len(ms)*np.minimum(1,t/.7)*np.minimum(1,(d-t)/.5)
# musique : pizzicati, 112 bpm, coupée net à « stopped dancing »
B=60/112; ch=[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64]]; stop=13.5; k=0
while k*B/2<stop:
    t=k*B/2; c=ch[int(t//(4*B))%4]; dance=t>12.5; up=.8 if t<8.9 else 1.05
    put(mus,pluck(c[[0,2,1,3,2,3,1,2][k%8]]+12),t,.30*up)
    if k%4==0: put(mus,pluck(c[0]-12,.8),t,.55*up)
    if t>8.9 and k%2: put(mus,noise(.05,6000,12000)*np.exp(-T(.05)*70),t,.13)
    if dance or (t>8.9 and k%2==0): put(mus,sweep(130,45,.16)*np.exp(-T(.16)*20),t,.6 if dance else .3)
    if dance: put(mus,pluck(c[(k*3)%4]+24,.3),t,.3)
    k+=1
i=int(stop*SR); n=int(.35*SR); seg=mus[i-n:i].copy(); mus[i:]=0
ph=np.cumsum(np.linspace(1,0,n)); mus[i:i+n]=np.interp(ph,np.arange(n),seg)*np.linspace(1,.2,n)   # arrêt de bande
put(mus,pad([50,57,65,69],D-14.3),14.3,.22)
for t,m in [(14.5,74),(14.75,77),(15.6,76),(15.95,72),(16.3,69)]: put(mus,pluck(m,1.),t,.26)
# bruitages
whoosh=lambda d=.35: noise(d,400,5000)*np.sin(np.pi*T(d)/d)**2
for t,g in [(0,.25),(1.36,.3),(3.97,.28),(7.0,.28),(8.85,.4),(12.42,.3)]: put(fx,whoosh(),t,g)
for j,m in enumerate([72,76,79,84]): put(fx,pluck(m,.8),2.32+j*.06,.34)
t=T(.5); z=np.sign(np.sin(2*np.pi*100*t))*(.5+.5*noise(.5,1500,9000)); z*=(rng.random(len(t)//600+1)>.25).repeat(600)[:len(t)]*np.exp(-t*3); put(fx,z,5.74,.42); put(fx,sweep(160,40,.25)*np.exp(-T(.25)*12),5.74,.8)
put(fx,noise(1.,300,1800)*np.exp(-T(1.)*4),6.28,.16)
def step(g): x=sweep(110,60,.07)*np.exp(-T(.07)*45); return (x+.4*noise(.07,900,3500)*np.exp(-T(.07)*70))*g
for j in range(3,14):
    a=j*np.pi/5.6
    if 7.15<a<9.3: put(fx,step(.35),a)
for j in range(80):
    a=j*np.pi/15
    if 8.8<a<11.36: put(fx,step(.5),a)
beep=lambda f,d=.09: np.sin(2*np.pi*f*T(d))*np.minimum(1,np.minimum(T(d)*400,(d-T(d))*200))
put(fx,beep(880),8.32,.2)
for j in range(5): put(fx,beep(980-j*110),9.6+j*.35,.22)
sk=sweep(1500,700,.4)*(1+.6*np.sin(2*np.pi*55*T(.4)))*np.exp(-T(.4)*5); put(fx,sk,11.36,.13); put(fx,noise(.35,800,4000)*np.exp(-T(.35)*8),11.36,.25)
scr=sweep(2600,300,.22)*np.exp(-T(.22)*6)+noise(.22,1500,7000)*np.exp(-T(.22)*10); put(fx,scr,13.48,.22)
put(fx,beep(520,.16),15.18,.18); put(fx,beep(390,.24),15.36,.18)
# mixage : la musique baisse sous la voix
e=np.convolve(np.abs(v),np.ones(4410)/4410,'same'); duck=1-.45*np.clip(e/.05,0,1); v*=.8/np.abs(v).max()
m=v+mus*.34*duck+fx*.42; f=int(.25*SR); m[-f:]*=np.linspace(1,0,f); m=np.tanh(m*1.05)*.95
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar','48000','-ac','2',out],input=m.astype(np.float32).tobytes(),check=True)
