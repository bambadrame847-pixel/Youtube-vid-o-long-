import sys; sys.path.insert(0,sys.argv[1]); from lib import *
what,sc,spp,out=sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
def king(m):
    P=[(0,0),(1.0,0),(1.05,.08),(1.05,.22),(.95,.3),(.95,.3),(.88,.36),(.9,.46),(.78,.56),(.6,.7),(.45,1.0),(.36,1.5),(.33,2.1),(.36,2.5),(.5,2.62),(.58,2.7),(.5,2.78),(.38,2.84),(.38,2.84),(.42,3.0),(.52,3.4),(.62,3.75),(.6,3.82),(.45,3.9),(.2,4.02),(.08,4.08),(.13,4.16),(.08,4.24),(0,4.26)]
    lathe(P,m); 
    for d in((.09,.09,.32),(.25,.08,.085)):
        bpy.ops.mesh.primitive_cube_add(size=2,location=(0,0,4.55)); o=bpy.context.object;o.scale=d;setm(o,m); bv=o.modifiers.new('b','BEVEL');bv.width=.03;bv.segments=3
def rr(w,h,r,n=16):
    p=[]
    for cx,cy,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(n+1): a=math.radians(a0+90*i/n); p.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    return p
def slab(w,h,r,y0,y1,m,bev=.03):
    P=rr(w,h,r); n=len(P); v=[(x,y0,z) for x,z in P]+[(x,y1,z) for x,z in P]
    f=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
    me=bpy.data.meshes.new('s');me.from_pydata(v,[],f);me.update();import bmesh;b=bmesh.new();b.from_mesh(me);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);b.free()
    o=bpy.data.objects.new('s',me);bpy.context.collection.objects.link(o);setm(o,m)
    if bev: q=o.modifiers.new('b','BEVEL');q.width=bev;q.segments=4;q.limit_method='ANGLE';q.angle_limit=.9
    return o

gold=lambda r=.2:mat('g',GOLD,1,r,.05,8)
H=math.pi/2
def std(c=(0,0,0),k=1,rim=(1,.85,.6)):
    area((-4,-6,5),c,2.5,700*k);area((5,-2,1),c,1,500*k,rim,6);area((-5,-1,0),c,1,300*k,(1,.8,.6),6);area((0,4,6),c,3,500*k)
def box(loc,d,m,b=.03,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot);o=bpy.context.object;o.scale=d;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);setm(o,m)
    if b: q=o.modifiers.new('b','BEVEL');q.width=b;q.segments=3
    return o
if what=='king':
    s=reset(800,1500,spp,sc); king(gold()); area((-1,-9,2),(0,0,2),3,260,(1,.9,.7)); std((0,0,2)); cam((0,-20,3.4),(0,0,2.4),100)
if what=='daruma':
    s=reset(1100,1200,spp,sc); R=mat('r',(.55,.008,.012),0,.16,.06,5,coat=1); cr=mat('cr',(.86,.74,.56),0,.4); bk=mat('bk',(.006,.006,.006),0,.25,coat=.6); wh=mat('w',(.9,.9,.88),0,.12,coat=1); g=gold()
    body=sph((0,0,0),(1.5,1.38,1.55),R,seg=96); sph((0,0,-1.12),(1.12,1.05,.55),R,seg=96)
    def on(x,z,l=.0):
        y=-1.38*math.sqrt(max(0,1-(x/1.5)**2-(z/1.55)**2)); return (x,y-l,z)
    f=sph((0,-.40,.30),(1.16,1.12,.95),cr,seg=96)
    def onf(x,z,l=.02): return (x,-.40-1.12*math.sqrt(max(0,1-(x/1.16)**2-((z-.30)/.95)**2))-l,z)
    for sg in(-1,1):
        c=Vector(onf(sg*.38,.42)); d=(c-Vector((0,-.1,.4))).normalized(); q=d.to_track_quat('Z','Y').to_euler(); sph(c-d*.05,(.27,.27,.1),wh,q); sph(c+d*.035,(.135,.135,.04),bk,q); sph(c+d*.07+Vector((-.05,0,.06)),.028,wh)
        curve([onf(sg*.12,.70),onf(sg*.3,.86),onf(sg*.58,.90),onf(sg*.8,.70)],.085,bk,[.7,1.3,1.2,.3])
        curve([onf(sg*.10,-.02),onf(sg*.36,.02),onf(sg*.62,-.08),onf(sg*.72,.12)],.07,bk,[1,1.3,1,.25])
        for k in range(3): curve([on(sg*(1.0+.0*k),-.45-.22*k,.02),on(sg*(.78-.05*k),-.62-.2*k,.03),on(sg*(.5-.05*k),-.62-.2*k,.03)],.035,g)
        curve([on(sg*.25,1.38,.02),on(sg*.7,1.2,.03),on(sg*1.1,.85,.03),on(sg*1.22,.4,.03)],.045,g)
    sph(onf(0,.2,.01),(.11,.1,.09),cr); curve([onf(-.17,-.17),onf(0,-.2,.03),onf(.17,-.17)],.03,mat('m',(.4,.01,.01),0,.4))
    tor((0,0,-1.42),.8,.05,g); 
    area((-4,-6,5),(0,0,0),2.2,650);area((5,-3,1),(0,0,0),1,350,(1,.8,.6),5);area((0,4,6),(0,0,0),3,500);area((2,-7,-1),(0,0,0),3,90); cam((0,-14,1.0),(0,0,-.05),100)
if what=='diamond':
    s=reset(1200,1100,spp,sc); s.cycles.film_transparent_glass=False; s.cycles.max_bounces=24; s.cycles.transmission_bounces=24; s.cycles.glossy_bounces=16
    m=mat('d',(1,1,1),0,0,trans=1,ior=2.1); n=16; v=[];f=[]
    def ring(r,z,o,k=n): i=len(v); v.extend((r*math.cos(2*math.pi*(j+o)/k),r*math.sin(2*math.pi*(j+o)/k),z) for j in range(k)); return i
    a=ring(.95,.62,.5,8); b=ring(1.36,.40,0,8); c=ring(1.72,.05,.5); d=ring(1.72,-.03,.5); e=ring(.9,-.85,0,8); t=len(v); v.append((0,0,-1.62))
    import bmesh; bm=bmesh.new(); [bm.verts.new(p) for p in v]; bmesh.ops.convex_hull(bm,input=bm.verts[:]); bmesh.ops.dissolve_limit(bm,angle_limit=.01,verts=bm.verts[:],edges=bm.edges[:]); me=bpy.data.meshes.new('d'); bm.to_mesh(me); o=bpy.data.objects.new('d',me); bpy.context.collection.objects.link(o); setm(o,m); o.rotation_euler=(.12,0,.2)
    w=s.world.node_tree.nodes; bpy.context.scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.16,.24,.36,1)
    rng=random.Random(5)
    for i in range(16):
        A=rng.uniform(0,6.28);E=rng.uniform(-.7,1.3); p=Vector((math.cos(A)*math.cos(E),math.sin(A)*math.cos(E),math.sin(E)))*6; area(p,(0,0,0),rng.uniform(.4,1.6),rng.uniform(120,520),[(1,1,1),(.6,.85,1),(1,.8,.95),(.75,1,1)][i%4])
    cam((0,-12,3.2),(0,0,-.35),95)
if what=='coal':
    s=reset(900,700,spp,sc); m=mat('c',(.012,.012,.014),0,.35,1,5,coat=.3); r=random.Random(2)
    for p,k in(((-.7,0,-.2),1),((.75,.2,-.25),.9),((0,-.3,.45),.75)):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=k,location=p); o=setm(bpy.context.object,m)
        for q in o.data.vertices: q.co*=r.uniform(.72,1.12)
    std(k=.8,rim=(.6,.8,1)); cam((0,-10,2),(0,0,0),80)
if what=='sword':
    s=reset(700,1700,spp,sc); g=gold(); st=mat('st',(.8,.8,.84),1,.16,.05,20); nt=st.node_tree;p=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    tc=nt.nodes.new('ShaderNodeTexCoord');sx=nt.nodes.new('ShaderNodeSeparateXYZ');mr=nt.nodes.new('ShaderNodeMapRange');cr=nt.nodes.new('ShaderNodeValToRGB');nt.links.new(tc.outputs['Object'],sx.inputs[0]);nt.links.new(sx.outputs['Z'],mr.inputs[0]);mr.inputs[1].default_value=-3.6;mr.inputs[2].default_value=.6;nt.links.new(mr.outputs[0],cr.inputs[0])
    E=cr.color_ramp.elements;E[0].color=(1,.42,.06,1);E[1].color=(0,0,0,1);E[1].position=.85;x=E.new(.4);x.color=(.75,.06,.005,1)
    nt.links.new(cr.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=2.2
    v=[];f=[]
    for z,w in((1.3,.36),(0,.33),(-2.6,.27),(-3.2,.2),(-3.7,.0)): v+=[(-w,0,z),(0,-.09 if w else 0,z),(w,0,z),(0,.09 if w else 0,z)]
    for i in range(4):
        for j in range(4): f.append((i*4+j,i*4+(j+1)%4,i*4+4+(j+1)%4,i*4+4+j))
    me=bpy.data.meshes.new('b');me.from_pydata(v,[],f);o=bpy.data.objects.new('b',me);bpy.context.collection.objects.link(o);setm(o,st)
    curve([(-1.25,0,1.15),(-.9,0,1.38),(0,0,1.42),(.9,0,1.38),(1.25,0,1.15)],.14,g,[.8,1,1.3,1,.8]); sph((-1.27,0,1.12),.19,g);sph((1.27,0,1.12),.19,g); sph((0,-.12,1.42),(.2,.14,.2),mat('rb',(.5,0,.02),0,.05,coat=1))
    lt=mat('l',(.05,.012,.006),0,.6,.5,20); cyl((0,0,2.1),.135,1.25,lt)
    for i in range(9): tor((0,0,1.6+i*.13),.135,.028,g if i%4==0 else lt)
    sph((0,0,2.88),.25,g); std((0,0,0)); cam((2.2,-17,.8),(0,0,-.4),82)
if what=='door':
    s=reset(700,1150,spp,sc); wd=mat('w',(.20,.028,.014),0,.32,.12,10,coat=.5); g=gold(); fr=mat('f',(.055,.02,.01),0,.35,.15,9,coat=.4)
    for x in(-1.2,1.2): box((x,0,0),(.24,.4,4.4),fr)
    box((0,0,2.2),(2.8,.46,.3),fr); box((0,0,2.42),(3.0,.54,.12),g,.03)
    piv=bpy.data.objects.new('p',None);bpy.context.collection.objects.link(piv);piv.location=(-1.07,0,0); P=[box((1.07,0,-.05),(2.12,.12,4.28),wd,.02)]
    for x in(.58,1.56):
        for z,h in((1.05,1.6),(-.95,1.9)): P+=[box((x,-.075,z),(.76,.05,h),fr,.03),box((x,-.105,z),(.58,.05,h-.2),wd,.04)]
    P+=[sph((1.95,-.2,-.05),.1,g),cyl((1.95,-.11,-.05),.05,.14,g,(H,0,0)),cyl((1.95,-.07,-.05),.13,.03,g,(H,0,0))]
    for o in P:o.parent=piv
    std((0,0,0)); cam((0,-15,.3),(0,0,.02),100)
    N=int(sys.argv[6])
    for i in range(N):
        x=i/max(1,N-1); piv.rotation_euler=(0,0,-1.75*(x*x*(3-2*x))); render(out%i)
    sys.exit()
if what=='stairs':
    s=reset(1300,1300,spp,sc); mb=mat('mb',(.78,.75,.70),0,.18,.02,3,coat=.6); g=gold()
    for i in range(5):
        box((i*1.0+.5+ (0),0,(i+1)*.8/2),(1.0,1.6,(i+1)*.8),mb,.015); box((i+.48,-.02,(i+1)*.8+.035),(1.06,1.68,.07),g,.02)
    area((-4,-7,8),(2.5,0,2),3,1100);area((7,-5,2),(2.5,0,2),2,300,(1,.85,.65));area((2,5,8),(2.5,0,2),4,500)
    c=cam((2.5,-20,4.2),(2.5,0,2.2),80); c.data.type='ORTHO'; c.data.ortho_scale=5.6
if what=='cup':
    s=reset(700,700,spp,sc); g=mat('g',GOLD,1,.18,.04,8); wd=mat('w',(.05,.018,.01),0,.25,.2,9,coat=.7)
    lathe([(0,-1.0),(.62,-1.0),(.66,-.95),(.62,-.86),(.62,-.86),(.35,-.78),(.16,-.6),(.12,-.35),(.2,-.24),(.24,-.18),(.18,-.1),(.18,-.1),(.4,.02),(.72,.3),(.86,.75),(.9,1.15),(.97,1.24),(.95,1.28),(.88,1.24),(.82,.8),(.6,.3),(0,.1)],g)
    for sg in(-1,1): curve([(sg*.86,0,1.05),(sg*1.2,0,1.2),(sg*1.42,0,.95),(sg*1.3,0,.55),(sg*.95,0,.35),(sg*.66,0,.28)],.065,g)
    me=bpy.data.meshes.new('st'); v=[((.36 if i%2==0 else .15)*math.sin(i*math.pi/5),-.90,.72+(.36 if i%2==0 else .15)*math.cos(i*math.pi/5)) for i in range(10)]+[(0,-1.02,.72)]
    me.from_pydata(v,[],[(i,10,(i+1)%10) for i in range(10)]);o=bpy.data.objects.new('st',me);bpy.context.collection.objects.link(o);setm(o,mat('g3',(1,.68,.25),1,.3))
    cyl((0,0,-1.2),.85,.4,wd,bev=.04);
    std((0,0,0)); cam((0,-13,1.6),(0,0,.0),110)
render(out)
