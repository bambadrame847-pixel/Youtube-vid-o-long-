/* node studio/pas.mjs <plans séparés par des virgules> <sortie.json> : instants où un pied touche le sol, pour les bruits de pas */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import puppeteer from 'puppeteer-core';
const racine = path.resolve(import.meta.dirname, '..'), types = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const p = path.join(racine, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(racine) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(p)] ?? 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const nav = await puppeteer.launch({ executablePath: process.env.CHROME, headless: true, protocolTimeout: 600000, args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const pg = await nav.newPage(); await pg.goto(`http://127.0.0.1:${srv.address().port}/studio/index.html?h=90`); await pg.waitForFunction('window.READY', { timeout: 110000 });
const r = await pg.evaluate(L => { const R = {};
  for (const i of L) { const [a, b] = SHOTS[i], P = {}; R[i] = [];
    for (let t = a + .001; t < b - .002; t += 1 / 60) { const { o } = mesure(t); for (const id in o) for (const k of ['pg', 'pd']) if (o[id][k]) (P[id + k] ??= []).push([t, ...o[id][k]]); }
    for (const id in P) { const p = P[id]; let air = 0; for (let n = 1; n < p.length; n++) { const v = Math.hypot(p[n][1] - p[n - 1][1], p[n][3] - p[n - 1][3]) * 60; if (v > .5) air = 1; else if (air && v < .12) { air = 0; R[i].push([+p[n][0].toFixed(3), id]); } } }
    R[i].sort((x, y) => x[0] - y[0]); } return R; }, process.argv[2].split(',').map(Number));
fs.writeFileSync(process.argv[3], JSON.stringify(r)); console.log(JSON.stringify(r)); await nav.close(); srv.close();
