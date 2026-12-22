"""Cale chaque phrase du script sur la voix (pocketsphinx, hors ligne) et assemble la voix complète → voix.wav + temps.json"""
import re,json,subprocess,pathlib,sys,numpy as np
from scipy.io import wavfile
from pocketsphinx import Decoder,get_model_path
D=pathlib.Path(__file__).resolve().parent; SR=44100; PAUSE=.1  # souffle ajouté après chaque phrase
EXTRA={'léa':'L EY AH','leia':'L EY AH','guinness':'G IH N AH S','microsleep':'M AY K R OW S L IY P','kevin':'K EH V IH N','pajama':'P AH JH AA M AH','voluntarily':'V AA L AH N T EH R AH L IY','p.m.':'P IY EH M','a.m.':'EY EH M','pm':'P IY EH M','am':'AE M','yawns':'Y AO N Z','yawn':'Y AO N','snooze':'S N UW Z','ups':'AH P S','croissant':'K W AA S AA N T','ooh':'UW','bedtime':'B EH D T AY M','drooling':'D R UW L IH NG','drool':'D R UW L','newspapers':'N UW Z P EY P ER Z','toothpaste':'T UW TH P EY S T','someone':'S AH M W AH N'}
def lignes():
    ch=None;out=[]
    for l in open(D/'script.txt',encoding='utf8'):
        l=l.rstrip()
        if l.startswith('## '): ch=l[3:7]; titre=l[8:]
        elif re.match(r'[NM]\|',l):
            m=re.search(r'~([\d.]+)$',l); out.append(dict(ch=ch,qui=l[0],txt=re.sub(r'~[\d.]+$','',l[2:]),sil=(float(m[1]) if m else 0)+PAUSE))
    return out
def mots(t):
    t=t.lower().replace('p.m.','pm.').replace('a.m.','aem ').replace('’',"'"); return [w.strip("'") for w in re.findall(r"[a-zà-ÿ']+",t) if w.strip("'")]
def charge(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
def aligne(x16,W):
    d=Decoder(lm=None,hmm=get_model_path()+'/en-us/en-us',dict=get_model_path()+'/en-us/cmudict-en-us.dict',logfn='/dev/null',beam=1e-80,wbeam=1e-60,pbeam=1e-80)
    for w,p in {**EXTRA,'aem':'EY EH M'}.items():
        if d.lookup_word(w) is None: d.add_word(w,p,True)
    for w in W:
        if d.lookup_word(w) is None: print('  mot inconnu',w); d.add_word(w,'AH',True)
    d.set_align_text(' '.join(W)); d.start_utt(); d.process_raw((x16*32767).astype(np.int16).tobytes(),full_utt=True); d.end_utt()
    return [(re.sub(r'\(\d+\)$','',s.word),s.start_frame/100,(s.end_frame+1)/100) for s in d.seg() if s.word[0] not in '<[+(']
if __name__=='__main__':
    L=lignes(); out=[]; morceaux=[]; T=0; chaps=[]
    for c in sorted({l['ch'] for l in L}):
        x=charge(D/'voix'/f'{c}.mp3'); x16=subprocess.run(['ffmpeg','-v','error','-i',D/'voix'/f'{c}.mp3','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout; x16=np.concatenate([np.frombuffer(x16,np.float32),np.zeros(9600,np.float32)])
        LC=[l for l in L if l['ch']==c]; W=[w for l in LC for w in mots(l['txt'])]; S=aligne(x16,W)
        if len(S)==len(W)-1 and [s[0] for s in S]==W[:-1]: e=np.where(np.abs(x16)>.02)[0][-1]/16000; S[-1]=(S[-1][0],S[-1][1],min(S[-1][2],e-.15)); S.append((W[-1],S[-1][2],e))  # dernier mot avalé
        if [s[0] for s in S]!=W: print(c,'ALIGNEMENT DIFFÉRENT',len(S),len(W)); 
        env=np.sqrt(np.convolve(x**2,np.ones(882)/882,'same')); k=0; deb=T; bornes=[]
        for l in LC:
            n=len(mots(l['txt'])); l['w']=S[k:k+n]; k+=n
        # coupure : point le plus silencieux entre deux phrases
        cuts=[0]
        for a,b in zip(LC,LC[1:]):
            u,v=a['w'][-1][2]-.12,b['w'][0][1]+.12; i,j=int(max(0,u)*SR),int(v*SR); seg=env[i:j]; q=np.where(seg<=seg.min()*1.5+1e-4)[0]; cuts.append(i+int(np.median(q)))
        cuts.append(len(x))
        for i,l in enumerate(LC):
            s=x[cuts[i]:cuts[i+1]].copy(); f=int(.004*SR); s[:f]*=np.linspace(0,1,f); s[-f:]*=np.linspace(1,0,f); o=cuts[i]/SR
            g=np.where(env[cuts[i]:cuts[i+1]]>.012)[0]; t0=T+(g[0] if len(g) else 0)/SR; t1=T+(g[-1] if len(g) else len(s))/SR
            out.append(dict(id=f'{c[2:]}.{i+1:02d}',ch=c,qui=l['qui'],txt=l['txt'],t0=round(t0,3),t1=round(t1,3),w=[[w,round(T+a-o,2),round(T+b-o,2)] for w,a,b in l['w']]))
            morceaux+=[s,np.zeros(int(l['sil']*SR),np.float32)]; T+=(len(s)+int(l['sil']*SR))/SR
        chaps.append(dict(ch=c,t0=round(deb,3),t1=round(T,3)))
    y=np.concatenate(morceaux); wavfile.write(D/'voix.wav',SR,(np.clip(y,-1,1)*32767).astype(np.int16))
    json.dump(dict(duree=round(T,3),chapitres=chaps,lignes=out),open(D/'temps.json','w'),ensure_ascii=False,indent=0)
    print('durée totale %.1f s = %d:%02d'%(T,T//60,T%60)); [print(c) for c in chaps]
    d=[(l['t1']-l['t0'],len(l['txt'])) for l in out]; r=[a/b for a,b in d]; m=np.median(r)
    print('phrases suspectes :',[(l['id'],round(a,2),l['txt'][:30]) for l,(a,b),q in zip(out,d,r) if q>m*2 or q<m*.5])
