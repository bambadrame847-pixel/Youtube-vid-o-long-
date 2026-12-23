import bpy, math, sys, random
from mathutils import Vector, Matrix
def reset(w,h,spp=48,scale=100):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'
    s.cycles.samples=spp; s.cycles.use_denoising=True
    s.render.film_transparent=True; s.cycles.film_transparent_glass=True
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=scale
    s.view_settings.view_transform='AgX'
    try: s.view_settings.look='AgX - High Contrast'
    except Exception as e: print(e)
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True
    b=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
    b.inputs[0].default_value=(.05,.05,.06,1); b.inputs[1].default_value=1
    return s
def look(o,t): o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def cam(loc,t,lens=85):
    c=bpy.data.cameras.new('c'); c.lens=lens; o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o)
    o.location=loc; look(o,t); bpy.context.scene.camera=o; return o
def area(loc,t,size,power,col=(1,1,1),sy=None):
    l=bpy.data.lights.new('l','AREA'); l.energy=power; l.color=col; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('l',l); bpy.context.collection.objects.link(o); o.location=loc; look(o,t); return o
def mat(name,col,metal=0,rough=.4,bump=0,bscale=20,coat=0,trans=0,ior=1.45,sheen=0,ao=False):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; p=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value=(*col,1); p.inputs['Metallic'].default_value=metal; p.inputs['Roughness'].default_value=rough
    p.inputs['Coat Weight'].default_value=coat; p.inputs['Transmission Weight'].default_value=trans; p.inputs['IOR'].default_value=ior
    p.inputs['Sheen Weight'].default_value=sheen
    if bump:
        n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bscale; n.inputs['Detail'].default_value=6
        tc=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
        b=nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=bump; b.inputs['Distance'].default_value=.02
        nt.links.new(n.outputs[0],b.inputs['Height']); nt.links.new(b.outputs[0],p.inputs['Normal'])
    if ao:
        a=nt.nodes.new('ShaderNodeAmbientOcclusion'); a.inputs['Distance'].default_value=ao
        r=nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=(col[0]*.03,col[1]*.02,col[2]*.02,1); r.color_ramp.elements[0].position=.35
        r.color_ramp.elements[1].color=(*col,1); r.color_ramp.elements[1].position=.85
        nt.links.new(a.outputs['AO'],r.inputs[0]); nt.links.new(r.outputs[0],p.inputs['Base Color'])
    return m
def setm(o,m): o.data.materials.clear(); o.data.materials.append(m); return o
def smooth(o):
    for p in o.data.polygons: p.use_smooth=True
    return o
def subd(o,n=2):
    m=o.modifiers.new('s','SUBSURF'); m.levels=n; m.render_levels=n; return smooth(o)
def sph(loc,sc,m,rot=(0,0,0),seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,location=loc,rotation=rot); o=bpy.context.object; o.scale=sc if hasattr(sc,'__len__') else (sc,)*3; smooth(o); return setm(o,m)
def tor(loc,R,r,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=96,minor_segments=24,location=loc,rotation=rot); return setm(smooth(bpy.context.object),m)
def cyl(loc,r,h,m,rot=(0,0,0),bev=0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=96,radius=r,depth=h,location=loc,rotation=rot); o=setm(smooth(bpy.context.object),m)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; b.limit_method='ANGLE'
    o.modifiers.new('e','EDGE_SPLIT').split_angle=1.0 if not bev else 1.5
    return o
def lathe(prof,m,loc=(0,0,0),seg=128,sharp=True):
    # catmull-rom through (r,z); duplicate a point to make a corner
    pts=[]
    P=prof
    for i in range(len(P)-1):
        p0=P[max(i-1,0)];p1=P[i];p2=P[i+1];p3=P[min(i+2,len(P)-1)]
        if p1==p2: continue
        for k in range(10):
            t=k/10
            pts.append(tuple(max(0,.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)) if j==0 else .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3) for j,(a,b,c,d) in enumerate(zip(p0,p1,p2,p3))))
    pts.append(P[-1]); v=[];f=[]
    for r,z in pts:
        for s in range(seg):
            a=2*math.pi*s/seg; v.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(len(pts)-1):
        for s in range(seg):
            n=(s+1)%seg; f.append((i*seg+s,i*seg+n,(i+1)*seg+n,(i+1)*seg+s))
    me=bpy.data.meshes.new('l'); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new('l',me); bpy.context.collection.objects.link(o); o.location=loc
    smooth(o); return setm(o,m)
def curve(pts,r,m,radii=None):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=8; c.use_fill_caps=True
    s=c.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u=True; s.order_u=4; s.resolution_u=16
    for i,p in enumerate(pts):
        s.points[i].co=(*p,1)
        if radii: s.points[i].radius=radii[i]
    o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); c.materials.append(m); return o
def render(path):
    bpy.context.scene.render.filepath=path; bpy.ops.render.render(write_still=True)
GOLD=(.95,.55,.14)
