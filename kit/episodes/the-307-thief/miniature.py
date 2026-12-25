# miniatures YouTube composées à partir des affiches (assets/affiches.js), jamais à partir de la vidéo
# 1) python outils/rendu.py "affiche=porte;porte:heros;porte:conc;couloir;couloir:heros,soeur;couloir:conc;oubliee;oubliee:soeur;oubliee:sans&n=20"
# 2) adapter la liste MINIATURES en bas de ce fichier, puis : python outils/miniature.py
import math, sys, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter, ImageChops
from commun import *
W, H = 1080, 1920; BK = "polices/Montserrat-Black.ttf"; BLANC, JAUNE, ROUGE = (255, 255, 255, 255), (255, 221, 0, 255), (255, 46, 36, 255)
def charge(k): return Image.open("test/aff_%s.png" % k).convert("RGB")
def masque(k):
    a = np.asarray(charge(k)).astype(int); g = (a[..., 1] > 130) & (a[..., 0] < 100) & (a[..., 2] < 110); return Image.fromarray(((~g)*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.1))
def lumiere(a, b): return ImageChops.screen(a, b)
def teinte(c, m): return Image.composite(Image.new("RGB", (W, H), c), Image.new("RGB", (W, H)), m)
def rayons(cx, cy, force=70, col=(255, 235, 190), n=30):
    L = Image.new("L", (W, H), 0); d = ImageDraw.Draw(L); r = np.random.default_rng(4)
    for i in range(n): a = i*2*math.pi/n+r.random()*.12; e = .035+.05*r.random(); d.polygon([(cx, cy), (cx+2600*math.cos(a-e), cy+2600*math.sin(a-e)), (cx+2600*math.cos(a+e), cy+2600*math.sin(a+e))], fill=force)
    y, x = np.mgrid[0:H, 0:W]; f = np.clip(1-np.hypot(x-cx, y-cy)/1500, 0, 1)**1.2; return teinte(col, Image.fromarray((np.asarray(L.filter(ImageFilter.GaussianBlur(16)))*f).astype(np.uint8)))
def monstre(f, k, lueur):
    m = masque(k); c = ImageEnhance.Contrast(charge(k)).enhance(1.25); o = lumiere(f, teinte(lueur, m.filter(ImageFilter.GaussianBlur(30)).point(lambda v: int(v*.75)))); o.paste(c, (0, 0), m)
    y = (np.asarray(c).min(axis=2) > 190) & (np.asarray(m) > 200); y = Image.fromarray((y*255).astype(np.uint8)); o = lumiere(o, teinte((225, 235, 255), y.filter(ImageFilter.GaussianBlur(34)).point(lambda v: min(255, int(v*2.2))))); o.paste((255, 255, 255), (0, 0), y.filter(ImageFilter.GaussianBlur(1))); return o
def poser(fond, av, m, halo, hf, ep=11):
    c = m.point(lambda v: 255 if v > 110 else 0).filter(ImageFilter.GaussianBlur(ep*.62)).point(lambda v: min(255, max(0, (v-16)*9))).filter(ImageFilter.GaussianBlur(1.2)); o = Image.composite(Image.new("RGB", (W, H)), fond, m.filter(ImageFilter.GaussianBlur(20)).point(lambda v: int(v*.55)))
    o = lumiere(o, teinte(halo, m.filter(ImageFilter.GaussianBlur(46)).point(lambda v: int(min(255, v*1.5)*hf)))); o.paste((255, 255, 255), (0, 0), c); o.paste(av, (0, 0), m); return o
def cubes(o, f, av, m, x0):      # le personnage se désintègre à droite de x0
    b = np.asarray(o).copy(); fo, a = np.asarray(f), np.asarray(av); ma = np.asarray(m) > 120; m2 = np.asarray(m.filter(ImageFilter.GaussianBlur(10))) > 8; r = np.random.default_rng(7); c = 26; D = []
    for y in range(0, H, c):
        for x in range(0, W, c):
            if not m2[y:y+c, x:x+c].any(): continue
            p = (x-x0)/330+(y/H-.35)*.35+r.normal(0, .16)
            if p > .5: b[y:y+c, x:x+c] = fo[y:y+c, x:x+c]; D.append((x, y, p))
    o = Image.fromarray(b); d = ImageDraw.Draw(o)
    for x, y, p in D:
        i, j = min(y+c//2, H-1), min(x+c//2, W-1)
        if r.random() < .9 and ma[i, j]:
            k = int(c*(.35+.75*r.random())); X = x+int(abs(r.normal(0, 1))*230*p)+20; Y = y-int(r.random()*150*p)+int(r.normal(0, 30))
            if X < W-k and 0 < Y < H-k: d.rectangle((X+3, Y+4, X+k+3, Y+k+4), fill=(0, 0, 0)); d.rectangle((X, Y, X+k, Y+k), fill=tuple(int(v) for v in np.clip(a[i, j]*1.12, 0, 255)))
    return o
def texte(im, lignes, cx, y, taille, rot, inter=.95):
    yy = np.mgrid[0:H, 0:W][0]; g = np.clip((yy-(y-taille*inter*len(lignes)-90))/300, 0, 1)**1.4*.82; im = Image.fromarray((np.asarray(im)*(1-g)[..., None]).astype(np.uint8)); T = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(T); yb = y
    while max(d.textlength(t, font=ImageFont.truetype(BK, int(taille*e))) for t, c, e in lignes) > 980: taille -= 4
    for t, c, e in reversed(lignes):
        s = int(taille*e); F = ImageFont.truetype(BK, s); ep = int(s*.12); d.text((cx+s*.03, yb+s*.07), t, font=F, anchor="ms", fill=(0, 0, 0, 255), stroke_width=ep, stroke_fill=(0, 0, 0, 255)); d.text((cx, yb), t, font=F, anchor="ms", fill=c, stroke_width=ep, stroke_fill=(8, 4, 10, 255)); d.text((cx, yb), t, font=F, anchor="ms", fill=c)
        m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).text((cx, yb), t, font=F, anchor="ms", fill=255); q = np.clip((yb-yy)/(s*.72), 0, 1); T.paste((255, 255, 255, 255), (0, 0), Image.fromarray((np.asarray(m)*q*(.18 if c == ROUGE else .42)).astype(np.uint8))); yb -= int(s*inter*(1.06 if any(x in t for x in "ÉÈÊÀÂÔÙÛÎÏÇÑÁÍÓÚÃÕ") else 1))
    T = T.rotate(rot, resample=Image.BICUBIC, center=(cx, y-taille*.5)); o = im.convert("RGBA"); o.paste((0, 0, 0, 255), (0, 0), T.split()[3].filter(ImageFilter.GaussianBlur(22)).point(lambda v: int(v*.7))); return Image.alpha_composite(o, T).convert("RGB")
def miniature(sortie, scene, perso, lignes, cx, y, taille, rot=2.5, conc=False, lueur=(255, 40, 40), centre=(960, 300), rayon=(255, 60, 40), force=95, halo=(255, 40, 20), hf=.7, flou=2.2, fond=.95, efface=None, perso_lum=1.16):
    m = masque(scene+"_"+perso); im = charge(scene); src = charge(scene+"_sans") if os.path.exists("test/aff_%s_sans.png" % scene) else im
    f = ImageEnhance.Contrast(ImageEnhance.Brightness(ImageEnhance.Color(src).enhance(1.3)).enhance(fond)).enhance(1.08).filter(ImageFilter.GaussianBlur(flou)); av = ImageEnhance.Sharpness(ImageEnhance.Brightness(ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.22)).enhance(1.12)).enhance(perso_lum)).enhance(1.7)
    if force: f = lumiere(f, rayons(*centre, force, rayon))
    if conc: f = monstre(f, scene+"_conc", lueur)
    o = poser(f, av, m, halo, hf)
    if efface: o = cubes(o, f, av, m, efface)
    yy, xx = np.mgrid[0:H, 0:W]; v = 1-np.clip(np.hypot((xx-W/2)/W*1.25, (yy-H*.45)/H*1.35)-.42, 0, 1)**1.3; o = Image.fromarray((np.asarray(o)*np.clip(v, .12, 1)[..., None]).astype(np.uint8))
    o = texte(o, lignes, cx, y, taille, rot).filter(ImageFilter.UnsharpMask(1.4, 70, 2)); o.save("renders/%s.jpg" % sortie, quality=95, subsampling=0); print("renders/%s.jpg" % sortie); return o
# ===================== À ADAPTER À CHAQUE ÉPISODE =====================
# lignes = [(texte, couleur, échelle)], cx / y = centre et bas du texte (image de 1920x1080), laisser libre le coin bas droit (durée YouTube)
MINIATURES_ = [
    dict(sortie="miniature-1", scene="porte", perso="heros", conc=True, lignes=[("N'ENTRE", BLANC, 1), ("PAS !", ROUGE, 1.18)], cx=1320, y=985, taille=228, rot=4, lueur=(255, 200, 90), centre=(1290, 420), rayon=(255, 200, 110), force=62, halo=(255, 120, 20), flou=1.6, fond=.86),
    dict(sortie="miniature-2", scene="oubliee", perso="soeur", lignes=[("TOUT LE MONDE", BLANC, .76), ("L'A OUBLIÉE", JAUNE, 1.1)], cx=940, y=985, taille=200, force=0, halo=(60, 120, 255), hf=.55, flou=5, fond=.8, efface=850),
    dict(sortie="miniature-3", scene="couloir", perso="heros-soeur", conc=True, lignes=[("NE TE", BLANC, .78), ("RETOURNE PAS", JAUNE, 1)], cx=940, y=985, taille=206),
]
# THE 3:07 THIEF — couvertures verticales 1080x1920 (Shorts / TikTok), habillage rose et blanc (différent des vidéos précédentes)
ROSE = (255, 79, 154, 255)
MINIATURES = [
    dict(sortie="miniature-1", scene="vol", perso="emma", lignes=[("SOMEONE STEALS", BLANC, .9), ("HER LOVE AT 3:07", ROSE, .9)], cx=540, y=1720, taille=150, rot=-2.5, centre=(540, 520), rayon=(120, 140, 255), force=40, halo=(255, 60, 90), hf=.55, flou=3, fond=.9),
    dict(sortie="miniature-2", scene="leo", perso="leo", lignes=[("WAS IT", BLANC, 1), ("HIM?", ROSE, 1.25)], cx=540, y=1720, taille=170, rot=-2.5, centre=(540, 520), rayon=(255, 190, 120), force=40, halo=(255, 170, 90), hf=.5, flou=3, fond=.88, perso_lum=.9),
    dict(sortie="miniature-3", scene="enquete", perso="emma", lignes=[("WHO STOLE", BLANC, 1), ("HER LOVE?", ROSE, 1.05)], cx=540, y=1720, taille=165, rot=-2.5, centre=(540, 520), rayon=(255, 210, 150), force=40, halo=(255, 79, 154), hf=.5, flou=3, fond=.88, perso_lum=.85),
]
if __name__ == "__main__":
    L = [miniature(**m) for m in MINIATURES]; P = Image.new("RGB", (1100, 700), (24, 24, 24))
    for i, q in enumerate(L[:3]): P.paste(q.resize((270, 480), Image.LANCZOS), (i*360, 0)); P.paste(q.resize((94, 168), Image.LANCZOS), (i*360+20, 500))
    P.save("test/miniatures.jpg", quality=92); print("contrôle en petit format : test/miniatures.jpg")
