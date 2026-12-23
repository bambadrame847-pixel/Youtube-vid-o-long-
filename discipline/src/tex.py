import numpy as np, sys
from PIL import Image
from scipy.ndimage import gaussian_filter as G
r=np.random.default_rng(1); H,W=1920,1080
h=sum(a*(lambda n:n/n.std())(G(r.standard_normal((H,W)),s)) for s,a in((1.6,.35),(4,.8),(11,.9)))
gy,gx=np.gradient(h); l=np.clip(.915+(gx+gy)*.16,0,1); y,x=np.mgrid[0:H,0:W]
vig=1-.16*(((x-420)/1100)**2+((y-700)/1700)**2)
Image.fromarray((np.clip(np.stack([l*vig*c for c in(1,.985,.965)],-1),0,1)*255).astype('u1')).save('web/plaster.png')
c=G(r.standard_normal((H,W)),60); c=(c-c.min())/np.ptp(c); f=r.standard_normal((H,W))*.006
l=.965+.03*np.round(c*5)/5*.6+f; Image.fromarray((np.clip(np.stack([l]*3,-1),0,1)*255).astype('u1')).save('web/paper.png')
d=G(r.standard_normal((H,W)),1)*.05+G(r.standard_normal((H,W)),40)*1.0; l=.085+d*.12
Image.fromarray((np.clip(np.stack([l]*3,-1),0,1)*255).astype('u1')).save('web/dark.png')
g=r.normal(128,26,(480,270)); Image.fromarray(np.clip(g,0,255).astype('u1')).resize((1080,1920)).save('web/grain.png')
for n in('1f971','1f624','1f635_200d_1f4ab'):
    im=Image.open(f'emoji/{n}.webp'); T=0
    for i in range(im.n_frames): im.seek(i); T+=im.info.get('duration',33)
    N=48; k=im.n_frames
    for i in range(N): im.seek(int(i*k/N)); im.convert('RGBA').resize((360,360)).save(f'web/e_{n}_{i}.png')
    print(n,k,T)
