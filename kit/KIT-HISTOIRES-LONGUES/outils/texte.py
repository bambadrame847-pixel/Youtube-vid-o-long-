# tire le script des plans : script.txt + vo/partN.txt (à envoyer à Fish Audio) + durées provisoires pour les planches
import json
from commun import *
P = plans(); T = [a for a, b, c in P]; n = sum(len(mots(t)) for t in T); d = n/4.3
brut = len(re.findall(r'^\s*s\(', lire("assets/shots.js"), re.M))
if brut != len(P): print("ATTENTION : %d lignes s(...) mais %d reconnues. Chaque plan doit tenir sur UNE ligne : s(\"texte\", \"réglages\", ..." % (brut, len(P)))
print(len(P), "plans |", n, "mots | durée estimée %d min %02d | %.1f s par plan | %d octets de voix" % (d//60, d % 60, d/max(1, len(P)), len(" ".join(T).encode())))
if d < 500: print("-> trop court pour 8 minutes : viser 2 300 à 2 600 mots")
for i, t in enumerate(T):
    if len(mots(t)) > 32: print("-> plan %d trop long (%d mots), à couper en deux : %s..." % (i, len(mots(t)), t[:50]))
ecrire("script.txt", "\n".join(T)+"\n"); json.dump([[a, b] for a, b, c in P], open("vo/plans.json", "w", encoding="utf8"), ensure_ascii=False)
for f in glob.glob("vo/part*.txt"): os.remove(f)
L, c = [], ""
for t in T:
    if len(c)+len(t) > 1900: L.append(c); c = ""
    c += (" " if c else "")+t
L.append(c)
for i, x in enumerate(L): ecrire("vo/part%d.txt" % (i+1), x)
print(len(L), "parties dans vo/part1.txt ... vo/part%d.txt  ->  enregistrer les voix en vo/p1.mp3 ... vo/p%d.mp3" % (len(L), len(L)))
if not os.path.exists("vo/cale.json"):      # minutage provisoire tant que la voix n'existe pas
    t, TM = 0., []
    for x in T: TM.append(round(t, 2)); t += max(.9, len(mots(x))/4.3)
    ecrire("assets/times.js", "export const DUR = %.2f, TM = %s;\n" % (t+1, json.dumps(TM)))
