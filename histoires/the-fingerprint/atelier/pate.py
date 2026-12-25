# Atelier de pâte à modeler : formes, matière, empreintes, personnages (Blender piloté par code, sans interface).
import bpy, bmesh, numpy as np, os, math, zlib
from mathutils import Vector, Matrix, Euler, noise
from mathutils.bvhtree import BVHTree
ici = os.path.dirname(os.path.abspath(__file__)); T = ici + '/tex/'; V = lambda *a: np.array(a, float); D = bpy.data
def vide():
    bpy.ops.wm.read_factory_settings(use_empty=True); global MATS, TX, PH; MATS, TX, PH = {}, {}, {}
def norme(v): return v / (np.linalg.norm(v) + 1e-9)
# ---------- formes (listes de sommets et de faces)
_ico = {}
def ico(n):
    if n not in _ico:
        b = bmesh.new(); bmesh.ops.create_icosphere(b, subdivisions=n, radius=1); _ico[n] = (np.array([v.co for v in b.verts]), [tuple(v.index for v in f.verts) for f in b.faces]); b.free()
    return _ico[n]
def boule(c, r, R=None, n=4, forme=None):
    v, f = ico(n); v = v.copy()
    if forme: v = forme(v)
    v = v * (r if np.ndim(r) else V(r, r, r));
    if R is not None: v = v @ np.array(R).T
    return v + V(*c), f
def courbe(P, n=40):
    P = [np.array(p, float) for p in P]
    if len(P) == 2: P = [P[0], (P[0] + P[1]) / 2, P[1]]
    Q = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]; o = []; m = len(P) - 1
    for i in range(n): u = i / (n - 1) * m; k = min(int(u), m - 1); t = u - k; a, b, c, d = Q[k:k + 4]; o.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(o)
def boudin(P, r, n=36, m=20):              # tube arrondi aux deux bouts ; r = rayon ou liste de rayons
    C = courbe(P, n); r = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, np.size(r)), np.atleast_1d(r)); tg = np.gradient(C, axis=0); tg /= np.linalg.norm(tg, axis=1)[:, None]; u = np.cross(tg[0], V(0, 0, 1) if abs(tg[0][2]) < .9 else V(1, 0, 0)); an = np.linspace(0, 2 * np.pi, m, endpoint=False); A = []; K = 7
    rangs = [(0, C[0] - tg[0] * r[0] * math.cos(a), r[0] * math.sin(a)) for a in np.linspace(.12, np.pi / 2, K)[:-1]] + [(i, C[i], r[i]) for i in range(n)] + [(n - 1, C[-1] + tg[-1] * r[-1] * math.cos(a), r[-1] * math.sin(a)) for a in np.linspace(np.pi / 2, .12, K)[1:]]
    for i, c, q in rangs: u = norme(u - tg[i] * np.dot(u, tg[i])); w = np.cross(tg[i], u); A.append(c + q * (np.cos(an)[:, None] * u + np.sin(an)[:, None] * w))
    L = len(A); v = np.vstack(A + [[A[0].mean(0)], [A[-1].mean(0)]]); f = [(i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j) for i in range(L - 1) for j in range(m)] + [(L * m, (j + 1) % m, j) for j in range(m)] + [(L * m + 1, (L - 1) * m + j, (L - 1) * m + (j + 1) % m) for j in range(m)]
    return v, f
def pave(c, t, r=.04, R=None, n=5):        # boîte aux arêtes très arrondies
    b = bmesh.new(); bmesh.ops.create_cube(b, size=1); [setattr(v, 'co', Vector((v.co.x * t[0], v.co.y * t[1], v.co.z * t[2]))) for v in b.verts]; bmesh.ops.bevel(b, geom=b.edges[:], offset=min(r, min(t) * .49), segments=4, profile=.5, affect='EDGES'); bmesh.ops.triangulate(b, faces=b.faces[:]); bmesh.ops.subdivide_edges(b, edges=[e for e in b.edges if e.calc_length() > .12], cuts=n, use_grid_fill=True); b.verts.index_update(); v = np.array([x.co for x in b.verts]); f = [tuple(q.index for q in x.verts) for x in b.faces]; b.free()
    if R is not None: v = v @ np.array(R).T
    return v + V(*c), f
def tourne(profil, c=(0, 0, 0), m=48, n=40):   # solide de révolution : [(rayon, hauteur)…]
    P = courbe([(p[0], 0, p[1]) for p in profil], n); an = np.linspace(0, 2 * np.pi, m, endpoint=False); v = np.vstack([np.c_[abs(p[0]) * np.cos(an), abs(p[0]) * np.sin(an), np.full(m, p[2])] for p in P]) + V(*c); f = [(i * m + j, i * m + (j + 1) % m, (i + 1) * m + (j + 1) % m, (i + 1) * m + j) for i in range(n - 1) for j in range(m)] + [tuple(range(m))[::-1], tuple((n - 1) * m + j for j in range(m))]; return v, f
def rot(x=0, y=0, z=0): return np.array(Euler((x, y, z)).to_matrix())
# ---------- matière
def lin(h): c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; return tuple(((x + .055) / 1.055) ** 2.4 if x > .04 else x / 12.92 for x in c) + (1,)
def image(f, brut=False):
    if f not in TX: TX[f] = D.images.load(T + f); TX[f].colorspace_settings.name = 'Non-Color' if brut else 'sRGB'
    return TX[f]
def matiere(coul, relief=.5, rug=.5, ech=1.1, sss=.22, brille=0, lum=0, verre=False):
    k = (coul, relief, rug, ech, sss, brille, lum)
    if k in MATS: return MATS[k]
    m = D.materials.new('pate'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; c = lin(coul); tc = N.new('ShaderNodeTexCoord'); oi = N.new('ShaderNodeObjectInfo'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (ech,) * 3; L.new(tc.outputs['Object'], mp.inputs[0]); vm = N.new('ShaderNodeVectorMath'); vm.operation = 'SCALE'; vm.inputs[0].default_value = (7.1, 3.7, 5.3); L.new(oi.outputs['Random'], vm.inputs['Scale']); L.new(vm.outputs[0], mp.inputs['Location'])
    ns = N.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 3.2; ns.inputs['Detail'].default_value = 5; L.new(mp.outputs[0], ns.inputs['Vector']); rp = N.new('ShaderNodeValToRGB'); L.new(ns.outputs['Fac'], rp.inputs[0]); e = rp.color_ramp.elements; e[0].position = .3; e[1].position = .72; e[0].color = tuple(x * .9 for x in c[:3]) + (1,); e[1].color = tuple(min(1, x * 1.06 + .008) for x in c[:3]) + (1,); L.new(rp.outputs[0], b.inputs['Base Color'])
    im = N.new('ShaderNodeTexImage'); im.image = image('pate.png', True); im.projection = 'BOX'; im.projection_blend = .35; L.new(mp.outputs[0], im.inputs[0]); bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = relief; bp.inputs['Distance'].default_value = .05; L.new(im.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    mr = N.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = rug - .1; mr.inputs['To Max'].default_value = rug + .16; L.new(im.outputs[0], mr.inputs[0]); L.new(mr.outputs[0], b.inputs['Roughness']); b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (1, .55, .4); b.inputs['Subsurface Scale'].default_value = .035; b.inputs['Specular IOR Level'].default_value = .42
    if brille: b.inputs['Coat Weight'].default_value = brille; b.inputs['Coat Roughness'].default_value = .12
    if lum: b.inputs['Emission Color'].default_value = c; b.inputs['Emission Strength'].default_value = lum
    MATS[k] = m; return m
def simple(coul, rug=.2, metal=0, coat=0):
    k = ('s', coul, rug, metal, coat)
    if k not in MATS: m = D.materials.new('s'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = lin(coul); b.inputs['Roughness'].default_value = rug; b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat; MATS[k] = m
    return MATS[k]
def encre(tex, coul, force=1):
    k = ('e', tex, coul, force)
    if k in MATS: return MATS[k]
    m = D.materials.new('empreinte'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; b.inputs['Base Color'].default_value = lin(coul); b.inputs['Roughness'].default_value = .5; b.inputs['Subsurface Weight'].default_value = .15; b.inputs['Subsurface Scale'].default_value = .02; im = N.new('ShaderNodeTexImage'); im.image = image(tex); im.extension = 'CLIP'; mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = force; L.new(im.outputs['Alpha'], mu.inputs[0]); L.new(mu.outputs[0], b.inputs['Alpha']); bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .5; bp.inputs['Distance'].default_value = .012; bp.invert = True; L.new(im.outputs['Alpha'], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal']); MATS[k] = m; return m
# ---------- objets
def brut(nom, parts, mat=None, parent=None, lisse=True):
    vs, fs, k = [], [], 0
    for v, f in (parts if isinstance(parts, list) else [parts]): vs.append(v); fs += [tuple(i + k for i in q) for q in f]; k += len(v)
    me = D.meshes.new(nom); me.from_pydata(np.vstack(vs).tolist(), [], fs); me.update(); o = D.objects.new(nom, me); bpy.context.scene.collection.objects.link(o)
    if lisse: me.shade_smooth()
    if mat: me.materials.append(mat)
    if parent: o.parent = parent
    return o
def fige(o):                                # applique les modificateurs
    dg = bpy.context.evaluated_depsgraph_get(); dg.update(); me = D.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me; me.shade_smooth(); return o
def pate(nom, parts, mat, parent=None, voxel=.014, lissage=6, bosses=.012, taille=.16, graine=0):  # une seule masse de pâte, soudée et un peu bosselée
    o = brut(nom, parts, None)
    if voxel: m = o.modifiers.new('v', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = voxel
    if lissage: m = o.modifiers.new('l', 'SMOOTH'); m.factor = .5; m.iterations = lissage
    if voxel or lissage: fige(o)
    if bosses: me = o.data; n = len(me.vertices); co = np.empty(n * 3, 'f4'); me.vertices.foreach_get('co', co); no = np.empty(n * 3, 'f4'); me.vertices.foreach_get('normal', no); co = co.reshape(-1, 3); no = no.reshape(-1, 3); s = V(*(np.random.default_rng(zlib.crc32(nom.encode()) % 9999 + graine).uniform(0, 50, 3))); q = np.array([noise.noise(Vector(p / taille + s)) + .4 * noise.noise(Vector(p / taille * 2.3 + s)) for p in co]); me.vertices.foreach_set('co', (co + no * (q * bosses)[:, None]).ravel().astype('f4')); me.update()
    o.data.materials.clear(); o.data.materials.append(mat); o.data.shade_smooth()
    if parent: o.parent = parent
    return o
def noeud(nom, parent=None, loc=(0, 0, 0), r=(0, 0, 0)): o = D.objects.new(nom, None); bpy.context.scene.collection.objects.link(o); o.location = loc; o.rotation_euler = r; o.parent = parent; return o
def empreinte(cible, p, dirn, taille, coul, tex='doigt0.png', angle=0, force=.95, n=26, ecart=.0025):   # décalque projeté sur la surface (coordonnées locales de la cible)
    if '_bvh' not in PH: PH['_bvh'] = {}
    if cible.name not in PH['_bvh']: PH['_bvh'][cible.name] = BVHTree.FromPolygons([v.co for v in cible.data.vertices], [tuple(q.vertices) for q in cible.data.polygons])
    bv = PH['_bvh'][cible.name]; d = norme(np.array(dirn, float)); h = bv.ray_cast(Vector(p) - Vector(d) * 3, Vector(d))
    if h[0] is None: return None
    if tex != 'main.png': d = -np.array(h[1])
    c = np.array(h[0]); up = V(0, 0, 1) if abs(d[2]) < .9 else V(0, 1, 0); s = norme(np.cross(d, up)); u = np.cross(s, d); s, u = s * math.cos(angle) + u * math.sin(angle), u * math.cos(angle) - s * math.sin(angle); g = np.linspace(-1, 1, n); vs, uv, ok = [], [], []
    for b in g:
        for a in g:
            q = c + (s * a + u * b) * taille / 2 - d * .35; r = bv.ray_cast(Vector(q), Vector(d), .9); ok.append(r[0] is not None and -np.dot(r[1], d) > (.02 if tex == 'main.png' else .12)); vs.append(np.array(r[0]) + np.array(r[1]) * ecart if r[0] is not None else q); uv.append(((a + 1) / 2, (b + 1) / 2))
    f = [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(n - 1) for i in range(n - 1)]; f = [q for q in f if all(ok[k] for k in q) and max(np.linalg.norm(vs[q[0]] - vs[q[2]]), np.linalg.norm(vs[q[1]] - vs[q[3]])) < taille / n * (9 if tex == 'main.png' else 3.6)]
    if not f: return None
    o = brut('empreinte', (np.array(vs), f), encre(tex, coul, force)); o['c'] = 1; l = o.data.uv_layers.new(); 
    for po in o.data.polygons:
        for li in po.loop_indices: l.data[li].uv = uv[o.data.loops[li].vertex_index]
    o.parent = cible; o.visible_shadow = False; return o
# ---------- mains et visages
def main(poignet, d, n, cote, t=.13, plie=.25, ecarte=.22, ferme=0):
    d = norme(d); n = norme(n - d * np.dot(n, d)); s = np.cross(d, n); R = np.c_[s, d, n]; p = [boule(poignet + d * t * .5, V(.46, .56, .26) * t, R, 3)]
    for i in range(4): L = t * (.62, .72, .7, .56)[i]; b = poignet + d * t * (.86 - .05 * abs(i - 1.5)) + s * (i - 1.5) * .25 * t; q = norme(d + s * (i - 1.5) * ecarte); a = plie; m = norme(q * math.cos(a) + n * math.sin(a)); e = norme(q * math.cos(a * 2.3) + n * math.sin(a * 2.3)); p.append(boudin([b - q * t * .15, b + m * L * .5, b + m * L * .5 + e * L * .5], [.135 * t, .135 * t, .115 * t], 14, 12))
    b = poignet + d * t * .35 + s * cote * .36 * t; q = norme(s * cote * .85 + d * .6 + n * .25 * (1 + ferme)); p.append(boudin([b, b + q * t * .3, b + q * t * .55 + d * t * .08], [.17 * t, .15 * t, .13 * t], 14, 12)); return p
def bras(ep, po, coude, r0=.062, r1=.047): return boudin([ep, (ep + po) / 2 + coude, po], [r0, (r0 + r1) / 2, r1], 30, 18)
def calotte(c, r, axe, ang, ep=1.07, n=20, m=40):   # paupière : morceau de coquille autour de l'œil
    a = norme(axe); u = norme(np.cross(a, V(1, 0, 0) if abs(a[0]) < .9 else V(0, 1, 0))); w = np.cross(a, u); th = np.linspace(0, ang, n); ph = np.linspace(0, 2 * np.pi, m, endpoint=False); f = lambda R: [c + R * (math.cos(t) * a + math.sin(t) * (np.cos(p) * u + np.sin(p) * w)) for t in th for p in ph]; v = np.array(f(r * ep) + f(r * .97)); K = n * m; F = []
    for i in range(n - 1):
        for j in range(m): q = (i * m + j, (i + 1) * m + j, (i + 1) * m + (j + 1) % m, i * m + (j + 1) % m); F.append(q); F.append(tuple(K + x for x in q[::-1]))
    F += [((n - 1) * m + j, K + (n - 1) * m + j, K + (n - 1) * m + (j + 1) % m, (n - 1) * m + (j + 1) % m) for j in range(m)]; return v, F
BLANC, NOIR = '#f7f1e6', '#17130f'
def visage(tete, S, regard=(0, 0), paup=.28, bas=0, sourcil=(0, 0), bouche='sourire', cb='#4a1a1c', cs='#3a2a22', oeil=.092, ecart=.108, zo=.03, nez=.055, cn=None):
    rx, ry, rz = S['r']; surf = lambda x, z, k=1: -ry * k * math.sqrt(max(0, 1 - (x / (rx * k)) ** 2 - (z / (rz * k)) ** 2)); peau = S['mat']
    for c in (-1, 1):
        x = c * ecart; y = surf(x, zo) + oeil * .42; o = V(x, y, zo); brut('oeil', boule(o, oeil, n=4), simple(BLANC, .25, 0, .4), tete); g = norme(V(regard[0] - c * .06, -1, regard[1])); R = np.array(Vector(g).to_track_quat('Z', 'Y').to_matrix())
        if paup < 1: brut('pupille', boule(o + g * oeil * .9, V(oeil * .47, oeil * .47, oeil * .16), R, 3), simple(NOIR, .12, 0, .6), tete); brut('reflet', boule(o + g * oeil * 1.02 + V(-.022, -.004, .024), oeil * .11, n=2), simple('#ffffff', .2), tete)
        pate('paupiere', calotte(o, oeil, V(c * .1 + sourcil[1] * c * .35, -.18 + .25 * paup, 1), math.pi * (.2 + .4 * paup)), peau, tete, voxel=0, lissage=0, bosses=.003)
        if bas: pate('paupiere', calotte(o, oeil, V(0, -.25, -1), math.pi * (.18 + .3 * bas)), peau, tete, voxel=0, lissage=0, bosses=.003)
        zb = zo + oeil * 1.62 + sourcil[0]; i = sourcil[1]; P = [V(x + u * oeil * .95, surf(x + u * oeil * .95, zb, 1.02) - .008, zb + .012 * (1 - u * u) * 1.5 + i * u * c * -.035) for u in (-1, 0, 1)]; pate('sourcil', boudin(P, [.012, .021, .012], 20, 12), matiere(cs), tete, voxel=0, lissage=0, bosses=.004)
    pate('nez', boule((0, surf(0, zo - oeil * .95) - nez * .35, zo - oeil * .95), V(nez * 1.1, nez, nez * .92), n=3), matiere(cn or S['coul']), tete, voxel=0, lissage=0, bosses=.004)
    zb = zo - oeil * 2.35
    if bouche in ('sourire', 'triste', 'droite'):
        k = {'sourire': 1, 'triste': -1, 'droite': .1}[bouche]; L = .085; P = [V(x, surf(x, zb + k * .035 * (x / L) ** 2) - .001, zb + k * .035 * ((x / L) ** 2 - .4)) for x in np.linspace(-L, L, 5)]; brut('bouche', boudin(P, [.008, .0125, .008], 24, 10), matiere(cb, .2), tete)
    else:
        w, h = {'o': (.042, .05), 'rire': (.1, .068), 'oh': (.03, .034)}[bouche]; y = surf(0, zb); R = rot(-.35, 0, 0); f = (lambda v: np.where(v[:, 2:3] > 0, v * V(1, 1, .35), v)) if bouche == 'rire' else None; brut('bouche', boule((0, y + .012, zb), V(w, .034, h), R, 4, f), simple('#3a0f14', .35), tete); 
        if bouche == 'rire': brut('langue', boule((0, y - .006, zb - h * .62), V(w * .55, .022, h * .3), R, 3), matiere('#e2656a', .2), tete); brut('dents', boule((0, y - .006, zb + h * .14), V(w * .78, .02, h * .16), R, 3), simple(BLANC, .3), tete)
# ---------- personnage : pieds en z = 0, regarde vers -Y
def perso(nom, coul, loc=(0, 0, 0), cap=0, ech=1, corps=(.2, .17, .27), tete=(.335, .3, .32), jambe=.2, bras_l=None, bras_r=None, tourne=(0, 0, 0), penche=(0, 0), pieds=None, chaussures='#5b3a29', visage_=None, pr=.062, tm=.125, relief=.5):
    """bras_x = (poignet, coude, direction des doigts, normale de la paume, {options de main}) en coordonnées du corps"""
    R = noeud(nom, None, loc, (0, 0, cap)); R.scale = (ech,) * 3; mat = matiere(coul, relief); C = noeud(nom + '-corps', R, (0, 0, jambe), (penche[0], penche[1], 0)); bx, by, bz = corps; poire = lambda v: v * np.c_[1 - .2 * v[:, 2], 1 - .16 * v[:, 2], np.ones(len(v))]
    parts = [boule((0, 0, bz * .92), corps, n=4, forme=poire), boudin([V(0, 0, bz * 1.5), V(0, 0, bz * 2.05)], [by * .62, by * .55], 10, 18)]; ze = bz * 1.42; ep = bx * .72
    for c, b in ((1, bras_l), (-1, bras_r)):          # c = +1 : bras gauche du personnage (x > 0)
        b = b or (V(c * (bx + .1), -.02, bz * .52), V(c * .05, .03, .02), V(c * .15, -.12, -1), V(-c, -.1, 0), {}); parts += [bras(V(c * ep, 0, ze), b[0], b[1], pr, pr * .74)] + main(b[0], b[2], b[3], *([c * (1 if np.dot(np.cross(norme(b[2]), norme(b[3])), V(0, -1, 0)) * c > 0 else -1)] if 'pouce' not in b[4] else [b[4]['pouce']]), t=tm, **{k: v for k, v in b[4].items() if k != 'pouce'})
    corps_o = pate(nom + '-tronc', parts, mat, C, voxel=.0105, lissage=5, bosses=.009, taille=.13); pieds = pieds or [V(.095, 0, 0), V(-.095, 0, 0)]; Ri = np.linalg.inv(np.array(C.rotation_euler.to_matrix()))
    for i, p in enumerate(pieds):
        c = 1 if i == 0 else -1; h = Ri.T @ V(c * bx * .46, 0, bz * .25) + V(0, 0, jambe); k = p + V(0, 0, .075); pate(nom + '-jambe', boudin([h, (h + k) / 2 + V(c * .012, -.02, 0), k], [.078, .062, .056], 24, 18), mat, R, voxel=0, lissage=0, bosses=.006); pate(nom + '-pied', [boule(p + V(c * .012, -.045, .052), V(.078, .125, .056), rot(0, 0, -c * -.18), 3), boule(p + V(0, .01, .085), V(.066, .07, .06), n=3)], matiere(chaussures), R, voxel=.012, lissage=4, bosses=.006)
    H = noeud(nom + '-tete', C, (0, -.01, bz * 1.72 + tete[2] * .8), tourne); S = {'r': tete, 'mat': mat, 'coul': coul}; rx, ry, rz = tete; joue = lambda v: v * np.c_[1 + .09 * np.clip(-v[:, 2], -.6, 1), 1 + .05 * np.clip(-v[:, 2], 0, 1), np.ones(len(v))]
    crane = pate(nom + '-crane', [boule((0, 0, 0), tete, n=5, forme=joue)] + [boule((c * rx * .98, .03, -.03), V(.045, .05, .07), n=3) for c in (1, -1)], mat, H, voxel=.0115, lissage=5, bosses=.008, taille=.16); visage(H, S, **(visage_ or {})); return {'R': R, 'C': C, 'H': H, 'tronc': corps_o, 'crane': crane, 'r': tete, 'corps': corps, 'jambe': jambe}
def semis(cible, n, couls, g, zone, taille=(.09, .12), centre=(0, 0, 0)):      # beaucoup d'empreintes réparties sans trop se chevaucher
    P = []; k = 0
    while len(P) < n and k < n * 40:
        k += 1; th, z = g.uniform(*zone[0]), g.uniform(*zone[1]); d = V(math.cos(th) * math.sqrt(max(0, 1 - z * z)), math.sin(th) * math.sqrt(max(0, 1 - z * z)), z)
        if all(np.linalg.norm(d - q) > zone[2] for q in P) and (len(zone) < 4 or zone[3](d)): P.append(d); empreinte(cible, V(*centre), -d, g.uniform(*taille), couls[len(P) % len(couls)], f'doigt{len(P) % 5}.png', g.uniform(-.9, .9))
# ---------- lumière, caméra, rendu
def aire(loc, cible, taille, force, coul='#ffffff'): l = D.lights.new('l', 'AREA'); l.shape = 'DISK'; l.size = taille; l.energy = force; l.color = lin(coul)[:3]; o = D.objects.new('l', l); bpy.context.scene.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(cible) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def camera(loc, cible, f=60, ouv=None, point=None):
    s = bpy.context.scene; c = D.cameras.new('c'); o = D.objects.new('c', c); s.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(cible) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); c.lens = f; c.sensor_fit = 'VERTICAL'; c.sensor_height = 24; s.camera = o
    if ouv: c.dof.use_dof = True; c.dof.aperture_fstop = ouv; c.dof.focus_distance = (Vector(point or cible) - Vector(loc)).length
    return o
RAPIDE = False
def rendu(f, w, h, n=96, ciel='#dfe9f2', fc=.5, expo=0, look='AgX - Medium High Contrast'):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = n; s.cycles.use_denoising = True; s.cycles.denoiser = 'OPENIMAGEDENOISE'; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .03; s.cycles.max_bounces = 6; s.cycles.diffuse_bounces = 3; s.cycles.transparent_max_bounces = 12; s.cycles.caustics_reflective = s.cycles.caustics_refractive = False; s.cycles.sample_clamp_indirect = 4; s.render.resolution_x, s.render.resolution_y = w, h
    if RAPIDE: s.render.use_persistent_data = True; s.cycles.max_bounces = 4; s.cycles.diffuse_bounces = 2; s.cycles.glossy_bounces = 2; s.cycles.transparent_max_bounces = 8; s.cycles.denoising_prefilter = 'FAST'; s.cycles.adaptive_threshold = .06; s.cycles.seed = int(''.join(c for c in os.path.basename(f) if c.isdigit()) or 0)
    if not s.world: s.world = D.worlds.new('w'); s.world.use_nodes = True
    b = s.world.node_tree.nodes['Background']; b.inputs[0].default_value = lin(ciel); b.inputs[1].default_value = fc; s.view_settings.view_transform = 'AgX'; s.view_settings.look = look; s.view_settings.exposure = expo; s.render.image_settings.file_format = 'PNG'; s.render.filepath = os.path.abspath(f); import time; t = time.time(); bpy.ops.render.render(write_still=True); print('rendu', f, round(time.time() - t, 1), 's')
