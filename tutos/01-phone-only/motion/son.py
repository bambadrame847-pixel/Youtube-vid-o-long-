# Son du motion design : musique minimale et bruitages fins, synthétisés, calés sur les repères de la scène.
from synth import *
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
