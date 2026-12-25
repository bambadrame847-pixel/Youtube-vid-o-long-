# Textures calculées : empreintes digitales, main entière, traces de doigts dans la pâte. → tex/*.png
import numpy as np, os
from PIL import Image
ici = os.path.dirname(os.path.abspath(__file__)); T = ici + '/tex'; os.makedirs(T, exist_ok=True)
def bruit(n, ech, g):                     # bruit doux entre -1 et 1, périodique
    h = np.zeros((n, n)); a = 1; tot = 0
    for o in range(4):
        k = max(2, int(ech * 2 ** o)); p = g.standard_normal((k, k)); im = np.kron(p, np.ones((1, 1))); u = np.arange(n) * k / n; i = u.astype(int); f = u - i; f = f * f * (3 - 2 * f); j = (i + 1) % k
        A = im[i][:, i]; B = im[i][:, j]; C = im[j][:, i]; D = im[j][:, j]; fx, fy = f[None], f[:, None]; h += a * ((A * (1 - fx) + B * fx) * (1 - fy) + (C * (1 - fx) + D * fx) * fy); tot += a; a *= .5
    return np.clip(h / tot, -1.5, 1.5)
def grille(n): v = (np.arange(n) + .5) / n * 2 - 1; return np.meshgrid(v, -v)          # y vers le haut
def doux(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def cretes(x, y, g, freq, n):             # lignes en boucle autour d'un cœur décalé
    b1, b2 = bruit(n, 3, g), bruit(n, 7, g); cy = -.12; u = x + .1 * b1; w = (y - cy) + .1 * b2; r = np.sqrt((u * 1.25) ** 2 + np.where(w > 0, w * .85, w * .45) ** 2); return .5 + .5 * np.sin(2 * np.pi * freq * r + .8 * b2)
def png(nom, alpha): a = (np.clip(alpha, 0, 1) * 255).astype('u1'); Image.fromarray(np.dstack([np.full_like(a, 255)] * 3 + [a]), 'RGBA').save(f'{T}/{nom}.png')
for s in range(5):
    n = 512; g = np.random.default_rng(s + 1); x, y = grille(n); b = bruit(n, 5, g); d = np.sqrt((x / .68) ** 2 + (y / .9) ** 2) + .05 * b; m = 1 - doux(d, .86, 1); c = doux(cretes(x, y, g, 7.5, n), .3, .62); png(f'doigt{s}', m * (.2 + .8 * c) * (.92 + .08 * b))
# la main de la mère (main droite vue de dos du personnage : pouce à gauche)
n = 1400; g = np.random.default_rng(9); x, y = grille(n); al = np.zeros((n, n)); prof = np.zeros((n, n)); b = bruit(n, 8, g); fin = bruit(n, 24, g)
def capsule(ax, ay, bx, by, r0, r1): t = np.clip(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2), 0, 1); return np.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)) / (r0 + (r1 - r0) * t)
doigts = [(-.30, .10, -.47, .60, .125, .108), (-.10, .16, -.15, .78, .13, .11), (.12, .15, .16, .74, .128, .108), (.32, .06, .45, .53, .112, .092), (-.36, -.34, -.76, .06, .15, .122)]
paume = np.minimum(np.hypot((x + .0) / .47, (y + .30) / .46), np.minimum(np.hypot((x + .22) / .3, (y + .38) / .4), np.hypot((x - .2) / .3, (y + .36) / .42)))
for i, (ax, ay, bx, by, r0, r1) in enumerate(doigts):
    d = capsule(ax, ay, bx, by, r0, r1) + .05 * b; m = 1 - doux(d, .88, 1); L = np.hypot(bx - ax, by - ay); ux, uy = (bx - ax) / L, (by - ay) / L; lx = ((x - bx) * uy - (y - by) * ux) / r1; ly = ((x - bx) * ux + (y - by) * uy) / r1
    r = np.sqrt((lx * 1.2 + .1 * b) ** 2 + (np.where(ly > 0, ly, ly * .5) + .1 * fin) ** 2); c = doux(.5 + .5 * np.sin(2 * np.pi * 4.6 * r + b), .28, .64); t = ((x - ax) * ux + (y - ay) * uy) / L; pli = np.minimum(1, np.minimum(abs(t - .16), abs(t - .58)) / .028)
    al = np.maximum(al, m * (.42 + .58 * c) * (.35 + .65 * pli)); prof = np.maximum(prof, 1 - doux(d, .55, 1.12))
m = 1 - doux(paume + .05 * b, .9, 1); c = doux(.5 + .5 * np.sin(2 * np.pi * (13 * np.hypot(x * .9 + .5, y * 1.1 + .75) + .5 * b)), .28, .64); lig = np.ones((n, n))
for cx, cy, r, a0, a1 in ((-.52, -.62, .5, .0, 1.35), (.03, .33, .47, 3.75, 5.6), (.1, .55, .82, 3.9, 5.2)): q = np.hypot(x - cx, y - cy); an = np.mod(np.arctan2(y - cy, x - cx), 2 * np.pi); on = (an > a0) & (an < a1); lig = np.where(on, np.minimum(lig, .12 + np.minimum(1, np.abs(q - r + .015 * b) / .022)), lig)
al = np.maximum(al, m * (.42 + .58 * c) * np.clip(lig, 0, 1)); prof = np.maximum(prof, 1 - doux(paume, .6, 1.12)); png('main', al * (.95 + .05 * b)); np.save(f'{T}/main-relief.npy', prof[::4, ::4].astype('f4'))
# relief de la pâte : pouces étalés, petites rayures
n = 2048; g = np.random.default_rng(3); H = .10 * bruit(n, 6, g) + .05 * bruit(n, 60, g); P = 300; yy, xx = np.mgrid[0:P, 0:P]; xx = (xx - P / 2) / (P / 2); yy = (yy - P / 2) / (P / 2)
for k in range(150):
    a = g.uniform(0, 2 * np.pi); s = g.uniform(.75, 1.25); u = (xx * np.cos(a) + yy * np.sin(a)) * s; v = (-xx * np.sin(a) + yy * np.cos(a)) * s; d = np.hypot(u / .55, v / .8); m = 1 - doux(d, .45, 1); r = np.hypot(u * 1.2 + .1 * np.sin(3 * v + k), np.where(v > 0, v, v * .5)); h = m * (-.16 + .085 * np.sin(2 * np.pi * 8.5 * r)); i, j = g.integers(0, n, 2); H[np.ix_((i + np.arange(P)) % n, (j + np.arange(P)) % n)] += h * g.uniform(.4, 1)
for k in range(240):
    a = g.uniform(0, 2 * np.pi); L = g.integers(20, 130); i, j = g.integers(0, n, 2); q = np.arange(L); e = np.sin(np.pi * q / L) * g.uniform(.05, .16)
    for w in (-1, 0, 1): H[(i + (q * np.sin(a)).astype(int) + w) % n, (j + (q * np.cos(a)).astype(int)) % n] -= e * (1 if w == 0 else .5)
H = (H - H.min()) / (H.max() - H.min()); Image.fromarray((H * 65535).astype('u2')).save(f'{T}/pate.png'); print('ok')

# marque de baiser
n = 512; g = np.random.default_rng(21); x, y = grille(n); b = bruit(n, 6, g); a = np.abs(x); haut = .42 * np.sqrt(np.clip(1 - (a / .88) ** 2, 0, 1)) * (.78 + .5 * np.exp(-((a - .3) / .22) ** 2) - .25 * np.exp(-(a / .12) ** 2)); basl = .52 * np.sqrt(np.clip(1 - (a / .8) ** 2, 0, 1)); m = np.where(y > .03, doux(haut - y + .03 * b, 0, .06), doux(basl + y + .03 * b, 0, .06)) * doux(np.abs(y - .02 + .05 * (1 - a)), .02, .07) * doux(.92 - a, 0, .08); plis = doux(.5 + .5 * np.sin(2 * np.pi * (6.5 * x * (1 + .35 * np.abs(y)) + .35 * b)), .08, .4); png('bisou', m * (.25 + .75 * plis))
