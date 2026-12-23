import numpy as np, subprocess
src=open('src/audio.py').read(); head=src[:src.index("for c in(0,1.98")].replace("D=11.9","D=30.0"); 
i=head.index("raw=");j=head.index("OFF=.12"); exec(head[:i]+head[j:])
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-af','highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,'f4').astype(float)
A,B=load('vo2a.mp3'),load('vo2b.mp3'); rm=lambda x:np.sqrt((x[abs(x)>.02]**2).mean()); B=B*rm(A)/rm(B); pk=max(abs(A).max(),abs(B).max()); A=A/pk*.8;B=B/pk*.8
CL=[(A,.0,.90,.15),(A,.90,1.95,1.25),(A,2.3,3.75,2.87),(A,3.85,5.4,4.50),(B,0,1.15,6.15),(B,1.45,2.4,7.40),(A,5.65,6.65,8.68),(A,6.8,7.85,9.68),(A,7.95,9.1,10.68),(A,9.35,10.42,12.10),(A,10.45,11.95,13.20),(A,12.0,13.36,15.05),(A,13.36,15.0,16.95),(A,15.2,16.2,19.10),(A,16.4,17.6,20.22),(A,17.85,19.1,21.50),(B,2.75,4.2,23.08),(B,4.65,6.3,25.08),(A,20.95,23.0,27.10)]
def snap(x,t):
    if t<=0: return 0
    e=np.convolve(abs(x),np.ones(441)/441,'same'); a=int((t-.09)*SR);b=min(len(x),int((t+.09)*SR)); return a+int(np.argmin(e[a:b])) if b>a else len(x)
vt=np.zeros(n)
for x,a,b,t in CL:
    i,j=snap(x,a),snap(x,b); c=x[i:j].copy(); f=int(.006*SR); c[:f]*=np.linspace(0,1,f); c[-f:]*=np.linspace(1,0,f); k=int((t+i/SR-a)*SR); k=max(k,0); vt[k:k+len(c)]+=c[:n-k]; print('%.2f-%.2f'%(k/SR,(k+len(c))/SR),end=' ')
CUT=[0,2.75,4.42,8.5,12.0,14.85,16.75,18.95,22.9,24.9,26.95]
for c in CUT: add(whoosh(),c-.12,.19)
for c in(.55,3.05,4.85,13.95,15.72,23.45,25.65,27.55): add(hit(),c,.36)
add(hit(1.1,42),7.52,.6); add(pop(180),7.52,.4); add(hit(1.1,40),17.72,.6)
for i in range(9): add(tick(),2.85+i*.17,.22,(-.4,.4)[i%2])
for i in range(20): add(tick(),4.95+i*.115,.10,(-.3,.3)[i%2])
def ping(f):
    t=np.arange(int(.35*SR))/SR; return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2*t))*np.exp(-14*t)*np.clip(t*400,0,1)
for i,c in enumerate((8.72,9.72,10.72)): add(ping(880),c,.09); add(ping(1318),c+.07,.09); add(whoosh(.3,500,5000),c-.1,.11)
for i in range(5): add(tick(),12.3+i*.36,.2)
for c in(19.95,21.2): add(whoosh(.36,500,5000),c,.13)
for i,c in enumerate((19.12,20.24,21.52)): add(pop(600+i*120),c,.2)
for i in range(30): add(pop(500+i*22),23.2+i*.045,.07,(-.3,.3)[i%2])
rs=whoosh(.8,200,7000)*np.linspace(0,1,int(.8*SR))**2; add(rs,24.1,.2); add(rs,26.15,.16)
t=np.arange(int(.5*SR))/SR; add(np.sin(2*np.pi*(1400*np.exp(-7*t)).cumsum()/SR)*np.exp(-6*t),28.42,.2); add(hit(1.2,38),28.5,.4)
b=src[src.index("MUSIC_DB,DUCK_DB"):src.index("add(vo,OFF,1)")]; b=b.replace("=-6,-3","=-7.3,-3").replace("vt=np.zeros(n); vv=vo[:n-int(OFF*SR)]; vt[int(OFF*SR):int(OFF*SR)+len(vv)]=vv","").replace(",.2\n",",.55\n",1); print(); exec(b)
mix+=vt[:,None]; mix=np.tanh(mix*1.05); mix[-3000:]*=np.linspace(1,0,3000)[:,None]
wavfile.write('mix2.wav',SR,(mix/abs(mix).max()*.93*32767).astype('i2'))
