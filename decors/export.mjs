// Exporte les décors modélisés (modeles.js) en GLB pour Blender : node decors/export.mjs [nom ...]
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'); const root = path.resolve(import.meta.dirname, '..'), out = path.join(root, 'out/glb'); fs.mkdirSync(out, { recursive: true });
const T = { '.js': 'text/javascript', '.html': 'text/html', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0]); if (!f.startsWith(root + path.sep) || !fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f)); }).listen(0, '127.0.0.1'); await new Promise(r => srv.on('listening', r));
const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log(e.stack)); await p.goto(`http://127.0.0.1:${srv.address().port}/decors/export.html`); await p.waitForFunction('window.ready');
const choix = process.argv.slice(2); for (const n of choix.length ? choix : await p.evaluate('window.noms')) { fs.writeFileSync(path.join(out, n + '.glb'), Buffer.from(await p.evaluate(n => window.glb(n), n), 'base64')); console.log(n, fs.statSync(path.join(out, n + '.glb')).size >> 10, 'Ko'); }
await b.close(); srv.close();
