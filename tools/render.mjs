// node tools/render.mjs                    → out/pilote.mp4 (1080p24)
// node tools/render.mjs --still 1.2 7.5    → planche de contrôle out/planche.jpg
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn, execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, 'out'); fs.mkdirSync(out, { recursive: true });
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const film = opt('film', 'pilote'), FPS = +opt('fps', 24), W = +opt('w', 1920), N = +opt('jobs', 4), still = argv.includes('--still');
const types = { '.js': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1');
await new Promise(r => srv.on('listening', r));
const url = w => `http://127.0.0.1:${srv.address().port}/src/index.html?render&film=/src/${film}.js&w=${w}`;
const open = async w => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage(); p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|favicon|404/.test(m.text())) console.log('[page]', m.text().slice(0, 600)); }); p.on('pageerror', e => console.log('[erreur]', e.stack)); await p.goto(url(w)); await p.waitForFunction('window.ready', null, { timeout: 90000 }); return { b, p }; };
if (still) {
  const ts = argv.filter(a => /^\d+(\.\d+)?$/.test(a)).filter(a => a !== opt('w') && a !== opt('cols')).map(Number), w = +opt('w', 960), cols = +opt('cols', 3), { b, p } = await open(w); const dir = path.join(out, 'stills'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  for (const [i, t] of ts.entries()) fs.writeFileSync(path.join(dir, String(i).padStart(3, '0') + '.jpg'), Buffer.from(await p.evaluate(t => window.film.jpeg(t), t), 'base64'));
  await b.close(); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(dir, '%03d.jpg'), '-vf', `tile=${cols}x${Math.ceil(ts.length / cols)}:padding=4`, '-frames:v', '1', '-q:v', '3', path.join(out, 'planche.jpg')]);
} else {
  const { b, p } = await open(320); const dur = await p.evaluate(f => import(`/src/${f}.js`).then(m => m.DUREE), film); await b.close();
  const total = Math.round(dur * FPS), per = Math.ceil(total / (N * 3)), parts = []; for (let a = 0; a < total; a += per) parts.push([a, Math.min(total, a + per)]); let done = 0; const t0 = Date.now(), todo = parts.map((_, i) => i);
  await Promise.all([...Array(N)].map(async () => { const { b, p } = await open(W); let i; while ((i = todo.shift()) !== undefined) {
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-threads', '1', path.join(out, `part${i}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = parts[i][0]; f < parts[i][1]; f++) { const d = Buffer.from(await p.evaluate(t => window.film.jpeg(t), f / FPS), 'base64'); if (!ff.stdin.write(d)) await new Promise(r => ff.stdin.once('drain', r)); if (++done % 100 === 0) console.log(`${done}/${total} images, ${((Date.now() - t0) / 1000) | 0}s`); }
    ff.stdin.end(); await new Promise((ok, ko) => ff.on('close', c => c ? ko(new Error('ffmpeg ' + c)) : ok())); } await b.close(); }));
  fs.writeFileSync(path.join(out, 'parts.txt'), parts.map((_, i) => `file part${i}.mp4`).join('\n')); const au = path.join(root, 'assets/audio', film + '.wav'), has = fs.existsSync(au);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', path.join(out, 'parts.txt'), ...(has ? ['-i', au, '-c:a', 'aac', '-b:a', '192k', '-shortest'] : []), '-c:v', 'copy', '-movflags', '+faststart', path.join(out, film + '.mp4')]); parts.forEach((_, i) => fs.unlinkSync(path.join(out, `part${i}.mp4`))); fs.unlinkSync(path.join(out, 'parts.txt')); console.log('OK', path.join(out, film + '.mp4'), ((Date.now() - t0) / 1000 | 0) + 's');
}
srv.close();
