// node tools/render.mjs still 0.5,3,7.2     -> out/stills/*.jpg + out/sheet.jpg (fast check)
// node tools/render.mjs video 0 15          -> out/frames, then out/film-0-15.mp4 (with out/sound.wav if it exists)
// node tools/render.mjs video all
import http from 'http'; import fs from 'fs'; import os from 'os'; import path from 'path'; import { spawnSync } from 'child_process'; import { createRequire } from 'module';
const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, 'out'), [mode, a, b] = process.argv.slice(2), FPS = 30;
let pw; for (const from of ['/', root + '/']) try { pw = createRequire(from)('playwright'); break; } catch {}
if (!pw) { console.error('Playwright is missing: npm i playwright && npx playwright install chromium'); process.exit(1); }
const T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, path.normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname))); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, '127.0.0.1');
await new Promise(r => srv.once('listening', r));
const errors = new Set();
async function open() { const br = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await br.newPage(); p.on('pageerror', e => errors.add(e.message)); p.on('console', m => m.type() === 'error' && !/favicon/.test(m.location().url) && errors.add(m.text() + ' ' + m.location().url));
  await p.goto(`http://127.0.0.1:${srv.address().port}/engine/film.html`); try { await p.waitForFunction(() => window.ready, null, { timeout: 60000 }); } catch { console.error('The film did not load:\n' + [...errors].join('\n')); process.exit(1); } p.setDefaultTimeout(0); return [br, p]; }
const [br0, p0] = await open(), end = await p0.evaluate(() => window.duration); let list, dir, from = 0, to = end;
if (mode === 'still') { list = a.split(',').map(t => Math.round(t * FPS)); dir = path.join(out, 'stills'); }
else if (mode === 'video') { if (a !== 'all') { from = +a; to = Math.min(+b, end); } list = Array.from({ length: Math.round(to * FPS) - Math.round(from * FPS) }, (_, i) => Math.round(from * FPS) + i); dir = path.join(out, 'frames'); }
else { console.error('usage: still 1,2,3 | video 0 15 | video all'); process.exit(1); }
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const N = Math.max(1, Math.min(os.cpus().length, 4, Math.ceil(list.length / 3))), size = Math.ceil(list.length / N), t0 = Date.now(); let done = 0;
await Promise.all(Array.from({ length: N }, async (_, k) => { const [br, p] = k ? await open() : [br0, p0]; for (let i = k * size; i < Math.min(list.length, (k + 1) * size); i++) { const d = await p.evaluate(n => window.frame(n), list[i]); fs.writeFileSync(path.join(dir, String(i).padStart(5, '0') + '.jpg'), Buffer.from(d, 'base64')); if (++done % 150 === 0) console.log(`${done}/${list.length} frames, ${Math.round((Date.now() - t0) / 1000)} s`); } await br.close(); }));
srv.close(); if (errors.size) console.error('Page errors:\n' + [...errors].join('\n'));
const ff = args => { const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' }); if (r.status) process.exit(1); }, src = path.join(dir, '%05d.jpg');
if (mode === 'still') { const cols = Math.min(6, list.length); ff(['-i', src, '-vf', `scale=300:-1,tile=${cols}x${Math.ceil(list.length / cols)}`, '-frames:v', '1', path.join(out, 'sheet.jpg')]); console.log('out/sheet.jpg'); }
else { const wav = path.join(out, 'sound.wav'), snd = fs.existsSync(wav), f = `out/film-${a === 'all' ? 'full' : `${from}-${to}`}.mp4`; ff(['-framerate', FPS, '-i', src, ...(snd ? ['-ss', from, '-t', to - from, '-i', wav] : []), '-c:v', 'libx264', '-crf', '21', '-pix_fmt', 'yuv420p', ...(snd ? ['-c:a', 'aac', '-b:a', '192k'] : []), '-t', to - from, '-movflags', '+faststart', path.join(root, f)].map(String)); console.log(`${f} (${(to - from).toFixed(1)} s${snd ? '' : ', no sound: run tools/sound.py first'})`); }
