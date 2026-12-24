import numpy as np, subprocess
src=open('src/audio.py').read(); head=src[:src.index("for c in(0,1.98")].replace("D=11.9","D=30.0"); 
i=head.index("raw=");j=head.index("OFF=.12"); exec(head[:i]+head[j:])
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-af','highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,'f4').astype(float)
A=load('vo3.mp3'); A=A/abs(A).max()*.8
CL=[(A,0,1.0,.15),(A,1.42,2.25,1.65),(A,2.45,3.7,2.92),(A,3.98,5.3,4.45),(A,5.66,7.45,5.97),(A,7.82,9.4,8.0),(A,9.66,10.6,9.88),(A,10.85,11.75,11.0),(A,11.84,12.66,12.05),(A,12.66,14.1,13.15),(A,14.25,16.3,14.75),(A,16.62,18.0,17.05),(A,18.28,19.5,18.6),(A,19.62,21.1,20.2),(A,21.4,22.5,21.95),(A,22.9,24.2,23.5),(A,24.6,25.72,25.75),(A,25.72,27.0,27.1)]
def snap(x,t):
    if t<=0: return 0
    e=np.convolve(abs(x),np.ones(441)/441,'same'); a=int((t-.09)*SR);b=min(len(x),int((t+.09)*SR)); return a+int(np.argmin(e[a:b])) if b>a else len(x)
vt=np.zeros(n)
for x,a,b,t in CL:
    i,j=snap(x,a),snap(x,b); c=x[i:j].copy(); f=int(.006*SR); c[:f]*=np.linspace(0,1,f); c[-f:]*=np.linspace(1,0,f); k=int((t+i/SR-a)*SR); k=max(k,0); vt[k:k+len(c)]+=c[:n-k]; print('%.2f-%.2f'%(k/SR,(k+len(c))/SR),end=' ')
def ping(f):
    t=np.arange(int(.35*SR))/SR; return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2*t))*np.exp(-14*t)*np.clip(t*400,0,1)
CUT=[0,2.75,5.85,7.85,9.75,13.0,16.9,20.05,23.3,25.5]
for c in CUT: add(whoosh(),c-.12,.19)
def clang(f=900,d=1.2):
    t=np.arange(int(d*SR))/SR; return sum(np.sin(2*np.pi*f*q*t)*np.exp(-(4+3*i)*t)/(i+1) for i,q in enumerate((1,2.76,5.4,8.9)))
for c in(1.72,3.2,7.2,9.2,13.55,15.85,18.95,20.55,22.35,24.0,26.2,27.35): add(hit(),c,.34)
add(hit(1.1,42),.72,.6); add(clang(520,.7),.72,.1)
for i in range(7): add(pop(320+i*45),3.02+i*.15,.16,(-.4,.4)[i%2])
add(ping(1046) if 'ping' in globals() else pop(900),5.2,.14); add(hit(),5.2,.4)
for i in range(4): add(clang(1500+i*260,.8),6.5+i*.22,.05,(-.3,.3)[i%2])
add(clang(700),8.3,.16); m=int(1.9*SR); fr=bp(r.standard_normal(m),200,2600)*(.5+.5*abs(np.convolve(r.standard_normal(m),np.ones(900)/30,'same')).clip(0,1)); add(fr*np.sin(np.pi*np.linspace(0,1,m))**.5,7.9,.10)
for c in(10.68,11.75): add(whoosh(.36,500,5000),c,.13)
for i,c in enumerate((9.88,11.0,12.05)): add(pop(600+i*120),c,.2)
for i in range(12): add(pop(420+(i*67)%300),13.05+i*.06,.07,(-.4,.4)[i%2])
add(whoosh(.5,300,6000),14.55,.2)
add(hit(.8,60),17.86,.6); add(clang(260,.3),17.86,.12); add(whoosh(.9,200,3000),18.95,.18)
for i in range(4): add(pop(430+i*110),20.5+i*.45,.2)
add(ping(1318),21.95,.1); add(ping(1760),22.05,.1)
rs=whoosh(.8,200,7000)*np.linspace(0,1,int(.8*SR))**2; add(rs,24.75,.18); add(rs,26.3,.14)
add(clang(660,1.6),27.75,.09); add(whoosh(.3,800,6000),28.42,.26); add(hit(1.2,38),28.6,.5)
b=src[src.index("MUSIC_DB,DUCK_DB"):src.index("add(vo,OFF,1)")]; b=b.replace("=-6,-3","=-7.3,-3").replace("vt=np.zeros(n); vv=vo[:n-int(OFF*SR)]; vt[int(OFF*SR):int(OFF*SR)+len(vv)]=vv","").replace(",.2\n",",.55\n",1); print(); exec(b)
mix+=vt[:,None]; mix=np.tanh(mix*1.05); mix[-3000:]*=np.linspace(1,0,3000)[:,None]
wavfile.write('mix3.wav',SR,(mix/abs(mix).max()*.93*32767).astype('i2'))
