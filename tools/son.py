"""Mixage du pilote : voix + musique et bruitages synthétisés → assets/audio/pilote.wav"""
import numpy as np, subprocess, pathlib
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR=44100; DUR=50.6; N=int(SR*DUR); A=pathlib.Path(__file__).resolve().parent.parent/'assets/audio'; R=np.random.default_rng(3)
raw=subprocess.run(['ffmpeg','-v','error','-i',A/'voix.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
voix=np.zeros(N); v=np.frombuffer(raw,np.float32)[:N]; voix[:len(v)]=v
mus=np.zeros((N,2)); fx=np.zeros((N,2))
def put(b,s,t,g=1,pan=0):
    i=int(t*SR); s=s[:max(0,N-i)]; b[i:i+len(s),0]+=s*g*np.sqrt((1-pan)/2)*1.41; b[i:i+len(s),1]+=s*g*np.sqrt((1+pan)/2)*1.41
T=lambda d:np.arange(int(d*SR))/SR
def filt(x,lo=None,hi=None):
    return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos') if lo and hi else butter(2,lo or hi,'high' if lo else 'low',fs=SR,output='sos'),x)
noise=lambda d:R.standard_normal(int(d*SR))
f=lambda m:440*2**((m-69)/12)
def fade(x,a=.005,b=.02):
    x=x.copy();n=int(a*SR);k=int(b*SR);x[:n]*=np.linspace(0,1,n);x[-k:]*=np.linspace(1,0,k);return x
def pluck(m,d=.5): t=T(d);h=f(m);return fade(sum(np.sin(2*np.pi*h*k*t)*np.exp(-t*(6+4*k))/k**1.3 for k in range(1,7)))
def marimba(m,d=.6): t=T(d);h=f(m);return fade(np.sin(2*np.pi*h*t)*np.exp(-t*8)+.35*np.sin(2*np.pi*h*3.93*t)*np.exp(-t*26))
def bass(m,d=.35): t=T(d);h=f(m);return fade((np.sin(2*np.pi*h*t)+.4*np.sin(4*np.pi*h*t)+.15*np.sin(6*np.pi*h*t))*np.exp(-t*5))
def pad(ms,d,a=.8): t=T(d);x=sum(np.sin(2*np.pi*f(m)*t*(1+e)+m)+.3*np.sin(4*np.pi*f(m)*t*(1-e)) for m in ms for e in(-.002,.002));return fade(x,min(a,d/3),min(1.2,d/3))/len(ms)/2
def bell(m,d=2.): t=T(d);h=f(m);return fade(sum(g*np.sin(2*np.pi*h*r*t)*np.exp(-t*q) for r,g,q in((1,1,2.2),(2.76,.5,4),(5.4,.25,7))))
kick=lambda:fade(np.sin(2*np.pi*(48*T(.25)+ 9*(1-np.exp(-T(.25)*30))))*np.exp(-T(.25)*14))
hat=lambda:filt(noise(.05),7000)*np.exp(-T(.05)*80); snare=lambda:filt(noise(.16),1200,7000)*np.exp(-T(.16)*26)
def groove(t0,t1,bpm,prog,g=1,drums=True,stop=True):
    b=60/bpm; n=0; t=t0
    while t<t1-.05:
        root,ch=prog[(n//8)%len(prog)]; s=n%8
        if s in(0,3,4): put(mus,bass(root-12 if s!=3 else root-5),t,.34*g)
        if s%2==1 or s==6: [put(mus,pluck(m,.3),t+.006*i,.085*g,-.35) for i,m in enumerate(ch)]
        mel=[ch[2]+12,None,ch[1]+12,ch[2]+12,None,ch[0]+12,ch[1]+12,None] if (n//8)%2==0 else [ch[1]+12,None,ch[2]+12,None,ch[0]+24,None,ch[2]+12,ch[1]+12]
        if mel[s]: put(mus,marimba(mel[s]),t,.17*g,.3)
        if drums:
            if s in(0,4): put(mus,kick(),t,.38*g)
            if s in(2,6): put(mus,snare(),t,.10*g)
            put(mus,hat(),t,.035*g,.2)
        n+=1; t+=b/2
C=(48,[60,64,67]);Am=(45,[60,64,69]);F=(41,[60,65,69]);Gc=(43,[59,62,67]);Dm=(50,[62,65,69]);Em=(40,[59,64,67])
SN=[12.62,25.98,43.55,44.15,44.75,45.25,45.6]
groove(2.42,12.55,132,[C,Am,F,Gc])
put(mus,pad([52,59,64,71],10.2),12.8,.16); put(mus,pad([76,83],9.5,2),13.2,.035)
for i,m in enumerate([76,83,79,88,81,86,76,83,91]): put(mus,bell(m),13.4+i*1.02,.05,(-1)**i*.5)
groove(22.45,30.25,112,[F,C,Dm,Gc],1.05)
for i,m in enumerate([69,68,69,72,71,68]): put(mus,pluck(m-12,.7),30.6+i*.5,.17,(-1)**i*.3)
put(mus,pad([45,52,57],3.4),30.5,.10)
put(mus,pad([44,50,53,59],2.4,.02),34.55,.17); put(mus,pad([45,52,60,64],3.4),36,.16); put(mus,pad([41,48,57,60],4.2),39,.15)
for i,m in enumerate([76,72,71,69,72,69,65,64,69,67]): put(mus,marimba(m,1.3)+.4*bell(m,1.3),36.2+i*.66,.09,(-1)**i*.3)
put(mus,pad([40,47,52,55],7,.5),43.7,.17); put(mus,pad([28,40],6.8,.6),43.8,.2)
for i in range(4): put(mus,bell([76,71,67,64][i],3),46+i*.55,.055,(-1)**i*.4)
# --- bruitages
def snap(): t=T(.14);return fade((filt(noise(.14),1400,5200)*np.exp(-t*75)*1.6+np.sin(2*np.pi*1750*t)*np.exp(-t*60)*.5),.0008)
def freeze(): t=T(1.7);s=np.sin(2*np.pi*np.cumsum(90+1500*np.exp(-t*2.6))/SR)*np.exp(-t*2.6)*.4;return fade(s+filt(noise(1.7),500,4000)*np.exp(-((t-.12)/.3)**2)*.35+.3*np.sin(2*np.pi*46*t)*np.exp(-t*2.2),.003,.3)
def whoosh(d=.4,lo=500,hi=3500): t=T(d);return fade(filt(noise(d),lo,hi)*np.sin(np.pi*t/d)**2)
def pop(h=500): t=T(.09);return fade(np.sin(2*np.pi*np.cumsum(h*(1+t*14))/SR)*np.exp(-t*30),.001)
def boing(): t=T(.5);return fade(np.sin(2*np.pi*np.cumsum(190+190*t+45*np.sin(2*np.pi*17*t)*np.exp(-t*5))/SR)*np.exp(-t*6))
def step(): t=T(.09);return fade((filt(noise(.09),150,1100)+.7*np.sin(2*np.pi*95*t))*np.exp(-t*50),.001)
for a,b,g in((0,2.42,.11),(2.42,3.95,.17),(5.42,7.2,.09)):
    t=a
    while t<b-.06:
        for k in range(4):
            if t+k*.085<b-.05: q=T(.06);put(fx,fade(np.sign(np.sin(2*np.pi*2050*q))*.35+np.sin(2*np.pi*2050*q)*.5),t+k*.085,g)
        t+=.5
put(fx,boing(),1.02,.22); put(fx,whoosh(.45),6.6,.35); put(fx,whoosh(.35),7.2,.4)
for i in range(18):
    t=7.35+i*.185
    if t<10.3: put(fx,step(),t,.34 if t<9.24 else .22,(-1)**i*.15)
put(fx,pop(420),8.4,.3)
def moteur(d,h0,h1): t=T(d);h=np.linspace(h0,h1,len(t));p=np.cumsum(h)/SR;return filt(sum(np.sin(2*np.pi*p*k+k)/k for k in range(1,9))*(1+.4*np.sin(2*np.pi*p*.5))+.5*noise(d),40,900)
put(fx,fade(moteur(1.47,33,34),.1,.1),3.95,.10); m=moteur(3.4,34,78); m*=np.interp(T(3.4),[0,.4,1.8,3.38,3.4],[0,1,.75,.35,0]); put(fx,m,9.2,.15,.2)
amb=filt(noise(5),200,900)*.02
for i in range(9): # moineaux
    t=T(.12);put(fx,fade(np.sin(2*np.pi*np.cumsum(3300+900*np.sin(2*np.pi*22*t))/SR)*np.sin(np.pi*t/.12)),10.75+R.random()*1.8,.035,R.random()*1.6-.8)
for c in SN[:3]: put(fx,snap(),c,.95); put(fx,freeze(),c+.02,.75)
for c in SN[3:]: put(fx,snap(),c,.7)
for i in range(18): # tic-tac étouffé pendant la pause
    t=14+i*.5
    if t<22.3 : put(fx,filt(snap(),900,2500),t,.10,(-1)**i*.4)
put(fx,pop(650),16.55,.28); put(fx,whoosh(.5,900,5000),19.2,.18)
for i,k in enumerate([72,76,79,84]): put(fx,bell(k,.8),19.65+i*.06,.06)
put(fx,boing(),24.4,.2)
for i in range(11): put(fx,filt(noise(.07),2500,6500)*np.sin(np.pi*T(.07)/.07),27.0+i*.16,.05)
for i,k in enumerate([72,76,79,84,88]): put(fx,bell(k,1.4),28.88+i*.055,.13)
put(fx,whoosh(.25),28.8,.3)
for i in range(13): put(fx,filt(noise(.1),2000,5500)*np.sin(np.pi*T(.1)/.1),30.45+i*.13,.07)
put(fx,pop(300),32.15,.22); t=T(1.3); put(fx,fade((np.sin(2*np.pi*55*t)+.6*filt(noise(1.3),60,400))*np.exp(-t*3)),34.58,.5); put(fx,whoosh(.4,300,2000),34.35,.4)
put(fx,whoosh(.9,300,2500),37.75,.22); t=T(2.4); put(fx,fade(np.sin(2*np.pi*np.cumsum(60-9*t)/SR)*np.exp(-t*1.6)),48.2,.6)
for i in range(4): put(fx,filt(snap(),700,3000),48.5+i*.5,.22)
ir=np.stack([noise(1.4)*np.exp(-T(1.4)*4.2) for _ in(0,1)],1); ir/=np.sqrt((ir**2).sum(0))
def rev(x,w): return x+w*np.stack([fftconvolve(x[:,i],ir[:,i])[:N] for i in(0,1)],1)
mus=rev(mus,.22); fx=rev(fx,.10)
env=np.sqrt(np.maximum(1e-9,sosfilt(butter(1,5,fs=SR,output='sos'),voix**2))); duck=1-.5*np.clip(env/.08,0,1)
mix=np.stack([voix]*2,1)*.95+mus*.62*duck[:,None]+fx*.72
mix[-int(.7*SR):]*=np.linspace(1,0,int(.7*SR))[:,None]; mix=np.tanh(mix*.9)
wavfile.write(A/'_mix.wav',SR,(mix/np.abs(mix).max()*.95*32767).astype(np.int16))
subprocess.run(['ffmpeg','-v','error','-y','-i',A/'_mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-ar','48000',A/'pilote.wav'],check=True); (A/'_mix.wav').unlink()
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); print('RMS dB voix/musique/fx',db(voix),db(mus*.62*duck[:,None]),db(fx*.72))
