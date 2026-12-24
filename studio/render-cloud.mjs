/* node studio/render.mjs plans <dossier> [i0-i1]         une image au milieu de chaque plan
   node studio/render.mjs suite <dossier> <t0> <n>        n images consécutives à partir de t0
   node studio/render.mjs trait <i0> <i1>                 traits qui clignotent
   node studio/render.mjs part   <i> <n> <sortie.mp4>     morceau i sur n
   La page doit fournir : window.READY, window.DUR, window.SHOTS = [[début, fin], ...],
   window.grab(t) -> image JPEG en dataURL (qualité .97), window.encreBrute(t) -> traits.
   Variables : HAUTEUR (1440), FPS (60), CHROME, FFMPEG */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { spawn } from 'node:child_process'; import puppeteer from 'puppeteer-core';
const racine = path.resolve(import.meta.dirname, '..'), env = process.env;
const [mode, a, b, c] = process.argv.slice(2), FPS = +(env.FPS ?? 60);
const chrome = [env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));
const angle = { win32: 'd3d11', darwin: 'metal' }[process.platform] ?? 'swiftshader';
const types = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((q, r) => {
  if (q.url === '/favicon.ico') { r.writeHead(204); return r.end(); }
  const p = path.join(racine, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(racine) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(p)] ?? 'application/octet-stream' });
  fs.createReadStream(p).pipe(r);
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const nav = await puppeteer.launch({ executablePath: chrome, headless: true,
  protocolTimeout: 300000, args: ['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=' + angle, '--ignore-gpu-blocklist',
    '--enable-gpu', '--force_high_performance_gpu'] });
let fin = 0;
try {
  const pg = await nav.newPage(); pg.on('pageerror', e => console.log('ERREUR', e.message));
  pg.on('console', m => { if (['error', 'warn'].includes(m.type())) console.log(m.text().slice(0, 400)); });
  const h = env.HAUTEUR ?? (mode === 'trait' ? 720 : 1440);
  await pg.goto(`http://127.0.0.1:${srv.address().port}/studio/index.html?h=${h}`);
  await pg.waitForFunction('window.READY', { timeout: 110000 });
  const image = async t => Buffer.from(
    (await pg.evaluate(t => window.grab(t), t)).split(',')[1], 'base64');
  const S = await pg.evaluate('window.SHOTS');
  if (mode === 'plans') {
    fs.mkdirSync(a, { recursive: true }); const [i0, i1] = (b ?? '0-9999').split('-').map(Number);
    for (let i = i0; i <= Math.min(i1, S.length - 1); i++) try {
      const f = path.join(a, String(i).padStart(3, '0') + '.jpg');
      fs.writeFileSync(f, await image(S[i][0] + (S[i][1] - S[i][0]) * .6));
    } catch (e) { console.log('PLAN', i, e.message.split('\n')[0]); fin = 1; }
  } else if (mode === 'suite') {
    fs.mkdirSync(a, { recursive: true });
    for (let i = 0; i < +c; i++) fs.writeFileSync(
      path.join(a, String(i).padStart(3, '0') + '.jpg'), await image(+b + i / FPS));
  } else if (mode === 'trait') {
    /* pixels de trait qui s'allument ou s'éteignent une seule image */
    const r = await pg.evaluate((i0, i1, F) => {
      const o = []; for (let i = i0; i < Math.min(i1, SHOTS.length); i++) {
        const t = SHOTS[i][0] + (SHOTS[i][1] - SHOTS[i][0]) * .35, M = []; let W, n = 0;
        for (let f = 0; f < 5; f++) { const e = window.encreBrute(t + f / F); W = e.w; M.push(e.m); }
        for (let f = 1; f < 4; f++) for (let p = 4 * W; p < M[0].length - 4 * W; p += 2) {
          const x = M[f - 1], y = M[f], z = M[f + 1]; if (y[p] === x[p] || x[p] !== z[p]) continue;
          let s = 0; for (const d of [-3, 3, -3 * W, 3 * W])
            if (y[p + d] === y[p] && x[p + d] === x[p] && z[p + d] === z[p]) s++;
          if (s >= 3) n++; }
        if (n > 25) o.push([i, n]); } return o; }, +a, +b, FPS);
    console.log('plans à regarder [numéro, pixels] :', JSON.stringify(r));
  } else if (mode === 'part') {
    const carte = await pg.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), e = g?.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : '?'; });
    if (/swiftshader|llvmpipe|basic render/i.test(carte)) console.log('CARTE LENTE : la carte graphique n\'est pas utilisée (' + carte + '). Le calcul sera très long.');
    const N = Math.round(await pg.evaluate('window.DUR') * FPS);
    const f0 = Math.floor(N * a / b), f1 = Math.floor(N * (+a + 1) / b);
    const ff = spawn(env.FFMPEG ?? 'ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe',
      '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'fast',
      '-crf', '17', '-vf', 'scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:' +
      'out_range=tv,format=yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709',
      '-colorspace', 'bt709', '-color_range', 'tv', c], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = f0; f < f1; f++) {
      if ((f - f0) % 60 === 0) fs.writeFileSync(c + '.txt', `${f - f0}/${f1 - f0}`);
      if (!ff.stdin.write(await image(f / FPS))) await new Promise(r => ff.stdin.once('drain', r));
    }
    ff.stdin.end(); fin = await new Promise(r => ff.on('close', r));
    console.log('morceau', a, f1 - f0, 'images, code', fin);
  }
} catch (e) { console.log('ECHEC', e.message); fin = 1; }
await nav.close(); srv.close(); process.exit(fin);
