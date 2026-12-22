"""Rendu des décors avec Blender Cycles (pip install bpy).  python3 decors/rendu.py [nom | épisode ...] [--brouillon]"""
import bpy, sys, math, json, time, pathlib
from mathutils import Vector
RAC = pathlib.Path(__file__).resolve().parent.parent; GLB = RAC/'out/glb'; OUT = RAC/'assets/decors'; OUT.mkdir(parents=True, exist_ok=True)
VUES = json.loads((RAC/'decors/vues.json').read_text()); args = sys.argv[1:]; brouillon = '--brouillon' in args; noms = [a for a in args if not a.startswith('--')] or list(VUES); noms = [n for a in noms for n in ([k for k in VUES if VUES[k].get('ep') == a] or [a])]
B = lambda p: Vector((p[0], -p[2], p[1]))          # three (Y haut) -> Blender (Z haut)
def lin(h): h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]; return [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c]
LUM = {
 'jour':  dict(sun=('#fff0d4', 4.6, (6, 9, 7), 1.2), ciel=('#a9d2ff', .95), expo=0),
 'soir':  dict(sun=('#ff9d55', 5.2, (-9, 4.4, 6), 2.5), ciel=('#8f7fe0', .75), expo=0),
 'chambre': dict(sun=('#ffd79a', 3.6, (6, 7, 7), 3), ciel=('#cfd6ff', .75), expo=0),
 'classe': dict(sun=('#ffe2ac', 3.4, (-6, 7, 6), 3), ciel=('#fff0dc', .85), expo=0),
 'nuit':  dict(sun=('#8fa6ff', 1.1, (-6, 9, 7), 3), ciel=('#3a4aa8', .34), expo=0),
 'nuit_int': dict(sun=('#8fa6ff', .8, (4, 8, 7), 6), ciel=('#4a58b8', .30), expo=0),
 'aube':  dict(sun=('#ffb070', 3.4, (3, 2.2, -9), 3), ciel=('#c79ad8', .62), expo=0),
 'chaud': dict(sun=('#ffe0b0', 2.2, (4, 8, 7), 5), ciel=('#ffe6cc', .62), expo=0),
 'scene': dict(sun=('#b08aff', .7, (0, 8, 7), 8), ciel=('#6a4ac8', .30), expo=0),
 'labo':  dict(sun=('#fff6ea', 2.3, (3, 9, 7), 6), ciel=('#cfeaff', .55), expo=0),
 'rose':  dict(sun=('#fff0e0', 2.4, (3, 8, 8), 6), ciel=('#ffd6e0', .70), expo=0),
 'rose_nuit': dict(sun=('#9a8aff', .8, (3, 8, 8), 6), ciel=('#6a4ab8', .34), expo=0),
 'reve':  dict(sun=('#fff0f8', 3.2, (-5, 8, 7), 4), ciel=('#e0c8ff', .95), expo=0),
 'sdb':   dict(sun=('#ffeccc', 3.0, (-5, 7, 7), 4), ciel=('#e6f7ff', .9), expo=0),
}
def scene(fichiers, lum, place={}, lampes=[]):
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene
    for f in fichiers:
        avant = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=str(GLB/(f+'.glb'))); neufs = [o for o in bpy.data.objects if o not in avant]
        if f in place:
            q = place[f]; e = bpy.data.objects.new(f.upper(), None); s.collection.objects.link(e); e.rotation_euler[2] = q[3] if len(q) > 3 else 0; e.scale = [q[4] if len(q) > 4 else 1]*3
            for o in neufs:
                if o.parent is None: o.parent = e
            e.location = B(q)
    for o in bpy.data.objects:
        if o.type != 'MESH': continue
        bpy.context.view_layer.objects.active = o
        w = o.modifiers.new('w', 'WELD'); w.merge_threshold = .0004
        if any(n.type == 'TEX_IMAGE' for m in o.data.materials if m and m.node_tree for n in m.node_tree.nodes): continue  # murs texturés : pas de biseau (joints)
        b = o.modifiers.new('b', 'BEVEL'); b.width = .012; b.segments = 2; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(50)
    for m in bpy.data.materials:
        if not m.node_tree: continue
        for n in m.node_tree.nodes:
            if n.type == 'BSDF_PRINCIPLED':
                n.inputs['Specular IOR Level'].default_value = .35
    L = LUM[lum]; c, f, d, a = L['sun']; l = bpy.data.lights.new('soleil', 'SUN'); l.color = lin(c); l.energy = f; l.angle = math.radians(a); o = bpy.data.objects.new('soleil', l); s.collection.objects.link(o); o.rotation_euler = B(d).to_track_quat('Z', 'Y').to_euler()
    w = bpy.data.worlds.new('ciel'); s.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (*lin(L['ciel'][0]), 1); bg.inputs[1].default_value = L['ciel'][1]
    for x, y, z, c, f, r in lampes:
        l = bpy.data.lights.new('lampe', 'POINT'); l.color = lin(c); l.energy = f; l.shadow_soft_size = r; o = bpy.data.objects.new('lampe', l); s.collection.objects.link(o); o.location = B((x, y, z))
    s.view_settings.view_transform = 'Khronos PBR Neutral'; s.view_settings.exposure = L['expo']; return s
def rend(nom, v):
    place = dict(v.get('place', {}));
    if v.get('bus'): place['bus'] = [*v['bus']['p'], v['bus'].get('ry', 0)]
    s = scene(v['fichiers'], v['lum'], place, v.get('lampes', [])); cd = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cd); s.collection.objects.link(co); s.camera = co
    co.location = B(v['p']); co.rotation_euler = (B(v['p'])-B(v['t'])).to_track_quat('Z', 'Y').to_euler(); W, H = v.get('res', [1920, 1080]); cd.clip_end = 500; cd.clip_start = v.get('coupe', .15)
    if v.get('ortho'): cd.type = 'ORTHO'; cd.ortho_scale = v['ortho']*max(1, W/H)
    else: cd.sensor_fit = 'VERTICAL'; cd.angle = math.radians(v['fov'])
    def allume(filtre):
        for o in bpy.data.objects:
            if o.type == 'MESH': o.is_holdout = False; o.visible_camera = filtre(o)
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = 12 if brouillon else v.get('spp', 56); s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .04; s.cycles.use_denoising = True; s.cycles.max_bounces = 5; s.cycles.diffuse_bounces = 3; s.cycles.glossy_bounces = 2
    s.render.film_transparent = True; k = .33 if brouillon else 1; s.render.resolution_x = int(W*k); s.render.resolution_y = int(H*k); s.render.resolution_percentage = 100
    s.render.image_settings.file_format = 'WEBP'; s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.quality = 94
    if v.get('seul') == 'bus':
        for o in bpy.data.objects:
            if o.type == 'MESH':
                p = o; 
                while p and p.name not in ('BUS', 'BUS_EN'): p = p.parent
                o.visible_camera = bool(p)
    s.render.filepath = str(OUT/(nom+'.webp')); t = time.time(); bpy.ops.render.render(write_still=True); print(f'>>> {nom} {time.time()-t:.0f}s', flush=True)
    if v.get('avant'):   # calque de premier plan : ce qui est devant z = avant (repère three)
        s.render.film_transparent = True
        co.data.clip_end = (Vector((0, 0, 0)) + B(v['p'])-B(v['t'])).normalized().dot(B(v['p'])-B([0, v['p'][1], v['avant']])); s.render.filepath = str(OUT/(nom+'_avant.webp')); bpy.ops.render.render(write_still=True); print(f'>>> {nom}_avant', flush=True)
for n in noms: rend(n, VUES[n])
