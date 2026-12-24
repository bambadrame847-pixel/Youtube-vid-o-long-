# MONTAGE DES VOIX, réplique par réplique, depuis les prises vo/*.mp3. La vitesse des voix ne change jamais.
# python montage.py            -> vo/vo.wav, times.json, vo/clips.json
import json,re,subprocess,difflib,unicodedata,os,sys,numpy as np
SR=48000; BLANC=float(os.environ.get("BLANC",".28"))
def lire(f,sr=SR): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(sr),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).copy()
PL=json.loads(subprocess.run(["node","-e","import('./episode.js').then(m=>console.log(JSON.stringify(m.BRUT.map(p=>[p.txt,p.dur||0,p.coupe||0]))))"],capture_output=True,text=True,check=True).stdout)
P=[]
for t,d,_ in PL:
    m=re.match(r"^([A-Z]): (.*)$",t); P.append((m[1],m[2],d) if m else ("N",t,d))
def ix(debut,n=0): return [i for i,p in enumerate(PL) if p[0].startswith(debut)][n]
V=lambda a,b:[i for i in range(a,b) if PL[i][0]]
c=[0,ix("J: Nice glove"),ix("Tuesday. Math"),ix("Wednesday. Sal"),ix("Thursday. The toast"),ix("O: Milo? Are you asleep"),ix("So you panic"),ix("Three hundred people."),ix("By Monday"),len(PL)]
SRC=[("p%d"%(k+1),V(c[k],c[k+1])) for k in range(9)]
SRC+=[("q5a",V(c[4],ix("J: I made a"))),("q5b",V(ix("J: I made a"),ix("H: Brock! Pull"))),
 ("q8a",V(ix("He walks out"),ix("You find the gold"))),("q8b",V(ix("You find the gold"),ix("J: I'm not crying"))),
 ("qB",[ix(x) for x in("B: BOOM","B: What was","B: Huh","B: Pull what","B: Nah","B: I saw","B: I like","B: We lost")]),
 ("qG",[ix("G: FIRE"),ix("G: AAAH")]),("qH",[ix("H: AAAH!"),ix("H: AAAH! What"),ix("H: AAAH!",2)]),
 ("qO",[ix("O: What TV"),ix("O: I'm okay"),ix("O: It's open"),ix("O: I can SEE")]),("qO2",[ix("O: But it's YOURS")]),("qH2",[ix("H: What's the blue")]),("qS",[ix("S: My daughter's coming")])]
def norme(s):
    s=unicodedata.normalize("NFD",s.lower().replace("three hundred","300").replace("ten","10")); return "".join(c for c in s if c.isalnum())
mots=lambda s:[z for z in(norme(z) for z in re.split(r"[\s'’-]+",s.replace("hundred","")))if z]
from faster_whisper import WhisperModel
M=None; cache="vo/mots.json"; C=json.load(open(cache)) if os.path.exists(cache) else {}
choix={}
for nom,ids in SRC:
    x=lire(f"vo/{nom}.mp3"); h=SR//100; e=np.sqrt(np.array([np.mean(x[a*h:a*h+h]**2) for a in range(len(x)//h)])); seuil=max(.006,.035*np.percentile(e,95))
    if nom not in C:
        M=M or WhisperModel("small",device="cpu",compute_type="int8"); C[nom]=[[w.word.strip(),float(w.start),float(w.end)] for s in M.transcribe(lire(f"vo/{nom}.mp3",16000),language="en",word_timestamps=True)[0] for w in s.words]
        json.dump(C,open(cache,"w"))
    sw=[];pr=[]
    for i in ids: pr.append(len(sw)); sw+=mots(P[i][1])
    tk=[(k,a+(b-a)*j/max(1,len(mots(w)))) for w,a,b in C[nom] for j,k in enumerate(mots(w))]
    T=[None]*len(sw)
    for o,a,b,g,d in difflib.SequenceMatcher(None,sw,[k for k,_ in tk],autojunk=False).get_opcodes():
        if o=="equal":
            for k in range(b-a):T[a+k]=tk[g+k][1]
        elif o=="replace":
            for k in range(b-a):T[a+k]=tk[min(d-1,g+int(k*(d-g)/(b-a)))][1]
    kn=[i for i,v in enumerate(T) if v is not None]; T=np.interp(range(len(T)),kn,[T[i] for i in kn])
    q=e<seuil; bords=[0]
    if len(ids)>1 and nom[:2] in("qB","qG","qH","qO"): # répliques isolées : coupe aux grands silences
        r=[];a=0
        while a<len(q):
            b=a
            while b<len(q) and q[b]:b+=1
            if b>a and a>5 and b<len(q)-2: r.append((b-a,(a+b)//2))
            a=max(b,a+1)
        T0=[T[p] for p in pr[1:]]
        if nom in("qG","qH"): bords+=sorted(m for _,m in sorted(r)[::-1][:len(ids)-1])
        else:
            for t in T0: bords.append(min(r,key=lambda z:abs(z[1]/100-t+.25)-min(z[0],60)/100)[1])
    else:
        for k in range(1,len(ids)):
            a=int((T[pr[k]-1]+.05)*100); b=int((T[pr[k]]+.18)*100); b=min(max(b,a+4),len(e)); best=(0,None); j=a
            while j<b:
                l=j
                while l<b and q[l]:l+=1
                if l-j>best[0]:best=(l-j,(j+l)//2)
                j=max(l,j+1)
            bords.append(best[1] if best[1] else a+int(np.argmin(e[a:b])))
    bords.append(len(e))
    for k,i in enumerate(ids):
        a,b=bords[k],bords[k+1]; f=np.where(e[a:b]>seuil)[0]
        if not len(f): print("VIDE",nom,i,P[i]);continue
        choix[i]=(nom,max(0,a+f[0]-5),min(len(e),a+f[-1]+11),x,e)
# niveau égal pour chaque rôle et chaque prise
G={}
for i,(nom,a,b,x,e) in choix.items(): G.setdefault((nom,P[i][0]),[]).extend(e[a:b])
G={k:.12/np.percentile(v,85) for k,v in G.items()}
out=[];TM=[];t=.12;out.append(np.zeros(int(t*SR),np.float32));clips=[]
for i,(r,txt,dur) in enumerate(P):
    if PL[i][2]: continue
    if not txt: TM.append(round(t-.05,3)); z=np.zeros(int(dur*SR),np.float32)
    else:
        nom,a,b,x,e=choix[i]; h=SR//100; s=x[a*h:b*h]*min(4,G[(nom,r)]); q=e[a:b]<max(.006,.035*np.percentile(e,95)); g=int(BLANC*100); keep=np.ones(len(s),bool); j=0
        while j<len(q):
            l=j
            while l<len(q) and q[l]:l+=1
            if l-j>g: keep[(j+g//2)*h:(l-(g-g//2))*h]=False
            j=max(l,j+1)
        s=s[keep]; n=min(240,len(s)//4); s[:n]*=np.linspace(0,1,n); s[-n:]*=np.linspace(1,0,n)
        TM.append(round(max(0,t-.05),3) if i else 0.0); clips.append([len(TM)-1,r,round(t,3),round(t+len(s)/SR,3)])
        fin=bool(re.search(r"[.!?]$",txt)); trou=BLANC-.16 if fin else .06
        z=np.concatenate([s,np.zeros(int(trou*SR),np.float32)])
    out.append(z); t+=len(z)/SR
y=np.concatenate(out+[np.zeros(int(.9*SR),np.float32)])
raw="build/vo_brut.wav"; os.makedirs("build",exist_ok=True)
subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(SR),"-ac","1","-i","-","-af","alimiter=limit=.8:level=false",raw],input=y.astype(np.float32).tobytes(),check=True)
subprocess.run(["ffmpeg","-v","error","-y","-i",raw,"-af","loudnorm=I=-16:TP=-1.5:LRA=9","-ar","48000","-ac","1","vo/vo.wav"],check=True)
v=lire("vo/vo.wav"); h=SR//100; e=np.sqrt(np.array([np.mean(v[a*h:a*h+h]**2) for a in range(len(v)//h)])); DUR=round(len(y)/SR,2)
json.dump({"DUR":DUR,"TM":TM,"ENV":[round(float(k),2) for k in np.clip(e/np.percentile(e,95),0,1)]},open("times.json","w")); json.dump(clips,open("vo/clips.json","w")); json.dump([[P[i][0],P[i][1]] for i in range(len(P)) if not PL[i][2]],open('vo/plans.json','w'),ensure_ascii=False)
d=np.diff(TM+[DUR]); print("durée %d:%04.1f"%(DUR//60,DUR%60),"plans",len(TM),"moyenne %.2f"%d.mean(),"min %.2f max %.2f"%(d.min(),d.max()))
