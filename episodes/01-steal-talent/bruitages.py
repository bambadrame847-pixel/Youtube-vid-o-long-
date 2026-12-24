# BRUITAGES ET AMBIANCES. Lancer depuis le dossier de l'épisode : python bruitages.py  -> build/fx.wav, build/amb.wav
# Sons de la bibliothèque gratuite et sons générés dans sfx/ ; les petits sons (corde, tissu, craie...) sont calculés ici. Aucune musique.
import json, subprocess, os, numpy as np
SR = 48000; rng = np.random.default_rng(7)
T = json.load(open("times.json")); TM = T["TM"]; DUR = T["DUR"]; N = int((DUR + 1) * SR)
P = json.loads(subprocess.run(["node", "-e", "import('./episode.js').then(m=>console.log(JSON.stringify(m.PLANS)))"], capture_output=True, text=True, check=True, encoding="utf8").stdout)
fin = lambda i: TM[i + 1] if i + 1 < len(TM) else DUR
def lire(nom, a=0, d=None):
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"sfx/{nom}.mp3", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2)
    return x[int(a * SR):None if d is None else int((a + d) * SR)].copy()
def coupe_blanc(x, s=.04):
    m = np.abs(x).max(1); i = int(np.argmax(m > s * m.max())); return x[max(0, i - 48):]
def bord(x, a=.004, r=.08):
    x = x.copy(); n = min(int(a * SR), len(x)); x[:n] *= np.linspace(0, 1, n)[:, None]; n = min(int(r * SR), len(x)); x[-n:] *= (np.linspace(1, 0, n) ** 1.5)[:, None]; return x
def filtre(x, bas=0, haut=24000, pente=2):
    F = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-3; g = 1 / np.sqrt(1 + (f / haut) ** (2 * pente))
    if bas: g = g / np.sqrt(1 + (bas / f) ** (2 * pente))
    return np.fft.irfft(F * g[:, None], len(x), axis=0)
def norme(x, crete=.5): return x * crete / (np.abs(x).max() + 1e-9)
t_ = lambda d: np.arange(int(d * SR)) / SR
bruit = lambda d: rng.standard_normal((int(d * SR), 2))
st = lambda m: np.stack([m, m], 1)
def env(d, a, k): t = t_(d); return (np.minimum(t / a, 1) * np.exp(-np.maximum(t - a, 0) * k))[:, None]
def ton(f, d, a=.004, k=6, harm=(1, .35, .12)):
    t = t_(d); ph = 2 * np.pi * np.cumsum(f(t) if callable(f) else np.full(len(t), f)) / SR
    return st(sum(h * np.sin(ph * (i + 1)) for i, h in enumerate(harm))) * env(d, a, k)
def ajoute(*l):
    n = max(int(o * SR) + len(x) for o, x in l); y = np.zeros((n, 2))
    for o, x in l: i = int(o * SR); y[i:i + len(x)] += x
    return y
magie = norme(lire("magic2", 4.0, 1.5), .5)
def corde(sens):  # la signature du pouvoir : une corde qui se tend (ou se détend), puis un éclat
    f = (lambda t: 170 + 330 * (1 - np.exp(-t * 9))) if sens > 0 else (lambda t: 500 - 330 * (1 - np.exp(-t * 7)))
    vib = lambda t: f(t) * (1 + .018 * np.sin(2 * np.pi * 17 * t) * np.exp(-t * 4))
    c = ton(vib, 1.1, .006, 3.6, (1, .55, .3, .16, .08)); m = magie if sens > 0 else magie[::-1]
    return bord(ajoute((0, norme(c, .5)), (.1 if sens > 0 else 0, bord(m, .05, .7) * .55)), .003, .3)
def pas(k=None):
    if not hasattr(pas, "l"):
        x = lire("steps"); e = np.abs(x).max(1); h = 480; q = e[:len(e) // h * h].reshape(-1, h).max(1); pas.l = []; i = 0
        while i < len(q) - 30:
            if q[i] > .12 and q[i] >= q[max(0, i - 8):i + 9].max(): s = x[max(0, i * h - 700):i * h + 9000]; pas.l.append(bord(norme(s, .5), .004, .1)); i += 25
            else: i += 1
    return pas.l[(k if k is not None else int(rng.integers(99))) % len(pas.l)]
tin = lire("tin"); rire = lire("laugh"); applau = lire("applause", .9)
def tissu(): return norme(filtre(bruit(.42), 900, 5200) * env(.42, .09, 11) * (1 + .6 * np.sin(2 * np.pi * 13 * t_(.42)))[:, None], .5)
def craie():
    y = [(0, np.zeros((10, 2)))]; o = 0
    for k in range(9): d = float(rng.uniform(.06, .15)); y += [(o, norme(filtre(bruit(d), 2200, 7000) * env(d, .008, 22), .4)), (o, norme(ton(130 + 40 * rng.random(), .05, .002, 90), .3))]; o += d + float(rng.uniform(.03, .12))
    return ajoute(*y)
def crayon(d=1.5):
    y = [(0, np.zeros((10, 2)))]; o = 0
    while o < d: q = float(rng.uniform(.07, .16)); y.append((o, norme(filtre(bruit(q), 3000, 9000) * np.sin(np.pi * t_(q) / q)[:, None], .3 + .2 * rng.random()))); o += q + float(rng.uniform(.02, .07))
    return ajoute(*y)
def chaise():
    d = .5; t = t_(d); f = 210 + 90 * np.sin(np.pi * t / d); s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.sin(np.pi * t / d) ** .5
    return norme(filtre(st(s) * (1 + .5 * rng.standard_normal((len(t), 1))), 250, 2400), .5)
def gresille(d=1.3):
    x = filtre(bruit(d), 2500, 11000) * .25; n = int(d * 60)
    for i in rng.integers(0, len(x) - 700, n): x[i:i + 500] += rng.standard_normal((500, 1)) * np.exp(-np.arange(500) / 90)[:, None] * rng.random() * 1.6
    return bord(norme(x, .5), .1, .4)
SON = {
    "tug": lambda: (corde(1), .42), "tugrev": lambda: (corde(-1), .46),
    "sizzle": lambda: (gresille(), .26), "cloth": lambda: (tissu(), .34), "chalk": lambda: (craie(), .3), "pencil": lambda: (crayon(), .24),
    "chair": lambda: (chaise(), .3), "thud": lambda: (ajoute((0, norme(ton(lambda t: 95 * np.exp(-t * 5) + 45, .4, .003, 13), .5)), (0, norme(coupe_blanc(lire("thud")), .35))), .6),
    "clatter": lambda: (bord(norme(coupe_blanc(tin[int(.6 * SR):int(1.7 * SR)]), .5), .002, .3), .42), "tin": lambda: (bord(norme(coupe_blanc(tin[int(2.55 * SR):int(4.2 * SR)]), .5), .002, .4), .42),
    "pigeon": lambda: (bord(norme(lire("pigeon", .25, 2.1), .5), .02, .3), .5),
    "swish": lambda: (norme(filtre(bruit(.34), 1500, 7500) * env(.34, .035, 15), .5), .45),
    "whoosh": lambda: (norme(filtre(bruit(.6), 250, 1800) * (np.sin(np.pi * t_(.6) / .6) ** 2 * (1 + .4 * np.sin(2 * np.pi * 9 * t_(.6))))[:, None], .5), .42),
    "cheer1": lambda: (bord(norme(coupe_blanc(lire("applause1", 0, 1.9)), .5), .02, .9), .24),
    "low": lambda: (norme(ton(lambda t: 78 - 18 * t, 1.1, .02, 3.2, (1, .4, .2)), .5), .38),
    "ding": lambda: (ajoute((0, norme(ton(1046, .9, .003, 6, (1, .2, .25)), .4)), (.09, norme(ton(1568, .9, .003, 6, (1, .15, .2)), .35))), .3),
    "pop": lambda: (ajoute((0, norme(ton(lambda t: 320 + 900 * np.exp(-t * 60), .12, .001, 40), .4)), (.02, norme(ton(2100, .5, .001, 9, (1, .5, .3)), .3)), (.01, norme(filtre(bruit(.09), 800, 6000) * env(.09, .001, 60), .4))), .6),
    "laughdoor": lambda: (bord(norme(filtre(lire("laugh", 3.2, 3.0), 200, 750), .5), .2, .8), .3),
    "door": lambda: (ajoute((0, norme(bord(lire("door", .42, 1.1), .02, .4), .22)), (.0, norme(ton(140, .12, .002, 45), .3))), .45),
    "feedback": lambda: (norme(ton(lambda t: 2350 + 25 * np.sin(40 * t), .75, .12, 5, (1, .1)), .5), .16),
    "cough": lambda: (ajoute(*[(o, norme(filtre(bruit(.2), 350, 1900) * env(.2, .012, 24) + .5 * filtre(ton(170, .2, .01, 25, (1, .8, .6, .5)), 0, 1500), g)) for o, g in ((0, .5), (.3, .35))]), .3),
    "gasp": lambda: (norme(sum(np.roll(filtre(bruit(.75), 500 + 90 * k, 2300 + 160 * k) * (np.minimum(t_(.75) / .45, 1) ** 2 * (t_(.75) < .6) * np.minimum((.6 - np.minimum(t_(.75), .6)) / .1, 1))[:, None], int(k * .012 * SR), 0) for k in range(6)), .5), .38),
}
LONGS = {252: (norme(rire[int(3.3 * SR):int(6.6 * SR)], .5), .3), 255: (norme(rire[int(6.9 * SR):int(10.9 * SR)], .5), .42), 263: (norme(applau, .5), .45)}
def depart(p, i):  # instant du contact visible à l'image
    n = p["sfx"]; o = next((v for v in (p.get("o_") or {}).values() if v.get("fly")), None)
    if o and n in ("swish", "tin"):
        d = fin(i) - TM[i]; a = -.3 if d < 1.5 and o["fly"] == 1.4 else .16 if o.get("from") else .1
        return a + min(o["d"], max(.35, (d - .2) * .72))
    return {"thud": .3, "low": 0, "chair": .1, "clatter": .12, "gasp": .02, "door": .02, "feedback": .15, "whoosh": .1}.get(n, .04)
fx = np.zeros((N, 2)); pose_ = []
def pose(x, t, g):
    i = max(0, int(t * SR)); x = x[:N - i]; fx[i:i + len(x)] += x * g; pose_.append(t)
for i, p in enumerate(P):
    n = p.get("sfx")
    if not n or n == "steps": continue
    x, g = LONGS[i] if i in LONGS else SON[n]()
    if i in LONGS: x = bord(coupe_blanc(x), .05, 1.2)
    elif n not in ("tug", "tugrev"):  # la signature du pouvoir reste identique ; les autres varient un peu
        v = float(rng.uniform(.95, 1.06)); m = np.arange(0, len(x) - 1, v); x = np.stack([np.interp(m, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1); g *= float(rng.uniform(.88, 1.1))
    pose(x, TM[i] + depart(p, i), g)
for i, l in json.load(open("sfx/pas.json")).items():
    for t, qui in l:
        if t - TM[int(i)] > .12: pose(pas(), t, (.26 if int(i) > 211 else .16) * float(rng.uniform(.8, 1.1)))
# ---------- ambiances : boucle sans raccord, changement de lieu en 40 ms
def boucle(x, n, f=1.5):
    k = int(f * SR); w = np.linspace(0, 1, k)[:, None]; b = x.copy(); b = b[:-k].copy(); b[:k] = x[:k] * np.sqrt(w) + x[-k:] * np.sqrt(1 - w); r = np.tile(b, (n // len(b) + 2, 1)); return r[:n]
rms = lambda x, v: x * v / np.sqrt(np.mean(x ** 2))
ville = lire("city", 11, 28); salle = lire("theater", 6, 33); n40 = 20 * SR
horloge = np.zeros((n40, 2))
for k in range(20): c = norme(filtre(bruit(.03), 1500, 6000) * env(.03, .001, 180), .5 if k % 2 else .38); horloge[k * SR + 2400:k * SR + 2400 + len(c)] += c
ronron = st(sum(np.sin(2 * np.pi * f * np.arange(n40) / SR) * a for f, a in ((50, .5), (100, 1), (150, .3), (200, .25)))); souffle = filtre(bruit(20), 60, 420)
grillon = np.zeros((n40, 2))
for k in range(26):
    o = int((k * .75 + .12 * rng.random()) * SR)
    for j in range(3): t = t_(.03); c = st(np.sin(2 * np.pi * 4150 * t) * np.sin(np.pi * t / .03)) * (.7, 1); a = o + int(j * .047 * SR); m = min(len(c), n40 - a); horsl = m > 0; grillon[a:a + m] += c[:m] if horsl else 0
AMB = {"city": rms(ville, .011), "kitchen": ajoute((0, rms(ronron, .0022)), (0, rms(souffle, .003)), (0, horloge * .035)), "class": ajoute((0, rms(souffle, .004)), (0, rms(filtre(ville, 0, 900)[:n40], .004)), (0, horloge * .03)),
       "evening": rms(filtre(ville, 60, 1600), .009), "night": ajoute((0, rms(souffle, .0025)), (0, rms(filtre(grillon, 0, 5000), .0028))), "house": ajoute((0, rms(souffle, .0035)), (0, horloge * .02)), "theater": rms(salle, .012)}
amb = np.zeros((N, 2)); cle = None; deb = 0; lieux = []
for i, p in enumerate(P):
    if p.get("amb"): lieux.append((TM[i], p["amb"]))
for k, (a, nom) in enumerate(lieux):
    i0 = int(a * SR); i1 = int((lieux[k + 1][0] if k + 1 < len(lieux) else DUR) * SR); amb[i0:i1] += bord(boucle(AMB[nom], i1 - i0), .04, .04)
os.makedirs("build", exist_ok=True)
for nom, x in (("fx", fx), ("amb", amb)):
    x = np.clip(x[:int(DUR * SR)], -1, 1); subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s16le", f"build/{nom}.wav"], input=x.astype(np.float32).tobytes(), check=True)
print("bruitages posés :", len(pose_), " ambiances :", len(lieux), " crête", round(float(np.abs(fx).max()), 2))
# contrôle : par fenêtres de 0,4 s, le bruitage reste sous la voix quand quelqu'un parle
if os.path.exists("vo/vo.wav"):
    vo = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "vo/vo.wav", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32); w = int(.4 * SR); m = min(len(vo), len(fx)) // w
    a = np.sqrt((vo[:m * w].reshape(m, w) ** 2).mean(1)); b = np.sqrt((fx[:m * w].mean(1).reshape(m, w) ** 2).mean(1)) * .72; mauvais = [(round(k * .4, 1), round(20 * np.log10(b[k] / a[k]), 1)) for k in range(m) if a[k] > .03 and b[k] > a[k] * .5]
    print("fenêtres où le bruitage est à moins de 6 dB sous la voix :", mauvais)
