import sys; sys.path.insert(0,sys.argv[1]); from lib import *
sc=int(sys.argv[3]); s=reset(1080,1300,int(sys.argv[4]),sc)
gold=mat('g',GOLD,1,.2,.12,30); bone=mat('bo',(1,.6,.17),1,.2,.1,6,ao=.55); dark=mat('g2',(.75,.38,.08),1,.3,.25,14,ao=.12); blk=mat('b',(.006,.006,.008),0,.12,.15,5,coat=1)
ruby=mat('r',(.45,.0,.02),0,.05,coat=1)
bpy.ops.import_scene.gltf(filepath=sys.argv[2]); k=[o for o in bpy.data.objects if o.type=='MESH'][0]
k.parent=None; bpy.context.view_layer.update()
bb=[k.matrix_world@Vector(c) for c in k.bound_box]; mn=Vector([min(b[i] for b in bb) for i in range(3)]); mx=Vector([max(b[i] for b in bb) for i in range(3)]); print(mn,mx)
f=2.6/(mx-mn).z; c=(mn+mx)/2
k.matrix_world=Matrix.Scale(f,4)@Matrix.Translation(-c)@k.matrix_world; setm(k,bone); smooth(k)
d=(mx-mn)*f; print('dims',d)
bpy.context.view_layer.update()
root=bpy.data.objects.new('r',None); bpy.context.collection.objects.link(root)
# crown around long axis
if True:
    cr=bpy.data.objects.new('cr',None); bpy.context.collection.objects.link(cr)
    # band
    a,b=1.50,1.10; n=12
    def ring(z,r,m,k=1): 
        o=tor((0,0,z),1,r,m); o.scale=(b*k,a*k,1); o.parent=cr; return o
    ring(0,.075,gold); ring(.36,.055,gold,1.04)
    bpy.ops.mesh.primitive_cylinder_add(vertices=128,radius=1,depth=.36,end_fill_type='NOTHING',location=(0,0,.18)); o=bpy.context.object; o.scale=(b*1.02,a*1.02,1); setm(smooth(o),dark); o.modifiers.new('s','SOLIDIFY').thickness=.05; o.parent=cr
    for i in range(24):
        t=2*math.pi*i/24; q=sph((b*1.06*math.cos(t),a*1.06*math.sin(t),.18),(.075,.075,.1) if i%2 else .045,ruby if i%2 else gold,seg=20); q.parent=cr
    m=8
    for i in range(m):
        t0=2*math.pi*i/m; t1=2*math.pi*(i+1)/m; tm=(t0+t1)/2
        P=lambda t,z,k:(b*k*math.cos(t),a*k*math.sin(t),z)
        q=curve([P(t0,.95,1.2),P(t0+.05,.75,1.14),P(t0+.17,.5,1.08),P(tm,.40,1.05),P(t1-.17,.5,1.08),P(t1-.05,.75,1.14),P(t1,.95,1.2)],.05,gold); q.parent=cr
        x,y,z=P(t0,1.0,1.2)
        q=sph((x,y,z),.085,gold,seg=20);q.parent=cr
        q=sph((x*1.03,y*1.03,z+.22),(.085,.085,.14),gold,seg=20);q.parent=cr
        for sgn in(-1,1):
            q=sph((x-sgn*.11*math.sin(t0)*1.1,y+sgn*.11*math.cos(t0)*1.1,z+.1),.075,gold,seg=20);q.parent=cr
        # filigree plate between
        q=sph(P(t0,.6,1.09),(.06,.06,.12),ruby,seg=20); q.parent=cr
    cr.location=(0,float(sys.argv[5].split(',')[0]),float(sys.argv[5].split(',')[1])); cr.rotation_euler=(float(sys.argv[5].split(',')[2]),0,0)
area((-4,-5,5),(0,0,0),3,700); area((5,-2,1),(0,0,0),1.2,500,(1,.85,.6),5); area((0,4,5),(0,0,0),4,600,(.7,.8,1)); area((-5,0,-1),(0,0,0),1,250,(1,.6,.3),5); area((1,-7,0),(0,0,0),2,120)
v=float(sys.argv[5].split(',')[3]); cam((9*math.sin(v),-9*math.cos(v),1.0),(0,0,.35),70)
render(sys.argv[-1])
