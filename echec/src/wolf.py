import sys; sys.path.insert(0,sys.argv[1]); from lib import *
sc,spp,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
s=reset(1080,1500,spp,sc); random.seed(3)
skin=mat('sk',(.09,.095,.11),0,.8); skinl=mat('skl',(.62,.63,.66),0,.8); hood=mat('h',(.012,.012,.015),0,.85,.5,90,sheen=.6); red=mat('red',(.02,.16,.62),0,.7,.3,60,sheen=.4)
nose=mat('n',(.008,.006,.006),0,.22,.4,22,coat=.5); eyew=mat('e',(.85,.82,.75),0,.08,coat=1); iris=mat('i',(.12,.55,.95),0,.1,coat=1); pup=mat('p',(0,0,0),0,.05,coat=1); metal=mat('m',(.8,.8,.82),1,.25); mouth=mat('mo',(.01,.003,.003),0,.7)
def hairmat(n,mel,red_=.5):
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); h=nt.nodes.new('ShaderNodeBsdfHairPrincipled'); h.parametrization='COLOR'; h.inputs['Color'].default_value=(mel,mel*1.02,mel*1.1,1); h.inputs['Roughness'].default_value=.35;
    o=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(h.outputs[0],o.inputs[0]); return m
hb=hairmat('hb',.17); hl=hairmat('hl',.78); hd_=hairmat('hd',.035)
def fur(o,m,n,L,comb=(0,0,0),r=1.0):
    o.data.materials.append(m)
    bpy.context.view_layer.objects.active=o; o.modifiers.new('fur','PARTICLE_SYSTEM'); ps=o.particle_systems[0]; st=ps.settings; st.type='HAIR'; st.count=n; st.hair_length=L; st.material=2
    st.child_type='INTERPOLATED'; st.rendered_child_count=30; st.child_percent=2; st.clump_factor=.35; st.roughness_1=.02; st.roughness_endpoint=.03; st.roughness_2=.03
    st.radius_scale=.0045*r; st.root_radius=1; st.tip_radius=.1; st.render_step=4; st.display_step=3
    st.use_advanced_hair=True; st.normal_factor=.012; st.object_align_factor=comb; st.brownian_factor=.004
def ap(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.transform_apply(location=False,rotation=True,scale=True); return o
# head: metaball-ish union through remesh
def blob(parts,m,vox=.035):
    os=[]
    for l,sz in parts: os.append(sph(l,sz,m,seg=48))
    for o in os: ap(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in os:o.select_set(True)
    bpy.context.view_layer.objects.active=os[0]; bpy.ops.object.join(); o=bpy.context.object
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=vox; q=o.modifiers.new('sm','SMOOTH'); q.iterations=14; q.factor=.6
    for x in('r','sm'): bpy.ops.object.modifier_apply(modifier=x)
    return smooth(o)
head=blob([((0,0,0),(1.12,1.0,1.02)),((-.52,-.2,-.38),(.62,.65,.55)),((.52,-.2,-.38),(.62,.65,.55)),((0,-.35,.42),(.75,.55,.42))],skin)
fur(head,hb,2600,.2,(0,.006,-.012))
for sg in(-1,1):
    ck=blob([((sg*.62,-.52,-.40),(.42,.40,.36)),((sg*.92,-.30,-.42),(.34,.34,.36)),((sg*1.08,-.18,-.62),(.2,.22,.28))],skinl,.04); fur(ck,hl,700,.34,(sg*.02,.004,-.022),1.4)
brow=[]
for sg in(-1,1):
    e=blob([((sg*(.62+.05*k),-.12+.03*k,.82+.155*k),(.33-.058*k,.15-.018*k,.2)) for k in range(6)],skin,.03); fur(e,hd_,520,.1,(0,0,.012))
    e=blob([((sg*(.62+.05*k),-.25+.03*k,.86+.14*k),(.19-.035*k,.07,.15)) for k in range(5)],skinl,.03); fur(e,hl,160,.08,(0,0,.01))
muz=blob([((0,-1.12,-.30),(.33,.52,.24)),((-.13,-1.32,-.42),(.21,.36,.19)),((.13,-1.32,-.42),(.21,.36,.19)),((0,-1.1,-.62),(.24,.4,.15))],skinl,.03)
fur(muz,hl,900,.065,(0,.008,-.004))
n=blob([((0,-1.68,-.24),(.17,.12,.11)),((0,-1.68,-.32),(.09,.11,.08))],nose,.018)
curve([(0,-1.73,-.38),(0,-1.72,-.52)],.014,mouth)
curve([(-.36,-1.2,-.62),(-.2,-1.58,-.62),(0,-1.72,-.52),(.2,-1.58,-.62),(.36,-1.2,-.62)],.02,mouth)
for sg in(-1,1):
    c=Vector((sg*.41,-.86,.17)); sph(c,.185,eyew)
    f=Vector((0,-1,-.02)).normalized(); 
    rot=f.to_track_quat('Z','Y').to_euler()
    sph(c+f*.125,(.105,.105,.072),iris,rot); sph(c+f*.172,(.052,.052,.03),pup,rot)
    # heavy angry lid + brow
    lid=sph(c+Vector((0,-.005,.03)),(.215,.215,.2),skin); 
    bm=lid.data; import bmesh
    b=bmesh.new(); b.from_mesh(bm); pl=Vector((-sg*.42*-1,0,-1)).normalized() # keep the part above a slanted plane
    nrm=Vector((sg*-.38,0,1)).normalized()
    nrm=Vector((-sg*.38,0,1)).normalized() if False else Vector((-sg*-.0,0,1))
    slope=.42
    bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=(0,0,.12),plane_no=Vector((-sg*slope,0,1)).normalized(),clear_inner=True)
    b.to_mesh(bm); b.free(); lid.modifiers.new('so','SOLIDIFY').thickness=.03
    br=blob([((sg*.24,-1.0,.36),(.15,.12,.085)),((sg*.40,-1.0,.43),(.16,.12,.09)),((sg*.57,-.9,.50),(.14,.12,.08))],skin,.025); fur(br,hd_,320,.13,(sg*.012,-.0,.002),1.3)
# hood: shell around the head
def shell(prof_fn,m,nu=64,nv=28,thick=.1):
    v=[];f=[]
    for j in range(nv):
        for i in range(nu): v.append(prof_fn(i/nu,j/(nv-1)))
    for j in range(nv-1):
        for i in range(nu): k=(i+1)%nu; f.append((j*nu+i,j*nu+k,(j+1)*nu+k,(j+1)*nu+i))
    me=bpy.data.meshes.new('sh');me.from_pydata(v,[],f);o=bpy.data.objects.new('sh',me);bpy.context.collection.objects.link(o);setm(o,m);sd=o.modifiers.new('so','SOLIDIFY');sd.thickness=thick;sd.offset=1;return subd(o,2)
def wr(x,y,z,a=.03): return (x+a*math.sin(5*z+3*x),y+a*math.sin(4*x+6*z),z+a*math.sin(6*x+2*y))
# torso
def torso(u,v):
    a=2*math.pi*u; z=-1.02-v*4.3
    R=[(0,.72),(.05,1.0),(.12,1.45),(.22,1.85),(.4,1.98),(.7,1.95),(1,1.9)]
    for (v0,r0),(v1,r1) in zip(R,R[1:]):
        if v0<=v<=v1: t=(v-v0)/(v1-v0); r=r0+(r1-r0)*(3*t*t-2*t**3); break
    w=.035*math.sin(a*3+z*5)+.03*math.sin(a*7-z*3)
    return ((r+w)*math.cos(a),(r*.68+w)*math.sin(a)+.1,z)
shell(torso,hood,80,40,.06)
# hood collar bunched round neck
for R,z,r,t in[(1.05,-1.12,.27,.18),(1.28,-1.32,.25,.22)]:
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=64,minor_segments=20,location=(0,.12,z),rotation=(t,0,0));o=setm(bpy.context.object,hood);o.scale=(1.05,.95,1)
    for q in o.data.vertices:
        a=math.atan2(q.co.y,q.co.x); q.co.z+=.05*math.sin(a*5+R*4)+(.0 if q.co.y>0 else -.22*abs(math.sin(a))**4); q.co*=1+.03*math.sin(a*9)
    subd(o,2)
# raised hood behind head
def hd(u,v):
    a=2*math.pi*u; # u around ring, v front->back
    ang=v*math.pi*.5; r=1.42*math.cos(ang*.98)+.02; y=-.02+1.25*math.sin(ang)
    x=r*math.cos(a); z=r*1.08*math.sin(a); 
    if z<-.9: z=-.9-(-.9-z)*.4
    w=.03*math.sin(a*6+v*7); return (x*(1+w),y,z*(1+w)+.02)
# crossed arms
sl=dict(radii=[1.1,1.15,1.05,.9,.8])
def arm(sg,front):
    y=-1.55-front*.32
    o=curve([(sg*.95,.1,-1.75),(sg*1.75,-.02,-1.85),(sg*2.25,-.35,-2.7),(sg*1.95,-1.05,-3.45),(sg*.9,y,-3.25-.12*front),(-sg*.55,y-.02,-2.95-.1*front),(-sg*1.0,y+.12,-2.85-.1*front)],.47,hood,[.7,1.05,1.15,1.1,1.0,.86,.8]); return o
for sg,fr in((1,0),(-1,1)):
    arm(sg,fr); y=-1.55-fr*.32; e=Vector((-sg*1.0,y+.12,-2.85-.1*fr)); d=Vector((-sg*.55,.25,.18)).normalized()
    q=cyl(e+d*.02,.40,.22,red,d.to_track_quat('Z','Y').to_euler(),bev=.05)
    p=blob([(e+d*.36,(.33,.27,.29)),(e+d*.56+Vector((0,-.1,.1)),(.16,.18,.14)),(e+d*.58+Vector((0,-.12,-.1)),(.16,.18,.14))],skin,.03); fur(p,hb,500,.12,(-sg*.01,0,-.004))
    # sleeve stripe
# drawstrings
for sg in(-1,1):
    curve([(sg*.42,-1.05,-1.42),(sg*.45,-1.42,-1.62),(sg*.42,-1.5,-2.0),(sg*.46,-1.5,-2.35)],.035,red); cyl((sg*.46,-1.5,-2.42),.045,.18,metal)
curve([(0,-1.12,-1.62),(0,-1.36,-1.9),(0,-1.42,-2.3),(0,-1.4,-2.8)],.035,metal)
T=(0,-.3,-1.2)
area((-4.5,-6,4),(0,-.5,-.6),2.5,900,(1,.93,.85)); area((5,2,3),(0,0,-.5),2,1400,(.25,.5,1),4); area((-5,3,2),(0,0,-.5),2,900,(.35,.6,1),4); area((3,-6,-1),(0,-.5,-1),3,170,(1,.8,.7)); area((0,1,7),(0,0,0),2,350)
cam((0,-15,.62),(0,0,-1.33),78)
render(out)
