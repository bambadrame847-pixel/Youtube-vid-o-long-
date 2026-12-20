# vérifie que tout est prêt : python outils/verifier.py
import sys, shutil, importlib.util, platform
from commun import *
ok = True
def dit(n, v, aide=""):
    global ok; print(("OK    " if v else "MANQUE"), n, v if isinstance(v, str) else "", "" if v else "-> "+aide); ok = ok and bool(v)
dit("Python 3.10+", sys.version.split()[0] if sys.version_info >= (3, 10) else "", "installer Python 3.12")
for m, p in (("numpy", "numpy"), ("PIL", "pillow"), ("faster_whisper", "faster-whisper")): dit("module "+p, importlib.util.find_spec(m) is not None, "%s -m pip install %s" % (sys.executable, p))
dit("ffmpeg", ffmpeg(), "Windows : winget install Gyan.FFmpeg | Mac : brew install ffmpeg"); dit("Chrome ou Edge", navigateur(), "installer Google Chrome")
dit("moteur 3D", os.path.isfile("assets/vendor/three/build/three.module.js"), "re-décompresser le kit"); dit("modèles 3D", len(glob.glob("assets/models/*.glb")) > 50, "re-décompresser le kit")
l = shutil.disk_usage(RACINE).free/1e9; dit("espace disque", "%.0f Go libres" % l if l > 15 else "", "il faut au moins 15 Go libres (%.0f Go trouvés)" % l)
print("héros :", cfg("HEROS"), "| chaîne :", cfg("CHAINE"), "| langue :", cfg("LANGUE"), "|", platform.system()); print("TOUT EST PRÊT" if ok else "IL MANQUE QUELQUE CHOSE")
