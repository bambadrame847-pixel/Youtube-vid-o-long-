import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
r=np.random.default_rng(3);H,W=1000,1300
y,x=np.mgrid[0:H,0:W]; tw=.5+.5*np.sin((x+y*1.0)*2*np.pi/9); n=G(r.standard_normal((H,W)),(3,.6))*1.2+G(r.standard_normal((H,W)),30)*9
l=.62+.22*tw+.11*n; c=np.stack([l*.17,l*.30,l*.56],-1); Image.fromarray((np.clip(c,0,1)*255).astype('u1')).save('web2/denim.png')
for n in('23f3','1f3af','1f525','1f602','1f60d','1f92f'):
    im=Image.open(f'emoji/{n}.webp');k=im.n_frames
    for i in range(48): im.seek(int(i*k/48)); im.convert('RGBA').resize((360,360)).save(f'web2/e_{n}_{i}.png')
im=Image.open('web2/scr_evil.png').resize((715,1565)).save('web2/scr_evil_s.png')
