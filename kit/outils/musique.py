# musique de fond ORIGINALE, générée par programme (aucun droit d'auteur tiers) puis mixée sous la voix -> build/mix.wav
# usage : python outils/musique.py [style] [volume]   (à lancer APRÈS sons.py). style : mystere (défaut) | comedie
import json, subprocess, sys, wave, numpy as np
from commun import *
FF = ffmpeg(); SR = 48000; DUR = json.load(open("vo/cale.json", encoding="utf8"))["DUR"]
STYLE = sys.argv[1] if len(sys.argv) > 1 else "mystere"; VOL = float(sys.argv[2]) if len(sys.argv) > 2 else 0.26
rng = np.random.default_rng(307); N = int(SR * DUR); out = np.zeros((N, 2), np.float32)
hz = lambda m: 440.0 * 2 ** ((m - 69) / 12)
def env(n, a, d, s=0.0, r=0.05):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)) * (s + (1 - s) * np.exp(-t / max(d, 1e-4)))
    k = int(r * SR); e[-k:] *= np.linspace(1, 0, k) if k < n else 1; return e
def pose(x, t, g=1.0, pan=0.0):
    i = int(t * SR); j = min(N, i + len(x));
    if i >= N or j <= i: return
    out[i:j, 0] += x[:j - i] * g * (1 - max(0, pan)); out[i:j, 1] += x[:j - i] * g * (1 + min(0, pan))
def pizz(m, d=0.45):      # contrebasse pizzicato
    n = int(SR * d); t = np.arange(n) / SR; f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t); return (x * env(n, 0.004, 0.16, 0.0, 0.04)).astype(np.float32)
def celesta(m, d=1.2):    # petites notes de boîte à musique
    n = int(SR * d); t = np.arange(n) / SR; f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 4.01 * t) * np.exp(-t * 9); return (x * env(n, 0.002, 0.45, 0.0, 0.1)).astype(np.float32)
def nappe(ms, d):         # nappe douce (accord tenu)
    n = int(SR * d); t = np.arange(n) / SR; x = np.zeros(n)
    for m in ms:
        for dt in (-0.12, 0.0, 0.11): x += np.sin(2 * np.pi * hz(m) * (1 + dt / 100) * t + rng.random() * 6)
    a = np.minimum(1, t / 1.2) * np.minimum(1, (d - t) / 1.2); return (x / (3 * len(ms)) * a).astype(np.float32)
def tic(d=0.05):          # tic-tac d'horloge
    n = int(SR * d); x = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 90); return np.convolve(x, [1, -0.9], "same").astype(np.float32)
def marimba(m, d=0.35):    # marimba sautillant
    n = int(SR * d); t = np.arange(n) / SR; f = hz(m)
    x = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 30); return (x * env(n, 0.002, 0.09, 0.0, 0.03)).astype(np.float32)
def stab(ms, d=0.16):     # accord piqué (contretemps « oom-pah »)
    n = int(SR * d); t = np.arange(n) / SR; x = np.zeros(n)
    for m in ms: f = hz(m); x += np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t) + 0.1 * np.sin(6 * np.pi * f * t)
    return (x / len(ms) * env(n, 0.003, 0.06, 0.0, 0.03)).astype(np.float32)
def shaker(d=0.06):
    n = int(SR * d); x = rng.standard_normal(n) * env(n, 0.01, 0.02, 0.0, 0.02); return np.convolve(x, [1, -0.95], "same").astype(np.float32)
if STYLE == "mystere":
    bpm = 92; b = 60 / bpm
    prog = [(50, [62, 65, 69]), (46, [58, 62, 65]), (43, [55, 58, 62]), (45, [57, 61, 64])]      # Dm - Bb - Gm - A
    walk = [0, 7, 12, 7, 0, 3, 5, 6]
    mel = [74, None, 77, 76, None, 74, 73, None, 70, None, 69, None, 67, 69, None, None]
    t, k = 0.0, 0
    while t < DUR:
        r, acc = prog[k % 4]; bar = 4 * b
        pose(nappe(acc, bar * 2 + 0.6), t, 0.16, 0.0) if k % 2 == 0 else None
        for i in range(8): pose(pizz(r - 12 + walk[i] if i % 2 == 0 else r - 12 + walk[i]), t + i * b / 2, 0.55 if i % 2 == 0 else 0.32, -0.2)
        for i in range(8): pose(tic(), t + i * b / 2, 0.018 if i % 2 else 0.03, 0.5)
        if k >= 2 and (k // 4) % 2 == 1:
            for i, m in enumerate(mel):
                if m and i < 8 * ((k % 2) + 1) and i >= 8 * (k % 2): pose(celesta(m + (12 if k % 8 == 7 else 0)), t + (i - 8 * (k % 2)) * b / 2, 0.20, 0.3)
        t += bar; k += 1
if STYLE == "comedie":
    bpm = 124; b = 60 / bpm
    prog = [(48, [64, 67, 72]), (45, [64, 69, 72]), (41, [65, 69, 72]), (43, [62, 67, 71])]      # C - Am - F - G
    mel = [72, 74, 76, None, 79, 76, 74, None, 72, None, 69, 72, 74, None, None, None, 76, 77, 79, None, 81, 79, 76, None, 74, 72, 74, None, 71, None, None, None]
    t, k = 0.0, 0
    while t < DUR:
        r, acc = prog[k % 4]; bar = 4 * b
        for i in range(4): pose(pizz(r - 12 + (0 if i % 2 == 0 else 7), 0.3), t + i * b, 0.6 if i % 2 == 0 else 0.42, -0.15)      # oom
        for i in range(4): pose(stab(acc), t + i * b + b / 2, 0.22, 0.2)                                               # pah
        for i in range(8): pose(shaker(), t + i * b / 2, 0.03 if i % 2 else 0.018, 0.45)
        if k >= 4 and (k // 8) % 2 == 0:
            for i in range(8):
                m = mel[(k % 4) * 8 + i] if (k % 4) * 8 + i < len(mel) else None
                if m: pose(marimba(m), t + i * b / 2, 0.22, -0.3)
        t += bar; k += 1
# fondu d'entrée et de sortie, puis normalisation douce
f = np.ones(N); a, z = int(1.5 * SR), int(3.0 * SR); f[:a] = np.linspace(0, 1, a); f[-z:] = np.linspace(1, 0, z); out *= f[:, None]
out = np.tanh(out / max(1e-6, np.abs(out).max()) * 1.2) * 0.8
w = wave.open("build/musique.wav", "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
M = "build/.mix_musique"      # si sons.py a refait build/mix.wav depuis le dernier mixage, on repart de ce nouveau fichier
if not (os.path.exists(M) and os.path.exists("build/mix_sans_musique.wav") and lire(M) == str(os.path.getmtime("build/mix.wav"))): os.replace("build/mix.wav", "build/mix_sans_musique.wav")
subprocess.run([FF, "-v", "error", "-y", "-i", "build/mix_sans_musique.wav", "-i", "build/musique.wav", "-filter_complex",
    "[0]asplit[v][k];[1]volume=%.3f[m0];[m0][k]sidechaincompress=threshold=0.04:ratio=5:attack=20:release=350[m];[v][m]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.89,aresample=48000" % VOL, "build/mix.wav"], check=True)
ecrire(M, str(os.path.getmtime("build/mix.wav"))); print("musique originale mixée (%s, volume %.2f) -> build/mix.wav" % (STYLE, VOL))
