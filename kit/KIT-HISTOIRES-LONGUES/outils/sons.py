# bande-son : voix + bruitages de la bibliothèque gratuite Fish Audio, SANS MUSIQUE -> build/mix.wav
import json, wave, subprocess, sys, urllib.request, numpy as np
from commun import *
FF = ffmpeg(); SR = 48000; U = "https://platform.r2.fish.audio/sound_effect_library/%s.mp3"
LIB = dict(creak="14f8dfab62e4486da5e1f1c7d52dbf6c", slam="015f4d5702b54b879751636e5510df96", thud="06655e76c86d49f3afec654db2aa0f97", tick="bfd4d714412844beb8a734ca1cb9adaf", bark="bd67ff53d8354206a0f04eb9101a4e4b", boom="fa4f3222e351452bb8939b583fc88153", magie1="ac42c083ba7b4751a16dba97378c8702", magie2="265ac80eec99497da12c61a46ebfedef", magie3="fd80b620d9aa4686a62f999bbe168297", magie5="c2b95849ba6445cba9d217fd26c190e4", court="aa21d72ed21047d48b78b6545d748d8c", court2="85e1189fe34f44ee876c6997e18281b0", marche="5dd3fc00855d494bb1ddb9edfe6218ac", feuilles="503417777acc4c9cb1fc84f44408e073", tiroir="a09a47aee82b434faa96b4ba783f57da", cloche="1047b5053ce14341b0de338d454b2698", sonnette="181e7c7e9992469891610edaaad08c37", metal="8d4e616e22644e3999895991e85bc314", casse="4e2ca5cb69174f8c9ac4af35ced00d6c", coup="7829c8a70da84d8dbe70f5e9da7d3802", charge="ef9bd3317ecd4a0bafb79b3d3422e223", oiseaux="ffaa3a0cad95400d9d2fb35116c0c6ff", vent="29c0ee6d8258443093fa886f2a2a16a7", vent3="87960de3a30a416791f4553f9ffea212", clic="5584c76d87f543ed9094ec866b7d5384", pop="4a056351171e4f0d80167f4d6637e63b", rires="2ec4d9fdfe3d497bada5cd7acd87f4b2", rires2="a352827733024359b07e3486aac825a6", grond="e23db2741a3a436d8f28d43f17c3857e", tonn="7db51978dbe54288990b8f720fd64a0b", moteur="eeba44fa20324f5baba501d6ec21425b", feu="48b52e157b6d45519528c9603918685b", pluie="26b7d6774cdc42d696ced967fe1cfd53", applaus="d3d3c7927fd3471f81852dbc3ce49f65", splash="586c78bea5e84d6eb9605cd653445bde")
for k, i in LIB.items():
    f = "sfx/%s.mp3" % k
    if not os.path.exists(f):
        try: b = urllib.request.urlopen(urllib.request.Request(U % i, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read(); open(f, "wb").write(b)
        except Exception as e: print("bruitage non téléchargé :", k, e)
_c = {}
def trouve(k): return next((f for f in glob.glob("sfx/%s.*" % k) if f.endswith((".mp3", ".wav"))), None)
def son(k, a=0., d=None, pitch=1., hp=0, lp=0, rev=False, net=True):
    """extrait : début a, durée d, hauteur, filtres passe-haut / passe-bas, à l'envers ; net = démarre à la première attaque"""
    key = (k, a, d, pitch, hp, lp, rev, net)
    if key in _c: return _c[key]
    f = trouve(k)
    if not f: return np.zeros(SR//10)
    fl = ["aresample=48000", "asetrate=%d" % (48000*pitch), "aresample=48000"]+(["highpass=f=%d" % hp] if hp else [])+(["lowpass=f=%d" % lp] if lp else [])
    x = np.frombuffer(subprocess.run([FF, "-v", "error", "-i", f, "-ac", "1", "-af", ",".join(fl), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(np.float64)[int(a*SR):]
    if net and len(x): i = np.argmax(np.abs(x) > .08*np.abs(x).max()); x = x[max(0, i-int(.01*SR)):]
    if d: x = x[:int(d*SR)]
    if rev: x = x[::-1]
    if len(x) < 200: return np.zeros(SR//10)
    x = x/(np.abs(x).max()+1e-9); n = min(len(x)//4, int(.06*SR)); x[-n*2:] *= np.linspace(1, 0, n*2); x[:60] *= np.linspace(0, 1, 60); _c[key] = x; return x
m = re.match(r"export const DUR = ([\d.]+), TM = (\[.*\]);", lire("assets/times.js")); DUR = float(m.group(1)); TM = json.loads(m.group(2)); S = [(t, g.split(), c) for t, g, c in plans()]; assert len(S) == len(TM), "relancer texte.py puis voix.py (%d plans, %d temps)" % (len(S), len(TM))
N = int(DUR*SR)+SR; out, amb = np.zeros(N), np.zeros(N)
def pose(x, t, g=1., b=None):
    b = out if b is None else b; i = int(t*SR)
    if i < 0: x = x[-i:]; i = 0
    L = min(len(x), N-i)
    if L > 0: b[i:i+L] += g*x[:L]
def boucle(x, t0, t1, g, f=.35):
    if len(x) < SR: return
    L = int((t1-t0+f)*SR); r = np.zeros(L); p = 0; c = int(.4*SR); y = x.copy(); y[:c] *= np.linspace(0, 1, c); y[-c:] *= np.linspace(1, 0, c)
    while p < L: q = min(len(y), L-p); r[p:p+q] += y[:q]; p += len(y)-c
    k = min(int(f*SR), L//2); r[:k] *= np.linspace(0, 1, k); r[-k:] *= np.linspace(1, 0, k); pose(r, t0-f/2, g, amb)
# ambiances par décor : j = jour / éclairé, n = nuit / dans le noir
A = {("street", "j"): [("oiseaux", {}, .16), ("vent", dict(lp=1800), .03)], ("street", "n"): [("vent", dict(lp=900), .07)], ("house", "j"): [("vent", dict(lp=420), .03)], ("house", "n"): [("vent", dict(lp=350), .035), ("tick", {}, .02)], ("class", "j"): [("vent", dict(lp=420), .03)], ("class", "n"): [("vent", dict(lp=420), .04)], ("bed", "j"): [("oiseaux", dict(lp=2500), .05)], ("bed", "n"): [("vent3", dict(lp=420), .05), ("tick", dict(lp=3500), .03)], ("hall", "j"): [("vent3", dict(lp=300, pitch=.7), .10)], ("hall", "n"): [("grond", dict(lp=120, pitch=.7), .16), ("vent3", dict(lp=420, pitch=.6), .09)], ("salle", "j"): [("vent", dict(lp=420), .03)], ("salle", "n"): [("grond", dict(lp=120, pitch=.7), .17), ("vent3", dict(lp=380, pitch=.6), .08)]}
cle = lambda g: (g[0], "n" if g[1] in ("night", "noir", "dark") else "j"); i = 0
while i < len(S):
    j = i
    while j+1 < len(S) and cle(S[j+1][1]) == cle(S[i][1]): j += 1
    for k, o, g in A.get(cle(S[i][1])) or A[('salle', cle(S[i][1])[1])]: boucle(son(k, net=False, **o), TM[i], TM[j+1] if j+1 < len(S) else DUR, g)
    i = j+1
inconnus = set()
def joue(nom, t, d):
    p = lambda x, dt=0., g=1.: pose(x, t+dt, g)
    if nom == "tick": p(son("tick", 0, min(d, 5)), 0, .34)
    elif nom == "boom": p(son("boom", 0, 2.6, .62, lp=320), 0, .62); p(son("coup", pitch=.5, lp=260), 0, .5)
    elif nom == "rewind": p(son("magie1", 0, 1.5, 1.5, rev=True), 0, .34)
    elif nom == "saw":
        for k in range(int(d/1.5)+1): p(son("moteur", .3, min(1.7, max(.3, d-k*1.5)), 1.9, hp=180), k*1.5, .38)
    elif nom == "clac": p(son("clic", 0, .25), 0, .6); p(son("thud", 0, .5, 1.5), .02, .4)
    elif nom == "door": p(son("creak", .2, min(2.8, d+.4), .85), 0, .5); p(son("magie5", 0, min(3, d+1)), .3, .16)
    elif nom == "creak": p(son("creak", 3.0, min(2.6, d), .62), 0, .55)
    elif nom == "slam": p(son("slam", pitch=.8), 0, .95); p(son("boom", 0, 2, .6, lp=240), 0, .5)
    elif nom == "ding": p(son("metal", 0, 2.2), 0, .22)
    elif nom == "bark": p(son("bark", 0, min(2, d)), .2, .34)
    elif nom == "pop": p(son("pop", pitch=.8), 0, .7)
    elif nom == "whoosh": p(son("magie1", .2, 1.0, 1.25, hp=250), 0, .34)
    elif nom == "plate": p(son("metal", 0, .7, 1.35, hp=900), .55, .22); p(son("thud", 0, .4, 1.9), .55, .3)
    elif nom == "rire": p(son("rires", 0, 2.3, 1.42), 0, .34)
    elif nom == "foule": p(son("rires2", 3, d, 1.45), 0, .13)
    elif nom == "paper": p(son("feuilles", .4, 1.0, 1.35, hp=1400), 0, .34)
    elif nom == "keys": p(son("cles", 0, 1.6), 0, .5) if trouve("cles") else [p(son("sonnette", 0, .6, q, hp=2500), k, .3) for k, q in ((0, 1.5), (.16, 1.8), (.34, 1.4), (.5, 1.9))]
    elif nom == "heart":
        c = son("coup", pitch=.55, lp=140)
        for k in np.arange(0, max(.5, d-.2), .78): p(c, k, .8); p(c, k+.2, .5)
    elif nom == "tap":
        for k in (0, .42, .84): p(son("clic", 0, .25), k, .55); p(son("thud", 0, .2, 2.2), k, .4)
    elif nom == "souffle": p(son("vent3", 4, .8, 1.5, hp=500), .7, .4)
    elif nom == "slow": p(son("charge", 0, 2.6, .5, rev=True), 0, .28)
    elif nom == "scratch": p(son("tiroir", 0, 1.0, 1.5, hp=900), 0, .4)
    elif nom == "echo":
        for k, g in ((0, .3), (.7, .18), (1.4, .1)): p(son("thud", 0, 1.2, .6), k, g)
    elif nom == "choeur": p(son("magie2", 0, min(4, d+1), .8), 0, .28)
    elif nom == "off": p(son("clic", 0, .25), 0, .6); p(son("charge", 0, 1.8, .55, rev=True), 0, .4)
    elif nom == "bell": p(son("cloche", 0, 4, .7), 0, .5)
    elif nom == "lettres":
        for k in range(max(1, int(d/.43))): p(son("metal", 0, 1.2, 1+.09*min(k, 7)), k*.43, .26)
    elif nom == "cri": p(son("magie3", 0, 3.2, .8), 0, .45); p(son("tonn", 0, 2, .8, lp=500), .1, .3)
    elif nom == "memoire": p(son("magie2", 0, 3.2, 1.1), 0, .26)
    elif nom == "crash": p(son("casse", pitch=.95), 0, .85); p(son("slam"), .05, .5)
    elif nom == "bonk": p(son("thud", 0, .45, 1.7), 0, .8); p(son("coup", 0, .35, 1.45), 0, .55); p(son("metal", 0, .5, 1.9, hp=700), .01, .18); p(son("magie1", .2, .5, 1.8, hp=600), .12, .12)
    elif nom == "tonnerre": p(son("tonn", 0, 4), 0, .45)
    elif nom == "pluie": p(son("pluie", 0, d), 0, .25)
    elif nom == "splash": p(son("splash", 0, 2), 0, .5)
    elif nom == "bravo": p(son("applaus", 1, d+.5), 0, .3)
    elif trouve(nom): p(son(nom, 0, min(6, d+1.5)), 0, .45)      # tout fichier ajouté dans sfx/ devient un bruitage : sfx/verre.mp3 -> fx=verre
    else: inconnus.add(nom)
for i, (txt, g, code) in enumerate(S):
    t = TM[i]; d = (TM[i+1] if i+1 < len(TM) else DUR)-t
    for x in g:
        if x.startswith("fx="):
            for q in x[3:].split(","): n_, _, a = q.partition("@"); a = float(a or 0); joue(n_, t+a, max(.4, d-a))
        if x == "shake": pose(son("tonn", 0, 2.4, .7, lp=420), t, .55)
    if '"run' in code: pose(son("court" if g[0] in ("hall", "salle") else "court2", (i*1.7) % 12, d, 1.05), t, .30 if g[0] in ("hall", "salle") else .18)
    elif '"walk' in code and g[0] != "street": pose(son("marche", (i*2.3) % 12, d), t, .22)
if inconnus: print("bruitages inconnus (ajouter sfx/<nom>.mp3) :", sorted(inconnus))
def wav(f, x): w = wave.open(f, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1)*32767).astype(np.int16).tobytes()); w.close()
wav("build/fx.wav", np.tanh(out*.9)*.9); wav("build/amb.wav", np.clip(amb, -.9, .9))
if not os.path.exists("vo/vo.wav"): sys.exit("bruitages prêts, mais pas encore de voix (voix.py)")
subprocess.run([FF, "-v", "error", "-y", "-i", "vo/vo.wav", "-i", "build/fx.wav", "-i", "build/amb.wav", "-filter_complex", "[0]adelay=150|150,apad=pad_dur=4,asplit[v][k];[1]aformat=channel_layouts=stereo,volume=0.8[f0];[f0][k]sidechaincompress=threshold=0.05:ratio=2.2:attack=12:release=180[f];[2]aformat=channel_layouts=stereo[a];[v][f][a]amix=inputs=3:duration=first:normalize=0,atrim=0:%.3f,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" % DUR, "build/mix.wav"], check=True); print("bande-son prête : %.1f s, sans musique" % DUR)
