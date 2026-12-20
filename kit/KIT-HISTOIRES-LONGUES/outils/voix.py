# vo/p1.mp3, p2.mp3... -> blancs coupés, mots horodatés, début exact de chaque plan. Options : re (retranscrire), gap=12 (silence gardé, en centièmes)
import json, subprocess, sys, difflib, unicodedata, types, importlib.util, numpy as np
from commun import *
k_ = types.ModuleType("pkg_resources"); k_.resource_filename = lambda m, p: os.path.join(os.path.dirname(importlib.util.find_spec(m).origin), p); sys.modules.setdefault("pkg_resources", k_)
FF = ffmpeg(); SR = 48000; F = sorted(glob.glob("vo/p[0-9]*.mp3"), key=lambda f: int(re.findall(r"\d+", os.path.basename(f))[0])); NP = len(glob.glob("vo/part*.txt"))
if not F: sys.exit("aucune voix : mettre vo/p1.mp3, vo/p2.mp3...")
if len(F) != NP: print("ATTENTION : %d fichiers de voix pour %d parties de texte" % (len(F), NP))
load = lambda f: np.frombuffer(subprocess.run([FF, "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
x = np.concatenate([load(f) for f in F]); h = SR//100; n = len(x)//h; q = np.array([np.sqrt(np.mean(x[i*h:(i+1)*h]**2)) for i in range(n)]) < 10**(-40/20)
def cut(gap):
    global KEEP
    keep = np.ones(len(x), bool); i = 0; KEEP = keep
    while i < n:
        j = i
        while j < n and q[j]: j += 1
        if j-i > gap+4:
            a, b = (i+gap//2)*h, (j-(gap-gap//2))*h
            if i == 0: a = 0; b = (j-3)*h
            keep[a:b] = False
        i = max(j, i+1)
    return x[keep]
g = [int(a[4:]) for a in sys.argv if a.startswith("gap=")]
for gap in g or (8, 12, 16, 20):      # le plus serré possible, desserré seulement pour atteindre 8 minutes
    y = cut(gap)
    if len(y)/SR >= 486: break
print("blancs gardés : %.2f s | voix : %.1f s -> %.1f s" % (gap/100, len(x)/SR, len(y)/SR))
subprocess.run([FF, "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-16:TP=-1.5:LRA=9", "-ar", "48000", "-ac", "2", "vo/vo.wav"], input=y.astype(np.float32).tobytes(), check=True)
PL = json.load(open("vo/plans.json", encoding="utf8"))
# horodatage donné par Fish Audio (vo/ts_p1.json ... : [[mot, début, fin], ...] sur chaque partie) : pas besoin de Whisper
TS = sorted(glob.glob("vo/ts_p[0-9]*.json"), key=lambda f: int(re.findall(r"\d+", os.path.basename(f))[0]))
if len(TS) == len(F) and (not os.path.exists("vo/words.json") or "re" in sys.argv):
    cs = np.concatenate([[0], np.cumsum(KEEP)]); off, w = 0, []
    for f_, t_ in zip(F, TS):
        n_ = len(load(f_))
        for m_, a_, b_ in json.load(open(t_, encoding="utf8")): ia = min(len(x), int((off+a_)*SR)); ib = min(len(x), int((off+b_)*SR)); w.append([m_, round(cs[ia]/SR, 3), round(cs[ib]/SR, 3)])
        off += n_/SR
    json.dump(w, open("vo/words.json", "w", encoding="utf8"), ensure_ascii=False); print("horodatage Fish Audio :", len(w), "mots")
if not os.path.exists("vo/words.json") or "re" in sys.argv:
    from faster_whisper import WhisperModel
    p = np.interp(np.arange(0, len(y), 3), np.arange(len(y)), y).astype(np.float32); m = WhisperModel(os.environ.get("WHISPER", "small"), device="cpu", compute_type="int8", cpu_threads=4)
    noms = sorted({w.strip(".,!?:;…") for t, _ in PL for w in mots(t)[1:] if w[:1].isupper()})[:40]
    w = [[k.word.strip(), round(float(k.start), 2), round(float(k.end), 2)] for s in m.transcribe(p, language=cfg("LANGUE", "fr"), word_timestamps=True, initial_prompt=", ".join([cfg("HEROS")]+noms)+".")[0] for k in s.words]
    json.dump(w, open("vo/words.json", "w", encoding="utf8"), ensure_ascii=False)
W = json.load(open("vo/words.json", encoding="utf8"))
norm = lambda s: "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn" and c.isalnum())
toks = []
for w, a, b in W:
    w = w.replace("«", "").replace("»", "").strip()
    if not w: continue
    if toks and w[0] in "'’-": toks[-1][0] += w; toks[-1][2] = b
    else: toks.append([w, a, b])
sw, first = [], []
for t, _ in PL:
    first.append(len(sw))
    for w in re.split(r"\s+", t.replace("«", " ").replace("»", " ")):
        if re.search(r"\w", w): sw.append(w)
        elif w and len(sw) > first[-1]: sw[-1] += w
sm = difflib.SequenceMatcher(None, [norm(w) for w in sw], [norm(t[0]) for t in toks], autojunk=False); T = [None]*len(sw)
for o, i1, i2, j1, j2 in sm.get_opcodes():
    for k in range(i2-i1):
        if o == "equal": T[i1+k] = toks[j1+k][1]
        elif o == "replace": T[i1+k] = toks[min(j2-1, j1+int(k*(j2-j1)/(i2-i1)))][1]
k = 0
while k < len(T):
    if T[k] is None:
        e = k
        while e < len(T) and T[e] is None: e += 1
        t0 = T[k-1] if k else 0; t1 = T[e] if e < len(T) else t0+.3*(e-k+1)
        for m_ in range(k, e): T[m_] = t0+(t1-t0)*(m_-k+1)/(e-k+1)
        k = e
    else: k += 1
for k in range(1, len(T)): T[k] = max(T[k], T[k-1]+.01)
OFF = .15; DUR = round(len(y)/SR+OFF+1.2, 2); deb = [0.]+[round(T[i]+OFF-.07, 3) for i in first[1:]]
for i in range(len(deb)-2, 0, -1):
    if deb[i+1]-deb[i] < .55: deb[i] = round(deb[i+1]-.55, 3)
json.dump({"mots": [[w, round(t, 3)] for w, t in zip(sw, T)], "DUR": DUR, "OFF": OFF}, open("vo/cale.json", "w", encoding="utf8"), ensure_ascii=False)
ecrire("assets/times.js", "export const DUR = %s, TM = %s;\n" % (DUR, json.dumps(deb))); d = np.diff(deb+[DUR]); al = sum(b.size for b in sm.get_matching_blocks())
print("mots du script : %d | reconnus : %d (%.0f %%) | durée finale : %d min %02d | %d plans de %.1f à %.1f s, moyenne %.1f s" % (len(sw), al, 100*al/len(sw), DUR//60, DUR % 60, len(deb), d.min(), d.max(), d.mean()))
if al < .85*len(sw): print("ATTENTION : moins de 85 % des mots reconnus. Vérifier que chaque voix correspond au bon texte et que LANGUE est juste.")
print("plans de plus de 6 s à couper ou à animer davantage :", [(i, PL[i][0][:28], round(float(d[i]), 1)) for i in range(len(d)) if d[i] > 6] or "aucun"); print("images à rendre :", int(DUR*30))
