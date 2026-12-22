"""Moteur de musique : des sections calées exactement entre deux instants, avec grille d'accords, mélodie et arrangement."""
from synthe import *
NOM={'C':0,'C#':1,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'Ab':8,'A':9,'Bb':10,'B':11}
QUAL={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'maj7':(0,4,7,11),'m7':(0,3,7,10),'6':(0,4,7,9),'9':(0,4,7,10,14),'maj9':(0,4,7,11,14),'m9':(0,3,7,10,14),'dim':(0,3,6),'dim7':(0,3,6,9),'sus':(0,5,7),'aug':(0,4,8),'add9':(0,4,7,14),'m6':(0,3,7,9)}
def acc(s): # 'Am7' -> (classe de la basse, notes autour de do4)
    b=s.split('/'); r=b[0][:2] if b[0][:2] in NOM else b[0][:1]; q=b[0][len(r):]; k=NOM[r]; n=sorted(60+(k+i)%12 for i in QUAL[q]); return NOM[b[1]] if len(b)>1 else k,n
def grille(s): return [acc(x) for x in s.split()]
def bas(k,lo=33): m=lo+(k-lo)%12; return m
NIV=[]
class Bus:
    def __init__(s,dur): s.x=np.zeros((int(dur*SR)+SR*4,2),np.float32)
    def put(s,y,t,g=1.,pan=0.):
        i=int(t*SR)
        if i<0: y=y[-i:]; i=0
        y=y[:max(0,len(s.x)-i)]
        if y.ndim==2: s.x[i:i+len(y)]+=(y*g).astype(np.float32); return
        s.x[i:i+len(y),0]+=(y*g*np.sqrt((1-pan)/2)*1.41).astype(np.float32); s.x[i:i+len(y),1]+=(y*g*np.sqrt((1+pan)/2)*1.41).astype(np.float32)
def section(bus,t0,t1,bpm,mes,prog,parts,g=1.,sw=0.,coupe=.25,entree=.02,fin=None):
    """parts : fonctions part(S) appelées par mesure ; S donne S.n(instr,note,temps,durée,gain,pan)"""
    nb=max(1,round((t1-t0)/(mes*60/bpm))); bt=(t1-t0)/nb/mes; tmp=Bus(t1-t0+3); G=grille(prog)
    class S: pass
    for i in range(nb):
        s=S(); s.i=i; s.nb=nb; s.bt=bt; s.mes=mes; s.k,s.ac=G[i%len(G)]; s.b=bas(s.k); s.fin=i==nb-1
        def n(ins,m,tp,d=1.,gg=.3,pan=0.,hum=.004):
            if tp>=mes-1e-6: return
            f=tp%1; tt=tp+(sw*(f-.0)/.5*(1 if f<=.5 else (1-f)/.5) if sw else 0); y=ins(m,d*bt) if m is not None else ins(); tmp.put(y,(i*mes+tt)*bt+abs(R.normal())*hum,gg*R.uniform(.88,1.06),pan)
        s.n=n
        for p in parts: p(s)
    if fin: fin(tmp,t1-t0)
    # niveau perçu homogène d'une séquence à l'autre (les 4/5 de l'écart sont corrigés, g garde l'intention)
    L=int((t1-t0)*SR); w=filt(tmp.x[:L].mean(1),90,o=1); w=w+.6*filt(w,1500,o=1); r=np.sqrt((w**2).mean())+1e-6; tmp.x*=(.075/r)**.8; NIV.append((round(t0,1),round(20*np.log10(r),1)))
    y=tmp.x; L=int((t1-t0)*SR); c=int(coupe*SR); e=np.ones(len(y),np.float32); e[L:L+c]=np.linspace(1,0,c)**1.5; e[L+c:]=0; k=int(entree*SR); e[:k]*=np.linspace(0,1,k); bus.put(y*e[:,None],t0,g)
# ---------- arrangements réutilisables
def melo(ins,phr,g=.3,pan=.1,oct=0,sauf=()):
    """phr : liste de mesures ; mesure = 'note:temps:durée …' ou '' (notes midi)"""
    P=[[tuple(float(z) for z in q.split(':')) for q in m.split()] for m in phr]
    def f(s):
        if s.i in sauf: return
        for m,t,d in P[s.i%len(P)]: s.n(ins,int(m)+oct,t,d*.95,g,pan)
    return f
def nappe(ins=corde,g=.3,oct=0,pan=0,v=None): return lambda s:[s.n(ins,m+oct,0,s.mes*1.0,g,pan+(-.3+.2*i)) for i,m in enumerate(s.ac if v is None else [s.ac[j%len(s.ac)] for j in v])]
def arp(ins,motif,pas,g=.2,oct=0,pan=0.,larg=.4):
    def f(s):
        t=0;j=0
        while t<s.mes-1e-6:
            q=motif[j%len(motif)]
            if q is not None: s.n(ins,s.ac[q%len(s.ac)]+12*(q//len(s.ac))+oct,t,pas*1.6,g*(1.15 if t%1==0 else .9),pan+larg*np.sin(j*1.7))
            t+=pas;j+=1
    return f
def basseP(ins,motif,g=.45,lo=33): # motif : [(temps, demi-tons au-dessus de la basse, durée)]
    return lambda s:[s.n(ins,bas(s.k,lo)+q,t,d,g) for t,q,d in motif]
def frappe(ins,temps,g=.3,pan=0.,p=1.): return lambda s:[s.n(lambda *_:ins(),0,t,1,g,pan) for t in temps if R.random()<p]
def plaque(ins,temps,d=.3,g=.18,oct=0,pan=-.25): return lambda s:[s.n(ins,m+oct,t+.012*i,d,g,pan) for t in temps for i,m in enumerate(s.ac)]
def une(fn,quand): return lambda s:fn(s) if quand(s) else None
apres=lambda n,*F:(lambda s:[f(s) for f in F] if s.i>=n else None)
chaque=lambda n,o,*F:(lambda s:[f(s) for f in F] if s.i%n==o else None)
