/* node episodes/01-steal-talent/miniature.mjs <sortie.jpg> : compose la miniature 3 (scène posée, rayons, halo blanc, titre) en 1920 × 1080 */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import puppeteer from 'puppeteer-core';
const racine = path.resolve(import.meta.dirname, '../..'), types = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const p = path.join(racine, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(racine) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(p)] ?? 'application/octet-stream' }); fs.createReadStream(p).pipe(r); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const nav = await puppeteer.launch({ executablePath: process.env.CHROME, headless: true, protocolTimeout: 600000, args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const pg = await nav.newPage(); pg.on('pageerror', e => console.log('ERREUR', e.message)); await pg.goto(`http://127.0.0.1:${srv.address().port}/studio/index.html?h=1080&mini=1`); await pg.waitForFunction('window.READY', { timeout: 110000 });
const url = await pg.evaluate(async T => {
  const W = 1920, H = 1080, toile = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
  const charge = u => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = u; });
  const scene = await charge(grab(T, .99)), ids = [1, 2, 3].map(k => numeros(k * 3 + T)), full = numeros(T);
  const masque = f => { const [c, x] = toile(), d = x.createImageData(W, H); for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) { const a = ((H - 1 - y) * W + i) * 4; if (f(a)) { const b = (y * W + i) * 4; d.data[b] = d.data[b + 1] = d.data[b + 2] = d.data[b + 3] = 255; } } x.putImageData(d, 0, 0); return c; };
  const df = (A, B, a) => A[a] !== B[a] || A[a + 1] !== B[a + 1];
  /* le pigeon et la boîte bougent avec le temps : hors du masque du héros */
  const zone = a => { const p = a / 4, i = p % W, y = H - 1 - (p - i) / W; return i < (y > 485 && y < 545 ? 912 : y > 480 && y < 640 ? 929 : 938) || (i < 1078 && y > 735 && !(i > 1036 && y > 893)); };
  const mh = masque(a => zone(a) && df(ids[0], ids[1], a) && !df(full, ids[0], a)), mt = masque(a => full[a] + full[a + 1] > 0);
  const decoupe = m => { const [c, x] = toile(); for (let k = 0; k < 12; k++) x.drawImage(m, Math.cos(k * .524) * 3, Math.sin(k * .524) * 3); x.globalCompositeOperation = 'source-in'; x.filter = 'saturate(1.3) contrast(1.08)'; x.drawImage(scene, 0, 0, W, H); return c; };
  const [c, x] = toile(); x.filter = 'saturate(1.45) contrast(1.1) brightness(.74)'; x.drawImage(scene, 0, 0, W, H); x.filter = 'none';
  /* rayons partant du gant */
  const [gx, gy] = window.GANT ?? [1010, 760]; x.save(); x.translate(gx, gy); x.globalCompositeOperation = 'soft-light'; for (let k = 0; k < 18; k++) { x.fillStyle = k % 2 ? 'rgba(255,214,60,.95)' : 'rgba(150,60,0,.35)'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 2400, k * Math.PI / 9, (k + 1) * Math.PI / 9); x.fill(); } x.globalCompositeOperation = 'source-over'; const g = x.createRadialGradient(0, 0, 0, 0, 0, 420); g.addColorStop(0, 'rgba(255,240,150,.95)'); g.addColorStop(.4, 'rgba(255,205,50,.45)'); g.addColorStop(1, 'rgba(255,205,50,0)'); x.fillStyle = g; x.fillRect(-500, -500, 1000, 1000); x.restore();
  x.drawImage(decoupe(mt), 0, 0);
  /* halo blanc du héros */
  for (let k = 0; k < 48; k++) x.drawImage(mh, Math.cos(k * Math.PI / 24) * 17, Math.sin(k * Math.PI / 24) * 17); x.drawImage(decoupe(mh), 0, 0);
  /* gouttes et traits d'impact autour de Nana */
  const [nx, ny, nr] = window.NANA ?? [1480, 560, 250]; for (let k = 0; k < 7; k++) { const a = -2.5 + k * .36, r = nr + 40 + (k % 2) * 30; x.save(); x.translate(nx + Math.cos(a) * r, ny + Math.sin(a) * r); x.rotate(a + Math.PI / 2); if (k % 2) { x.fillStyle = '#7fd4ff'; x.strokeStyle = '#1d0f45'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, -38); x.bezierCurveTo(26, -2, 22, 24, 0, 24); x.bezierCurveTo(-22, 24, -26, -2, 0, -38); x.fill(); x.stroke(); } else { x.strokeStyle = '#1d0f45'; x.lineWidth = 24; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 20); x.lineTo(0, -40); x.stroke(); x.strokeStyle = '#ffe23a'; x.lineWidth = 11; x.stroke(); } x.restore(); }
  /* titre penché */
  const mots = [["DON'T", '#ffe21f'], ['TOUCH IT!', '#ffffff']]; x.font = '800 236px Baloo'; const l = mots.map(m => x.measureText(m[0]).width), tot = l[0] + l[1] + 60; const e = Math.min(.84, 1780 / tot); x.save(); x.translate(W / 2 - tot * e / 2 + 25, 180); x.transform(e, -.035, -.16 * e, e, 0, 0); x.lineJoin = 'round'; let o = 0; mots.forEach((m, i) => { m.x = o; o += l[i] + 60; });
  for (const [ep, coul, dy] of [[62, '#0d0626', 12], [48, '#0d0626', 0]]) { x.lineWidth = ep; x.strokeStyle = coul; mots.forEach(m => x.strokeText(m[0], m.x, dy)); } mots.forEach(m => { x.fillStyle = m[1]; x.fillText(m[0], m.x, 0); }); x.restore();
  return c.toDataURL('image/jpeg', .93); }, 0.24);
fs.writeFileSync(process.argv[2], Buffer.from(url.split(',')[1], 'base64')); await nav.close(); srv.close();
