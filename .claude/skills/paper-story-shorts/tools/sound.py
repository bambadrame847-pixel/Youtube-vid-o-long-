#!/usr/bin/env python3
"""Synthesises music and effects from story/sound.json and mixes them under the voice. Nothing is sampled, so nothing to license.
usage: python3 tools/sound.py [story/sound.json] [story/voice.mp3] [out/sound.wav]"""
import sys, json, os, subprocess
import numpy as np
A = sys.argv[1:] + ['story/sound.json', 'story/voice.mp3', 'out/sound.wav'][len(sys.argv) - 1:]
cfg = json.load(open(A[0])); D = float(cfg['duration']); SR = 44100; N = int(SR * D); rng = np.random.default_rng(3); mus = np.zeros(N); fx = np.zeros(N); v = np.zeros(N)
if os.path.exists(A[1]):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', A[1], '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)[:N]; v[:len(x)] = x
else: print('No voice file yet: music and effects only.')
def put(b, x, t, g=1.):
    i = max(0, int(t * SR)); n = min(len(x), N - i)
    if n > 0: b[i:i + n] += x[:n] * g
T = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def sweep(f0, f1, d): t = T(d); return np.sin(2 * np.pi * (f0 * t + (f1 - f0) * t * t / (2 * d)))
def pluck(m, d=.5): t = T(d); f = hz(m); return (np.sin(2 * np.pi * f * t) + .45 * np.sin(4 * np.pi * f * t) * np.exp(-t * 8) + .2 * np.sin(6 * np.pi * f * t) * np.exp(-t * 14)) * np.exp(-t * 7 * .5 / max(d, .5)) * np.minimum(1, t * 300) * np.minimum(1, (d - t) * 40)
def noise(d, lo, hi):
    n = int(d * SR); F = np.fft.rfft(rng.normal(size=n)); f = np.fft.rfftfreq(n, 1 / SR); F[(f < lo) | (f > hi)] = 0; x = np.fft.irfft(F, n); return x / np.abs(x).max()
def pad(ms, d): t = T(d); return sum(np.sin(2 * np.pi * hz(m) * t + .6 * np.sin(2 * np.pi * .4 * t + m)) for m in ms) / len(ms) * np.minimum(1, t / min(.7, d / 3)) * np.minimum(1, (d - t) / min(.5, d / 3))
beep = lambda f, d=.09: np.sin(2 * np.pi * f * T(d)) * np.minimum(1, np.minimum(T(d) * 400, (d - T(d)) * 200))
bell = lambda d: np.sin(np.pi * T(d) / d)
def seq(*xs):
    n = max(int(t * SR) + len(x) for t, x in xs); o = np.zeros(n)
    for t, x in xs: i = int(t * SR); o[i:i + len(x)] += x
    return o
FX = {
 'whoosh': lambda: noise(.35, 400, 5000) * bell(.35) ** 2 * .35, 'chime': lambda: seq(*[(j * .06, pluck(m, .8) * .34) for j, m in enumerate([72, 76, 79, 84])]),
 'sparkle': lambda: seq(*[(j * .1, pluck(m, .9) * .15) for j, m in enumerate([77, 81, 84, 89, 93])]), 'pop': lambda: sweep(300, 900, .1) * np.exp(-T(.1) * 25) * .35,
 'beep': lambda: beep(880) * .22, 'sad': lambda: seq((0, beep(520, .16) * .18), (.18, beep(390, .24) * .18)), 'alarm': lambda: seq(*[(j * .16, beep(760 if j % 2 == 0 else 570, .12) * .24) for j in range(6)]),
 'step': lambda: (sweep(110, 60, .07) * np.exp(-T(.07) * 45) + .4 * noise(.07, 900, 3500) * np.exp(-T(.07) * 70)) * .5, 'tick': lambda: np.sin(2 * np.pi * 2200 * T(.03)) * np.exp(-T(.03) * 180) * .25,
 'thud': lambda: sweep(130, 35, .4) * np.exp(-T(.4) * 8) * .9, 'heartbeat': lambda: seq((0, sweep(75, 38, .18) * np.exp(-T(.18) * 14)), (.2, sweep(68, 35, .16) * np.exp(-T(.16) * 16) * .7)),
 'zap': lambda: np.sign(np.sin(2 * np.pi * 100 * T(.5))) * noise(.5, 1500, 9000) * np.exp(-T(.5) * 4) * .5, 'skid': lambda: sweep(1500, 700, .4) * np.exp(-T(.4) * 5) * .13 + noise(.4, 800, 4000) * np.exp(-T(.4) * 8) * .25,
 'scratch': lambda: (sweep(2600, 300, .22) * np.exp(-T(.22) * 6) + noise(.22, 1500, 7000) * np.exp(-T(.22) * 10)) * .22, 'powerdown': lambda: sweep(520, 45, .9) * np.exp(-T(.9) * 2.6) * .42,
 'rise': lambda: noise(1.2, 1500, 9000) * np.linspace(0, 1, int(1.2 * SR)) ** 2.5 * .25, 'rumble': lambda: noise(2.5, 35, 260) * np.linspace(.15, 1, int(2.5 * SR)) * .8, 'pass': lambda: noise(1.1, 40, 1400) * np.exp(-((T(1.1) - .5) / .2) ** 2) * 1.1,
 'flap': lambda: seq(*[(j * .07, noise(.05, 500, 2600) * bell(.05) * .2) for j in range(7)]), 'wind': lambda: noise(3, 250, 900) * bell(3) * .1, 'firework': lambda: seq((0, sweep(180, 40, .3) * np.exp(-T(.3) * 9) * .35), (.03, noise(.7, 900, 8000) * np.exp(-T(.7) * 6) * .12)),
 'coin': lambda: seq((0, beep(1320, .07) * .18), (.07, beep(1760, .3) * np.exp(-T(.3) * 9) * .2)), 'splash': lambda: noise(.6, 300, 6000) * np.exp(-T(.6) * 7) * .3,
}
MAJ = [[53, 57, 60, 65], [48, 55, 60, 64], [50, 57, 62, 65], [46, 53, 58, 62]]; MIN = [[50, 57, 62, 65], [46, 53, 58, 62], [53, 57, 60, 65], [48, 55, 60, 64]]
def tune(t0, t1, prog, g, beat, bpm):
    B = 60 / bpm; k = 0
    while t0 + k * B / 2 < t1 - .05:
        t = t0 + k * B / 2; c = prog[int((t - t0) // (4 * B)) % 4]; put(mus, pluck(c[[0, 2, 1, 3, 2, 3, 1, 2][k % 8]] + 12), t, .3 * g)
        if k % 4 == 0: put(mus, pluck(c[0] - 12, .8), t, .55 * g)
        if beat: put(mus, noise(.05, 6000, 12000) * np.exp(-T(.05) * 70) if k % 2 else sweep(130, 45, .16) * np.exp(-T(.16) * 20), t, (.13 if k % 2 else .6) * beat * g)
        if beat > .7: put(mus, pluck(c[(k * 3) % 4] + 24, .3), t, .26 * g)
        k += 1
def pads(t0, t1, prog, g):
    t = t0; i = 0
    while t < t1 - .3: d = min(4., t1 - t); put(mus, pad(prog[i % 4], min(d + .4, D - t)), t, g); t += d; i += 1
MOODS = { 'playful': lambda a, b, g: tune(a, b, MIN, g, .3, 112), 'happy': lambda a, b, g: tune(a, b, MAJ, 1.05 * g, .55, 112), 'party': lambda a, b, g: tune(a, b, MAJ, 1.25 * g, 1., 116), 'warm': lambda a, b, g: pads(a, b, MAJ, .5 * g),
 'sad': lambda a, b, g: pads(a, b, MIN, .4 * g), 'tense': lambda a, b, g: (pads(a, b, [[38, 45, 50, 53]] * 4, .45 * g), [put(fx, FX['tick'](), t, .8 * g) for t in np.arange(a, b, .5)]), 'silence': lambda a, b, g: None }
for m in cfg.get('music', []):
    if m['mood'] not in MOODS: sys.exit(f"Unknown mood {m['mood']}. Available: {', '.join(MOODS)}")
    MOODS[m['mood']](m['from'], min(m['to'], D), m.get('gain', 1))
for e in cfg.get('fx', []):
    if e['name'] not in FX: sys.exit(f"Unknown effect {e['name']}. Available: {', '.join(FX)}")
    for t in np.atleast_1d(e['t']): put(fx, FX[e['name']](), float(t), e.get('gain', 1))
on = v.any(); duck = 1.
if on: duck = 1 - .45 * np.clip(np.convolve(np.abs(v), np.ones(4410) / 4410, 'same') / .05, 0, 1); v *= .8 / np.abs(v).max()
m = v + mus * .34 * duck + fx * .42; f = int(.5 * SR); m[-f:] *= np.linspace(1, 0, f); m = np.tanh(m * 1.05) * .95; os.makedirs(os.path.dirname(A[2]) or '.', exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-14:TP=-1.2:LRA=9', '-ar', '48000', '-ac', '2', A[2]], input=m.astype(np.float32).tobytes(), check=True); print(A[2], f'{D} s')
