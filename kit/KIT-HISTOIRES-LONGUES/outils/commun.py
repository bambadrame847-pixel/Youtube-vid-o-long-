# chemins et réglages communs (Windows, Mac, Linux)
import os, re, shutil, sys, glob, platform
RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(RACINE)
try: sys.stdout.reconfigure(encoding="utf8", errors="replace")
except Exception: pass
for d in ("vo", "build", "renders", "test", "frames", "sfx"): os.makedirs(d, exist_ok=True)
def lire(f): return open(f, encoding="utf8").read()
def ecrire(f, s): open(f, "w", encoding="utf8", newline="\n").write(s)
def cfg(k, defaut=""):
    m = re.search(r'\b%s:\s*"((?:[^"\\]|\\.)*)"' % k, lire("assets/config.js")); return m.group(1) if m else defaut
def ffmpeg():
    for p in [os.environ.get("FFMPEG", ""), shutil.which("ffmpeg") or ""]+glob.glob(os.path.join(RACINE, "ffmpeg", "**", "ffmpeg*"), recursive=True)+["/opt/homebrew/bin/ffmpeg", "/usr/local/bin/ffmpeg"]+glob.glob(os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\WinGet\Packages\*FFmpeg*\**\ffmpeg.exe"), recursive=True):
        if p and os.path.isfile(p): return p
    return None
def navigateur():
    L = {"Windows": [r"%ProgramFiles%\Google\Chrome\Application\chrome.exe", r"%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe", r"%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe", r"%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe", r"%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"],
         "Darwin": ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"]}.get(platform.system(), [])
    for p in [os.environ.get("CHROME", "")]+[os.path.expandvars(x) for x in L]+[shutil.which(x) or "" for x in ("google-chrome", "chromium", "chromium-browser", "microsoft-edge")]:
        if p and os.path.isfile(p): return p
    return None
def plans():
    """liste des plans : (texte, réglages, code)"""
    return [(m.group(1).replace('\\"', '"'), m.group(2), m.group(3)) for m in re.finditer(r'^s\("((?:[^"\\]|\\.)*)",\s*"([^"]*)",(.*)$', lire("assets/shots.js"), re.M)]
def mots(t): return [w for w in re.split(r"\s+", t.replace("«", " ").replace("»", " ")) if re.search(r"\w", w)]
