# python images.py <personnages|ville|revelation> [échelle] [échantillons]
import sys; from decor import *
quoi, q, n = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 1, int(sys.argv[3]) if len(sys.argv) > 3 else 96; vide()
def personnages():
    fille(loc=(-1.5, -.3, 0), cap=.22, tourne=(0, .08, 0), bras_r=(V(-.42, -.06, .56), V(-.12, .02, -.08), V(-.2, 0, 1), V(0, -1, .1), {'ecarte': .4, 'plie': .06}), visage_=dict(bouche='rire', regard=(.05, 0)))
    otis(loc=(-.46, -.12, 0), cap=.05, tourne=(.1, -.06, 0), bras_l=(V(.12, -.24, .2), V(.12, .04, -.05), V(-.75, -.1, -.35), V(0, 1, 0), {'plie': .3}), bras_r=(V(-.12, -.24, .2), V(-.12, .04, -.05), V(.75, -.1, -.35), V(0, 1, 0), {'plie': .3}), visage_=dict(regard=(.0, .1)))
    boulanger(loc=(.55, .12, 0), cap=-.1, bras_l=(V(.44, -.24, .42), V(.12, .05, -.1), V(.2, -.9, .15), V(0, .15, 1), {'plie': .15}), tourne=(0, -.05, 0)); pate('miche', boule((1.02, -.35, .82), V(.17, .13, .1), n=4), matiere('#c98544', .6), voxel=0, lissage=0, bosses=.02, taille=.1)
    pate('entailles', [boudin([V(1.02 + x, y, .82 + .1 * math.sqrt(1 - (x / .17) ** 2 - ((y + .35) / .13) ** 2) + .004) for x, y in ((k * .075 - .03, -.43), (k * .075, -.38), (k * .075 + .03, -.32))], [.006, .014, .006], 12, 10) for k in (-1, 0, 1)], matiere('#f0cf98'), voxel=0, lissage=0, bosses=0)
    maire(loc=(1.78, .1, 0), cap=-.2, tourne=(-.06, .04, 0), bras_r=(V(-.36, -.2, .28), V(-.13, .02, .02), V(.6, -.25, -.1), V(0, 1, 0), {}), bras_l=(V(.6, -.08, .8), V(.1, .05, -.12), V(.35, -.1, 1), V(0, -1, .1), {'ecarte': .35, 'plie': .08}))
    v = [(-12, -9, 0), (12, -9, 0), (12, 2.2, 0)]; P = courbe([(0, -9, 0), (0, -4, 0), (0, 0, 0), (0, .8, 0), (0, 1.5, 0), (0, 2.1, .02), (0, 2.9, .7), (0, 3.4, 3), (0, 3.5, 9)], 60); vs = np.vstack([P + V(-14, 0, 0), P + V(14, 0, 0)]); brut('fond', (vs, [(i, 60 + i, 61 + i, i + 1) for i in range(59)]), matiere('#f3c9a5', .3, .65, .35))
    for t, x, c in (('GIRL', -1.5, '#e0a010'), ('OTIS', -.46, '#5aa9c8'), ('BAKER', .55, '#ee8434'), ('MAYOR', 1.78, '#8a58ac')): texte(t, (x, -.82, .0), .2, c, (math.pi / 2 - .25, 0, 0))
    aire((-3.2, -4.5, 5), (0, 0, .6), 2.6, 430, '#fff0dc'); aire((4.5, -3, 2.2), (0, 0, .6), 4, 90, '#cfe2ff'); aire((1.5, 2.6, 4.6), (0, 0, .8), 1.6, 170, '#ffd9b0'); camera((.26, -7.4, 1.5), (.26, 0, .8), 65, 5.6, (0, -.3, .8)); rendu('out/1-personnages.png', int(1920 * q), int(1080 * q), n, '#fbe9d8', .45)
def ville():
    B, W = 4.9, 1.25                                   # la rivière passe derrière la place
    pose = lambda c, z=.62: (V(c * .34, -.12, z), V(c * .1, .05, -.08), V(c * .1, -.5, .8), V(0, -.6, .3), {})
    otis(loc=(-.5, -1.35, 0), cap=.12, penche=(.1, 0), tourne=(.22, .05, .1), pieds=[V(.095, -.14, 0), V(-.095, .12, .035)], bras_l=(V(.3, .08, .12), V(.05, .03, .02), V(.1, -.05, -1), V(-1, 0, 0), {}), bras_r=(V(-.3, -.12, .13), V(-.05, .03, .02), V(-.1, -.25, -1), V(1, 0, 0), {}), visage_=dict(regard=(0, -.35), paup=.42, sourcil=(.0, .75), bouche='triste'))
    vers = lambda x, y: math.atan2(-.5 - x, -(-1.35 - y))
    for i, x, y, b in ((0, -1.3, .75, 'o'), (1, -.95, 1.9, 'oh'), (2, 1.05, .1, 'triste'), (3, 1.35, 1.2, 'o'), (4, -1.45, 2.7, 'droite'), (5, 1.75, 2.3, 'oh')):
        a = vers(x, y); c = 1 if x < 0 else -1; k = {}
        if i in (0, 3): k = {'bras_r' if i == 0 else 'bras_l': (V((-1 if i == 0 else 1) * .1, -.36, .5), V((-1 if i == 0 else 1) * .14, 0, -.12), V((1 if i == 0 else -1) * .15, -.05, 1), V(0, 1, 0), {'plie': .2})}
        habitant(i, b, loc=(x, y, 0), cap=a, visage_=dict(regard=(0, -.12)), **k)
    place(B, W); camera((.05, -7.0, 3.7), (0, 1.4, 1.42), 32, 5, (-.4, -1.2, .9)); rendu('out/2-ville.png', int(1080 * q), int(1920 * q), n, '#cfe4f0', .5)
def revelation():
    # vitrine devant eux : elle renvoie leurs visages ; nous, on voit le dos
    Y = -1.55; pate('mur', [pave((0, Y - .2, -.02 + .2), (7, .3, .44), .06, n=6), pave((0, Y - .2, 3.0), (7, .3, 1.5), .06, n=6), pave((-2.35, Y - .2, 1.3), (2.1, .3, 2.6), .06, n=6), pave((2.35, Y - .2, 1.3), (2.1, .3, 2.6), .06, n=6)], matiere('#c98a6a', .7), voxel=0, lissage=0, bosses=.03, taille=.4)
    c = matiere('#2f6f73'); pate('cadre', [boudin([V(*a), V(*b)], .075, 40, 14) for a, b in (((-1.32, Y, .42), (1.32, Y, .42)), ((-1.32, Y, 2.26), (1.32, Y, 2.26)), ((-1.32, Y, .42), (-1.32, Y, 2.26)), ((1.32, Y, .42), (1.32, Y, 2.26)))], c, voxel=0, lissage=0, bosses=.012)
    m = D.materials.new('glace'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = lin('#c9d6dc'); b.inputs['Metallic'].default_value = 1; b.inputs['Roughness'].default_value = .035; brut('glace', pave((0, Y - .02, 1.34), (2.6, .02, 1.8), .004, n=0), m)
    for k in range(9): pate(f'store{k}', boule((-1.44 + k * .36, Y + .3, 2.42), V(.185, .42, .1), rot(-.45, 0, 0), 4), matiere('#e8453c' if k % 2 else '#fbf3e2'), voxel=0, lissage=0, bosses=.014)
    paves(-3.2, 3.2, -1.3, 4.5, .26, g=np.random.default_rng(6)); pate('sol', pave((0, 1.5, -.3), (9, 8, .5), .05, n=2), matiere('#a87f60', .5), voxel=0, lissage=0, bosses=.02)
    otis(loc=(.14, 0, 0), cap=.0, tourne=(.05, 0, -.12), bras_l=(V(.31, -.03, .14), V(.05, .03, .02), V(.06, -.05, -1), V(-1, 0, 0), {}), bras_r=(V(-.31, -.03, .14), V(-.05, .03, .02), V(-.06, -.05, -1), V(1, 0, 0), {}), visage_=dict(regard=(.12, .05), paup=.04, sourcil=(.045, .7), bouche='o'))
    fille(loc=(.7, .5, 0), cap=-1.2, tourne=(-.06, 0, -.05), bras_r=(V(-.3, -.33, .44), V(-.06, 0, -.1), V(-.1, -1, .25), V(0, -.2, 1), {'plie': .1, 'ecarte': .12}), visage_=dict(regard=(-.1, .12), paup=.05, sourcil=(.03, .35), bouche='sourire'))
    lampadaire(-1.5, -.7); brut('lueur', pave((0, 6.5, 2.5), (14, .1, 9), .01, n=0), matiere('#f7b98a', 0, .9, 1, 0, 0, 2.2))
    aire((-2.6, 3.0, 3.6), (.1, 0, .85), .9, 210, '#ffe0b4'); aire((3.6, 2.2, 2), (0, 0, .7), 3, 55, '#b9d2ff').visible_glossy = False; l = aire((.2, -1.0, 1.7), (.1, 0, .95), .8, 45, '#ffd2a0'); l.visible_glossy = l.visible_camera = False; camera((-1.2, 3.9, 1.35), (.2, 0, .95), 36.5, 3.2, (.1, .2, .7)); rendu('out/3-revelation.png', int(1080 * q), int(1920 * q), n, '#8fa6c8', .28)
{'revelation': revelation, 'personnages': personnages, 'ville': ville}.get(quoi, lambda: None)()
