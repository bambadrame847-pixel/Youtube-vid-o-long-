# Le film, image par image (12 images/s). python film.py <plan> [échelle] [échantillons] [images: a-b ou liste] [dossier]
import sys, time, pate as at; from decor import *
IPS = 12; at.RAPIDE = True
cl = lambda v, a=0, b=1: max(a, min(b, v))
def ea(t, a, b): x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x)          # départ et arrivée doux
def bond(t, a, d=.35): x = cl((t - a) / d); return 0 if x <= 0 else 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2   # arrive en dépassant un peu
mix = lambda a, b, k: a + (b - a) * k
def pt(o, d): r = np.array(o['r']); d = norme(V(*d)); return d / np.linalg.norm(d / r), norme(d / r)     # point et normale sur la tête
def creux(o, c, n, r, prof):                 # appuie dans la pâte : creux + bourrelet autour
    me = o.data; co = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); q = np.linalg.norm(co - c, axis=1) / r; h = -prof * np.exp(-q ** 4 * .7) + prof * .42 * np.exp(-((q - 1.35) / .32) ** 2); co += h[:, None] * n; me.vertices.foreach_set('co', co.ravel()); me.update(); at.PH.get('_bvh', {}).pop(o.name, None)
def cyclo(coul, y=2.0, haut=9, relief=.3): P = courbe([(0, -9, 0), (0, -4, 0), (0, 0, 0), (0, y * .4, 0), (0, y * .75, 0), (0, y * 1.05, .02), (0, y * 1.45, .7), (0, y * 1.7, 3), (0, y * 1.7, haut)], 70); return brut('fond', (np.vstack([P + V(-14, 0, 0), P + V(14, 0, 0)]), [(i, 70 + i, 71 + i, i + 1) for i in range(69)]), matiere(coul, relief, .65, .35))
def studio(k=1, chaud='#fff0dc', froid='#cfe2ff', contre='#ffd9b0'): aire((-3.2, -4.5, 5), (0, 0, .6), 2.6, 430 * k, chaud); aire((4.5, -3, 2.2), (0, 0, .6), 4, 90 * k, froid); aire((1.5, 2.6, 4.6), (0, 0, .8), 1.6, 170 * k, contre)
hanche = lambda c: (V(c * .36, -.2, .28), V(c * .13, .02, .02), V(-c * .6, -.25, -.1), V(0, 1, 0), {})
def salut(c, h=.8): return (V(c * .42, -.08, h), V(c * .1, .05, -.12), V(c * .3, -.1, 1), V(0, -1, .1), {'ecarte': .35, 'plie': .08})
def saute(o, x, base=0, h=.09):              # petit saut avec écrasement ; x = phase
    p = x % 1; o['R'].location.z = base + h * max(0, math.sin(math.pi * p)); k = .05 * (1 - 2 * math.sin(math.pi * p)); e = o['_e']; o['R'].scale = (e * (1 + k), e * (1 + k), e * (1 - k))
def garde(o): o['_e'] = o['R'].scale[0]; return o
P = {}
def plan(nom, a, b): return lambda f: P.__setitem__(nom, (a, b, f))
# ---------- 1. « In this town »
@plan('ville', 0, 1.15)
def _(q):
    place(); S = []
    for i, x, y, b, cap, br in ((0, -1.0, -.1, 'rire', .12, 1), (1, -.55, 1.5, 'sourire', .3, 0), (2, 1.5, 2.1, 'rire', -.35, 0), (3, .3, 2.4, 'sourire', -.1, 1), (5, -1.35, 1.9, 'rire', .4, 0)): S.append((garde(habitant(i, b, loc=(x, y, 0), cap=cap, **({'bras_r': salut(-1)} if br else {}))), i))
    S.append((garde(fille(loc=(.28, -1.2, 0), cap=-.1, bras_l=salut(1, .56), visage_=dict(bouche='rire'))), 7)); S.append((garde(boulanger(loc=(1.0, -.1, 0), cap=-.22, bras_l=salut(1, .72))), 8))
    def f(t):
        for o, i in S: saute(o, t * 1.9 + i * .37, 0, .1 + .03 * (i % 3)); o['H'].rotation_euler = (.12 - .1 * math.sin(t * 9 + i), 0, .09 * math.sin(t * 7 + i * 2)); o['C'].rotation_euler.y = .05 * math.sin(t * 8 + i)
        k = 1 - (1 - cl(t / 1.15)) ** 2; camera((mix(.5, .1, k), mix(-9.8, -6.1, k), mix(5.6, 2.4, k)), (mix(0, .1, k), 1.4, mix(1.5, .95, k)), 32, 5, (.2, -1, .7))
    return f, dict(ciel='#cfe4f0', fc=.5)
# ---------- 2. « everyone is made of clay. And every touch leaves a fingerprint. Forever. »
ROUGE = '#e0332c'
@plan('joue', 1.15, 6.5)
def _(q):
    cyclo('#74cbd9'); studio(1.0, '#ffeed8', '#fff0e0', '#ffd9b0'); pate_ = matiere('#f0ab8a', .4, .5, .8, .3); ongle = matiere('#f8d9c8', .15, .3, 1, .3, .5)
    D_ = (.6, -.8, -.42)
    def f(t):
        gros = t >= 5.42; lache = ea(t, 4.0, 4.3); appui = (.65 + .42 * math.sin((t - 1.1) * 9) if t < 2.05 else mix(.6, .45, ea(t, 2.05, 2.5)) if t < 3.3 else mix(.45, 1.15, ea(t, 3.3, 3.85))) * (1 - lache); reste = .36 if t > 4.0 else 0
        ouvre = ea(t, 2.05, 2.3); cligne = 1 if 2.55 < t < 2.66 or 4.6 < t < 4.7 else 0; surpris = ea(t, 3.45, 3.65) * (1 - ea(t, 4.35, 4.5)); joie = ea(t, 4.42, 4.6); paup = mix(1.2, .1, ouvre); paup = 1.2 if cligne else mix(paup, .0, surpris); paup = mix(paup, .06, joie)
        rg = (mix(0, .62, ouvre) * (1 - ea(t, 4.75, 4.95) * .9), mix(0, -.3, ouvre) * (1 - ea(t, 4.75, 4.95))); bouche = 'droite' if t < 2.05 else 'oh' if t < 4.42 else 'rire' if not gros else 'sourire'
        o = fille(cap=.0, tourne=(-.02 - .05 * joie, .1 * appui + .07 * math.sin(t * 5) * joie, -.12 * appui + .1 * joie), penche=(0, -.05 * appui), visage_=dict(regard=rg, paup=paup, bas=.32 if paup > 1 else .12 * joie, bouche=bouche, sourcil=(.02 + .04 * surpris + .02 * joie, .1 + .3 * surpris - .2 * joie)), bras_l=(V(.3, -.05, .12 + .06 * joie), V(.06, .03, .02), V(.4, -.2, -.8 + joie), V(-1, 0, 0), {}))
        c, n = pt(o, D_); creux(o['crane'], c, n, .1, .042 * max(appui, reste))
        if t > 4.0: empreinte(o['crane'], V(0, 0, 0), -norme(c), .19 * (1 + .25 * (1 - ea(t, 4.25, 4.5)) * (t > 4.25)), ROUGE, 'doigt0.png', .25, 1, n=60, ecart=.004)
        if t < 4.75:                              # le pouce géant de l'animateur
            u = norme(V(.72, .02, .62) - n * np.dot(V(.72, .02, .62), n)); s = np.cross(u, n); fr = .025 * (t < 2.05); p = c + n * (.098 - .034 * appui) + s * fr * math.sin(t * 11) + u * fr * math.cos(t * 11) + (n * .5 + u * 1.5) * ea(t, 4.0, 4.65) ** 1.3
            pate('pouce', [boudin([p - u * .03, p + u * .2, p + u * .42 + n * .015, p + u * .9 + n * .05, p + u * 1.5 + n * .1], [.105, .122, .112, .128, .15], 40, 24)], pate_, o['H'], voxel=.012, lissage=3, bosses=.006, taille=.2)
            R = np.c_[s, u, n]; pate('ongle', boule(p + u * .045 + n * .088, V(.076, .1, .03), R, 4), ongle, o['H'], voxel=0, lissage=0, bosses=.002); pate('plis', [boudin([p + u * (.3 + k * .03) + s * x + n * (.112 - abs(x) * .45) for x in (-.07, 0, .07)], [.004, .009, .004], 14, 8) for k in range(3)], pate_, o['H'], voxel=0, lissage=0, bosses=0)
        bpy.context.view_layer.update(); w = o['H'].matrix_world @ Vector(c)
        if gros: k = cl((t - 5.42) / 1.08); camera((w.x + mix(.5, .42, k), w.y - mix(1.35, .98, k), w.z + .05), (w.x - .03, w.y, w.z + .01), 62, 5.6, w)
        elif t < 3.08: k = cl((t - 1.15) / 1.9); camera((mix(.2, .08, k), mix(-2.7, -2.35, k), mix(.8, .74, k)), (.05, 0, .67), 50, 5.6, (.05, -.24, .66))
        else: k = cl((t - 3.08) / 2.3); camera((mix(.3, .2, k), mix(-2.05, -1.75, k), .62), (mix(.1, .06, k), 0, mix(.63, .64, k)), 50, 5.6, (.05, -.24, .66))
    return f, dict(ciel='#fff3e0', fc=.42)
# ---------- 3. « A handshake. »
@plan('poignee', 6.5, 7.72)
def _(q):
    cyclo('#f2b33d', 2.6); studio(.75); A, B = '#ee8434', '#2fa58c'; g = np.random.default_rng(3); T_ = .5
    for x, c in ((-1.45, A), (1.45, B)): o = pate('ventre', boule((x, .15, .75), V(.62, .55, .85), n=5), matiere(c), bosses=.03, taille=.3, voxel=0, lissage=0); semis(o, 13, TOUS, g, ((-3.1, 0), (-.7, .7), .36), (.24, .32), (x, .15, .75))
    def f(t):
        sec = .1 * math.sin((t - 6.5) * 2 * math.pi * 3.1) * (t < 7.12); lib = ea(t, 7.1, 7.38); z = 1.0 + sec + .05 * lib
        for c, coul, enc, dy in ((-1, A, B, -.075), (1, B, A, .075)):
            d = norme(V(-c * (1 - .75 * lib), 0, .05 + lib)); n0 = V(0, 1 if c < 0 else -1, 0); an = lib * (math.pi if c < 0 else 0); up = norme(np.cross(d, n0)); n = norme(n0 * math.cos(an) + up * math.sin(an)) if c < 0 else n0; w = V(c * mix(.3, .52, lib), dy * (1 - lib) - .1 * lib, z - .12 * lib); s = np.cross(d, n); cote = 1 if s[2] * (1 - lib) + (-c * s[0]) * lib > 0 else -1
            m = pate('mainG' if c < 0 else 'mainD', [boudin([V(c * 1.35, .1, .7), V(c * .95, .03, .8), w], [.17, .15, .125], 30, 20)] + main(w, d, n, cote, T_, mix(.34, .06, lib), mix(.08, .3, lib)), matiere(coul), voxel=.017, lissage=4, bosses=.012, taille=.2)
            if lib > .55: k = bond(t, 7.3 if c < 0 else 7.42, .2); (k > 0) and empreinte(m, w + d * T_ * .52, V(0, 1, 0), .33 * k, enc if c < 0 else '#ff9a3d', 'doigt1.png' if c < 0 else 'doigt3.png', .2 * c, 1, n=50, ecart=.005)
        k = cl((t - 6.5) / 1.2); camera((0, mix(-4.4, -4.0, k), 1.12), (0, 0, 1.0), 38, 5, (0, -.1, 1))
    return f, dict(ciel='#ffe9c4', fc=.45)
# ---------- 4. « A kiss goodnight. »
@plan('bisou', 7.72, 9.18)
def _(q):
    cyclo('#27356e', 2.2); aire((-1.1, -3.2, 2.3), (.1, 0, .8), 1, 150, '#ffc98a'); aire((3, -2, 3), (0, 0, .8), 3, 70, '#7f9cff'); aire((1.2, 2, 3.2), (0, 0, .9), 1.2, 90, '#a9b8ff'); g = np.random.default_rng(8)
    pate('oreiller', boule((-.3, .24, .6), V(.52, .2, .36), rot(0, -.45, 0), 5, lambda v: np.sign(v) * np.abs(v) ** .8), matiere('#f3ead8'), voxel=.02, lissage=3, bosses=.03, taille=.2); pate('drap', boule((.45, -.05, .1), V(1.15, .55, .42), rot(0, .1, 0), 5, lambda v: np.sign(v) * np.abs(v) ** .85), matiere('#d9574c'), voxel=.025, lissage=3, bosses=.05, taille=.25); pate('tete-lit', [boudin([V(-1.0, .5, 0), V(-1.0, .5, 1.2)], .07), boudin([V(.9, .5, 0), V(.9, .5, 1.0)], .07), pave((-.05, .5, .8), (1.9, .1, .45), .05, n=3)], matiere('#8a5a3a'), voxel=.022, lissage=2, bosses=.02)
    for x, z, r in ((-.75, 1.95, .06), (.55, 2.2, .05), (-.1, 2.35, .04), (.95, 1.75, .045), (-.5, 2.55, .05), (.25, 1.85, .035)): a = np.linspace(0, 2 * np.pi, 11); q_ = [V(x + r * (1 if i % 2 == 0 else .45) * math.sin(e), 1.6, z + r * (1 if i % 2 == 0 else .45) * math.cos(e)) for i, e in enumerate(a)]; pate('etoile', [boudin([V(x, 1.6, z), p], [.025, .012], 8, 8) for p in q_[::2]], matiere('#ffe08a', .2, .4, 1, .1, 0, .9), voxel=.01, lissage=2, bosses=0)
    pate('lune', [boule((.62, 1.6, 2.5), V(.2, .05, .2), n=4)], matiere('#fff2c4', .5, .4, 1, .1, 0, .8), voxel=0, lissage=0, bosses=.02)
    def f(t):
        va = ea(t, 7.72, 7.94) * (1 - ea(t, 8.36, 8.66)); joie = ea(t, 8.4, 8.6); o = fille(loc=(.08, 0, .02), tourne=(0, .06 * va, -.02), visage_=dict(paup=mix(.55, 1.2, max(va, joie) > .5), bas=.32 * (max(va, joie) > .5), bouche='sourire', regard=(.3, .2), sourcil=(.02, .2))); o['R'].rotation_euler = (0, -.42 - .03 * va, 0); bpy.context.view_layer.update(); d = (.62, -.76, -.3); c, n = pt(o, d); creux(o['crane'], c, n, .085, .02 * (.5 if t > 8.36 else va)); w = np.array(o['H'].matrix_world @ Vector(c)); nw = norme(np.array(o['H'].matrix_world.to_3x3() @ Vector(n)))
        if t > 8.36: empreinte(o['crane'], V(0, 0, 0), -norme(c), .2 * bond(t, 8.36, .25), '#ff2f78', 'bisou.png', 0, 1, n=50, ecart=.004)
        m = habitant(8, 'oh', loc=(1, 0, 0), cap=-1.05, penche=(.42, 0), tourne=(.1, 0, 0), visage_=dict(paup=1.2 if va > .5 or joie > .5 else .4, bas=.32 if va > .5 or joie > .5 else 0, bouche='oh' if t < 8.45 else 'sourire', sourcil=(.03, .25)), bras_r=(V(-.3, -.3, .3), V(-.05, .02, -.05), V(0, -1, -.1), V(1, 0, -.4), {}), bras_l=(V(.3, -.25, .3), V(.05, .02, -.05), V(0, -1, -.1), V(-1, 0, -.4), {}))
        bpy.context.view_layer.update(); b = m['H'].matrix_world @ Vector((0, -m['r'][1] * .86, -.186)); dl = Vector(w + nw * .0 + V(.38, -.02, .2) * (1 - va)) - b; m['R'].location = m['R'].location + dl
        k = cl((t - 7.72) / 1.46); camera((mix(.0, -.08, k), mix(-3.7, -3.1, k), 1.15), (mix(.08, .02, k), 0, .9), 40, 5, (0, -.2, .9))
    return f, dict(ciel='#5a6bb0', fc=.32)
# ---------- 5. « People wear them like medals. »
@plan('medailles', 9.18, 11.2)
def _(q):
    cyclo('#8fd0e6', 3.2); studio(.8); pate('butte', boule((0, 3.4, -.7), V(4.5, 1.6, 1.7), n=5), matiere('#7fc05c', .7), voxel=0, lissage=0, bosses=.08, taille=.6); nuage(-1.2, 3.2, 3.05, .9, 1); nuage(1.3, 3.4, 3.4, 1, 2)
    fier = dict(bouche='sourire', paup=.2, regard=(0, .15), sourcil=(.05, .1)); C_ = garde(habitant(0, 'sourire', loc=(0, -.55, 0), bras_l=hanche(1), bras_r=hanche(-1), visage_=fier)); G_ = garde(boulanger(loc=(-.82, .25, 0), cap=.22, bras_l=hanche(1), bras_r=hanche(-1), visage_=dict(fier, bouche='rire'))); D__ = garde(habitant(6, 'sourire', loc=(.85, .25, 0), cap=-.22, bras_l=hanche(1), bras_r=hanche(-1), visage_=fier)); T3 = (C_, G_, D__)
    for o in T3: o['_d'] = [c for c in o['tronc'].children if c.get('c')]
    N = noeud('medaille', C_['C']); gros = empreinte(C_['tronc'], V(0, 0, .3), V(0, 1, 0), .24, ROUGE, 'doigt0.png', .1, 1, n=50, ecart=.012); y = -.215
    an = np.linspace(0, 2 * np.pi, 25); pate('or', boudin([V(.142 * math.sin(a), y + .012 - .07 * (1 - abs(math.cos(a))) * -.5, .3 + .15 * math.cos(a)) for a in an], .024, 80, 14), matiere('#f2b822', .3, .3, 1, .1, .6), N, voxel=0, lissage=0, bosses=.004); pate('ruban', [boudin([V(s * .1, y + .1, .56), V(s * .05, y + .03, .47)], .036, 12, 10) for s in (1, -1)], matiere('#d8372f'), N, voxel=.01, lissage=2, bosses=.004); PH_ = at.PH; ref = V(0, y, .3)
    for c in o['tronc'].children: pass
    for c in list(C_['tronc'].children):
        if c is not gros and c.get('c'): v = np.mean([x.co for x in c.data.vertices], axis=0); c['cache'] = int(np.linalg.norm(v - ref) < .24)
    def f(t):
        for i, o in enumerate(T3):
            b = [9.55, 9.75, 9.9][i]; gonfle = bond(t, b, .3); o['C'].rotation_euler.x = -.1 * gonfle; o['H'].rotation_euler = (-.12 * gonfle, .05 * math.sin(t * 6 + i), 0); saute(o, cl((t - b) / .42), 0, .16) if t < b + .42 else saute(o, 0)
            for j, c in enumerate(o['_d']): c.hide_render = bool(c.get('cache')) and o is C_
        k = bond(t, 10.2, .3); N.scale = (max(k, .001),) * 3; N.location = V(*(ref * (1 - k))); gros.hide_render = False
        q_ = ea(t, 9.9, 10.5); camera((0, mix(-5.9, -3.35, q_), mix(1.05, .85, q_)), (0, 0, mix(.8, .6, q_)), 39, 5, (0, -.75, .7))
    return f, dict(ciel='#e8f3fa', fc=.5)
# ---------- 6. « The mayor has four hundred. »
def chiffre(n, z, taille, coul, y=.35, rz=0): return texte(str(n), (0, y, z), taille, coul, (math.pi / 2, rz, 0))
@plan('maire', 11.2, 13.2)
def _(q):
    cyclo('#ef9a86', 2.6); studio(.85); o = garde(maire(34, cap=0, bras_l=hanche(1), bras_r=hanche(-1), visage_=dict(paup=.26, regard=(0, .1)))); E = [c for p in (o['tronc'], o['crane']) for c in p.children if c.get('c')]; np.random.default_rng(5).shuffle(E)
    def f(t):
        k = ea(t, 11.38, 12.62); n = int(round(400 * k)); m = int(len(E) * cl(k * 1.02))
        for i, c in enumerate(E): c.hide_render = i >= m
        v = bond(t, 12.62, .3) if t > 12.62 else 0; chiffre(n, 2.13, .72 * (1 + .12 * (v - (t > 12.92) * .0) * (1 if t > 12.62 else 0)), '#fff1cf', .3, .02 * math.sin(t * 20) * (k < 1)); saute(o, cl((t - 12.6) / .4), 0, .1); o['C'].rotation_euler = (-.07 * k, .035 * math.sin(t * 12) * (k < 1), 0); o['H'].rotation_euler = (-.1 * k, 0, .06 * math.sin(t * 6))
        k = ea(t, 11.2, 12.8); camera((0, mix(-5.9, -5.3, k), 1.3), (0, 0, 1.28), 45, 6, (0, -.3, 1))
    return f, dict(ciel='#ffe3d6', fc=.45)
# ---------- 7. « Otis has zero. »
@plan('zero', 13.2, 15.05)
def _(q):
    cyclo('#8ea9b8', 2.6); studio(.62, '#eef3ff', '#cfe2ff', '#dfe8ff')
    def f(t):
        tombe = cl((t - 13.62) / .24); z = mix(3.6, 1.62, tombe ** 2) + (.09 * math.sin(math.pi * cl((t - 13.86) / .22)) if t > 13.86 else 0); haut = ea(t, 13.5, 13.72) * (1 - ea(t, 14.25, 14.5)); bas = ea(t, 14.3, 14.6)
        o = otis(False, loc=(0, 0, 0), tourne=(-.2 * haut + .26 * bas, 0, 0), penche=(.06 * bas, 0), visage_=dict(regard=(0, .75 * haut - .5 * bas), paup=mix(mix(.24, .02, haut), .5, bas), sourcil=(.012 + .03 * haut, mix(.5, .8, bas)), bouche='oh' if haut > .5 else 'triste' if bas > .5 else 'droite'), bras_l=(V(.12, -.24, .2), V(.12, .04, -.05), V(-.75, -.1, -.35), V(0, 1, 0), {'plie': .3}), bras_r=(V(-.12, -.24, .2), V(-.12, .04, -.05), V(.75, -.1, -.35), V(0, 1, 0), {'plie': .3}))
        if z < 3.4: chiffre(0, z, .72, '#f4f1ea', .3)
        k = cl((t - 13.2) / 1.85); camera((0, mix(-5.3, -4.7, k), 1.25), (0, 0, 1.08), 46, 6, (0, -.3, .9))
    return f, dict(ciel='#dfe8f0', fc=.42)
if __name__ == '__main__':
    nom = sys.argv[1]; q = float(sys.argv[2]) if len(sys.argv) > 2 else .3; n = int(sys.argv[3]) if len(sys.argv) > 3 else 8; sel = sys.argv[4] if len(sys.argv) > 4 else 'tout'; dos = sys.argv[5] if len(sys.argv) > 5 else 'out/essai'; a, b, prep = P[nom]; I = [i for i in range(2000) if a - 1e-6 <= i / IPS < b - 1e-6]
    if '-' in sel: u, w = map(int, sel.split('-')); I = [i for i in I if u <= i <= w]
    elif sel != 'tout': I = [i for i in I if i in set(map(int, sel.split(',')))]
    os.makedirs(dos, exist_ok=True); vide(); t0 = time.time(); f, opt = prep(q); fixes = set(D.objects); print('préparation', round(time.time() - t0, 1), flush=True)
    for i in I:
        s = f'{dos}/{i:04d}.png'
        if dos != 'out/essai' and os.path.exists(s): continue
        t0 = time.time(); f(i / IPS); t1 = time.time(); rendu(s + '.tmp.png', int(1080 * q), int(1920 * q), n, **opt); os.replace(s + '.tmp.png', s); print('image', i, 'pose', round(t1 - t0, 1), 'total', round(time.time() - t0, 1), flush=True)
        for o in set(D.objects) - fixes: D.objects.remove(o)
        for m in [m for m in D.meshes if m.users == 0]: D.meshes.remove(m)
        for m in [m for m in D.cameras if m.users == 0]: D.cameras.remove(m)
        at.PH['_bvh'] = {k: v for k, v in at.PH.get('_bvh', {}).items() if k in D.objects}
