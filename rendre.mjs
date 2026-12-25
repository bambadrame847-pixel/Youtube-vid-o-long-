/* FABRIQUE LA VIDÉO FINALE.  node rendre.mjs   (ou double-clic sur RENDRE-WINDOWS.bat / RENDRE-MAC.command)
   Peut être interrompu et relancé : les morceaux déjà finis sont gardés.
   Réglages facultatifs : A_LA_FOIS=2 (morceaux en même temps, 1 à 3), HAUTEUR=1440, FPS=60, CHROME, FFMPEG */
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawn, spawnSync } from 'node:child_process';
const ici = import.meta.dirname, env = process.env, N = 24, HAUTEUR = +(env.HAUTEUR ?? 1440), FPS = +(env.FPS ?? 60), ALF = Math.max(1, Math.min(3, +(env.A_LA_FOIS ?? 2)));
const EP = path.join(ici, 'episodes', '01-steal-talent'), LIV = path.join(ici, 'livraison', '01-steal-talent'), DOS = path.join(EP, 'build', `morceaux-${HAUTEUR}-${FPS}`);
const SORTIE = path.join(LIV, 'what-if-you-could-steal-anyones-talent.mp4'), SON = path.join(EP, 'son.m4a'), DUR = JSON.parse(fs.readFileSync(path.join(EP, 'times.json'), 'utf8')).DUR, IMAGES = Math.round(DUR * FPS);
const stop = m => { console.error('\n>>> ' + m + '\n'); process.exit(1); };
if (+process.versions.node.split('.')[0] < 20) stop('Node.js est trop ancien. Installez la version LTS depuis nodejs.org, puis relancez.');
if (!fs.existsSync(path.join(ici, 'node_modules', 'three'))) stop('Il manque les fichiers de travail. Tapez : npm install   puis relancez.');
let FF = env.FFMPEG; if (!FF) { try { FF = (await import('ffmpeg-static')).default; } catch { } if (!FF || !fs.existsSync(FF)) FF = 'ffmpeg'; }
if (spawnSync(FF, ['-version']).status !== 0) stop('ffmpeg est introuvable. Tapez : npm install   puis relancez.');
const pf = env['ProgramFiles'] ?? 'C:/Program Files', pf86 = env['ProgramFiles(x86)'] ?? 'C:/Program Files (x86)', local = env.LOCALAPPDATA ?? '';
const CHROME = [env.CHROME, pf + '/Google/Chrome/Application/chrome.exe', pf86 + '/Google/Chrome/Application/chrome.exe', local + '/Google/Chrome/Application/chrome.exe', pf86 + '/Microsoft/Edge/Application/msedge.exe', pf + '/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => p && fs.existsSync(p));
if (!CHROME) stop('Google Chrome est introuvable. Installez-le, puis relancez.');
fs.mkdirSync(DOS, { recursive: true }); fs.mkdirSync(LIV, { recursive: true });
try { const s = fs.statfsSync(DOS), go = s.bavail * s.bsize / 1e9; if (go < 8) stop(`Il reste ${go.toFixed(1)} Go sur le disque. Libérez au moins 8 Go (20 conseillés), puis relancez.`); } catch { }
/* l'ordinateur ne se met pas en veille pendant le calcul */
let veille = null; if (process.platform === 'darwin') veille = spawn('caffeinate', ['-i', '-w', String(process.pid)], { stdio: 'ignore' });
else if (process.platform === 'win32') veille = spawn('powershell', ['-NoProfile', '-Command', `$k=Add-Type -PassThru -Name V -Namespace P -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint e);'; while(Get-Process -Id ${process.pid} -ErrorAction SilentlyContinue){[void]$k::SetThreadExecutionState([uint32]2147483649); Start-Sleep 30}`], { stdio: 'ignore', windowsHide: true });
veille?.on('error', () => { }); veille?.unref();
const nom = i => path.join(DOS, String(i).padStart(2, '0') + '.mp4'), taille = i => Math.floor(IMAGES * (i + 1) / N) - Math.floor(IMAGES * i / N);
const compte = f => (spawnSync(FF, ['-v', 'error', '-i', f, '-map', '0:v', '-c', 'copy', '-f', 'framecrc', '-'], { encoding: 'utf8', maxBuffer: 1e9 }).stdout ?? '').split('\n').filter(l => l && l[0] !== '#').length; /* une ligne par image */
const reste = []; for (let i = 0; i < N; i++) if (!fs.existsSync(nom(i))) reste.push(i); else if (compte(nom(i)) !== taille(i)) { fs.unlinkSync(nom(i)); reste.push(i); }
console.log(`Vidéo de ${Math.floor(DUR / 60)} min ${Math.round(DUR % 60)} s, ${IMAGES} images en ${HAUTEUR}p. Morceaux déjà prêts : ${N - reste.length} sur ${N}. ${ALF} à la fois.`);
const debut = Date.now(), enCours = new Map(); let finies = 0, prevenu = 0; const total = reste.reduce((s, i) => s + taille(i), 0);
const fait = () => finies + [...enCours.keys()].reduce((s, i) => { try { return s + +fs.readFileSync(nom(i).replace('.mp4', '.tmp.mp4.txt'), 'utf8').split('/')[0]; } catch { return s; } }, 0);
const min = s => s > 5400 ? (s / 3600).toFixed(1) + ' h' : Math.ceil(s / 60) + ' min';
const affiche = setInterval(() => { const f = fait(), s = (Date.now() - debut) / 1000; if (f > 120) process.stdout.write(`\r${(100 * (IMAGES - total + f) / IMAGES).toFixed(1)} %   ${(f / s).toFixed(1)} images par seconde   encore environ ${min((total - f) / (f / s))}        `); }, 5000);
const morceau = (i, essai = 1) => new Promise(ok => { const tmp = nom(i).replace('.mp4', '.tmp.mp4'); try { fs.unlinkSync(tmp + '.txt'); } catch { }
  const p = spawn(process.execPath, [path.join(ici, env.RENDU ?? 'studio/render.mjs'), 'part', String(i), String(N), tmp], { cwd: ici, env: { ...env, CHROME, FFMPEG: FF, HAUTEUR: String(HAUTEUR), FPS: String(FPS) }, stdio: ['ignore', 'pipe', 'pipe'] });
  let journal = ''; p.stdout.on('data', d => { journal += d; if (/CARTE LENTE/.test(String(d)) && !prevenu++) console.log('\n' + String(d).trim()); }); p.stderr.on('data', d => journal += d); enCours.set(i, p);
  p.on('close', async code => { enCours.delete(i); const bon = code === 0 && fs.existsSync(tmp) && compte(tmp) === taille(i); try { fs.unlinkSync(tmp + '.txt'); } catch { }
    if (bon) { fs.renameSync(tmp, nom(i)); finies += taille(i); return ok(true); }
    fs.writeFileSync(path.join(DOS, `erreur-${i}.txt`), journal); console.log(`\nMorceau ${i + 1} raté${essai < 3 ? ', nouvel essai' : ''}.`); ok(essai < 3 ? await morceau(i, essai + 1) : false); }); });
process.on('SIGINT', () => { for (const p of enCours.values()) p.kill(); console.log('\nArrêté. Relancez quand vous voulez : le travail fini est gardé.'); process.exit(1); });
const file = [...reste]; let rates = 0; await Promise.all(Array.from({ length: ALF }, async () => { while (file.length) if (!await morceau(file.shift())) rates++; })); clearInterval(affiche);
if (rates) stop(`${rates} morceau(x) n'ont pas pu être calculés. Fermez les autres programmes et relancez avec A_LA_FOIS=1. Le détail est dans ${DOS}`);
console.log('\nAssemblage...'); const liste = path.join(DOS, 'liste.txt'); fs.writeFileSync(liste, Array.from({ length: N }, (_, i) => `file '${nom(i).replaceAll('\\', '/').replaceAll("'", "'\\''")}'`).join('\n'));
const r = spawnSync(FF, ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', liste, '-i', SON, '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', SORTIE], { encoding: 'utf8' }); if (r.status) stop('Assemblage impossible : ' + r.stderr);
console.log('Contrôles...'); const c = spawnSync(FF, ['-hide_banner', '-i', SORTIE, '-vf', 'scale=320:-2,freezedetect=n=-66dB:d=1.2,blackdetect=d=0.3', '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1e9 }).stderr;
const n = compte(SORTIE), lufs = [...c.matchAll(/I:\s+(-[\d.]+) LUFS/g)].pop()?.[1], fige = [...c.matchAll(/freeze_start: ([\d.]+)/g)].map(m => (+m[1]).toFixed(1)), noir = [...c.matchAll(/black_start:([\d.]+)/g)].map(m => m[1]);
console.log(`  Images : ${n} sur ${IMAGES} ${n === IMAGES ? 'OK' : 'PROBLÈME'}\n  Niveau du son : ${lufs} LUFS ${Math.abs(+lufs + 14) < 1 ? 'OK' : 'À VÉRIFIER'}\n  Images figées : ${fige.length ? fige.join(', ') + ' s' : 'aucune'}\n  Images noires : ${noir.length ? noir.join(', ') + ' s' : 'aucune'}`);
console.log(`\nTERMINÉ en ${min((Date.now() - debut) / 1000)}.\nVotre vidéo : ${SORTIE}  (${(fs.statSync(SORTIE).size / 1e6).toFixed(0)} Mo)\n`); process.exit(0);
