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
put(mus,pad([50,57,65,69],2.6),14.3,.22)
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
if D>20:
    F_=[[53,57,60,65],[48,55,60,64],[50,57,62,65],[46,53,58,62]]
    def tune(t0,t1,g=1.,beat=0,oct=12,prog=F_,every=1,ref=None):
        k=0; ref=t0 if ref is None else ref
        while t0+k*B/2<t1-.05:
            t=t0+k*B/2; c=prog[int((t-ref)//(4*B))%4]
            if k%every==0: put(mus,pluck(c[[0,2,1,3,2,3,1,2][k%8]]+oct),t,.3*g)
            if k%4==0: put(mus,pluck(c[0]-12,.8),t,.55*g)
            if beat and k%2: put(mus,noise(.05,6000,12000)*np.exp(-T(.05)*70),t,.13*beat)
            if beat and k%2==0: put(mus,sweep(130,45,.16)*np.exp(-T(.16)*20),t,.6*beat)
            if beat>.7: put(mus,pluck(c[(k*3)%4]+24,.3),t,.26*g)
            k+=1
    tick=lambda f=2400: np.sin(2*np.pi*f*T(.03))*np.exp(-T(.03)*180)
    def beat_(t,g=.9): put(fx,sweep(75,38,.18)*np.exp(-T(.18)*14),t,g); put(fx,sweep(68,35,.16)*np.exp(-T(.16)*16),t+.2,g*.7)
    # Mr. Volt : horloge et pas lourds
    for j in range(15): put(fx,tick(2400 if j%2 else 1900),17+j*.5,.22)
    for j,m in enumerate([38,45,37,44,36,43,38,45,37,44,38]): put(mus,pluck(m+(0 if j%2 else 12),.7),16.95+j*.66,.5)
    for j,m in enumerate([88,91,95]): put(fx,pluck(m,.7),22.8+j*.05,.16)
    # Milo : joyeux
    tune(24.3,30.72,1.05,.55); 
    for t in np.arange(26.05,26.9,.2): put(fx,(beep(1850,.05)+.5*noise(.05,3000,9000))*np.exp(-T(.05)*60),t,.14)
    put(fx,beep(1320,.3)*np.exp(-T(.3)*9),26.97,.16); put(fx,beep(1320,.3)*np.exp(-T(.3)*9),27.1,.16)
    for t in np.arange(27.7,28.85,.39): put(fx,step(.4),t)
    # réveil : alarme et cœur
    put(mus,pad([50,57],1.9),30.8,.12)
    for j in range(5): put(fx,sweep(150,55,.0+.05),31+j*.22,.05)
    for j in range(5): put(fx,beep(760,.12),32.58+j*.32,.24); put(fx,beep(570,.12),32.72+j*.32,.2)
    for t in (32.6,33.5): beat_(t)
    # ne bouge pas / assis
    for j in range(6): put(fx,whoosh(.16),34.3+j*.05,.12)
    for j,m in enumerate([62,None,60,None,58,None,57,None,None,62]):
        if m: put(mus,pluck(m,.8),34.4+j*.54,.32)
    for j in range(9): put(fx,noise(.05,500,2600)*np.sin(np.pi*T(.05)/.05),38.32+j*.075,.2)
    t=T(.35); coo=np.sin(2*np.pi*(430*t+9*np.sin(2*np.pi*14*t)/14))*np.sin(np.pi*t/.35); put(fx,coo,39.35,.16)
    put(fx,sweep(300,900,.18)*np.exp(-T(.18)*6),40.12,.2)
    for j in range(9): put(fx,noise(.05,500,2600)*np.sin(np.pi*T(.05)/.05),40.14+j*.06,.18)
    # la fille figée : tension
    put(mus,pad([38,45,50,53],4.5),40.9,.42); put(fx,noise(4,250,900)*np.sin(np.pi*T(4)/4)*(.7+.3*np.sin(2*np.pi*.6*T(4))),41.1,.10)
    put(fx,sweep(420,110,.6)*np.exp(-T(.6)*3),43.86,.22)
    # charrette
    n=int(3*SR); rum=noise(3,35,260)*np.linspace(.12,1,n)**1.6*(.75+.25*np.sin(2*np.pi*11*T(3))); put(fx,rum,45.15,.9)
    t=45.3; g=.42
    while t<48.1: put(mus,pluck(38+(0 if g>.3 else 3),.35),t,.5); put(fx,tick(1500),t,.2); t+=g; g=max(.13,g*.9)
    # Milo court : ralenti
    put(fx,sweep(700,60,.5)*np.exp(-T(.5)*3),48.12,.3); put(mus,pad([38,50,57,62],1.9),48.2,.4)
    for t in (48.35,48.95,49.5): beat_(t,1.1)
    put(fx,beep(420,.2),49.1,.2); put(fx,noise(.7,300,3000)*np.linspace(0,1,int(.7*SR))**2,49.2,.3)
    # sauvetage
    for j in range(4): put(fx,step(.8),49.87+j*.11)
    put(fx,whoosh(.4),50.48,.55); cr=noise(1.1,40,1400)*np.exp(-((T(1.1)-.52)/.2)**2); put(fx,cr,50.75,1.1); put(fx,sweep(110,35,.5)*np.exp(-T(.5)*7),51.2,.9)
    # le don
    put(mus,pad([53,60,65,69],3.6),52.4,.38)
    for j,m in enumerate([77,81,84,89,93]): put(fx,pluck(m,.9),52.95+j*.12,.13)
    for j,m in enumerate([72,77,81,84]): put(fx,pluck(m,1.),54.2+j*.07,.2)
    for j,m in enumerate([72,77,81]): put(fx,pluck(m,1.),56.0+j*.09,.22)
    put(fx,sweep(520,45,.9)*np.exp(-T(.9)*2.6),57.93,.42)
    put(fx,noise(4.6,200,700)*np.sin(np.pi*T(4.6)/4.6),58.4,.05)
    for t,m in [(59.75,69),(60.6,65),(61.35,62)]: put(mus,pluck(m,1.6)*1.,t,.34)
    # le câlin : la lumière revient
    put(mus,pad([53,57,60,65],8.),61.9,.5); put(mus,pad([65,69,72,77],5.),65.1,.3)
    put(fx,pluck(84,1.),63.32,.42)
    for t,ms in [(64.13,[77]),(65.17,[77,81]),(65.97,[77,81,84,89])]:
        for j,m in enumerate(ms): put(fx,pluck(m,1.2),t+j*.05,.3)
    put(mus,pad([46,53,58,62],2.6),69.1,.4); put(mus,pad([48,55,60,64],2.3),70.95,.5)
    for j,m in enumerate([58,62,65,70,74,70,65,62,60,64,67,72,76,79,84,88]): put(mus,pluck(m+12,.9),69.2+j*.235,.2+.012*j)
    put(fx,noise(1.3,1500,9000)*np.linspace(0,1,int(1.3*SR))**2.5,71.75,.25)
    # la fête
    tune(73.05,75.2,1.25,1.); tune(75.2,77.35,.75,.0,ref=73.05); tune(77.35,81.4,1.3,1.,ref=73.05)
    for t in (73.1,73.6,74.1,74.55,75.3,76.2,79.2,79.8,80.5,81.,81.4): put(fx,sweep(180,40,.3)*np.exp(-T(.3)*9),t,.35); put(fx,noise(.7,900,8000)*np.exp(-T(.7)*6),t+.03,.12)
    put(fx,noise(.6,200,1500)*np.exp(-T(.6)*6),76.45,.3); put(fx,sweep(180,420,.5)*np.sin(np.pi*T(.5)/.5),76.4,.16)
    for j,m in enumerate([72,76,79,84]): put(fx,pluck(m,.9),77.4+j*.06,.24)
    for m in (41,53,57,60,65,69,72,77): put(mus,pluck(m,1.4)*1.,81.35,.3)
# mixage : la musique baisse sous la voix
e=np.convolve(np.abs(v),np.ones(4410)/4410,'same'); duck=1-.45*np.clip(e/.05,0,1); v*=.8/np.abs(v).max()
m=v+mus*.34*duck+fx*.42; f=int((.25 if D<20 else .7)*SR); m[-f:]*=np.linspace(1,0,f); m=np.tanh(m*1.05)*.95
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar','48000','-ac','2',out],input=m.astype(np.float32).tobytes(),check=True)
