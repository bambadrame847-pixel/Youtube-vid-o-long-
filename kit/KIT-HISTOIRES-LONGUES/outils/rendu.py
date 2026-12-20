# rendu 3D dans Chrome ou Edge sans fenêtre. Reprend tout seul là où il s'est arrêté.
#   planche de contrôle : python outils/rendu.py "sheet=P1&a=0&b=72&col=9&w=236"          -> test/P1.jpg (f=0.9 pour la fin des plans, ids=3,8,11 pour des plans précis)
#   affiches            : python outils/rendu.py "affiche=porte;porte:heros;porte:conc&n=20" -> test/aff_*.png
#   rendu complet       : python outils/rendu.py tout [pages=2]
#   après correction    : python outils/rendu.py refaire 12,45   (efface les images de ces plans, puis relancer « tout »)
#   nouvel épisode      : python outils/rendu.py vider
import sys, subprocess, threading, time, tempfile, shutil, http.server, json, platform
from commun import *
fini = threading.Semaphore(0); vu = [time.time()]; err = [0]
class S(http.server.ThreadingHTTPServer):
    request_queue_size = 256; daemon_threads = True
    def handle_error(self, *a): pass
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"; extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}
    def log_message(self, *a): pass
    def log_error(self, *a): print("HTTP", self.path, a[-1] if a else "", flush=True)
    def end_headers(self): self.send_header("Cache-Control", "no-store"); super().end_headers()
    def ok(self, b=b"ok"): self.send_response(200); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        if self.path == "/favicon.ico": return self.ok(b"")
        if self.path == "/have": return self.ok(",".join(os.listdir("frames")).encode())
        return super().do_GET()
    def do_POST(self):
        b = self.rfile.read(int(self.headers.get("Content-Length", 0))); vu[0] = time.time()
        if self.path.startswith("/save?f="):
            p = os.path.abspath(self.path[8:])
            if p.startswith((os.path.join(RACINE, "frames")+os.sep, os.path.join(RACINE, "test")+os.sep)): open(p+".tmp", "wb").write(b); os.replace(p+".tmp", p)
        elif self.path == "/log":
            m = b.decode("utf8", "replace"); print(m, flush=True)
            if m.startswith("ERREUR"): err[0] = 1; [fini.release() for _ in range(9)]
        elif self.path == "/done": fini.release()
        self.ok()
def lance(Q):
    nav = navigateur()
    if not nav: sys.exit("Chrome ou Edge introuvable")
    s = S(("127.0.0.1", 0), H); threading.Thread(target=s.serve_forever, daemon=True).start(); P, D, t0 = [], [], time.time(); vu[0] = t0; win = platform.system() == "Windows"
    for q in Q:
        d = tempfile.mkdtemp(prefix="rendu_"); D.append(d); o = [nav, "--headless=new", "--user-data-dir="+d, "--ignore-gpu-blocklist", "--disable-gpu-watchdog", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--no-first-run", "--window-size=1920,1080"]+(["--use-angle=d3d11", "--force_high_performance_gpu"] if win else ["--use-angle=metal"] if platform.system() == "Darwin" else ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox"])
        P.append(subprocess.Popen(o+["http://127.0.0.1:%d/index.html?%s" % (s.server_port, q)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
    k = 0
    while k < len(P):
        if fini.acquire(timeout=5): k += 1
        elif time.time()-vu[0] > 300: print("ARRÊT : plus de nouvelles du navigateur depuis 5 minutes"); break
    for p in P:
        if win: subprocess.run(["taskkill", "/F", "/T", "/PID", str(p.pid)], capture_output=True)
        else: p.terminate()
    time.sleep(1); s.shutdown(); [shutil.rmtree(d, ignore_errors=True) for d in D]; print("terminé en %d s" % (time.time()-t0)); return not err[0]
if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__ or "voir l'en-tête du fichier")
    if sys.argv[1] in ("vider", "refaire"):
        m = re.match(r"export const DUR = ([\d.]+), TM = (\[.*\]);", lire("assets/times.js")); D = float(m.group(1)); T = json.loads(m.group(2))+[D]; Z = None if sys.argv[1] == "vider" else [(int(T[int(i)]*30), int(T[int(i)+1]*30)+2) for i in sys.argv[2].split(",")]; k = 0
        for f in os.listdir("frames"):
            g = re.match(r"f(\d+)\.jpg", f)
            if g and (Z is None or any(a <= int(g.group(1)) <= b for a, b in Z)): os.remove("frames/"+f); k += 1
        print(k, "images effacées"); sys.exit()
    if sys.argv[1] != "tout": sys.exit(0 if lance(sys.argv[1:]) else 1)
    DUR = float(re.search(r"DUR = ([\d.]+)", lire("assets/times.js")).group(1)); N = int(DUR*30); n = next((int(a[6:]) for a in sys.argv if a.startswith("pages=")), 2); SUB = next((int(a[4:]) for a in sys.argv if a.startswith("sub=")), 4)
    for essai in range(12):
        B = [1+N*i//n for i in range(n)]+[N+1]; ok = lance(["f0=%d&f1=%d&n=%d" % (B[i], B[i+1]-1, SUB) for i in range(n)]); h = len([f for f in os.listdir("frames") if f.endswith(".jpg")]); print("images : %d / %d" % (h, N), flush=True)
        if h >= N: print("RENDU COMPLET"); break
        if not ok: sys.exit("erreur dans un plan : corriger puis relancer, les images déjà faites sont gardées")
        n = max(1, n-1) if essai > 2 else n; time.sleep(5)
