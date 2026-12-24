# Son complet du tuto : accroche validée + suite, voix, extraits avec leur propre son. → out/son-tuto.wav
import os; os.environ['PAGE'] = 'suite.html'
from synth import *
P = K['plan']; X = {e['nom']: e for e in P['extraits']}; V = ici + '/../voix/ma-voix-'; R0 = ici + '/../../..'
def A(src, s): c = [v for v in P['voix'] if v['src'] == src]; p = ([v for v in c if s >= v['de'] - .3] or c[:1])[-1]; return p['t'] + s - p['de']
def lire(f, ss=0, d=None, ch=1): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(ss)] + (['-t', str(d)] if d else []) + ['-i', f, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, ch).copy()
muets = [(e['t'] - .25, e['t'] + e['d'] + .1) for e in X.values()]; libre = lambda t: t > 20.45 and not any(a <= t <= b for a, b in muets)
# ---- musique : un climat par partie
Am, F, C, G, Dm, Em = [57, 64, 67, 72], [53, 60, 64, 69], [60, 64, 67, 74], [55, 62, 66, 71], [50, 57, 62, 65], [52, 59, 64, 67]
clair = lambda a, b, ac=(C, G, Am, F), pas=.27, g=.9: (rythme(a, b - .3, list(ac), pas, g), [nappe(a + i * pas * 8, min(b, a + (i + 1) * pas * 8), ac[i % len(ac)], .06, 1300) for i in range(int((b - a) / (pas * 8)))])
def calme(a, b, ac=(Am, F), g=.15, f=700, d=4.4):
    t, i = a, 0
    while t < b - .3: nappe(t, min(b, t + d), [q - 12 if j < 2 else q for j, q in enumerate(ac[i % len(ac)])], g, f); verre(t + d / 2, 440 * 2 ** ((ac[i % len(ac)][2] - 69) / 12), .04, 2.6, .3, mus); t += d; i += 1
S = lambda src: (lambda s: A(src, s)); a2, a2b, a3, a4, a5, a6, a7, a8, a8b, a9, a10, a11 = map(S, ('02', '02b', '03', '04', '05', '06', '07', '08', '08b', '09', '10', '11'))
clair(20.7, a2(12.5)); calme(a2(12.6), a2(15), (F, G), .17, 1300); clair(a2(15.2), a2b(0) - .2, (Am, F, C, G)); calme(a2b(0), a2b(2.4)); clair(a2b(2.5), a2b(22.5), (F, C, G, Am)); calme(a2b(22.7), a3(0) - .2, (Dm, Am))
calme(a3(0), a3(4.4), (Am, Em)); clair(a3(4.6), a3(9.2) + 5.6, (F, G, Am, C), .25, 1); calme(a3(9.4), a3(23.2), (Am, F, Dm, Em), .15, 900); calme(a3(23.3), a3(29.5), (Dm, Em), .2, 380, 3); clair(a3(29.7), a4(0) - .3, (Am, F))
clair(a4(0), a4(5.4)); calme(a4(5.6), a4(16.7), (F, C, Dm, Am), .15, 1000); clair(a4(16.9), a4(20.9), (F, G)); calme(a4(21.1), a4(23.5), (Dm, Dm), .22, 330, 2.6); calme(a4(23.6), a4(30.2), (F, C), .15, 1100); clair(a4(30.4), a5(0) - .3, (C, G, Am, F))
clair(a5(0), a5(14.9), (Am, F, C, G)); calme(a5(15.1), a5(25.3), (Dm, Am, Em), .17, 600); clair(a5(25.4), a5(28.8), (F, G)); calme(a5(29), a6(0) - .3, (F, C, Am), .16, 1200)
clair(a6(0), a6(2.9)); clair(a6(3), a6(20.9), (Am, C, F, G), .28); calme(a6(21.2), a6(33), (F, Am, C), .16, 900); clair(a6(33.3), a7(0) - .3, (F, G, Am, C), .28)
clair(a7(0), a7(2.3)); calme(a7(2.5), a7(6), (Dm, Dm), .2, 380, 3); clair(a7(6.1), a7(12.3), (Dm, Em), .25, .9); calme(a7(12.5), a7(24.4), (Dm, Am, Em), .18, 500); clair(a7(24.8), a7(38.4), (F, C, G, Am)); calme(a7(38.7), a7(43.9), (F, C), .15, 1100); clair(a7(44.1), a8(0) - .3, (Am, F))
clair(a8(0), a8b(0) - .3, (C, G, Am, F), .26); calme(a8b(0), X['wl']['t'] - .4, (F, G), .16, 1100); calme(a8(21.8), a8(31.2), (Dm, Am), .2, 420, 3.2); clair(a8(31.4), a8(40.5), (Am, F, C, G)); calme(a8(40.7), a8(45.1), (F, C), .18, 1500); clair(a8(45.2), a8(50.6), (F, G)); calme(a8(50.8), a8(60.3), (Am, F), .15, 900); clair(a8(60.6), a9(0) - .3, (F, C, G, Am), .25, 1)
clair(a9(0), a9(5.6), (Am, F)); clair(a9(10.5), a9(12.95) + .3, (F, G)); clair(a9(16.4), a9(22.4), (Am, C)); calme(a9(24.7), a9(40.7), (F, C, Am, G), .15, 1000); clair(a9(40.9), a10(0) - .3, (F, G)); calme(a10(0), X['film']['t'] - .5, (F, F), .2, 1500, 3)
clair(a11(0), a11(1.6), (F, F)); calme(a11(1.7), a11(6.1), (F, C), .17, 1200); clair(a11(6.3), a11(13.5), (C, G, Am, F)); clair(a11(13.7), D - .8, (F, C, G, Am), .27, 1)
# ---- bruitages : chaque mouvement de carte, chaque changement de fond, chaque compteur
der = -9; pan = lambda x: float(np.clip(x / 900, -.8, .8)); nb = 0
for k, t, x, *_ in sorted([b for b in K['bruits'] if b[0] in 'cm'], key=lambda b: b[1]):
    if not libre(t) or t - der < .32: 
        if libre(t) and t - der >= .06: clic(t + .1, .05, 2400 + (nb * 37 % 7) * 130, pan(x)); nb += 1
        continue
    souffle(t + .32, .8 + .1 * (nb % 3), .2 + .02 * (nb % 3), 220 + 40 * (nb % 4), 2400 + 350 * (nb % 4), pan(x) * .2 - .3 * (-1) ** nb, pan(x)); clic(t + .5, .1, 1500 + 110 * (nb % 5), pan(x)); der = t; nb += 1
for t, v in K['fonds']:
    if libre(t): souffle(t + .3, 1.1, .2, 160, 2000 if v else 1200, 0, 0); sub(t + .25, .3 if v else .42, 48 if v else 42, 1.2)
der = -9
for b in sorted([b for b in K['bruits'] if b[0] == 't'], key=lambda b: b[1]):
    if libre(b[1]) and b[1] - der > .5: clic(b[1], .06, 3000); der = b[1]
for _, t, d, v, v0 in [b for b in K['bruits'] if b[0] == 'n']:
    if not libre(t): continue
    q = max(6, int(d * 20)); bas = v < v0
    for j in range(q): u = 1 - (1 - j / q) ** .55; clic(t + u * d, .09 + .06 * j / q, 1900 + (-1 if bas else 1) * 900 * j / q, 0)
    if bas: sub(t + d, .7, 38, 1.8)
    else: sub(t + d - .05, .35); [verre(t + d + j * .06, f, .1 - j * .015, 2.4, .2 * j) for j, f in enumerate((698.5, 880, 1046.5))]
for i, s in enumerate(('04', '05', '06', '07', '08')): t = A(s, 0) + .7; sub(t - .4, .5, 44, 1.5); [verre(t + j * .08, f * 2 ** (i / 12), .1, 2.4, -.2 + .2 * j) for j, f in enumerate((523.3, 659.3, 784))]
argent = a3(9.2); montee(argent + .5, 1, .16); [verre(argent + 1.9 + j * .055, f, .12 - .012 * j, 2.8, -.4 + .2 * j) for j, f in enumerate((698.5, 880, 1046.5, 1396.9, 1760))]
def bon(t): verre(t, 1046.5, .1); verre(t + .09, 1568, .09, 2.4, .2)
def faux(t, g=.3): u = tt(.42); pose(fx, np.tanh(2 * np.sin(2 * np.pi * (150 * u - 90 * u ** 2))) * np.exp(-u * 7) * np.minimum(1, u * 300), t, g, 0, .2); sub(t, .4, 40)
[bon(t) for t in (a2(23.4), a2b(8), a4(6.4), a4(18), a5(36.6), a7(45), a8(43.4), a8(63.2), a9(3), a11(.9), a11(7))]
[faux(t) for t in (a4(4.75), a5(22.1), a7(4.9), a7(6.4), a7(23.2), a8(16.6), a8(24.3), a8(32.75), a9(37))]
[clic(a11(11.2) + i / 17, .1, 2500 + (i * 53 % 7) * 150, .1) for i in range(30)]; montee(a10(1.1), 1.1, .16); sub(a10(1.15), .7, 40, 2); [verre(a10(1.2) + j * .07, f, .1, 3, .2 * j - .3) for j, f in enumerate((349.2, 523.3, 698.5, 880))]
for t, f in ((a9(19.03), 190), (a9(19.35), 170)): u = tt(.12); pose(fx, (np.sin(2 * np.pi * f * u) + filt(rg.standard_normal(len(u)), 500, 2500) * .6) * np.exp(-u * 40), t + .1, .5, -.5, .2)
for j in range(22): u = tt(.03); pose(fx, filt(rg.standard_normal(len(u)), 3000, 11000) * np.exp(-u * 160), a9(19.95) + j * .02 + rg.random() * .02, .3, -.2, .2)
for j in range(3): u = tt(.16); pose(fx, np.tanh(1.6 * np.sin(2 * np.pi * (880 if j % 2 else 660) * u)) * np.minimum(1, u * 200) * np.minimum(1, (.16 - u) * 100), a9(20.6) + j * .19, .16, .25, .15)
# ---- mixage
fenetre = np.ones(N + SR * 4)
for a, b in muets: i, j = int(a * SR), int(b * SR); f = int(.2 * SR); fenetre[i:j] = 0; fenetre[i - f:i] *= np.linspace(1, 0, f); fenetre[j:j + f] *= np.linspace(0, 1, f)
i, j = int((a9(12.95) + .02) * SR), int(a9(16.3) * SR); mus[i:j] = 0; f = int(.02 * SR); mus[i - f:i] *= np.linspace(1, 0, f)[:, None]          # la musique s'arrête avec la phrase
i = int(a9(22.6) * SR); j = int(a9(24.5) * SR); mus[i:j] = 0; f = int(.1 * SR); mus[i - f:i] *= np.linspace(1, 0, f)[:, None]                        # « silence »
mus *= fenetre[:, None]; ir = rg.standard_normal((int(2.2 * SR), 2)) * np.exp(-tt(2.2) * 3.2)[:, None]; ir = np.stack([filt(filt(ir[:, c], 220), 0, 6500) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); R = np.stack([fftconvolve(rev[:, c], ir[:, c])[:len(rev)] for c in (0, 1)], 1) * fenetre[:, None]
v = np.zeros(N + SR * 4); f = int(.012 * SR); g = int(.03 * SR)
for p in P['voix'][1:]: x = lire(f"{V}{p['src']}.mp3", p['de'], p['a'] - p['de'])[:, 0]; x[:f] *= np.linspace(0, 1, f); x[-g:] *= np.linspace(1, 0, g); i = int(p['t'] * SR); v[i:i + len(x)] += x
def rms(a): return np.sqrt(np.mean(a[np.abs(a) > .01] ** 2))
v = filt(v, 75); v = v / rms(v) * .16; niv = filt(np.abs(v), 0, 5, 1); duc = 1 / (1 + np.clip(niv / .07, 0, 1.4)); fond = mus * duc[:, None] * .66 + fx * (.55 + .45 * duc)[:, None] * .62 + R * .24 * (.5 + .5 * duc)[:, None]; mix = v[:, None] + fond
SRC = {'film': (R0 + '/histoires/the-last-battery/videos/the-last-battery-v1.mp4', 0), 'wl': (ici + '/../captures/words-left-15s.mp4', 5.833)}
for e in X.values():
    if e['src']: x = lire(SRC[e['src']][0], SRC[e['src']][1] + e['de'], e['d'], 2); x *= .16 / rms(x); x[:f] *= np.linspace(0, 1, f)[:, None]; x[-g:] *= np.linspace(1, 0, g)[:, None]; i = int(e['t'] * SR); mix[i:i + len(x)] += x
mix = mix[:N]; q = int(.6 * SR); mix[-q:] *= np.linspace(1, 0, q)[:, None]; mix = np.tanh(mix * 1.05); d = int(20.4 * SR)
with wave.open(ici + '/out/brut.wav') as w: acc = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, 2) / 32000
mix[:d] = acc[:d] if len(acc) >= d else np.vstack([acc, np.zeros((d - len(acc), 2))])
with wave.open(ici + '/out/brut-tuto.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32000).astype('<i2').tobytes())
def mesure(f): return float(subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Integrated loudness:')[1].split('I:')[1].split('LUFS')[0])
def regle(db): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ici + '/out/brut-tuto.wav', '-af', f'volume={db}dB,aresample=192000,alimiter=limit=0.82:level=false:attack=3:release=60,aresample=48000', ici + '/out/son-tuto.wav'], check=True)
db = -14 - mesure(ici + '/out/brut-tuto.wav'); regle(db); db += -14 - mesure(ici + '/out/son-tuto.wav'); regle(db); ok = niv[:N] > .03
print('gain', round(db, 1), 'dB | niveau', mesure(ici + '/out/son-tuto.wav'), 'LUFS | voix/fond', round(20 * np.log10(np.sqrt(np.mean(v[:N][ok] ** 2)) / np.sqrt(np.mean(fond[:N][ok] ** 2))), 1), 'dB')
y = lire(ici + '/out/son-tuto.wav', ch=2)[:, 0]; L = lambda a, b: round(20 * np.log10(np.sqrt(np.mean(y[int(a * SR):int(b * SR)] ** 2)) + 1e-6), 1)
print('niveau par 10 s :', [L(t, t + 10) for t in range(0, int(D) - 10, 10)]); print('crête', round(20 * np.log10(np.abs(y).max()), 1), '| silences > 1 s :', [(round(i / 2, 1)) for i in range(int(D * 2) - 2) if L(i / 2, i / 2 + 1) < -50]); print({n: L(e['t'], e['t'] + e['d']) for n, e in X.items()}, 'argent', L(a3(9.2) + .3, a3(9.2) + 5.4))
