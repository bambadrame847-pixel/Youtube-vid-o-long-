"""python3 tools/son_episode.py sommeil [t0 t1] → assets/audio/<épisode>.wav : voix + musique + bruitages, −14 LUFS.
Les bruitages viennent de episodes/<épisode>/evts.json (node tools/evts.mjs <épisode>), la partition de episodes/<épisode>/musique.py."""
import sys, re, json, subprocess, importlib.util, bisect, pathlib
sys.path.insert(0,str(pathlib.Path(__file__).parent))
from musique import *; from bruits import B,TEMPS
from scipy.signal import oaconvolve
from scipy.io import wavfile
EP=sys.argv[1]; D=RAC/'episodes'/EP; DUR=900.; N=int(DUR*SR)
tp=json.load(open(D/'temps.json')); LI={l['id']:l for l in tp['lignes']}; nrm=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
def A(a):
    if not isinstance(a,str): return float(a)
    m=re.match(r'^(\d\d\.\d\d)(\^)?(?:@(\w+)(?:#(\d))?)?([+-][\d.]+)?$',a); l=LI[m[1]]; r=l['t1'] if m[2] else l['t0']
    if m[3]: r=[w for w in l['w'] if nrm(w[0]).startswith(m[3])][int(m[4] or 1)-1][1]
    return r+float(m[5] or 0)
sp=importlib.util.spec_from_file_location('partition',D/'musique.py'); P=importlib.util.module_from_spec(sp); sp.loader.exec_module(P)
mus=Bus(DUR); P.compose(mus,A); print('musique',NIV)
fx=Bus(DUR); E=json.load(open(D/'evts.json')); deb=[p[0] for p in E['plans']]+[DUR]; dern={}
for t,n in E['evts']:
    f=deb[bisect.bisect_right(deb,t+1e-3)]; r=B[n](max(.15,f-t)); y,g=r[0],r[1]; pan=r[2] if len(r)>2 else 0
    if n in TEMPS: L=int((f-t+.25)*SR); y=np.array(y[:L]); k=min(len(y),int(.25*SR)); y[-k:]*=np.linspace(1,0,k)
    if t-dern.get(n,-9)<.8: g*=.75   # répétitions rapprochées plus douces
    dern[n]=t; fx.put(y,t,g,pan)
print('bruitages')
def ir(d,q,s): r=np.random.default_rng(s); return np.stack([filt(r.standard_normal(int(d*SR))*np.exp(-T(d)*q),250,7000) for _ in(0,1)],1)
def rev(x,d,q,w): h=ir(d,q,5); h/=np.sqrt((h**2).sum(0)); return x+w*np.stack([oaconvolve(x[:,i],h[:,i].astype(np.float32))[:len(x)] for i in(0,1)],1).astype(np.float32)
m=rev(mus.x,1.8,3.2,.24)[:N]; f=rev(fx.x,.9,6.,.12)[:N]
raw=subprocess.run(['ffmpeg','-v','error','-i',D/'voix.wav','-af','highpass=f=75,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=4200:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=2.6:attack=8:release=140:makeup=1.6','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
v=np.zeros(N,np.float32); q=np.frombuffer(raw,np.float32)[:N]; v[:len(q)]=q
act=np.abs(v)>.02; rv=np.sqrt((v[act]**2).mean()); v*=.14/rv   # voix calée à niveau fixe
# atténuation de la musique et des bruitages sous la voix : attaque 60 ms, retour 450 ms
pas=441; e=np.sqrt(np.add.reduceat(v**2,np.arange(0,N,pas))/pas); g=np.zeros(len(e)); z=0.
for i,a in enumerate(np.clip(e/.045,0,1)): z=max(a,z-.01/.45*1.) if a<z else z+(a-z)*.35; g[i]=z
g=np.interp(np.arange(N),np.arange(len(e))*pas,g).astype(np.float32)
rm=np.sqrt((m**2).mean()); m*=.070/rm; db=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1)
MU=m*(1-.70*g)[:,None]; FX=f*.62*(1-.38*g)[:,None]
par=g>.5; print('niveaux en parole : voix',db(v[par]),'musique',db(MU[par]),'bruitages',db(FX[par]),'| hors parole : musique',db(MU[~par]),'bruitages',db(FX[~par]))
x=v[:,None]*1.0+MU+FX; x[-int(1.0*SR):]*=np.linspace(1,0,int(1.0*SR))[:,None]; x=np.tanh(x*1.05)
out=RAC/'assets/audio'; wavfile.write(out/'_mix.wav',SR,(x/np.abs(x).max()*.95*32767).astype(np.int16))
an=subprocess.run(['ffmpeg','-hide_banner','-i',out/'_mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr; j=json.loads(an[an.rindex('{'):])
gain=-14-float(j['input_i']); subprocess.run(['ffmpeg','-v','error','-y','-i',out/'_mix.wav','-af',f'volume={gain}dB,alimiter=limit=0.84:attack=4:release=60:level=false','-ar','48000',out/f'{EP}.wav'],check=True); (out/'_mix.wav').unlink()
an=subprocess.run(['ffmpeg','-hide_banner','-i',out/f'{EP}.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; print(an[an.rindex('Summary'):])
