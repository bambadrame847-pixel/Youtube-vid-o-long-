# VOIX -> TEMPS. Entrées : vo/p1.mp3, p2.mp3... et vo/plans.json = [[role, texte dit], ...]
# Sorties : vo/vo.wav et times.json = { DUR, TM: début de chaque plan, ENV: niveau tous les 1/100 s }
# python studio/voix.py fr      (code de la langue de la vidéo)
import json, subprocess, sys, os, re, glob, difflib, unicodedata, numpy as np
FF = os.environ.get("FFMPEG", "ffmpeg"); SR = 48000; LANG = sys.argv[1]; BLANC = .42
def lire(f):
    r = subprocess.run([FF, "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                       capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)
def niveau(x, h): return np.array([np.sqrt(np.mean(x[a*h:(a+1)*h]**2)) for a in range(len(x)//h)])
# 1. les blancs de plus de 0,42 s sont raccourcis à 0,42 s ; la vitesse de la voix ne change JAMAIS
h = SR//100; morceaux = []; g = int(BLANC*100)
for f in sorted(glob.glob("vo/p*.mp3"), key=lambda f: int(re.findall(r"\d+", os.path.basename(f))[0])):
    x = lire(f); n = niveau(x, h); q = n < max(.008, .05*np.percentile(n, 95))
    garde = np.ones(len(x), bool); a = 0
    while a < len(q):
        b = a
        while b < len(q) and q[b]: b += 1
        if b-a > g+3: garde[(a+g//2)*h:(b-(g-g//2))*h] = False
        a = max(b, a+1)
    morceaux += [x[garde], np.zeros(int(.25*SR), np.float32)]
y = np.concatenate(morceaux)
# sons parasites entre deux répliques (souffle, murmure, « hum ») : vo/coupes.json = [[début, fin], ...]
if os.path.exists("vo/coupes.json"):
    garde = np.ones(len(y), bool)
    for a, b in json.load(open("vo/coupes.json")): garde[int(a*SR):int(b*SR)] = False
    y = y[garde]
subprocess.run([FF, "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af",
                "loudnorm=I=-16:TP=-1.5:LRA=9", "-ar", "48000", "-ac", "1", "vo/vo.wav"],
               input=y.astype(np.float32).tobytes(), check=True)
# 2. instant de chaque mot (supprimer vo/words.json après toute nouvelle prise)
if not os.path.exists("vo/words.json"):
    from faster_whisper import WhisperModel
    p = np.interp(np.arange(0, len(y), 3), np.arange(len(y)), y).astype(np.float32)
    m = WhisperModel("small", device="cpu", compute_type="int8")
    w = [[k.word.strip(), round(float(k.start), 2), round(float(k.end), 2)]
         for s in m.transcribe(p, language=LANG, word_timestamps=True)[0] for k in s.words]
    json.dump(w, open("vo/words.json", "w", encoding="utf8"), ensure_ascii=False)
W = json.load(open("vo/words.json", encoding="utf8")); z = niveau(y, h); fort = .05*np.percentile(z, 95)
for i in range(len(W)-1):
    a, b = W[i][2]+.1, W[i+1][1]-.1
    if b-a > .45 and (z[int(a*100):int(b*100)] > fort).mean() > .2:
        print("SON HORS SCRIPT, à écouter ou à couper : %.2f -> %.2f, entre" % (a, b), W[i][0], "et", W[i+1][0])
# 3. le script et la transcription sont alignés mot à mot
def norme(s):
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn" and c.isalnum())
def mots(s):
    L = [norme(z) for z in re.split(r"[\s'\u2019-]+", s)]
    if LANG in ("ja", "zh", "th"): L = list("".join(L))      # langues sans espaces
    return [z for z in L if z]
plans = json.load(open("vo/plans.json", encoding="utf8")); sw, premier = [], []
for p in plans: premier.append(len(sw)); sw += mots(p[1])
tk = []
for w, a, b in json.load(open("vo/words.json", encoding="utf8")):
    z = mots(w); tk += [(k, a+(b-a)*i/len(z)) for i, k in enumerate(z)]
T = [None]*len(sw); ok = 0
S = difflib.SequenceMatcher(None, sw, [k for k, _ in tk], autojunk=False)
for o, i1, i2, j1, j2 in S.get_opcodes():
    if o == "equal":
        for k in range(i2-i1): T[i1+k] = tk[j1+k][1]; ok += 1
    elif o == "replace":
        for k in range(i2-i1): T[i1+k] = tk[min(j2-1, j1+int(k*(j2-j1)/(i2-i1)))][1]
    else: print("ÉCART", o, "script:", " ".join(sw[i1:i2]), "| entendu:", " ".join(k for k, _ in tk[j1:j2]))
connus = [i for i, v in enumerate(T) if v is not None]
T = np.maximum.accumulate(np.interp(range(len(T)), connus, [T[i] for i in connus])+np.arange(len(T))*1e-4)
# 4. la coupe tombe dans le silence, juste avant le premier mot du plan
e = niveau(y, h); sil = e < max(.01, .06*np.percentile(e, 95)); debut = [0.0]
for i in premier[1:]:
    c = int(T[i]*100); t = T[i]
    for d in sorted(range(-35, 30), key=abs):
        if 0 <= c+d < len(sil)-1 and sil[c+d] and not sil[c+d+1]: t = (c+d)/100; break
    debut.append(round(max(debut[-1]+.2, t-.05), 3))
if os.path.exists("vo/corrections.json"):                  # instants corrigés à la main : {"36": 54.67}
    for k, v in json.load(open("vo/corrections.json")).items(): debut[int(k)] = v
DUR = round(len(y)/SR+1.1, 2); env = np.clip(e/np.percentile(e, 95), 0, 1)
json.dump({"DUR": DUR, "TM": debut, "ENV": [round(float(v), 2) for v in env]}, open("times.json", "w"))
d = np.diff(debut+[DUR])
print("mots", len(sw), "reconnus", ok, "| durée %d min %02d" % (DUR//60, DUR % 60), "| plans", len(debut),
      "| min %.2f moyenne %.2f max %.2f" % (d.min(), d.mean(), d.max()))
print("plans trop courts, à vérifier :",
      [(i, plans[i][1][:30], round(float(v), 2)) for i, v in enumerate(d) if v < .4])
