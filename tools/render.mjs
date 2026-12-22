// node tools/render.mjs                    → out/pilote.mp4 (1080p24)
// node tools/render.mjs --film sommeil --de 0 --a 60 --sortie extrait [--muet] → une partie seulement
// node tools/render.mjs --still 1.2 7.5    → planche de contrôle out/planche.jpg
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn, execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, 'out'); fs.mkdirSync(out, { recursive: true });
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const film = opt('film', 'pilote'), FPS = +opt('fps', 24), W = +opt('w', 1920), N = +opt('jobs', 4), still = argv.includes('--still');
const types = { '.js': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1');
await new Promise(r => srv.on('listening', r));
const url = w => `http://127.0.0.1:${srv.address().port}/src/index.html?render&film=/src/${film}.js&w=${w}${opt('ch') ? '&ch=' + opt('ch') : ''}`;
const open = async w => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage(); p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|favicon|404/.test(m.text())) console.log('[page]', m.text().slice(0, 600)); }); p.on('pageerror', e => console.log('[erreur]', e.stack)); await p.goto(url(w)); await p.waitForFunction('window.ready', null, { timeout: 90000 }); return { b, p }; };
if (argv.includes('--plans')) { // node tools/render.mjs --plans --film sommeil --ch 01 [--q .3,.8] : planche avec chaque plan du chapitre
  const { b, p } = await open(W === 1920 ? 480 : W), qs = opt('q', '.65').split(',').map(Number), cols = +opt('cols', 6), dir = path.join(out, 'plans' + opt('ch', '')); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  const L = await p.evaluate(() => window.film.shots.map(s => [s.t, s.a])), de = +opt('de', 0), n = +opt('n', 999); let i = 0;
  for (const [j, [t, a]] of L.entries()) { if (j < de || j >= de + n) continue; const fin = L[j + 1]?.[0] ?? t + 3; for (const q of qs) { const T = t + (fin - t) * q, im = await p.evaluate(async ([T, l]) => { await window.film.rend(T); const c = window.film.x; c.setTransform(1, 0, 0, 1, 0, 0); c.font = '700 15px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.lineWidth = 4; c.strokeStyle = '#000'; c.strokeText(l, 6, 17); c.fillStyle = '#fff'; c.fillText(l, 6, 17); return window.film.out.toDataURL('image/jpeg', .9).slice(23); }, [T, `${j} ${a} (${(fin - t).toFixed(1)}s)`]); fs.writeFileSync(path.join(dir, String(i++).padStart(3, '0') + '.jpg'), Buffer.from(im, 'base64')); } }
  await b.close(); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(dir, '%03d.jpg'), '-vf', `tile=${cols}x${Math.ceil(i / cols)}:padding=3`, '-frames:v', '1', '-q:v', '3', path.join(out, `planche${opt('ch', '')}.jpg`)]); console.log(i, 'plans');
} else if (still) {
  const ts = argv.filter(a => /^\d+(\.\d+)?$/.test(a)).filter(a => a !== opt('w') && a !== opt('cols')).map(Number), w = +opt('w', 960), cols = +opt('cols', 3), { b, p } = await open(w); const dir = path.join(out, 'stills'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  for (const [i, t] of ts.entries()) fs.writeFileSync(path.join(dir, String(i).padStart(3, '0') + '.jpg'), Buffer.from(await p.evaluate(t => window.film.jpeg(t), t), 'base64'));
  await b.close(); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(dir, '%03d.jpg'), '-vf', `tile=${cols}x${Math.ceil(ts.length / cols)}:padding=4`, '-frames:v', '1', '-q:v', '3', path.join(out, 'planche.jpg')]);
} else {
  const { b, p } = await open(320); const dur = await p.evaluate(f => import(`/src/${f}.js`).then(m => m.DUREE), film); await b.close();
  const D0 = Math.round(+opt('de', 0) * FPS), D1 = Math.round(+opt('a', dur) * FPS), total = D1 - D0, muet = argv.includes('--muet'), per = Math.ceil(total / (N * 3)), parts = []; for (let a = D0; a < D1; a += per) parts.push([a, Math.min(D1, a + per)]); let done = 0; const t0 = Date.now(), todo = parts.map((_, i) => i);
  await Promise.all([...Array(N)].map(async () => { const { b, p } = await open(W); let i; while ((i = todo.shift()) !== undefined) {
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-threads', '1', path.join(out, `part_${opt('sortie', film)}_${i}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = parts[i][0]; f < parts[i][1]; f++) { const d = Buffer.from(await p.evaluate(t => window.film.jpeg(t), f / FPS), 'base64'); if (!ff.stdin.write(d)) await new Promise(r => ff.stdin.once('drain', r)); if (++done % 100 === 0) console.log(`${done}/${total} images, ${((Date.now() - t0) / 1000) | 0}s`); }
    ff.stdin.end(); await new Promise((ok, ko) => ff.on('close', c => c ? ko(new Error('ffmpeg ' + c)) : ok())); } await b.close(); }));
  fs.writeFileSync(path.join(out, `parts_${opt('sortie', film)}.txt`), parts.map((_, i) => `file part_${opt('sortie', film)}_${i}.mp4`).join('\n')); const au = path.join(root, 'assets/audio', film + '.wav'), has = !muet && fs.existsSync(au), sortie = opt('sortie', film);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', path.join(out, `parts_${opt('sortie', film)}.txt`), ...(has ? ['-ss', String(D0 / FPS), '-i', au, '-c:a', 'aac', '-b:a', '192k', '-shortest'] : []), '-c:v', 'copy', '-movflags', '+faststart', path.join(out, sortie + '.mp4')]); parts.forEach((_, i) => fs.unlinkSync(path.join(out, `part_${opt('sortie', film)}_${i}.mp4`))); fs.unlinkSync(path.join(out, `parts_${opt('sortie', film)}.txt`)); console.log('OK', path.join(out, sortie + '.mp4'), ((Date.now() - t0) / 1000 | 0) + 's');
}
srv.close();
