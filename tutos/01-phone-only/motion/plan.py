# Ordre des morceaux de voix (source, début, fin dans le fichier) et des extraits avec leur propre son.
import json, os
ici = os.path.dirname(os.path.abspath(__file__)); t = 0.2; voix = []; ins = []
def v(id, src, de=0, a=None, puis=.5):
    global t
    w = json.load(open(f'{ici}/../voix/ma-voix-{src}-mots.json')); a = a or w[-1][2] + .3; voix.append(dict(id=id, src=src, de=de, a=a, t=round(t, 3))); t += a - de + puis
def e(nom, src, de, d, puis=.3):
    global t
    ins.append(dict(nom=nom, src=src, de=de, d=d, t=round(t, 3))); t += d + puis
v('01', '01'); t = 20.75; v('02', '02'); t = 47.7; v('02b', '02b', puis=.2)
v('03', '03', 0, 9.2, 5.6); v('03b', '03', 9.4); v('04', '04', 0, 29.9, 5.6); v('04b', '04', 30.3, None); v('05', '05'); v('06', '06'); v('07', '07', 0, 40.8, 6.2); v('07b', '07', 41.6)
v('08', '08', 0, 21.1, .2); v('08b', '08b', puis=.1); e('wl', 'wl', 0, 15, .3); v('08c', '08', 21.8)
v('09', '09', 0, 7.15, .1); e('muet', None, 11.3, 3.5, .15); v('09b', '09', 8.3, 9.6, .05); e('dance', 'film', 11.3, 3.6, .2); v('09c', '09', 10.5)
v('10', '10', puis=.5); e('film', 'film', 0, 82.75, .15); v('11', '11', puis=0); t += 8
json.dump(dict(fin=round(t, 2), voix=voix, extraits=ins), open(ici + '/plan.json', 'w'), indent=1); print(f'{t // 60:.0f} min {t % 60:.0f}'); print([(x['id'], x['t']) for x in voix], [(x['nom'], x['t']) for x in ins])
