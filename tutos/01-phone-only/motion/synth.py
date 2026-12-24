# Synthèse partagée (musique et bruitages) ; PAGE choisit la scène dont on lit les repères.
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
