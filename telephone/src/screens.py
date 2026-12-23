from PIL import Image,ImageDraw,ImageFilter
import numpy as np
W,H=900,1900
def bg(c0,c1,cx=.5,cy=.42):
    y,x=np.mgrid[0:H,0:W]; d=np.clip(np.hypot((x/W-cx)*1.0,(y/H-cy)*1.5)/.8,0,1)[...,None]
    return Image.fromarray((np.array(c0)*(1-d)+np.array(c1)*d).astype('u1'))
def glow(im,draw,col,r=45,n=2):
    m=Image.new('L',(W,H),0); draw(ImageDraw.Draw(m)); g=m.filter(ImageFilter.GaussianBlur(r)).point(lambda v:min(255,int(v*1.5)))
    for _ in range(n): im=Image.composite(Image.new('RGB',(W,H),col),im,g.point(lambda v:int(v*.7)))
    return im,m
im=bg((150,8,10),(14,0,2))
def face(d):
    for s in(-1,1):
        X=lambda v:450+s*v
        d.polygon([(X(55),800),(X(360),560),(X(385),700),(X(330),840),(X(200),885),(X(90),865)],fill=255)
    top=[(130,1080),(250,1150),(450,1180),(650,1150),(770,1080)]; bot=[(700,1290),(570,1400),(450,1430),(330,1400),(200,1290)]
    d.polygon(top+bot,fill=255)
im,m=glow(im,face,(255,40,10)); im=Image.composite(Image.new('RGB',(W,H),(255,214,120)),im,m.filter(ImageFilter.GaussianBlur(3)))
d=ImageDraw.Draw(im)
for s in(-1,1): d.ellipse([450+s*215-34,700,450+s*215+34,850],fill=(60,0,0))
# teeth gaps (zigzag)
import math
up=lambda x:1080+100*(1-((x-450)/320)**2); lo=lambda x:1290+140*(1-((x-450)/250)**2)
pts=[]
for i in range(17):
    x=130+i*40; mid=(up(x)+lo(max(200,min(700,x))))/2; pts.append((x,mid+(42 if i%2 else -42)))
d.line(pts,fill=(90,0,0),width=20,joint='curve')
im.save('web2/scr_evil.png')
im=bg((70,84,104),(12,15,22))
def dead(d):
    for s in(-1,1):
        cx=450+s*210
        for k in(-1,1): d.line([(cx-95,740-95*k),(cx+95,740+95*k)],fill=255,width=44)
    d.arc([270,1130,630,1430],200,340,fill=255,width=36)
im,m=glow(im,dead,(130,170,210),30,1); im=Image.composite(Image.new('RGB',(W,H),(225,238,250)),im,m.filter(ImageFilter.GaussianBlur(2)))
d=ImageDraw.Draw(im); r=np.random.default_rng(4)
c=(700,420)
for k in range(13):
    a=k/13*6.28+r.random()*.3; p=c
    for j in range(7):
        q=(p[0]+math.cos(a)*r.uniform(60,190),p[1]+math.sin(a)*r.uniform(60,190)); d.line([p,q],fill=(215,225,235),width=5 if j<2 else 3); p=q; a+=r.uniform(-.35,.35)
im.save('web2/scr_dead.png')
