"""Bruitages : une fonction par nom utilisé dans src/<épisode>/ch*.js. B[nom](d) reçoit la durée restante du plan et rend (son, gain[, panoramique])."""
from synthe import *
B={}; TEMPS=set()   # TEMPS : sons continus, coupés au changement de plan
def b(*noms,cont=False):
    def f(fn):
        for n in noms: B[n]=fn; cont and TEMPS.add(n)
        return fn
    return f
def suite(d,pas,fn,j=.0):
    x=np.zeros(int((d+.6)*SR)); t=0; i=0
    while t<d-.03: y=fn(i); k=int(max(0,t+R.uniform(-j,j))*SR); y=y[:len(x)-k]; x[k:k+len(y)]+=y; t+=pas; i+=1
    return x
def seq(*L):
    n=max(int(t*SR)+len(y) for t,y in L); x=np.zeros(n)
    for t,y in L: i=int(t*SR); x[i:i+len(y)]+=y
    return x
wh=lambda d,lo,hi:fade(filt(noise(d),lo,hi)*np.sin(np.pi*T(d)/d)**2)
def souffle_(d,c0,c1,g=1): # bruit filtré glissant
    n=noise(d);t=T(d);w=np.linspace(0,1,len(n));return fade((filt(n,c0*.7,c0*1.5)*(1-w)+filt(n,c1*.7,c1*1.5)*w)*np.sin(np.pi*t/d)**1.3)*g
def tap(f=900,d=.06,q=60): t=T(d);return fade((np.sin(2*np.pi*f*t)+.7*filt(noise(d),f*.6,min(f*3,15000)))*np.exp(-t*q),.0006,.01)
def thump(f=70,d=.3,q=14): t=T(d);return fade(gliss(f*(1+1.2*np.exp(-t*40)))*np.exp(-t*q)+.25*filt(noise(d),60,600)*np.exp(-t*40),.001,.05)
@b('pop','poc','plic')
def _(d): h=R.choice([420,480,540,610]);t=T(.1);return fade(gliss(h*(1+t*13))*np.exp(-t*28),.001),.30
@b('clic')
def _(d): return seq((0,tap(2600,.02,240)),(.045,tap(1900,.025,220)*.7)),.34
@b('interrupteur')
def _(d): return seq((0,tap(700,.05,90)),(.03,tap(1700,.03,200))),.6
@b('toc')
def _(d): return seq((0,tap(420,.1,45)),(.17,tap(400,.1,45)*.9)),.6
@b('papier')
def _(d): return seq(*[(R.uniform(0,.22),filt(noise(.09),1800,8500)*np.sin(np.pi*T(.09)/.09)**2*R.uniform(.3,1)) for _ in range(6)]),.20
@b('deroule',cont=True)
def _(d): d=min(d,1.6);return suite(d,.045,lambda i:filt(noise(.07),1500,8000)*np.sin(np.pi*T(.07)/.07)**2*R.uniform(.4,1),.01),.20
@b('crayon')
def _(d): return seq(*[(i*.09,filt(noise(.08),2500,6500)*np.sin(np.pi*T(.08)/.08)*R.uniform(.5,1)) for i in range(3)]),.16
@b('ding')
def _(d): return norm(cloche_(88,1.)+.6*cloche_(95,1.)),.20
@b('idee')
def _(d): return seq((0,celes(79,1.)),(.09,celes(84,1.)),(.18,cloche_(91,1.)*.7)),.30
@b('etoile')
def _(d): m=int(R.choice([84,86,88,91,93,96]));return seq((0,celes(m,1.)),(.07,celes(m+7,1.)*.6)),.20,R.uniform(-.6,.6)
@b('clochette','sonnette')
def _(d): return ext('service',0,1.6),.22
@b('cloche')
def _(d): return ext('school',0,min(1.6,max(.8,d)),re=.3),.20
@b('cloche_lente')
def _(d): return ext('church',0,3.,re=1.6,v=.8),.20
@b('magie')
def _(d): g=[72,76,79,83,84,88,91,95,96,100];x=seq(*[(i*.055,celes(m,1.)*(.5+.05*i)) for i,m in enumerate(g)]);return norm(x),.26,.1
@b('boum')
def _(d): return norm(seq((0,thump(52,1.1,4.5)),(0,filt(ext('punch3',0,.55),None,1800)*.5))),.55
@b('boum_doux','poum_doux')
def _(d): return thump(62,.4,11),.42
@b('poum')
def _(d): return norm(thump(66,.45,10)+.4*fade(np.pad(ext('punch3',.05,.4),(0,max(0,int(.45*SR)-int(.4*SR))))[:int(.45*SR)])),.55
@b('bonk')
def _(d): t=T(.4);return norm(fade((np.sin(2*np.pi*330*t)+.6*np.sin(2*np.pi*815*t))*np.exp(-t*13),.001)+fade(thump(110,.4,18))),.55
@b('grave')
def _(d): t=T(1.8);return fade((np.sin(2*np.pi*49*t)+.6*np.sin(2*np.pi*73.4*t)+.25*filt(noise(1.8),60,240))*np.exp(-t*1.6),.03,.4),.38
@b('montee',cont=True)
def _(d): d=min(max(d,.6),2.);t=T(d);return fade(gliss(140*2**(t/d*1.6))*.5*(t/d)+filt(noise(d),900,6000)*(t/d)**2*.5,.02,.03),.32
@b('tic')
def _(d): return seq((0,tap(2100,.03,170)),(0,tap(900,.05,80)*.5)),.42
@b('horloge',cont=True)
def _(d): return suite(min(d,6),.5,lambda i:tap(2100 if i%2 else 1650,.04,140)),.30
@b('horloge_folle',cont=True)
def _(d): return suite(min(d,3),.09,lambda i:tap(R.choice([1300,1700,2200,2700]),.04,140)),.28
@b('compteur',cont=True)
def _(d): return suite(min(d,1.3),.045,lambda i:tap(1500+i*30,.03,190)),.20
@b('whoosh','whip')
def _(d): d=R.uniform(.28,.42);return wh(d,500,4200),.36,R.uniform(-.3,.3)
@b('zoom')
def _(d): return souffle_(.8,400,3800),.42
@b('glisse')
def _(d): t=T(.55);return fade(gliss(900*2**(-t*2.2))*np.sin(np.pi*t/.55)),.22
@b('chute')
def _(d): t=T(1.1);return fade(gliss(1500*2**(-t*2.3))*np.interp(t,[0,.1,1.1],[0,1,.5])),.16
@b('chute_longue',cont=True)
def _(d): d=min(d+.2,2.4);t=T(d);return fade(gliss(1700*2**(-t*1.3))*.5+wh(d,300,1600)*.8),.24
@b('retrecit')
def _(d): t=T(1.2);return fade(gliss(520*2**(-t*1.2)*(1+.03*np.sin(2*np.pi*9*t)))*np.exp(-t*1.2)),.22
@b('rembobine',cont=True)
def _(d): d=min(d,1.3);t=T(d);return fade(gliss(500+900*np.abs(np.sin(t*21)))*.4+filt(noise(d),2000,7000)*.3*np.abs(np.sin(t*38))),.24
@b('ralenti')
def _(d): t=T(1.6);return fade(gliss(210*2**(-t*1.1))*.8),.30
@b('boing')
def _(d): t=T(.5);h=R.choice([170,190,220]);return fade(gliss(h+h*t+45*np.sin(2*np.pi*17*t)*np.exp(-t*5))*np.exp(-t*6)),.30
@b('boing_long')
def _(d): t=T(1.8);return fade(gliss(130+60*np.sin(2*np.pi*3.1*t)*np.exp(-t*.6)+35*np.sin(2*np.pi*13*t))*np.exp(-t*1.4)),.30
@b('buzz','gresille')
def _(d): t=T(.32);return fade(np.sign(np.sin(2*np.pi*116*t))*.5+np.sign(np.sin(2*np.pi*123*t))*.4,.004,.02)*.6,.26
@b('bip')
def _(d): t=T(.13);return fade(np.sin(2*np.pi*1240*t)+.2*np.sin(2*np.pi*2480*t),.004,.02),.20
@b('scan',cont=True)
def _(d): d=min(d,2.);t=T(d);return fade(gliss(520+260*np.sin(2*np.pi*.8*t))*.4+.25*np.sin(2*np.pi*60*t)+suite(d,.42,lambda i:tap(1900,.06,60)*.6)[:len(t)],.1,.2),.20
@b('alarme',cont=True)
def _(d): return ext('alarm4',.3,min(d,2.2),re=.2),.20
@b('reveil',cont=True)
def _(d):
    q=lambda i:np.concatenate([fade(np.sign(np.sin(2*np.pi*2050*T(.06)))*.35+np.sin(2*np.pi*2050*T(.06))*.5) if k%2==0 else np.zeros(int(.025*SR)) for k in range(8)]);return suite(min(d,4),.5,q),.24
@b('reveil_loin',cont=True)
def _(d): x,g=B['reveil'](d);return filt(x,300,1800),.24
@b('klaxon')
def _(d): t=T(.32);return fade(scie(415,t,9,.8)+scie(523,t,9,.8),.006,.05)*.3,.22
@b('moteur',cont=True)
def _(d): return ext('engine1',1.2,min(d,6)+.1,at=.15,re=.3),.24
@b('crissement')
def _(d): t=T(1.3);h=1150+130*np.sin(2*np.pi*7*t)-250*t;return norm(fade((gliss(h)+.6*gliss(h*1.51)+.5*filt(noise(1.3),1200,3500))*np.interp(t,[0,.06,1,1.3],[0,1,.8,0]))),.32
@b('fusee',cont=True)
def _(d): d=min(d+.2,2.5);t=T(d);return fade(filt(noise(d),60,900)*np.interp(t,[0,.3,d],[.3,1,.7])+.3*filt(noise(d),1500,5000),.05,.3),.36
@b('avion',cont=True)
def _(d): return ext('avion1',9,min(d,4)+.2,at=.3,re=.4),.26
@b('sirene',cont=True)
def _(d): d=min(d,2.4);t=T(d);return fade(filt(gliss(np.where((t*1.6)%1<.5,660,880)),None,2200),.1,.4)*.6,.13
@b('velo',cont=True)
def _(d): return suite(min(d,3),.085,lambda i:tap(3200,.02,230)*(.5+.5*(i%2))),.16
@b('photo')
def _(d): return seq((0,tap(2400,.03,170)),(.05,filt(noise(.05),2500,9000)*np.exp(-T(.05)*50)*.8),(.09,tap(1700,.03,170))),.42
@b('tampon')
def _(d): return norm(seq((0,thump(95,.25,22)),(0,tap(520,.08,60)*.7))),.55
@b('caisse')
def _(d): return norm(seq((0,tap(1500,.05,90)),(.07,tap(1100,.05,90)),(.16,cloche_(93,1.)*1.2),(.17,cloche_(100,1.)*.7))),.30
@b('piece')
def _(d): return norm(seq((0,cloche_(95,.8)),(.08,cloche_(100,1.)))),.24
@b('machine',cont=True)
def _(d): return suite(min(d,1.4),.17,lambda i:seq((0,tap(300,.09,50)),(.05,filt(noise(.06),900,4000)*np.exp(-T(.06)*50)*.5))),.34
@b('usine',cont=True)
def _(d): d=min(d,4);x=suite(d,.42,lambda i:thump(82,.3,14));y=suite(d,.105,lambda i:tap(700 if i%4 else 1100,.05,80)*.4);n=min(len(x),len(y));return fade(x[:n]+y[:n]+.06*filt(noise(n/SR+.001)[:n],100,500),.05,.3),.34
@b('petrin')
def _(d): return seq((0,thump(110,.2,20)),(.35,thump(100,.2,20)*.8)),.45
@b('clavier',cont=True)
def _(d): return ext('type3',.35+R.uniform(0,3),min(d,3)+.05,re=.05),.30
@b('bureau',cont=True)
def _(d): return ext('type4',.2,min(d,4)+.1,re=.2),.14
@b('bureau_fou',cont=True)
def _(d): d=min(d,3.5);x=ext('type4',2,d,re=.2,v=1.35);return x,.20
@b('projecteur','vieux',cont=True)
def _(d): d=min(d,3);return suite(d,.055,lambda i:tap(1200,.03,160)*(.6+.4*(i%2))),.15
@b('neige_tv','tele',cont=True)
def _(d): d=min(d,3);return fade(filt(noise(d),1500,9000)*(1+.3*np.sign(np.sin(2*np.pi*50*T(d)))),.02,.1)*.4,.12
@b('radio')
def _(d): return seq((0,filt(noise(.35),1200,5000)*np.sin(np.pi*T(.35)/.35)*.5),(.3,gliss(np.interp(T(.5),[0,.5],[700,1700]))*.3*np.sin(np.pi*T(.5)/.5))),.26
@b('neon',cont=True)
def _(d): d=min(d,2.4);t=T(d);x=np.sign(np.sin(2*np.pi*100*t))*.3+.4*np.sin(2*np.pi*200*t);g=(np.interp(t,np.arange(0,d+.1,.06),(R.random(len(np.arange(0,d+.1,.06)))>.35)*1.));return fade(filt(x*g,180,3500),.01,.2),.15
@b('bourdon',cont=True)
def _(d): d=min(d+.2,4);t=T(d);return fade(np.sin(2*np.pi*55*t)+.5*np.sin(2*np.pi*58.3*t)+.3*np.sin(2*np.pi*110.7*t),.3,.5)*.6,.30
@b('mouche','mouche_nez',cont=True)
def _(d): d=min(d,2.4);t=T(d);h=205+26*np.sin(2*np.pi*1.7*t)+12*np.sin(2*np.pi*5.3*t);return fade(sum(np.sin(2*np.pi*k*np.cumsum(h)/SR)/k for k in range(1,9))*(.55+.45*np.sin(2*np.pi*.9*t+1)),.1,.2)*.5,.13
@b('grillon',cont=True)
def _(d): d=min(d+.2,6);t=T(d);x=np.sin(2*np.pi*4350*t)*(np.sin(2*np.pi*29*t)>0)*((t*1.45)%1<.42)+.6*np.sin(2*np.pi*4720*t)*(np.sin(2*np.pi*33*t)>0)*(((t+.31)*1.2)%1<.38);return fade(filt(x,3500,6500),.3,.4),.055
@b('nuit',cont=True)
def _(d): x,g=B['grillon'](d);return x,.06
@b('oiseaux','aube',cont=True)
def _(d): return ext('bird5',0,min(d+.3,4.6),at=.1,re=.4),.18
@b('mouettes',cont=True)
def _(d): return norm(suite(min(d,1.6),.42,lambda i:crie(.32,[(0,1250),(.08,1650),(.32,1050)],[(0,'e'),(.32,'a')],.03))),.13
@b('vent',cont=True)
def _(d): d=min(d+.3,6);t=T(d);w=.5+.5*np.sin(2*np.pi*.23*t+R.uniform(0,6));n=noise(d);return fade(filt(n,180,520)*(1-w)+filt(n,420,1100)*w,.4,.5),.13
@b('ville',cont=True)
def _(d): d=min(d+.3,6);t=T(d);x=filt(noise(d),70,520);k=suite(d,1.13,lambda i:fade(scie(R.choice([330,392,440]),T(.3),7,.9),.01,.08)*.05*(R.random()<.6),.3)[:len(t)];return fade(x+k,.3,.4),.14
@b('eau','eau_fine',cont=True)
def _(d): return ext('river3',4,min(d+.1,3),at=.1,re=.2),.16
@b('bulles',cont=True)
def _(d): return seq(*[(R.uniform(0,min(d,1.8)),(lambda h:fade(gliss(h*(1+T(.09)*9))*np.exp(-T(.09)*26),.002))(R.uniform(300,900))*R.uniform(.4,1)) for _ in range(12)]),.24
@b('goutte')
def _(d): t=T(.14);return fade(gliss(620+1700*t**.7)*np.exp(-t*19),.001),.32
@b('splat')
def _(d): return norm(seq((0,filt(noise(.2),250,2600)*np.exp(-T(.2)*20)),(.02,thump(120,.18,22)*.8),(.1,filt(noise(.12),900,4500)*np.exp(-T(.12)*30)*.4))),.45
@b('casse','fracas','verre')
def _(d): x=ext('casse',.12,1.3,re=.4);g=seq(*[(R.uniform(0,.35),fade(np.sin(2*np.pi*R.uniform(2600,7200)*T(.35))*np.exp(-T(.35)*R.uniform(9,18)),.0006)*R.uniform(.2,.6)) for _ in range(14)]);return norm(seq((0,x),(.02,g*.6))),.38
@b('explosion')
def _(d): return ext('expl1',0,2.6,re=1.2),.55
@b('tonnerre')
def _(d): return ext('thunder4',.75,2.6,re=1.1),.42
@b('porte')
def _(d): return ext('close5',.4,.9,re=.3),.36
@b('fenetre')
def _(d): return seq((0,filt(noise(.35),500,2600)*np.sin(np.pi*T(.35)/.35)*.35),(.33,tap(320,.12,40))),.42
@b('porte_cogne')
def _(d): return norm(seq((0,thump(74,.35,13)),(.0,ext('punch3',.05,.4)*.6))),.6
@b('panneau','ascenseur')
def _(d): return norm(seq((0,tap(260,.18,26)),(.0,cloche_(76,.8)*.25))),.36
@b('poubelle')
def _(d): return ext('casse',.12,.9,re=.4,v=1.3),.26
@b('lit')
def _(d): return seq((0,wh(.4,250,1400)*.6),(.22,thump(85,.25,18))),.42
@b('echelle')
def _(d): return seq((0,tap(780,.12,30)),(.02,tap(1240,.12,34)*.5)),.32
@b('balai')
def _(d): return seq((0,wh(.3,1200,5200)),(.36,wh(.3,1400,5600)*.8)),.26
@b('frotte')
def _(d): return suite(.8,.16,lambda i:wh(.15,900,3800)),.28
@b('pied','pied_ballon')
def _(d): return thump(120,.18,24),.55
@b('genou')
def _(d): return seq((0,thump(92,.22,20)),(.05,thump(88,.2,22)*.7)),.5
def pasf(f,g,pas): return lambda d:(suite(min(d,5),pas,lambda i:(filt(noise(.08),160,1300)*.8+.7*np.sin(2*np.pi*(f+8*(i%2))*T(.08)))*np.exp(-T(.08)*48)),g)
for n,a in dict(pas=(95,.30,.40),pas_nuit=(90,.22,.52),pas_lents=(88,.30,.62),pas_rapides=(105,.32,.185),pas_lourd=(60,.42,.55)).items(): B[n]=pasf(*a); TEMPS.add(n)
@b('galop',cont=True)
def _(d): return suite(min(d,3.2),.46,lambda i:seq((0,tap(520,.07,60)),(.12,tap(440,.07,60)),(.24,tap(560,.07,60)*.8))),.34
@b('tremble',cont=True)
def _(d): d=min(d,1.6);t=T(d);return fade(suite(d,.06,lambda i:tap(R.choice([500,620,740]),.05,70)*R.uniform(.5,1))[:len(t)],.02,.1),.24
@b('frisson')
def _(d): return norm(seq(*[(i*.05,stacc(m,.2)*(.5+i*.03)) for i,m in enumerate([86,87]*8)])),.18
@b('coeur',cont=True)
def _(d): return suite(min(d,5),.86,lambda i:seq((0,thump(56,.2,18)),(.2,thump(50,.2,20)*.75))),.62
@b('tir')
def _(d): return norm(seq((0,filt(noise(.18),600,5000)*np.exp(-T(.18)*30)),(0,thump(150,.15,26)))),.4
@b('pique')
def _(d): t=T(.16);return fade(gliss(1500+2600*t)*np.exp(-t*16),.002),.24
@b('araignee')
def _(d): return norm(seq(*[(i*.045,pizz(int(80+R.integers(0,9)),.1)*R.uniform(.5,1)) for i in range(14)])),.20
@b('os')
def _(d): return norm(seq(*[(i*.075,marim(m,.2)) for i,m in enumerate([84,79,86,81,88])])),.28
@b('croc')
def _(d): return suite(.42,.14,lambda i:filt(noise(.07),900,6500)*np.exp(-T(.07)*38)),.34
@b('papillon')
def _(d): return wh(.2,2000,6000),.1
@b('scratch')
def _(d): t=T(.62);h=np.interp(t,[0,.1,.2,.32,.62],[700,2100,600,1900,220]);n=noise(.62);return norm(fade(sum(np.sin(2*np.pi*k*np.cumsum(h)/SR)/k for k in(1,2,3,4))*.5+filt(n,900,5500)*np.abs(np.sin(t*24))*.9,.002,.05)),.55
@b('cotillon','sitcom')
def _(d): return ext('laugh4',.1,2.1,re=.5),.26
@b('gong')
def _(d): t=T(2.6);return fade(sum(np.sin(2*np.pi*98*r*t+r)*np.exp(-t*q)*g for r,q,g in((1,1.1,1),(1.52,1.5,.7),(2.17,2,.6),(2.9,2.6,.5),(4.1,3.4,.4),(5.6,5,.3)))*.4,.012,.8),.34
@b('roulement',cont=True)
def _(d): d=min(max(d,.6),2.2);x=suite(d,.045,lambda i:caisse_()*R.uniform(.6,1),.004)[:int(d*SR)];return fade(x*np.linspace(.35,1,len(x)),.02,.04),.34
@b('puissance')
def _(d): return ext('laser5',.2,1.8,re=.5),.22
@b('heros','fanfare')
def _(d): return norm(seq((0,cuivre(67,.1)),(.13,cuivre(67,.1)),(.26,cuivre(67,.1)),(.39,cuivre(72,.7)),(.39,cuivre(76,.7)*.8),(.39,cuivre(79,.7)*.8),(.39,timb()*.5))),.30
@b('victoire')
def _(d): return norm(seq(*[(i*.09,siffl(m,.1)*.9) for i,m in enumerate([72,76,79,84])],(.36,marim(84,.5)))),.26
@b('jeu')
def _(d): return seq(*[(i*.08,fade(np.sign(np.sin(2*np.pi*hz(m)*T(.075))),.002,.01)*.4) for i,m in enumerate([76,79,88,84,86,91])]),.20
@b('jingle')
def _(d): return norm(seq(*[(i*.14,marim(m,.4)) for i,m in enumerate([79,76,79,84])],*[(i*.14,celes(m+12,.4)*.5) for i,m in enumerate([79,76,79,84])],(.56,cloche_(91,1.)*.6))),.32
@b('titre')
def _(d): return norm(seq((0,timb()*1.3),(0,cymb()),(0,ext('punch3',.05,.5)*.4))),.5
@b('triste')
def _(d): return norm(seq(*[(i*.27,corde(m,.3)) for i,m in enumerate([67,66,65])],(.81,corde(64,.9)))),.16
@b('violon')
def _(d): return norm(seq((0,corde(88,1.1)),(0,corde(89,1.1)*.8))),.13
@b('hein')
def _(d): return crie(.34,[(0,190),(.34,330)],[(0,'oe'),(.34,'e')],.04),.17
@b('suspense','suspense_doux')
def _(d): return norm(seq((0,corde(45,1.6)),(0,corde(51,1.6)),(0,corde(57,1.6)*.7),(0,timb()*.5))),.28
@b('vertige',cont=True)
def _(d): d=min(d,2.);t=T(d);return fade(gliss(300+90*np.sin(2*np.pi*1.3*t))*.5+gliss(452+130*np.sin(2*np.pi*1.1*t+1))*.4,.1,.3),.17
@b('boite_musique')
def _(d): return seq(*[(i*.24,boite(m,1.)) for i,m in enumerate([84,88,91,88,86,84])]),.16
@b('choeur')
def _(d): return norm(sum(choeur_(m,1.7) for m in(60,64,67,72))),.24
@b('aube_douce')
def _(d): return norm(sum(choeur_(m,2.4) for m in(57,64,69,72))),.18
@b('reve')
def _(d): return seq(*[(i*.05,harpe(m,1.)*.8) for i,m in enumerate([60,64,67,71,72,76,79,83,84,88,91,95])]),.24
@b('onde')
def _(d): t=T(1.7);return fade(gliss(320*2**(-t*.5)+10*np.sin(2*np.pi*6*t))*np.exp(-t*1.3)*.7+souffle_(1.7,500,2500)*.5,.01,.3),.30
@b('ukulele')
def _(d): return seq(*[(i*.03,uke(m,.9)) for i,m in enumerate([67,60,64,69])]),.24
@b('guitare')
def _(d): return norm(seq(*[(j*.38+i*.022,guit(m,.6)) for j,ac in enumerate([(52,59,64,67,71),(50,57,62,66,69),(48,55,60,64,67)]) for i,m in enumerate(ac)])),.30
@b('guitare_faux')
def _(d): return norm(seq(*[(j*.3+i*.02,guit(m,.5)) for j,ac in enumerate([(52,58,65,68),(49,57,62,67),(47,55,61,63)]) for i,m in enumerate(ac)])),.22
@b('concert',cont=True)
def _(d): return ext('acclame',4.5,min(d+.2,3.),at=.05,re=.3),.24
@b('foule','applaudit',cont=True)
def _(d): return ext('applau',1.,min(max(d,.8)+.4,3.4),at=.05,re=.7),.24
@b('foule_loin',cont=True)
def _(d): return filt(ext('stade',22,min(d+.3,3.),at=.2,re=.5),None,1800),.20
@b('cri_joie','youhou')
def _(d): return ext('acclame',4.3,min(max(d,.7),1.5)+.2,at=.03,re=.5),.22
@b('foule_folle','dispute',cont=True)
def _(d): d=min(d+.1,3);return fade(rumeur(4.,16)[:int(d*SR)].mean(1)*1.4,.05,.3),.24
@b('murmures','bavarde',cont=True)
def _(d): d=min(d+.1,3.4);x=rumeur(4.,8)[:int(d*SR)].mean(1);return fade(filt(x,900,5000)*1.6,.2,.4),.16
@b('rire','rire_heros')
def _(d): return ext('laugh3',.2,1.5,re=.4),.26
@b('petits_cris')
def _(d): return norm(seq(*[(R.uniform(0,.7),crie(.22,[(0,620),(.1,880),(.22,560)],[(0,'i'),(.22,'a')])*R.uniform(.5,1)) for _ in range(7)])),.18
@b('cri')
def _(d): return fade(norm(son('cri')),.005,.1),.24
@b('cri_rage')
def _(d): return crie(1.1,[(0,170),(.15,290),(1.1,210)],[(0,'a'),(.6,'a'),(1.1,'oe')],.09),.2
@b('effort')
def _(d): return crie(.32,[(0,150),(.32,118)],[(0,'oe'),(.32,'n')],.12),.18
@b('grogne')
def _(d): return crie(.75,[(0,112),(.3,130),(.75,88)],[(0,'n'),(.4,'oe'),(.75,'n')],.14),.20
@b('pleure')
def _(d): return norm(seq(*[(i*.36,crie(.33,[(0,390+30*(i%2)),(.33,270)],[(0,'oe'),(.33,'a')],.08)*(1-.12*i)) for i in range(4)])),.17
@b('toux')
def _(d): return norm(seq(*[(i*.27,crie(.17,[(0,210),(.17,130)],[(0,'a'),(.17,'oe')],.5,(.003,.08))) for i in range(3)])),.22
@b('soupir','souffle')
def _(d): return souffle_(1.,1500,650),.26
@b('halete')
def _(d): return suite(1.2,.22,lambda i:souffle_(.18,1700 if i%2 else 1200,900)),.24
def baille_(d=2.6,f=1.,b0=.0):
    k=d/2.6;return crie(d,[(0,150*f),(.5*k,205*f),(1.3*k,262*f),(2.*k,190*f),(d,105*f)],[(0,'n'),(.45*k,'oe'),(1.1*k,'a'),(1.9*k,'a'),(2.3*k,'o'),(d,'n')],.10+b0,(.25*k,.4*k))
@b('baillement') # inspiration puis bâillement joué par la voix du héros
def _(d): t=T(.95);y=son('baille');return norm(seq((0,filt(noise(.95),500+0,2400)*np.interp(t,[0,.7,.95],[0,1,.1])*.10),(.72,norm(y)))),.40
@b('baillement_foule')
def _(d): return norm(seq(*[(R.uniform(0,.5),baille_(R.uniform(1.3,1.8),R.uniform(.75,1.8))) for _ in range(9)])),.30
@b('baillement_terre')
def _(d): return norm(baille_(1.9,.45)),.42
def ronf(f=1.,sif=1): # ronflement + sifflement
    a=T(.95);x=filt(noise(.95),180*f,900*f)*(.35+.65*(np.sin(2*np.pi*27*f*a)>0))*np.sin(np.pi*a/.95)**.7;bb=T(.75);y=gliss((1250-420*bb/.75)*f+20*np.sin(2*np.pi*7*bb))*np.sin(np.pi*bb/.75)*.16*sif;return norm(seq((0,norm(x)),(1.15,y)))
@b('ronfle')
def _(d): return ronf(1.),.26
@b('ronfle_chien')
def _(d): return ronf(1.9),.17
@b('chien','aboie')
def _(d): return seq((0,ext('bark1',0,.38)),(.42,ext('bark1',0,.38)*.8)),.24
@b('poule')
def _(d): return norm(seq(*[(i*.16,crie(.09,[(0,560),(.09,470)],[(0,'oe'),(.09,'a')],.1,(.004,.03))*.6) for i in range(3)],(.5,crie(.34,[(0,600),(.1,980),(.34,680)],[(0,'a'),(.34,'e')],.1)))),.22
@b('rats')
def _(d): return seq(*[(R.uniform(0,1.),fade(gliss(3300+700*np.sin(2*np.pi*20*T(.08)))*np.sin(np.pi*T(.08)/.08))*R.uniform(.3,1)) for _ in range(8)]),.12
@b('roucoule')
def _(d): return norm(suite(1.3,.44,lambda i:crie(.36,[(0,330),(.12,410),(.36,320)],[(0,'u'),(.36,'u')],.02)*(1+.4*np.sin(2*np.pi*24*T(.36)))[:int(.36*SR)])),.17
def bele(f,d=.7): t=T(d);n=len(t);g=glotte(f*(1+.05*np.sin(2*np.pi*8.5*t)),.06);return norm(fade(bouche(g,[(0,'e'),(d,'a')])*(1+.55*np.sin(2*np.pi*8.5*t)),.03,.12))
@b('belle')
def _(d): return bele(330),.20
@b('belle_lente')
def _(d): return bele(205,1.1),.20
@b('baleine')
def _(d): t=T(2.2);return fade(gliss(np.interp(t,[0,.7,1.3,2.2],[210,400,330,150])*(1+.02*np.sin(2*np.pi*5*t)))*np.sin(np.pi*t/2.2)+.3*gliss(np.interp(t,[0,.7,1.3,2.2],[420,800,660,300]))*np.sin(np.pi*t/2.2)),.22
@b('telephone',cont=True)
def _(d): return ext('notif2',0,1.2,re=.4),.22
@b('pizza')
def _(d): return crie(1.,[(0,120),(.3,170),(1.,85)],[(0,'a'),(1.,'o')],.25),.24
B['silence']=lambda d:(np.zeros(10),0)
if __name__=='__main__':
    import sys,time
    ev=json.load(open(RAC/'episodes'/(sys.argv[1] if len(sys.argv)>1 else 'sommeil')/'evts.json'))['evts']; N=sorted({n for _,n in ev}); print('manquants :',[n for n in N if n not in B]); a=time.time()
    for n in N:
        r=B[n](1.5); assert np.isfinite(r[0]).all(),n; m=abs(r[0]).max(); rms=np.sqrt((r[0]**2).mean()); print(n,f'{len(r[0])/SR:.1f}s pic {m:.2f} niveau {20*np.log10(rms*r[1]+1e-6):.0f}',end=' | ')
    print(time.time()-a)
