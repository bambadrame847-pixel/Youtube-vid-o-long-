# sous-titres + vidéo finale + contrôles : python outils/montage.py [nom-du-fichier]
import json, subprocess, sys, unicodedata
from commun import *
FF = ffmpeg(); NOM = sys.argv[1] if len(sys.argv) > 1 else "video-finale"; C = json.load(open("vo/cale.json", encoding="utf8")); DUR, OFF, W = C["DUR"], C["OFF"], C["mots"]; N = int(DUR*30); n = len([f for f in os.listdir("frames") if f.endswith(".jpg")])
if n < N: sys.exit("il manque des images : %d / %d -> python outils/rendu.py tout" % (n, N))
norm = lambda s: "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn" and c.isalnum())
noms, vus, debut = {}, {}, True      # noms propres : toujours en majuscule quand ils sont au milieu d'une phrase
for w, t in W:
    b = norm(w); c = re.sub(r"[.,!?;:…\"]", "", w)
    if b and not debut: vus.setdefault(b, []).append(c[:1].isupper()); noms.setdefault(b, c)
    debut = re.search(r"[.!?…]$", w) is not None
noms = {b: c for b, c in noms.items() if vus[b] and all(vus[b]) and len(b) > 1}; noms[norm(cfg("HEROS"))] = cfg("HEROS")
def low(w): c = re.sub(r"[.,!?;:…\"]", "", w); return noms.get(norm(c)) or (c.upper() if len(c) == 1 and w.endswith(".") else "I" if c == "I" else c.lower())
NM = int(cfg("SUB_MOTS", "1")); G = []      # format vertical : 1 à 3 mots à la fois (réglage SUB_MOTS), on coupe aux fins de phrase
for k in range(len(W)):
    if not G or len(G[-1]) >= NM or re.search(r"[.!?…,»]$", W[G[-1][-1]][0]): G.append([k])
    else: G[-1].append(k)
ts = lambda t: "%d:%02d:%05.2f" % (t//3600, t % 3600//60, t % 60)
a = ("[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding\n"
     "Style: C,%s,%s,%s,%s,%s,%s,0,0,0,0,100,100,1,0,1,8,5,2,60,60,%s,1\n\n[Events]\nFormat: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text\n") % (cfg("SUB_POLICE", "Montserrat Thin"), cfg("SUB_TAILLE", "128"), cfg("SUB_COULEUR", "&H0030F5E8"), cfg("SUB_COULEUR", "&H0030F5E8"), cfg("SUB_CONTOUR", "&H00101010"), cfg("SUB_OMBRE", "&H90000000"), cfg("SUB_Y", "560"))
for i, g in enumerate(G):
    t0 = W[g[0]][1]+OFF-.02; t1 = W[G[i+1][0]][1]+OFF-.02 if i+1 < len(G) else t0+1.4; t1 = min(max(t1, t0+.2), W[g[-1]][1]+OFF+0.9, DUR, W[G[i+1][0]][1]+OFF-.02 if i+1 < len(G) else DUR); a += "Dialogue: 0,%s,%s,C,,0,0,0,,{\\blur0.6\\fscx86\\fscy86\\t(0,80,\\fscx100\\fscy100)}%s\n" % (ts(t0), ts(t1), " ".join(low(W[k][0]) for k in g))
ecrire("build/subs.ass", a); V = "renders/%s.mp4" % NOM; print(len(G), "sous-titres, encodage en cours...", flush=True)
subprocess.run([FF, "-v", "error", "-nostdin", "-y", "-framerate", "30", "-i", "frames/f%05d.jpg", "-i", "build/mix.wav", "-filter_complex", "[0:v]scale=out_range=tv:out_color_matrix=bt709,format=yuv420p,unsharp=5:5:0.4:5:5:0,%sass=" % ((cfg("GRADE") + ",") if cfg("GRADE") else "") + "build/subs.ass:fontsdir=polices,format=yuv420p[o]", "-map", "[o]", "-map", "1:a", "-t", "%.3f" % DUR, "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-crf", "19", "-maxrate", "16M", "-bufsize", "30M", "-preset", "fast", "-profile:v", "high", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", V], check=True)
r = subprocess.run([FF, "-hide_banner", "-nostdin", "-i", V, "-af", "silencedetect=noise=-45dB:d=0.6,volumedetect", "-vf", "blackdetect=d=0.1,freezedetect=n=0.0003:d=0.5", "-f", "null", "-"], capture_output=True, text=True, encoding="utf8", errors="replace").stderr
for k, t in (("silence_start", "silence"), ("black_start", "écran noir"), ("freeze_start", "image figée")): z = [x for x in re.findall(k+r"[:=]\s*([\d.]+)", r) if float(x) < DUR-2]; print("%s : %s" % (t, "aucun" if not z else "à "+", ".join(z)+" s"))
print("volume max", re.findall(r"max_volume: (\S+)", r), "|", os.path.getsize(V)//1000000, "Mo |", V); m = DUR/2
for k in range(2): subprocess.run([FF, "-v", "error", "-nostdin", "-y", "-ss", "%.2f" % (k*m), "-t", "%.2f" % m, "-i", V, "-vf", "fps=%.5f,scale=200:-2,tile=10x12" % min(1, 119/m), "-frames:v", "1", "test/final%d.jpg" % (k+1)], check=True)
print("planches à regarder : test/final1.jpg et test/final2.jpg")
