# Son du motion design : musique minimale et bruitages fins, synthétisés, calés sur les repères de la scène.
import json, subprocess, os, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
ici = os.path.dirname(os.path.abspath(__file__)); SR = 48000; rg = np.random.default_rng(4)
K = json.loads(subprocess.run(['node', ici + '/render.mjs', 'reperes'], capture_output=True, text=True, check=True).stdout); D = K['duree']; N = int(D * SR)
def m(w, n=1): return [x[1] for x in K['mots'] if x[0] == w][n - 1]
mus, fx, rev = np.zeros((N + SR * 4, 2)), np.zeros((N + SR * 4, 2)), np.zeros((N + SR * 4, 2))
tt = lambda d: np.arange(int(d * SR)) / SR
def filt(x, a, b=None, o=2): return sosfilt(butter(o, [a, b] if b and a else (b or a), 'band' if b and a else ('low' if b else 'high'), fs=SR, output='sos'), x)
def pose(bus, x, t, g=1, pan=0, env=0):
    i = max(0, int(t * SR)); st = np.stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)], 1) * g * 1.3 if x.ndim == 1 else x * g; st = st[:len(bus) - i]; bus[i:i + len(st)] += st
    if env: rev[i:i + len(st)] += st * env
def souffle(t, d=.8, g=.3, f0=300, f1=3200, p0=-.6, p1=.6):          # déplacement : bruit filtré qui s'ouvre puis se ferme
    n = int(d * SR); x = rg.standard_normal(n); u = np.linspace(0, 1, n); e = np.sin(np.pi * u ** .8) ** 2.4; s = np.zeros(n); B = 10
    for k in range(B): c = f0 * (f1 / f0) ** (k / (B - 1)); s += filt(x, c * .75, min(c * 1.35, 20000)) * np.exp(-((np.sin(np.pi * u) - k / (B - 1)) / .22) ** 2)
    p = np.linspace(p0, p1, n); st = np.stack([np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)], 1) * (s * e / (np.abs(s * e).max() + 1e-9))[:, None]; pose(fx, st, t - d * .5, g, env=.25)
def clic(t, g=.2, f=2600, pan=0): u = tt(.05); pose(fx, np.sin(2 * np.pi * f * u) * np.exp(-u * 190) * .7 + filt(rg.standard_normal(len(u)), 3500) * np.exp(-u * 700) * .35, t, g, pan, .15)
def sub(t, g=.5, f=52, d=1.1): u = tt(d); pose(fx, np.tanh(1.6 * np.sin(2 * np.pi * (f * u + 34 * (1 - np.exp(-u * 26)) / 26))) * np.exp(-u * 4.2) * np.minimum(1, u * 400), t, g)
def verre(t, f, g=.15, d=2.2, pan=0, bus=None): u = tt(d); pose(fx if bus is None else bus, (np.sin(2 * np.pi * f * u + 1.2 * np.exp(-u * 9) * np.sin(2 * np.pi * f * 3.01 * u)) * np.exp(-u * 3.4) + .25 * np.sin(2 * np.pi * f * 2 * u) * np.exp(-u * 6)) * np.minimum(1, u * 300), t, g, pan, .5)
def montee(t, d=1.0, g=.2): n = int(d * SR); u = np.linspace(0, 1, n); pose(fx, filt(rg.standard_normal(n), 1200, 9000) * u ** 3 * .5 + np.sin(2 * np.pi * np.cumsum(180 + 520 * u ** 2) / SR) * u ** 3 * .25, t - d, g, 0, .4)
def nappe(a, b, notes, g=.1, f=900):
    d = b - a + 1.2; u = tt(d); s = np.zeros((len(u), 2))
    for i, q in enumerate(notes):
        h = 440 * 2 ** ((q - 69) / 12)
        for c, det in ((0, .997), (1, 1.003)): s[:, c] += filt(sum(np.sin(2 * np.pi * h * det * k * u + i + k) / k ** 1.3 for k in range(1, 8)), 0, f) / len(notes)
    pose(mus, s * (np.minimum(1, u / .5) * np.minimum(1, np.maximum(0, d - u) / 1.2))[:, None], a, g, env=.3)
def rythme(a, b, accords, pas=.27, g=1):   # basse ronde, grosse caisse feutrée, charley très léger, arpège cristallin
    i = 0; t = a
    while t < b - .05:
        ac = accords[(i // 8) % len(accords)]; u = tt(.32)
        if i % 4 == 0: pose(mus, np.sin(2 * np.pi * (50 * u + 60 * (1 - np.exp(-u * 45)) / 45)) * np.exp(-u * 11), t, .5 * g)
        if i % 4 == 2: pose(mus, filt(rg.standard_normal(len(u)), 1400, 7000) * np.exp(-u * 26), t, .1 * g, .1, .35)
        pose(mus, filt(rg.standard_normal(int(.05 * SR)), 8000) * np.exp(-tt(.05) * 110), t, (.05 if i % 2 else .025) * g, .3)
        h = 440 * 2 ** ((ac[0] - 24 - 69) / 12); v = tt(pas * .95); pose(mus, np.tanh(1.3 * np.sin(2 * np.pi * h * v)) * np.minimum(1, v * 150) * np.exp(-v * 5), t, (.3 if i % 4 in (0, 3) else .12) * g)
        verre(t, 440 * 2 ** ((ac[[0, 2, 1, 3, 2, 1, 3, 2][i % 8] % len(ac)] - 69) / 12), .055 * g, .9, [-.4, .4][i % 2], mus); t += pas; i += 1
F1, F3, F4, F5, F6, F7, RU, CE, CA, FI = (K[k] for k in ('F1', 'F3', 'F4', 'F5', 'F6', 'F7', 'RUINE', 'centre', 'casse', 'fixe'))
Am, F, C, G = [57, 64, 67, 72], [53, 60, 64, 69], [60, 64, 67, 74], [55, 62, 66, 71]
nappe(0, F1 - .1, [45, 52, 57, 60, 64], .16, 700); rythme(F1 + .1, F3 - .35, [Am, F], .27, .95); nappe(F1, F3 - .4, [57, 60, 64, 67], .07, 1400)
nappe(F4, F5 + .1, [40, 47, 52, 53], .17, 420); nappe(F5, F6 - .1, [38, 45, 50, 53], .17, 500); nappe(F6, F7 - .1, [53, 57, 60, 64, 69], .17, 1300); rythme(F7 + .05, RU, [F, C], .27, .95); nappe(RU + 1.1, D - .8, [45, 52, 60], .1, 500)
sub(.02, .45, 46, 1.6); souffle(.35, 1.1, .22, 200, 1800, .7, .1)
sub(m('phone'), .5); clic(m('phone') + .28, .3, 1900, .3); clic(m('phone') + .36, .18, 2700, .35)
souffle(F1 + .4, .9, .32, 260, 3600, .5, -.3)
for c in CE[1:]: souffle(c - .15, .7, .24, 300, 3000, .6, -.6); [clic(c - .3 + j * .055, .1 + .03 * j, 2300 + j * 90, 0) for j in range(4)]; clic(c + .12, .26, 1500)
verre(CE[3] + .2, 880, .13); verre(CE[3] + .28, 1318.5, .1, pan=.2)
souffle(F3 + .1, 1.1, .36, 160, 2400, 0, 0); sub(F3 + .28, .55, 42, 1.6); verre(m('strangest'), 659.3, .06, 2.6)
souffle(F4 + .35, 1.2, .26, 200, 2200, .2, .7); sub(CA, .7, 44, 1.4)
for j in range(13): u = tt(.03 + .03 * rg.random()); pose(fx, np.sign(np.sin(2 * np.pi * rg.uniform(90, 1500) * u)) * .5 + rg.standard_normal(len(u)) * .3, CA + j * .042 * (1 + j * .05), .13 * np.exp(-j * .13), rg.uniform(-.1, .8))
souffle(F5 + .45, 1.2, .34, 180, 2800, .5, 0); sub(F5 + .75, .35, 40)
[clic(m("didn't") + .1 + j * .05, .045, 3400, 0) for j in range(12)]; clic(m('look') + .4, .2, 2100, .5)
souffle(F6 + .4, 1.1, .28, 220, 2600, -.2, .5); montee(FI + .05, .95, .16); souffle(FI + .15, .9, .2, 900, 6500, .2, .75)
[verre(FI + .42 + j * .07, f, .11 - j * .012, 2.4, .1 + j * .12) for j, f in enumerate((698.5, 880, 1046.5, 1396.9))]
souffle(F7 + .5, 1.2, .34, 240, 3600, .4, -.4); [clic(F7 + .3 + j * .032, .05 + .0015 * j, 1700 + (j * 37 % 9) * 110, rg.uniform(-.8, .8)) for j in range(33)]; sub(F7 + .55, .3)
sub(RU, .75, 40, 1.8); n = int(.55 * SR); u = np.linspace(0, 1, n); pose(fx, np.sin(2 * np.pi * np.cumsum(330 * (1 - u) ** 1.6 + 26) / SR) * (1 - u) ** .6, RU, .16, 0, .3)
for j in range(33): u = tt(.12); pose(fx, (np.sin(2 * np.pi * rg.uniform(170, 420) * u) + filt(rg.standard_normal(len(u)), 900, 4000) * .5) * np.exp(-u * 45), RU + .1 + j * .027 + rg.random() * .04, .11, rg.uniform(-.9, .9), .3)
souffle(RU + .75, 1.3, .26, 130, 1500, 0, 0); verre(m('channel') + .3, 440, .09, 2.6); verre(m('starts') + .02, 330, .08, 3)
ir = rg.standard_normal((int(2.2 * SR), 2)) * np.exp(-tt(2.2) * 3.2)[:, None]; ir = np.stack([filt(filt(ir[:, c], 220), 0, 6500) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); R = np.stack([fftconvolve(rev[:, c], ir[:, c])[:len(rev)] for c in (0, 1)], 1)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', ici + '/../voix/ma-voix-01.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout; v = np.zeros(N + SR * 4); x = np.frombuffer(raw, np.float32); v[int(.3 * SR):int(.3 * SR) + len(x)] = x
def rms(a): return np.sqrt(np.mean(a[np.abs(a) > .01] ** 2))
v = filt(v, 75); v = v / rms(v) * .16; niv = filt(np.abs(v), 0, 5, 1); duc = 1 / (1 + np.clip(niv / .07, 0, 1.4)); mix = v[:, None] * 1 + mus * duc[:, None] * .42 + fx * (.55 + .45 * duc)[:, None] * .56 + R * .24 * (.5 + .5 * duc)[:, None]
mix = mix[:N]; f = int(.45 * SR); mix[-f:] *= np.linspace(1, 0, f)[:, None]; mix = np.tanh(mix * 1.05); os.makedirs(ici + '/out', exist_ok=True)
with wave.open(ici + '/out/brut.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32000).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ici + '/out/brut.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', ici + '/out/son.wav'], check=True)
fond = (mix - np.tanh(v[:N, None] * 1.05)); print('voix/fond pendant la voix :', round(20 * np.log10(np.sqrt(np.mean(v[:N][niv[:N] > .03] ** 2)) / np.sqrt(np.mean(fond[niv[:N] > .03] ** 2))), 1), 'dB')
