import sys; sys.path.insert(0,sys.argv[1]); from lib import *
what,sc,spp,out=sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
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
def phone(tex=None,st=1.6):
    W,H=1.56,3.26
    slab(W,H,.24,-.09,.09,mat('fr',(.75,.45,.14),1,.22),.035); slab(W-.05,H-.05,.22,-.1,.1,mat('bk',(.004,.004,.005),0,.08,coat=1),.012)
    w,h=W-.13,H-.13; P=rr(w,h,.17); me=bpy.data.meshes.new('sc'); me.from_pydata([(x,-.104,z) for x,z in P],[],[tuple(range(len(P)))]); uv=me.uv_layers.new()
    for l in me.loops: x,_,z=me.vertices[l.vertex_index].co; uv.data[l.index].uv=(x/w+.5,z/h+.5)
    o=bpy.data.objects.new('sc',me);bpy.context.collection.objects.link(o)
    m=mat('scr',(0,0,0),0,.12,coat=.3)
    if tex:
        nt=m.node_tree;p=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(tex);nt.links.new(t.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=st
    setm(o,m); 
    slab(.42,.11,.054,-.115,-.10,mat('is',(0,0,0),0,.1),0).location=(0,0,H/2-.22)
    for z,l in((.75,.34),(.3,.34)): slab(.05,l,.02,-.03,.03,mat('bt',(.75,.45,.14),1,.25),0).location=(W/2+.012,0,z)
red=lambda:mat('hr',(.42,.004,.008),0,.18,.25,8,coat=1)
if what=='evil':
    s=reset(1100,1500,spp,sc); phone(sys.argv[6]); R=red()
    for sg in(-1,1): curve([(sg*.45,0,1.55),(sg*.62,0,1.82),(sg*.95,-.03,2.02),(sg*1.05,-.08,2.35),(sg*.86,-.12,2.68)],.2,R,[1,.95,.78,.5,.06]); tor((sg*.47,0,1.63),.2,.04,mat('go',GOLD,1,.2),(0,sg*.5,0))
    curve([(.6,.05,-1.4),(1.0,.1,-1.75),(1.5,.1,-1.5),(1.45,.05,-.95),(1.2,0,-.75),(1.3,0,-.4)],.06,R)
    v=[(1.08,0,-.42),(1.52,0,-.36),(1.36,0,.02),(1.3,-.09,-.3),(1.3,.09,-.3)]; me=bpy.data.meshes.new('t');me.from_pydata(v,[],[(0,3,2),(3,1,2),(0,2,4),(4,2,1),(0,1,3),(0,4,1)]);o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o);setm(o,R)
    area((-4,-6,5),(0,0,0),2.5,600);area((5,-2,1),(0,0,0),1,600,(1,.25,.12),6);area((-5,1,0),(0,0,0),1,350,(1,.4,.2),6);area((0,4,6),(0,0,0),3,500)
    cam((-4.2,-13,1.4),(.2,0,.45),104)
if what=='dead':
    s=reset(1100,1500,spp,sc); phone(sys.argv[6],1.1)
    area((-4,-6,5),(0,0,0),2.5,600);area((5,-2,1),(0,0,0),1,400,(.7,.85,1),6);area((-5,1,0),(0,0,0),1,300,(1,.8,.6),6)
    cam((4.4,-12.5,3.4),(0,0,0),128)
if what=='front':
    s=reset(900,1800,spp,sc); phone(); area((-4,-6,5),(0,0,0),2.5,350);area((5,-2,1),(0,0,0),1,300,(1,.9,.8),6);area((-5,-1,0),(0,0,0),1,300,(1,.85,.7),6); c=cam((0,-20,0),(0,0,0),100); c.data.type='ORTHO'; c.data.ortho_scale=3.6
if what=='clock':
    s=reset(1100,1300,spp,sc); g=mat('g',GOLD,1,.2,.05,8); wh=mat('w',(.86,.80,.68),0,.5); bl=mat('b',(.01,.01,.01),0,.3)
    R=1.5; H=math.pi/2
    cyl((0,.25,0),R,.75,g,(H,0,0),bev=.05); tor((0,-.14,0),R-.06,.13,g,(H,0,0)); cyl((0,-.13,0),R-.12,.03,wh,(H,0,0))
    for i in range(60):
        a=math.radians(i*6); L=(.2 if i%15==0 else .13) if i%5==0 else .05; w=(.075 if i%15==0 else .045) if i%5==0 else .018; r=1.24-L/2
        bpy.ops.mesh.primitive_cube_add(size=1,location=(r*math.sin(a),-.155,r*math.cos(a)),rotation=(0,a,0));o=bpy.context.object;o.scale=(w,.02,L);setm(o,bl)
    for sg in(-1,1):
        P=[(.62,0),(.63,.05),(.6,.2),(.45,.4),(.2,.5),(0,.52)]; o=lathe(P,g); o.location=(sg*.86,.2,1.5); o.rotation_euler=(0,sg*.52,0); o.modifiers.new('s','SOLIDIFY').thickness=.04
        d=Vector((sg*math.sin(.52),0,math.cos(.52))); sph(Vector((sg*.86,.2,1.5))+d*.56,.1,g); curve([(sg*.62,.2,1.2),tuple(Vector((sg*.86,.2,1.5))+d*.3)],.05,g)
        curve([(sg*.8,.2,-1.2),(sg*1.02,.15,-1.55),(sg*1.18,.1,-1.86)],.1,g,[1,1.1,.8]); sph((sg*1.2,.1,-1.9),.13,g)
    curve([(-.5,.2,1.9),(-.42,.2,2.3),(0,.2,2.42),(.42,.2,2.3),(.5,.2,1.9)],.055,g); curve([(0,.2,1.45),(0,.2,1.95)],.04,g); sph((0,.2,1.98),(.17,.1,.1),g)
    area((-4,-6,5),(0,0,0),2.5,700);area((5,-3,1),(0,0,0),1,500,(1,.85,.6),6);area((-5,-1,0),(0,0,0),1,300,(1,.8,.6),6);area((0,4,6),(0,0,0),3,500)
    c=cam((0,-16,0),(0,0,.25),85); c.data.type='ORTHO'; c.data.ortho_scale=5.2; c.rotation_euler=(H,0,0); c.location=(0,-16,.25)
if what=='trophy':
    s=reset(1000,1400,spp,sc); g=mat('g',GOLD,1,.18,.04,8); wd=mat('w',(.05,.018,.01),0,.25,.2,9,coat=.7)
    lathe([(0,-1.0),(.62,-1.0),(.66,-.95),(.62,-.86),(.62,-.86),(.35,-.78),(.16,-.6),(.12,-.35),(.2,-.24),(.24,-.18),(.18,-.1),(.18,-.1),(.4,.02),(.72,.3),(.86,.75),(.9,1.15),(.97,1.24),(.95,1.28),(.88,1.24),(.82,.8),(.6,.3),(0,.1)],g)
    for sg in(-1,1): curve([(sg*.86,0,1.05),(sg*1.2,0,1.2),(sg*1.42,0,.95),(sg*1.3,0,.55),(sg*.95,0,.35),(sg*.66,0,.28)],.065,g)
    me=bpy.data.meshes.new('st'); v=[((.36 if i%2==0 else .15)*math.sin(i*math.pi/5),-.90,.72+(.36 if i%2==0 else .15)*math.cos(i*math.pi/5)) for i in range(10)]+[(0,-1.02,.72)]
    me.from_pydata(v,[],[(i,10,(i+1)%10) for i in range(10)]);o=bpy.data.objects.new('st',me);bpy.context.collection.objects.link(o);setm(o,mat('g3',(1,.68,.25),1,.3))
    cyl((0,0,-1.2),.85,.4,wd,bev=.04); cyl((0,0,-1.55),1.75,.3,wd,bev=.06); tor((0,0,-1.41),1.62,.04,g)
    gl=mat('gl',(1,1,1),0,0,trans=1,ior=1.12); D=[(1.55,-1.38),(1.55,-.6),(1.55,.4),(1.5,1.0),(1.25,1.55),(.8,1.9),(.35,2.04),(0,2.06)]
    o=lathe(D,gl); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.03; sph((0,0,2.18),.13,g)
    area((-4,-5,5),(0,0,0),2,700,(1,.95,.9));area((5,-2,1),(0,0,0),.8,500,(.45,.6,1),6);area((-5,-1,0),(0,0,0),.8,350,(.5,.65,1),6);area((0,4,5),(0,0,0),3,500);area((0,-8,0),(0,0,.3),2,150,(1,.85,.6))
    cam((0,-13,2.2),(0,0,.25),80)
render(out)
