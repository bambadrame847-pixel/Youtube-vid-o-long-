# Images + sous-titres + son → vidéo 1080×1920. python monter.py <dossier d'images> <durée> <sortie> [décalage]
import sys, subprocess, os; import numpy as np; from PIL import Image, ImageDraw, ImageFont, ImageFilter; from mots import *
ici = os.path.dirname(os.path.abspath(__file__)); dos, D, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]; W, H, FPS = 1080, 1920, 24; G = groupes(); Y = 1490; F = ImageFont.truetype(ici + '/Montserrat-Black.ttf', 92)
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', ici + '/out/son.wav', '-t', str(D), '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
def titre(im, t):
    g = next((g for j, g in enumerate(G) if M[g[0]][1] - .05 <= t < min(M[g[-1]][2] + .3, M[G[j + 1][0]][1] - .05 if j + 1 < len(G) else 99)), None)
    if g is None: return im
    x = min(1, max(0, (t - M[g[0]][1] + .05) / .14)); k = .8 + .2 * (1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2); L = [F.getlength(M[i][0]) for i in g]; tot = sum(L) + 26 * (len(g) - 1); k *= min(1, 940 / tot); c = Image.new('RGBA', (int(tot) + 120, 220), (0, 0, 0, 0)); d = ImageDraw.Draw(c); X = 60; Q = []
    for i, l in zip(g, L): dit = t >= M[i][1] - .04; act = dit and (i + 1 == len(M) or t < M[i + 1][1] - .04 or i == g[-1]); Q.append((X, M[i][0], FORTS.get(M[i][0], '#ffe27a' if act else '#ffffff') if dit else '#ffffff')); X += l + 26
    for x, w, _ in Q: d.text((x, 110), w, font=F, anchor='lm', fill='#1d1220', stroke_width=13, stroke_fill='#1d1220')
    for x, w, co in Q: d.text((x, 110), w, font=F, anchor='lm', fill=co)
    c = c.resize((int(c.width * k), int(c.height * k)), Image.LANCZOS); im.paste(c, ((W - c.width) // 2, Y - c.height // 2), c); return im
dern = None; base = None
for f in range(int(round(D * FPS))):
    t = f / FPS; i = int(t * 12 + 1e-6)
    if i != dern:
        s = f'{dos}/{i:04d}.png'
        if os.path.exists(s): base = Image.open(s).convert('RGB').resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 45, 1))
        else: print('manque', i)
        dern = i
    p.stdin.write(titre(base.copy(), t).tobytes())
p.stdin.close(); p.wait(); print(out)
