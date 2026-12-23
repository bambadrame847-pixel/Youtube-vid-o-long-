import sys; sys.path.insert(0,sys.argv[1]); from lib import *
what,sc,spp,out=sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
gold=lambda:mat('g',GOLD,1,.2,.05,8)
def king(m):
    P=[(0,0),(1.0,0),(1.05,.08),(1.05,.22),(.95,.3),(.95,.3),(.88,.36),(.9,.46),(.78,.56),(.6,.7),(.45,1.0),(.36,1.5),(.33,2.1),(.36,2.5),(.5,2.62),(.58,2.7),(.5,2.78),(.38,2.84),(.38,2.84),(.42,3.0),(.52,3.4),(.62,3.75),(.6,3.82),(.45,3.9),(.2,4.02),(.08,4.08),(.13,4.16),(.08,4.24),(0,4.26)]
    lathe(P,m); 
    for d in((.09,.09,.32),(.25,.09,.09)):
        bpy.ops.mesh.primitive_cube_add(size=2,location=(0,0,4.55)); o=bpy.context.object;o.scale=d;setm(o,m); bv=o.modifiers.new('b','BEVEL');bv.width=.03;bv.segments=3
def pawn(m):
    P=[(0,0),(1.0,0),(1.06,.08),(1.06,.24),(.95,.32),(.95,.32),(.88,.38),(.9,.48),(.76,.58),(.56,.74),(.42,1.0),(.33,1.4),(.32,1.62),(.4,1.72),(.62,1.8),(.66,1.86),(.62,1.92),(.4,1.98),(.4,1.98),(.32,2.02),(.3,2.06)]
    lathe(P,m); sph((0,0,2.5),.56,m,seg=96)
if what=='pawn':
    s=reset(1000,1300,spp,sc); pawn(gold()); 
    area((-4,-5,6),(0,0,1.5),2.5,800); area((4,-1,2),(0,0,1.5),.7,500,(1,.85,.6),6); area((-4,0,1.5),(0,0,1.5),.5,250,(1,.7,.4),6); area((0,5,6),(0,0,1.5),4,600)
    area((-1,-9,2),(0,0,1.5),3,260,(1,.9,.7)); cam((0,-11,3.6),(0,0,1.5),85)
if what=='king':
    s=reset(700,1500,16,sc); king(mat('b',(0,0,0))); cam((0,-20,2.4),(0,0,2.4),85); s.view_settings.view_transform='Standard'
if what=='hour':
    s=reset(900,1300,spp,sc); g=gold(); wood=mat('w',(.16,.055,.02),.0,.3,.25,9,coat=.6)
    glass=mat('gl',(1,1,1),0,0,trans=1,ior=1.25); sand=mat('s',(.95,.62,.2),0,.8,.6,60)
    prof=[(.95,-1.75),(1.0,-1.5),(1.02,-1.1),(.85,-.6),(.45,-.2),(.09,0),(.45,.2),(.85,.6),(1.02,1.1),(1.0,1.5),(.95,1.75)]
    o=lathe(prof,glass); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.05; q.offset=-1
    lathe([(0,.1),(.06,.1),(.38,.24),(.76,.6),(.83,.78),(.83,.78),(.5,.7),(.2,.6),(0,.55)],sand)
    lathe([(0,-1.7),(.88,-1.7),(.93,-1.5),(.92,-1.3),(.92,-1.3),(.6,-1.1),(.3,-.88),(0,-.72)],sand)
    cyl((0,0,-.35),.016,1.0,sand)
    for z in(-1,1):
        cyl((0,0,z*1.86),1.45,.2,wood,bev=.06); tor((0,0,z*1.76),1.02,.06,g); tor((0,0,z*1.86),1.46,.045,g); cyl((0,0,z*2.0),1.25,.1,g,bev=.03)
    for i in range(4):
        a=math.pi/4+i*math.pi/2+.25; x,y=1.22*math.cos(a),1.22*math.sin(a)
        pr=[(.1,-1.78),(.13,-1.6),(.06,-1.45),(.11,-1.2),(.08,-.7),(.05,-.25),(.12,-.12),(.14,0),(.12,.12),(.05,.25),(.08,.7),(.11,1.2),(.06,1.45),(.13,1.6),(.1,1.78)]
        lathe(pr,g,(x,y,0),48)
        for z in(-1,1): sph((x,y,z*2.1),.12,g,seg=24)
    area((-4,-5,6),(0,0,0),2.5,700); area((5,-2,1),(0,0,0),.8,450,(1,.9,.75),6); area((-5,-1,0),(0,0,0),.8,300,(1,.8,.6),6); area((0,5,4),(0,0,0),4,400)
    cam((0,-12,2.2),(0,0,0),80)
if what=='chain':
    s=reset(1400,600,spp,sc); st=mat('c',(.12,.38,.6),1,.16,.2,6)
    def link(loc,rot):
        pts=[]
        import bmesh
        c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=.17;c.bevel_resolution=8;sp=c.splines.new('POLY');N=64;sp.points.add(N-1);sp.use_cyclic_u=True;sp.use_smooth=True
        for i in range(N):
            a=2*math.pi*i/N; x=.45*math.cos(a)+(.38 if math.cos(a)>0 else -.38)*min(1,abs(math.cos(a))*6); sp.points[i].co=(x,.45*math.sin(a),0,1)
        o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);c.materials.append(st);o.location=loc;o.rotation_euler=rot
    for row,(z0,amp,ph) in enumerate([(.35,.35,0),(-.55,.3,2.2)]):
        for i in range(-6,7):
            x=i*1.18; z=z0+amp*math.sin(i*.55+ph); sl=math.atan2(amp*.55*math.cos(i*.55+ph),1.18)
            link((x,row*.5,z),((math.pi/2+.25 if i%2 else .35),-sl,0))
    area((-3,-5,5),(0,0,0),3,700,(.7,.9,1)); area((3,-3,-3),(0,0,0),3,300,(.2,.5,1)); area((0,5,4),(0,0,0),3,600)
    cam((0,-13,0),(0,0,0),70)
if what=='pin':
    s=reset(300,700,spp,sc); w=mat('w',(.72,.42,.17),0,.55,.3,14); st=mat('c',(.7,.7,.72),1,.25)
    for sg in(-1,1):
        bpy.ops.mesh.primitive_cube_add(size=1,location=(sg*.17,0,0),rotation=(0,sg*.035,0));o=bpy.context.object;o.scale=(.26,.4,3.4);setm(o,w);b=o.modifiers.new('b','BEVEL');b.width=.04;b.segments=3
    for z in(.18,.26,.34): tor((0,0,z),.3,.035,st).scale=(1.1,.85,1)
    cyl((0,-.22,.26),.1,.12,st,(math.pi/2,0,0))
    area((-3,-4,3),(0,0,0),2,300);area((3,-3,0),(0,0,0),2,80); cam((1.8,-9,.5),(0,0,0),75)
if what=='coin':
    s=reset(500,500,spp,sc); g=gold(); cyl((0,0,0),1,.16,g,(math.pi/2,0,0),bev=.03); tor((0,-.09,0),.9,.06,g,(math.pi/2,0,0)); tor((0,-.08,0),.72,.02,g,(math.pi/2,0,0))
    import math as M
    v=[];n=10
    for i in range(n):
        r=.5 if i%2==0 else .21; a=M.pi/2+i*M.pi/5; v.append((r*M.cos(a),-.08,r*M.sin(a)))
    v=v+[(0,-.17,0)]; me=bpy.data.meshes.new('s'); me.from_pydata(v,[],[(i,(i+1)%n,n) for i in range(n)]); o=bpy.data.objects.new('s',me); bpy.context.collection.objects.link(o); setm(o,g)
    area((-3,-4,3),(0,0,0),2,300);area((3,-3,0),(0,0,0),2,150); cam((3,-8,1.5),(0,0,0),100)
render(out)
