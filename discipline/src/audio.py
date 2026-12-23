import numpy as np, subprocess
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=44100; D=11.9; n=int(D*SR); r=np.random.default_rng(2); mix=np.zeros((n,2))
raw=subprocess.run(['ffmpeg','-v','error','-i','vo.mp3','-af','highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=2','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
vo=np.frombuffer(raw,'f4').astype(float); vo=vo/abs(vo).max()*.8
OFF=.12
def add(x,t,g=1,pan=0):
    i=int(t*SR); 
    if i<0: x=x[-i:]; i=0
    x=x[:n-i]; mix[i:i+len(x),0]+=x*g*(1-max(0,pan)); mix[i:i+len(x),1]+=x*g*(1+min(0,pan))
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def whoosh(d=.45,a=300,b=3500):
    m=int(d*SR);x=r.standard_normal(m);t=np.linspace(0,1,m);o=bp(x,a,a*3)*(1-t)+bp(x,b/3,b)*t; e=np.sin(np.pi*t**.7)**2; o*=e; return o/abs(o).max()
def hit(d=.9,f=48):
    t=np.arange(int(d*SR))/SR; o=np.sin(2*np.pi*(f*t+ (90/22)*(1-np.exp(-22*t))))*np.exp(-5*t); o[:900]+=r.standard_normal(900)*np.linspace(.35,0,900); return o/abs(o).max()
def pop(f=700):
    t=np.arange(int(.09*SR))/SR; return np.sin(2*np.pi*(f*t+f*2.5*t*t))*np.exp(-45*t)
def tick():
    t=np.arange(int(.05*SR))/SR; return bp(r.standard_normal(len(t)),2500,7000)*np.exp(-130*t)*2+np.sin(2*np.pi*1900*t)*np.exp(-120*t)*.4
for c in(0,1.98,3.6,7.06,9.86): add(whoosh(),c-.12,.20)
for c in(.70,2.70,8.64,10.70): add(hit(),c,.42)
for c in(4.36,5.32): add(whoosh(.36,500,5000),c,.13)
for i,c in enumerate((3.70,4.62,5.58)): add(pop(600+i*120),c,.22)
for i in range(6): add(tick(),7.3+i*.25,.20,(-.4,.4)[i%2])
rs=whoosh(.75,200,7000)*np.linspace(0,1,int(.75*SR))**2; add(rs,7.88,.22); add(rs,9.98,.15)
# musique de fond : MUSIC_DB = niveau par rapport a la voix, DUCK_DB = baisse en plus quand la voix parle
MUSIC_DB,DUCK_DB,DELAY=-13,-4,.2
sm=lambda x,ms:np.convolve(x,np.hanning(int(ms*SR/1000))/np.hanning(int(ms*SR/1000)).sum(),'same')
rms=lambda x:np.sqrt((x**2).mean())
_,mu=wavfile.read('music.wav'); mu=mu.astype(float)/32768
bed=np.zeros((n,2)); k=int(DELAY*SR); bed[k:]=mu[:n-k]
vt=np.zeros(n); vv=vo[:n-int(OFF*SR)]; vt[int(OFF*SR):int(OFF*SR)+len(vv)]=vv
talk=np.clip(sm((abs(vt)>.03).astype(float),350)*3,0,1); tt=np.arange(n)/SR
bed*=rms(vt[talk>.5])/rms(bed)*10**(MUSIC_DB/20); bed*=(10**(DUCK_DB*talk/20)*np.clip((D-.1-tt)/.9,0,1))[:,None]
mix+=bed
m=talk>.9; print('musique sous la voix: %.1f dB ; dans les pauses: %.1f dB'%(20*np.log10(rms(bed[m])/rms(vt[m])),20*np.log10(rms(bed[talk<.3])/rms(vt[m]))))
add(vo,OFF,1)
mix=np.tanh(mix*1.05); mix[-3000:]*=np.linspace(1,0,3000)[:,None]
wavfile.write('mix.wav',SR,(mix/abs(mix).max()*.93*32767).astype('i2'))
