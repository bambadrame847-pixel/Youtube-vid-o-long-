"""French version of ep01: same picture edit, re-timed on the French voice (piecewise-linear time warp)."""
import json, numpy as np
D='episodes/ep01_fr/'
R="""Voilà 0 comment .32 Sadio .48 Mané .8 a 1.12 ridiculisé 1.2 toute 1.84 une 2.08 défense. 2.24/2.72 Kingsley 3.04 Coman 3.44 file 3.76 sur 4.0 son 4.16 aile, 4.32/4.56 avec 4.72 deux 5.04 défenseurs 5.12 à 5.6 ses 5.68 trousses. 5.84/6.24 Maintenant, 6.48/6.96 regardez 7.12 Ibañez. 7.52/8.08 Il 8.4 revient 8.48 à 8.72 toute 8.88 vitesse 9.04 pour 9.44 couper 9.6 la 9.76 passe. 9.92/10.32 Coman 10.56 pourrait 10.88 ralentir 11.12 et 11.6 attendre 11.68 du 12.0 soutien. 12.16/12.56 Mais 13.0 à 13.16 la 13.24 place, 13.32/13.72 il 13.8 allonge 13.96 la 14.28 jambe, 14.36/14.68 et 14.92 glisse 15.0 le 15.24 ballon 15.32 juste 15.64 à 15.88 temps. 15.96/16.2 Ibañez 16.6 arrive 17.08 un 17.32 pas 17.4 trop 17.56 tard. 17.72/18.04 Maintenant, 18.28/18.68 observez 18.84 l'espace. 19.32/19.8 Le 20.12 ballon 20.2 roule 20.52 tranquillement, 20.76/21.32 et 21.48 personne 21.56 n'est 21.96 là 22.12 pour 22.2 l'arrêter. 22.36/22.84 Et 23.08 voilà 23.24 Mané, 23.48/23.88 complètement 23.96 seul. 24.44/24.76 Il 25.08 pourrait 25.16 prendre 25.48 le 25.72 temps 25.88 de 26.04 contrôler. 26.12/26.6 Mais 27.04 Mané 27.2 voit 27.52 autre 27.68 chose. 27.84/28.24 Regardez 28.48 Mendy. 28.88/29.36 Son 29.52 propre 29.76 défenseur 30.08 est 30.56 juste 30.64 devant 30.88 lui, 31.12/31.36 et 31.6 lui 31.68 bouche 31.84 la 32.08 vue. 32.16/32.4 Alors 32.64 Mané 32.88 frappe 33.2 en 33.44 une 33.52 touche, 33.68/34.0 à 34.16 ras 34.24 de 34.4 terre, 34.48/34.88 du 34.96 pied 35.12 droit. 35.28/35.52 Le 35.84 ballon 35.92 passe 36.24 devant 36.48 deux 36.72 défenseurs, 36.8/37.44 qui 37.6 n'ont 37.68 pas 37.84 le 38.0 temps 38.08 de 38.24 réagir. 38.32/38.88 Mais 39.12 regardez 39.2 Al-Hamdan. 39.68/40.24 Il 40.72 est 40.8 sur 40.88 la 41.04 trajectoire, 41.12/41.84 et 42.0 il 42.16 pourrait 42.24 facilement 42.48 toucher 42.96 le 43.2 ballon. 43.36/43.6 À 44.0 la 44.08 place, 44.16/44.56 il 44.72 le 44.8 laisse 44.88 filer 45.12 entre 45.36 ses 45.6 jambes. 45.76/46.08 Mendy 46.4 plonge 46.72 de 47.04 tout 47.12 son 47.28 long, 47.52/47.68 mais 47.92 le 48.08 ballon 48.16 glisse 48.4 hors 48.72 de 48.88 portée 48.96 de 49.28 son 49.36 gant, 49.52/49.76 passe 50.0 au 50.24 ras 50.32 du 50.48 second 50.56 poteau, 50.88/51.2 et 51.44 termine 51.52 au 51.92 fond 52.0 des 52.16 filets. 52.24/52.56""".split()
W=[]
for w,t in zip(R[::2],R[1::2]):
    a,_,b=t.partition('/'); W.append({'w':w,'s':float(a),'e':float(b) if b else None})
for a,b in zip(W,W[1:]):
    if a['e'] is None: a['e']=b['s']
    assert a['s']<a['e']<=b['s'],(a,b)
json.dump(W,open(D+'words.json','w'),ensure_ascii=False,indent=0)
open(D+'script.txt','w').write(' '.join(w['w'] for w in W)+'\n')
A=[(0,0),(.978,.8),(3.3,3.04),(3.733,3.44),(5.333,4.72),(6.844,6.48),(7.378,7.52),(7.911,8.4),(10.4,10.56),(13.1,13.0),(13.722,13.96),(14.967,15.0),(17.011,16.6),(18.7,18.28),(19.856,20.12),(23.233,23.08),(23.767,23.48),(25.456,25.08),(27.8,27.04),(29.45,28.48),(29.756,28.88),(30.289,29.52),(33.578,32.64),(33.756,32.88),(36.6,35.84),(39.444,39.12),(40.244,39.68),(41.433,40.72),(43.922,44.0),(45.7,45.76),(46.15,46.4),(47.833,47.92),(49.611,49.52),(49.967,50.0),(50.767,50.88),(52.367,52.6),(53.567,53.8)]
w=lambda t:float(np.interp(t,*zip(*A)))
E=json.load(open('episodes/ep01/episode.json')); t=tn=0.0; last=None; cuts=[]
for x in E['edl']:
    d=x['freeze'] if 'freeze' in x else round((x['to']-x['from'])/x['speed']*60)/60
    if 'from' in x:
        if last is not None and abs(x['from']-last)>.05: cuts.append((t,tn))
        last=x['to']
    t+=d; n=max(1,round((w(t)-tn)*60))
    if 'freeze' in x: x['freeze']=round(n/60,4)
    else: x['speed']=round((x['to']-x['from'])*60/n,5); print(x)
    tn+=n/60
total=tn; print('total',total,cuts)
for k in E['camera']:
    k['t']=next((b-1e-3 for a,b in cuts if abs(a-k['t'])<.12),w(k['t'])) if k.get('cut') else w(k['t'])
cn=[b for _,b in cuts]
for q,k in enumerate(E['camera']):   # the key before a cut must stay before it
    if q+1<len(E['camera']) and E['camera'][q+1].get('cut'): k['t']=min(k['t'],E['camera'][q+1]['t']-.02)
for f in E['fx']:
    if f['type']=='flash': f['at']=round(w(f['at']+.42*f['dur'])-.42*f['dur'],3)
    elif f['type']=='subscribe': f['at']=round(total-f['dur'],3)
    else: f['from'],f['to']=round(w(f['from']),3),round(w(f['to']),3)
E['source']='../ep01/src/source.mp4'
for i in E['interp']: i['file']='../ep01/'+i['file']
E['final_name']='BAMBIX_ep01_FR_mane_al_ahli.mp4'
json.dump(E,open(D+'episode.json','w'),indent=1,ensure_ascii=False)
