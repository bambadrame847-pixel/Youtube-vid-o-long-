# Musique et bruitages entièrement synthétisés, mixés sous la voix. python son.py <durée>
import sys, subprocess, os; import numpy as np; from scipy.signal import butter, sosfilt, fftconvolve
ici = os.path.dirname(os.path.abspath(__file__)); D = float(sys.argv[1]); SR = 48000; N = int((D + 3) * SR); rg = np.random.default_rng(4); mus, fx, rev = (np.zeros((N, 2)) for _ in range(3))
tt = lambda d: np.arange(int(d * SR)) / SR; hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def filt(x, a, b=None, o=2): return sosfilt(butter(o, [a, b] if a and b else (a or b), 'band' if a and b else 'low' if b else 'high', fs=SR, output='sos'), x)
def pose(bus, x, t, g=1, pan=0, env=.12):
    i = int(max(0, t) * SR); s = np.stack([x * np.cos((pan + 1) * np.pi / 4), x * np.sin((pan + 1) * np.pi / 4)], 1) * g * 1.3; s = s[:N - i]; bus[i:i + len(s)] += s; rev[i:i + len(s)] += s * env
def balaye(f0, f1, d, c=1): u = tt(d); f = f0 * (f1 / f0) ** ((u / d) ** c); return np.sin(2 * np.pi * np.cumsum(f) / SR)
# instruments : pizzicato, marimba, boîte à musique, contrebasse
def pizz(m, d=.5): u = tt(d); f = hz(m); return sum(np.sin(2 * np.pi * f * k * u * (1 + .0004 * k * k)) / k ** 1.25 * np.exp(-u * (7 + 3.5 * k)) for k in range(1, 9)) * np.minimum(1, u * 700)
def marimba(m, d=.9): u = tt(d); f = hz(m); return (np.sin(2 * np.pi * f * u) * np.exp(-u * 7) + .35 * np.sin(2 * np.pi * f * 3.93 * u) * np.exp(-u * 22) + .12 * filt(rg.standard_normal(len(u)), 1500) * np.exp(-u * 260)) * np.minimum(1, u * 900)
def boite(m, d=1.8): u = tt(d); f = hz(m); return (np.sin(2 * np.pi * f * u) * np.exp(-u * 3.2) + .3 * np.sin(2 * np.pi * f * 2.76 * u) * np.exp(-u * 7) + .15 * np.sin(2 * np.pi * f * 5.4 * u) * np.exp(-u * 15)) * np.minimum(1, u * 900)
def basse(m, d=.45): u = tt(d); f = hz(m); return np.tanh(1.5 * (np.sin(2 * np.pi * f * u) + .3 * np.sin(4 * np.pi * f * u))) * np.exp(-u * 6) * np.minimum(1, u * 250)
# bruitages de pâte
def squish(d=.4, bas=180, haut=900, mouille=1): u = tt(d); n = len(u); x = rg.standard_normal(n); e = np.sin(np.pi * (u / d) ** .7) ** 1.5; w = .5 + .5 * np.sin(2 * np.pi * (14 + 22 * u / d) * u); return (filt(x, bas, haut) * .9 + filt(x, haut, haut * 3.2) * .35 * mouille * w) * e * .8 + balaye(bas * 1.6, bas * .7, d) * e * .12
def pop(f=420): u = tt(.13); return balaye(f, f * 2.6, .13, .6) * np.exp(-u * 32) * .9 + filt(rg.standard_normal(len(u)), 900, 5000) * np.exp(-u * 160) * .25
def pouf(f=70, d=.5): u = tt(d); return np.tanh(1.8 * np.sin(2 * np.pi * (f * u + 1.6 * (1 - np.exp(-u * 30))))) * np.exp(-u * 9) + filt(rg.standard_normal(len(u)), 120, 900) * np.exp(-u * 26) * .7
def pas(): u = tt(.1); return filt(rg.standard_normal(len(u)), 150, 1100) * np.exp(-u * 55) + .5 * np.sin(2 * np.pi * 95 * u) * np.exp(-u * 45)
def tic(f=2100): u = tt(.04); return np.sin(2 * np.pi * f * u) * np.exp(-u * 150) * .6 + filt(rg.standard_normal(len(u)), 3000) * np.exp(-u * 500) * .4
def souffle(d, a=400, b=3500): u = tt(d); return filt(rg.standard_normal(len(u)), a, b) * np.sin(np.pi * (u / d) ** .8) ** 2.2
AC = [(53, 57, 60, 65), (50, 57, 62, 65), (55, 58, 62, 67), (48, 55, 58, 64)]; P = .26             # Fa, Rém, Solm, Do7
def balade(a, b, g=1, decal=0):
    i = 0; t = a
    while t < b - .04:
        c = AC[((i + decal) // 8) % 4]; j = i % 8
        if j in (0, 4): pose(mus, basse(c[0] - 12 + (7 if j == 4 and c[0] < 54 else 0)), t, .34 * g, -.1)
        if j in (2, 6): [pose(mus, pizz(q + 12), t + .008 * k, .1 * g, .25) for k, q in enumerate(c[1:])]; pose(mus, filt(rg.standard_normal(2400), 6000) * np.exp(-tt(.05) * 90), t, .03 * g, .3)
        mel = (c[3] + 12, None, c[2] + 12, c[1] + 12, None, c[2] + 12, c[3] + 12, c[3] + 14)[j]
        if mel: pose(mus, marimba(mel), t, .17 * g, -.25, .25)
        t += P; i += 1
balade(0, 7.72); [pose(mus, boite(m), 7.74 + k * .2, .13, .2 * (-1) ** k, .5) for k, m in enumerate((77, 81, 84, 81, 79, 77, 72))]; balade(9.18, 13.1, 1.1, 8)
# 1 ville
for k in range(5): pose(fx, pas(), .1 + k * .24, .16, -.5 + .25 * k)
pose(fx, souffle(1.0), .1, .1)
# 2 joue : pétrissage, gros appui, le pouce se décolle, l'empreinte apparaît
for t in (1.17, 1.42, 1.68, 1.92): pose(fx, squish(.32), t, .34, .3)
[pose(fx, tic(900 + 500 * k), 2.07 + .07 * k, .14, -.1) for k in (0, 1)]; pose(fx, squish(.62, 120, 700), 3.32, .5, .3); pose(fx, squish(.2, 500, 1800), 4.0, .5, .3); pose(fx, pop(380), 4.2, .5, .3); [pose(fx, boite(m), 4.44 + .06 * k, .1, .3, .4) for k, m in enumerate((84, 88, 91))]; pose(fx, pouf(58, .8), 5.42, .5); pose(mus, boite(65, 2), 5.44, .12, 0, .5)
# 3 poignée de main
pose(fx, squish(.22, 200, 1000), 6.5, .42); [pose(fx, squish(.14, 250, 900), 6.66 + .16 * k, .22, .2 * (-1) ** k) for k in range(3)]; pose(fx, squish(.2, 500, 2000), 7.1, .4); pose(fx, pop(420), 7.31, .5, -.4); pose(fx, pop(560), 7.43, .5, .4)
# 4 bisou
u = tt(.16); pose(fx, filt(rg.standard_normal(len(u)), 1400, 5200) * np.exp(-((u - .05) / .02) ** 2) + balaye(700, 1900, .16) * np.exp(-((u - .07) / .03) ** 2) * .5, 8.3, .4, 0, .3); [pose(fx, boite(m), 8.42 + .07 * k, .08, .2, .5) for k, m in enumerate((89, 93, 96))]
# 5 médailles
[pose(fx, pop(330 + 60 * k), t, .3, p) for k, (t, p) in enumerate(((9.58, 0), (9.78, -.5), (9.93, .5)))]; [pose(fx, pas(), t + .4, .25, p) for t, p in ((9.55, 0), (9.75, -.5), (9.9, .5))]
for k, m in enumerate((77, 81, 84, 89)): pose(fx, boite(m, 1.4), 10.2 + .045 * k, .15, .1 * k, .4)
# 6 compteur
t = 11.4
while t < 12.6: x = (t - 11.38) / 1.24; pose(fx, tic(1500 + 1500 * x), t, .2, .3 * np.sin(t * 40)); pose(fx, pop(300 + 500 * x), t + .02, .1, -.3 * np.sin(t * 33)); t += .058
for k, m in enumerate((77, 81, 84, 89, 93)): pose(fx, boite(m, 1.6), 12.62 + .03 * k, .17, 0, .4)
pose(fx, pouf(62), 13.0, .3)
# 7 zéro : plus de musique, le chiffre tombe
pose(fx, balaye(1500, 420, .25) * np.linspace(.2, 1, int(.25 * SR)), 13.62, .09); pose(fx, pouf(48, .8), 13.86, .75, 0, .3); pose(fx, pouf(60, .3), 14.05, .25); [pose(mus, marimba(m, 1.2), t, .16, 0, .5) for m, t in ((65, 14.42), (61, 14.66))]
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', ici + '/../voix/caleb.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)[:int((D - .05) * SR)]; v = np.zeros(N); v[:len(x)] = x; v[max(0, len(x) - 960):len(x)] *= np.linspace(1, 0, min(960, len(x))); v = filt(v, 70); v *= .8 / np.abs(v).max()
e = np.sqrt(fftconvolve(v ** 2, np.ones(4800) / 4800, 'same').clip(0)); duck = 1 - .5 * np.clip(e / .08, 0, 1); ir = np.stack([rg.standard_normal(int(1.1 * SR)) * np.exp(-tt(1.1) * 6) for _ in (0, 1)], 1); ir = np.stack([filt(ir[:, c], 300, 5500) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0)); R = np.stack([fftconvolve(rev[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
m = v[:, None] * [1, 1] + mus * duck[:, None] * .62 + fx * (.5 + .5 * duck)[:, None] * .7 + R * .5; m = m[:int(D * SR)]; f = int(.12 * SR); m[-f:] *= np.linspace(1, 0, f)[:, None]; m = np.tanh(m * .95)
os.makedirs(ici + '/out', exist_ok=True); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'loudnorm=I=-14:TP=-1.3:LRA=9', '-ar', '48000', ici + '/out/son.wav'], input=m.astype(np.float32).tobytes(), check=True)
r = lambda a: 20 * np.log10(np.sqrt((a ** 2).mean()) + 1e-9); print('voix', round(r(v[:len(x)]), 1), 'musique', round(r(mus[:len(x)] * duck[:len(x), None] * .62), 1), 'bruitages', round(r(fx[:len(x)] * .6), 1))
