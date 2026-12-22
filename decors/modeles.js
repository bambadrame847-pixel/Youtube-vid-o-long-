// Décors et accessoires.
import { THREE, V, mat, texMat, flat, canvasTex, speckle, mesh, inked, toon, box, rbox, RBox, cyl, ball, panel, bake, rng, INK, lerp } from './base3d.js';
const S = Math.sin, PI = Math.PI;
export const FONT = '"Baloo 2"', HAND = '"Patrick Hand"';
export const text = (x, s, px, py, size, col, f = FONT, w = 800, al = 'center') => { x.font = `${w} ${size}px ${f}`; x.textAlign = al; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(s, px, py); };

/* ---------- lumières / ciel ---------- */
export function lights(sc, o = {}) {
  const h = new THREE.HemisphereLight(o.sky || '#dfeaff', o.ground || '#e0c4ac', o.hemi ?? 2.1); sc.add(h);
  const d = new THREE.DirectionalLight(o.sun || '#fff4e0', o.int ?? 3); d.off = V(...(o.dir || [5, 9, 6])); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -.0004; d.shadow.normalBias = .025; d.shadow.radius = 3;
  d.aim = (x, z, s = 9) => { const c = d.shadow.camera; d.position.copy(d.off).normalize().multiplyScalar(30).add(V(x, 0, z)); d.target.position.set(x, 0, z); d.target.updateMatrixWorld(); if (c.right !== s) { c.left = c.bottom = -s; c.right = c.top = s; c.near = 5; c.far = 70; c.updateProjectionMatrix(); } };
  sc.add(d, d.target); d.aim(0, 0); return { h, d };
}
export function sky(sc, top, mid, low, sunAt) {
  const t = canvasTex(1024, 512, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(.36, mid); g.addColorStop(.5, low); g.addColorStop(1, low); x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (sunAt) { const r = x.createRadialGradient(sunAt[0] * w, sunAt[1] * h, 4, sunAt[0] * w, sunAt[1] * h, 130); r.addColorStop(0, 'rgba(255,250,215,1)'); r.addColorStop(.16, 'rgba(255,240,190,.85)'); r.addColorStop(1, 'rgba(255,215,150,0)'); x.fillStyle = r; x.fillRect(0, 0, w, h); }
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(160, 40, 24), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, toneMapped: false, fog: false })); sc.add(m); return m;
}
/* ---------- textures ---------- */
const T = {};
const tx = (k, f) => T[k] || (T[k] = f());
export const asphalt = () => tx('as', () => texMat(canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#6f7288'; x.fillRect(0, 0, w, h); speckle(x, w, h, 5000, ['#676a80', '#787b91', '#62657a', '#82859a'], 4); x.strokeStyle = '#5b5e74'; x.lineWidth = 2; const r = rng(3); for (let i = 0; i < 4; i++) { let a = r() * w, b = r() * h; x.beginPath(); x.moveTo(a, b); for (let j = 0; j < 7; j++) x.lineTo(a += (r() - .4) * 50, b += (r() - .4) * 40); x.stroke(); } }, [.22])));
export const pavers = (a = '#d9c6b2', b = '#c9b39d') => tx('pv' + a, () => texMat(canvasTex(512, 512, (x, w, h) => { const r = rng(7); for (let j = 0; j < 8; j++) for (let i = -1; i < 5; i++) { x.fillStyle = r() < .5 ? a : b; x.fillRect(i * 128 + (j % 2) * 64, j * 64, 128, 64); x.fillStyle = `rgba(80,50,60,${r() * .09})`; x.fillRect(i * 128 + (j % 2) * 64, j * 64, 128, 64); } x.strokeStyle = 'rgba(100,74,84,.42)'; x.lineWidth = 5; for (let j = 0; j < 8; j++) { x.beginPath(); x.moveTo(0, j * 64); x.lineTo(w, j * 64); x.stroke(); for (let i = -1; i < 5; i++) { x.beginPath(); x.moveTo(i * 128 + (j % 2) * 64, j * 64); x.lineTo(i * 128 + (j % 2) * 64, j * 64 + 64); x.stroke(); } } speckle(x, w, h, 900, ['rgba(255,255,255,.15)', 'rgba(70,40,60,.12)'], 5); }, [.45])));
export const grass = () => tx('gr', () => texMat(canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#79c25a'; x.fillRect(0, 0, w, h); speckle(x, w, h, 7000, ['#6db551', '#86cf64', '#64ab4a', '#93d870'], 6); }, [.3])));
export const plaster = c => tx('pl' + c, () => texMat(canvasTex(256, 256, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); speckle(x, w, h, 300, ['rgba(255,255,255,.09)', 'rgba(120,60,60,.02)'], 9); }, [.4])));
export const tiles = (c, l, rep = 1, n = 8) => tx('ti' + c + rep + n, () => texMat(canvasTex(512, 512, (x, w, h) => { const r = rng(5), k = w / n; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { x.fillStyle = c; x.fillRect(i * k, j * k, k, k); x.fillStyle = r() < .5 ? `rgba(255,255,255,${r() * .16})` : `rgba(30,20,90,${r() * .09})`; x.fillRect(i * k, j * k, k, k); } x.strokeStyle = l; x.lineWidth = 6; for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(i * k, 0); x.lineTo(i * k, h); x.moveTo(0, i * k); x.lineTo(w, i * k); x.stroke(); } }, [rep]), { roughness: .45 }));
export const planks = (a, b, rep = .5) => tx('wd' + a, () => texMat(canvasTex(512, 512, (x, w, h) => { const r = rng(9); for (let j = 0; j < 6; j++) { x.fillStyle = r() < .5 ? a : b; x.fillRect(0, j * h / 6, w, h / 6); for (let i = 0; i < 9; i++) { x.strokeStyle = `rgba(70,30,20,${.05 + r() * .11})`; x.lineWidth = 2 + r() * 3; const y = (j + r()) * h / 6; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w * .3, y + 12 * r(), w * .6, y - 12 * r(), w, y); x.stroke(); } x.fillStyle = 'rgba(60,25,25,.42)'; x.fillRect(0, j * h / 6, w, 4); x.fillRect(r() * w, j * h / 6, 4, h / 6); } }, [rep])));
export const roof = c => tx('rf' + c, () => texMat(canvasTex(512, 512, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); const r = rng(2); for (let j = 0; j < 8; j++) for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(${r() < .5 ? '255,220,180' : '60,10,40'},${r() * .15})`; x.beginPath(); x.ellipse(i * 64 + (j % 2) * 32, j * 64, 32, 62, 0, 0, PI); x.fill(); x.strokeStyle = 'rgba(80,20,40,.42)'; x.lineWidth = 5; x.stroke(); } }, [.55])));

/* ---------- petits objets à contour ---------- */
export function tree(x, z, s, par, c = ['#4fae55', '#5fc061', '#43a04f']) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); par.add(g); cyl(.11, .17, 1.7, mat('#8d5b43'), [0, .85, 0], g, 12);
  [[0, 2.35, 0, .85], [.55, 2.05, .15, .58], [-.58, 2.1, .05, .6], [.1, 2.05, .5, .55], [.05, 2.9, -.05, .56], [-.2, 2.2, -.5, .55]].forEach(([a, b, d, r], i) => ball(r, mat(c[i % 3]), [a, b, d], g)); const k = rng(x * 31 + z * 7 | 0); for (let i = 0; i < 26; i++) { const q = i * 2.4, y = 1 - i / 15, u = Math.sqrt(Math.max(.05, 1 - y * y)); ball(.2 + k() * .16, mat(c[k() * 3 | 0]), [Math.cos(q) * u * .98, 2.36 + y * .92, S(q) * u * .85], g); } return g;
}
export function lamp(x, z, par) { const g = new THREE.Group(); g.position.set(x, 0, z); par.add(g); const m = mat('#2f3b63', { roughness: .5 }); cyl(.05, .07, 3.2, m, [0, 1.6, 0], g, 10); cyl(.13, .15, .3, m, [0, .3, 0], g, 10); ball(.2, mat('#fff3cf', { emissive: '#ffdf9a', emissiveIntensity: .5 }), [0, 3.35, 0], g); cyl(.02, .22, .14, m, [0, 3.56, 0], g, 12); }
export function house(x, z, o, par) {
  const { w = 5, h = 4.4, c = '#ffd9a0', sh = '#3b7dd8', r = '#e2694a', door = '#c0453e', nuit } = o; let nf = Math.abs(x * 3 | 0); const g = new THREE.Group(); g.position.set(x, 0, z); par.add(g);
  box(w, h, 5, plaster(c), [0, h / 2, -2.5], g); box(w + .04, .45, 5.04, mat('#b9a79f'), [0, .22, -2.5], g);
  const rh = 1.6, L = Math.hypot(2.9, rh); for (const s of [-1, 1]) { const p = box(w + .5, .16, L, roof(r), [0, h + rh / 2 - .02, -2.5 + s * 1.38], g); p.rotation.x = s * Math.atan2(rh, 2.9); }
  for (const s of [-1, 1]) { const t = new THREE.Shape([new THREE.Vector2(-2.5, 0), new THREE.Vector2(2.5, 0), new THREE.Vector2(0, 1.38)]), m = mesh(new THREE.ShapeGeometry(t), mat(c), [s * w / 2, h, -2.5], g); m.rotation.y = s * PI / 2; }
  box(.45, 1, .5, mat('#c77a5a'), [w * .28, h + 1.4, -3], g);
  const win = (a, b) => { const q = new THREE.Group(); q.position.set(a, b, 0); g.add(q); box(.92, 1.16, .1, mat('#fff8ec'), [0, 0, .02], q); box(.74, .98, .1, nuit && nf++ % 3 === 0 ? mat('#ffd27a', { emissive: '#ffc25a', emissiveIntensity: 1.6 }) : mat(nuit ? '#24365e' : '#4c79a8', { roughness: .15, metalness: .1 }), [0, 0, .045], q); box(.05, .98, .12, mat('#fff8ec'), [0, 0, .05], q); box(.74, .05, .12, mat('#fff8ec'), [0, .12, .05], q); box(1.06, .09, .24, mat('#fff8ec'), [0, -.62, .08], q);
    for (const s of [-1, 1]) { box(.42, 1.16, .07, mat(sh), [s * .7, 0, .05], q); for (let i = 0; i < 6; i++) box(.32, .035, .09, mat(new THREE.Color(sh).multiplyScalar(.72).getStyle()), [s * .7, -.42 + i * .17, .055], q); } };
  const flowers = a => { box(1, .2, .26, mat('#a9583c'), [a, 2.36, .2], g); const k = rng(a * 9 + 40 | 0); for (let i = 0; i < 9; i++) ball(.075, mat(['#ff5d7e', '#ffb03a', '#ff86c0', '#58b25a'][i % 4]), [a - .42 + i * .105, 2.5 + k() * .08, .2 + k() * .1], g); };
  for (const a of [-w * .28, w * .28]) { win(a, 3.15); flowers(a); } win(-w * .28, 1.4);
  box(1.12, 2.1, .1, mat('#fff8ec'), [w * .24, 1.05, .02], g); box(.92, 1.96, .12, mat(door), [w * .24, .98, .04], g); box(.55, .5, .13, mat('#7fb6dc', { roughness: .2 }), [w * .24, 1.5, .05], g); ball(.05, mat('#ffd35a', { roughness: .3 }), [w * .24 + .34, 1, .13], g); box(1.3, .14, .5, mat('#cfc3bd'), [w * .24, .2, .25], g);
}
export function hedge(x, z, w, par) { rbox(w, .8, .55, .16, mat('#4aa653'), [x, .5, z], par); const r = rng(x * 10 + 77 | 0); for (let i = 0; i < w * 5; i++) ball(.13 + r() * .07, mat(r() < .5 ? '#57b75d' : '#419a4c'), [x - w / 2 + r() * w, .82 + r() * .1, z + (r() - .5) * .4], par); }

/* ---------- autobus ---------- */
export function bus(nom = 'BUS SCOLAIRE') {
  const g = new THREE.Group(), Y = mat('#ffc021', { roughness: .4 }), K = mat('#232552', { roughness: .5 }), W = mat('#8ecbee', { roughness: .12, metalness: .15 });
  const body = new THREE.Group(); g.add(body); const b = inked(RBox(7, 2.15, 2.3, .22), Y, body, false, .02); b.position.y = 1.62; b.receiveShadow = true; const n = inked(RBox(1.2, 1.1, 2.1, .2), Y, body, false, .02); n.position.set(3.95, 1.08, 0);
  for (const s of [-1, 1]) { box(6.6, .09, .04, K, [0, 1.36, s * 1.15], body); box(6.6, .09, .04, K, [0, .98, s * 1.15], body); for (let i = 0; i < 6; i++) { rbox(.86, .74, .06, .03, K, [-2.75 + i * 1.02, 2.06, s * 1.14], body); rbox(.76, .64, .07, .03, W, [-2.75 + i * 1.02, 2.06, s * 1.145], body); } }
  rbox(.08, .85, 1.7, .03, K, [-3.49, 2.05, 0], body); rbox(.09, .74, 1.58, .03, W, [-3.5, 2.05, 0], body);
  const sg = panel(1.5, .3, (x, w, h) => { x.fillStyle = '#232552'; x.fillRect(0, 0, w, h); text(x, nom, w / 2, h * .56, h * .66, '#ffd23e'); }, [-3.52, 2.54, 0], body); sg.rotation.y = -PI / 2;
  const s2 = panel(2.4, .32, (x, w, h) => { x.fillStyle = '#ffc021'; x.fillRect(0, 0, w, h); text(x, nom, w / 2, h * .56, h * .9, '#232552'); }, [0, 1.17, 1.175], body);
  for (const z of [-.95, .95]) { box(.06, .26, .22, mat('#ff4438', { emissive: '#ff2a1c', emissiveIntensity: .6 }), [-3.5, 1.3, z], body); box(.06, .14, .22, mat('#ffa23a', { emissive: '#ff8a1c', emissiveIntensity: .5 }), [-3.5, 1.06, z], body); }
  box(.16, .2, 2.3, K, [-3.52, .68, 0], body); box(.05, .16, .5, mat('#fff'), [-3.53, .88, 0], body); box(.16, .2, 2.2, K, [4.56, .66, 0], body);
  for (const z of [-.75, .75]) ball(.14, mat('#fffbe0', { emissive: '#fff2b0', emissiveIntensity: .7 }), [4.52, 1.1, z], body);
  g.wheels = []; for (const x of [-2.2, 3.1]) for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(x, .45, s * 1.02); g.add(w); const a = cyl(.45, .45, .32, mat('#26264a'), [0, 0, 0], w, 28); a.rotation.x = PI / 2; const c = cyl(.22, .22, .34, mat('#d7dbea', { roughness: .35 }), [0, 0, 0], w, 18); c.rotation.x = PI / 2; for (let i = 0; i < 5; i++) { const q = box(.06, .06, .36, K, [Math.cos(i * 1.257) * .13, S(i * 1.257) * .13, 0], w); q.castShadow = false; } g.wheels.push(w); }
  g.body = body; g.drive = x => { g.position.x = x; g.wheels.forEach(w => w.rotation.z = -x / .45); }; return g;
}
export function car(c, par, x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); par.add(g); const m = mat(c, { roughness: .35 }), K = mat('#26264a'); const a = inked(RBox(3, .62, 1.35, .2), m, g); a.position.y = .6; const b = inked(RBox(1.7, .6, 1.2, .22), m, g); b.position.set(-.1, 1.08, 0); rbox(1.5, .36, 1.23, .05, mat('#9fd0ec', { roughness: .1 }), [-.1, 1.12, 0], g); rbox(1.73, .34, 1.04, .05, mat('#9fd0ec', { roughness: .1 }), [-.1, 1.12, 0], g); for (const u of [-.95, .95]) for (const s of [-1, 1]) { const w = cyl(.3, .3, .2, K, [u, .3, s * .6], g, 22); w.rotation.x = PI / 2; const h = cyl(.15, .15, .22, mat('#d7dbea'), [u, .3, s * .6], g, 14); h.rotation.x = PI / 2; } for (const s of [-1, 1]) { ball(.1, mat('#fff7d0'), [1.47, .66, s * .45], g); box(.05, .14, .24, mat('#ff4438'), [-1.5, .68, s * .45], g); } return g; }
export function pigeon() {
  const g = new THREE.Group(), a = (r, c, p, s) => { const m = inked(new THREE.SphereGeometry(r, 18, 14), toon(c), g, false, .009); m.position.set(...p); if (s) m.scale.set(...s); return m; };
  a(.1, '#9aa4c4', [0, 0, 0], [.85, .85, 1.45]); a(.068, '#7482b0', [0, .1, .12]); a(.05, '#6a63b0', [0, .055, .1], [1.15, .8, 1]); const b = inked(new THREE.ConeGeometry(.018, .06, 8), toon('#ffb03a'), g, false, .006); b.position.set(0, .09, .2); b.rotation.x = PI / 2;
  for (const s of [-1, 1]) { a(.017, '#1d1450', [s * .052, .12, .16]).children[0].visible = false; } a(.07, '#7482b0', [0, 0, -.19], [.9, .22, 1.3]);
  g.w = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .06, .04, 0); g.add(p); const m = inked(new THREE.SphereGeometry(.12, 18, 12), toon('#b7c0dc'), p, false, .009); m.scale.set(1.45, .13, .75); m.position.x = s * .15; const q = inked(new THREE.SphereGeometry(.07, 14, 10), toon('#5d6796'), p, false, .009); q.scale.set(1.2, .14, .9); q.position.set(s * .31, 0, -.02); return p; });
  g.flap = k => { g.w[0].rotation.z = -k; g.w[1].rotation.z = k; }; return g;
}
export function football() { const t = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8413f'; for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { x.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 1.2566 + j; x.lineTo((i + .5 * (j % 2) + .5) * w / 5 + Math.cos(a) * 26, (j + .5) * h / 3 + S(a) * 22); } x.fill(); } }); const m = new THREE.MeshToonMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: .25 }); return inked(new THREE.SphereGeometry(.17, 28, 20), m, null, false, .012); }
export function cone(keep = false) { const g = new THREE.Group(); const c = inked(new THREE.ConeGeometry(.06, .19, 18), toon('#e8a558', keep), g, keep, .01); c.rotation.x = PI; c.position.y = .04; g.scoop = new THREE.Group(); g.add(g.scoop); g.scoop.position.y = .17; const a = inked(new THREE.SphereGeometry(.082, 20, 16), toon('#ff8fb8', keep), g.scoop, keep, .01), b = inked(new THREE.SphereGeometry(.07, 20, 16), toon('#fff0c4', keep), g.scoop, keep, .01); b.position.y = .105; const d = inked(new THREE.SphereGeometry(.026, 12, 10), toon('#ff3b4e', keep), g.scoop, keep, .008); d.position.y = .19; return g; }

/* ---------- décors ---------- */
export function street(dusk = false, nuit = false) {
  const sc = new THREE.Scene(), st = new THREE.Group(); 
  const L = dusk ? lights(sc, { sky: '#cfcaff', ground: '#e8b8a4', hemi: 2, sun: '#ffc890', int: 3, dir: [-9, 4.2, 6] }) : lights(sc, { dir: [6, 9, 7] });
  sky(sc, ...(dusk ? ['#4b3aa8', '#f0739a', '#ffc27a', [.08, .47]] : ['#2f8df0', '#8fd0ff', '#e2f5ff', [.62, .25]])); sc.fog = new THREE.Fog(dusk ? '#f0a08c' : '#d3ecff', 32, 110);
  box(150, .1, 150, grass(), [0, -.12, 0], st); box(130, .1, 6.4, asphalt(), [0, -.05, 0], st);
  for (let x = -60; x < 62; x += 3) box(1.5, .012, .13, mat('#fbf6e6'), [x, .004, 0], st).castShadow = false;
  for (let i = 0; i < 7; i++) box(.5, .012, 2.2 * 0 + .34, mat('#fbf6e6'), [-7.5, .005, -2.5 + i * .83], st).scale.x = 4.4;
  for (const s of [-1, 1]) { box(130, .15, 3, pavers(), [0, .075, s * 4.72], st); box(130, .19, .2, mat('#efe7df'), [0, .085, s * 3.2], st); }
  const pal = [{ c: '#ffd59a', sh: '#3b7dd8' }, { c: '#ffb9a3', sh: '#2f9e8f', r: '#c9553f', door: '#2f6fb0' }, { c: '#fff0d2', sh: '#d6534a', r: '#d9764a', door: '#3b8a5a' }, { c: '#c9e3e8', sh: '#f08a3c', r: '#b9503f', door: '#8a4ab0' }, { c: '#f7c6d6', sh: '#5b63c4', r: '#d9664a', door: '#e08a2a' }];
  for (let i = 0; i < 17; i++) { const h = 4.3 + ((i * 7) % 3) * .35; house(-44 + i * 6, -7, { w: 5.1, h, nuit, ...pal[i % 5] }, st); hedge(-44 + i * 6 + 3, -6.8, .9, st); if (i % 2) house(-44 + i * 6, 14.5, { w: 5.1, h, nuit, ...pal[(i + 2) % 5] }, st); }
  for (let x = -40; x < 60; x += 8.2) { tree(x + 5.2, -5.7, .95 + (x % 3) * .05, st); lamp(x + 2.6 - .1, -3.55, st); if (x < -9 || x > 11) tree(x, 5.7, 1, st); }
  car('#4aa3e0', st, -10.5, -2.35).rotation.y = PI; car('#ef6a5a', st, 15.5, -2.35).rotation.y = PI;
  // abribus
  const m = mat('#2f6fd0', { roughness: .4 }); for (const x of [5.2, 7.6]) cyl(.05, .05, 2.3, m, [x, 1.3, -4.6], st, 10); rbox(2.9, .12, 1.4, .05, m, [6.4, 2.5, -4.3], st); box(2.4, .08, .4, mat('#c98a52'), [6.4, .62, -4.55], st); box(2.4, 1.5, .04, mat('#bfe3f5', { transparent: true, opacity: .35 }), [6.4, 1.5, -4.75], st).castShadow = false;
  cyl(.035, .035, 2.5, m, [4.5, 1.4, -3.7], st, 10); panel(.6, .6, (x, w) => { x.fillStyle = '#2f6fd0'; x.fillRect(0, 0, w, w); x.lineWidth = 8; x.strokeStyle = '#fff'; x.strokeRect(9, 9, w - 18, w - 18); text(x, 'BUS', w / 2, w * .55, w * .42, '#fff'); }, [4.5, 2.6, -3.66], st);
  // poubelle, bouche
  cyl(.24, .2, .75, mat('#3d9b6a'), [-1.5, .52, -5.6], st); cyl(.27, .27, .08, mat('#2c7a52'), [-1.5, .93, -5.6], st);
  for (const [x, z, r] of [[-60, -90, 30], [-15, -105, 38], [38, -95, 33], [80, -80, 30], [110, 0, 34], [-110, 5, 34]]) ball(r, mat(dusk ? '#8a6aa8' : '#86c985'), [x, -r * .5, z], st).castShadow = false;
  bake(st); sc.add(st);
  sc.clouds = new THREE.Group(); sc.add(sc.clouds); const cm = new THREE.MeshBasicMaterial({ color: dusk ? '#ffb7a8' : '#ffffff', fog: false, toneMapped: false }), r = rng(12); for (let i = 0; i < 11; i++) { const g = new THREE.Group(), a = r() * 6.28; g.position.set(Math.cos(a) * 105, 25 + r() * 22, S(a) * 105); g.lookAt(0, 20, 0); sc.clouds.add(g); for (let j = 0; j < 5; j++) { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), cm); b.scale.set(4.5 + r() * 3, 2 + r() * 1.7 - Math.abs(j - 2) * .5, 1); b.position.set((j - 2) * 4.2, r() * .8, 0); g.add(b); } }
  sc.L = L; return sc;
}
export const windowBox = (g, x, y, z, w, h, ry, nuit) => { const q = new THREE.Group(); q.position.set(x, y, z); q.rotation.y = ry; g.add(q); panel(w, h, (c, W, H) => { const k = c.createLinearGradient(0, 0, 0, H); k.addColorStop(0, nuit ? '#141c50' : '#58b4ff'); k.addColorStop(.7, nuit ? '#3a4a9a' : '#d8f2ff'); c.fillStyle = k; c.fillRect(0, 0, W, H); if (nuit) return; c.fillStyle = '#fff'; for (const [a, b, r] of [[.2, .25, .07], [.28, .22, .09], [.37, .26, .07]]) { c.beginPath(); c.arc(a * W, b * H, r * W, 0, 7); c.fill(); } c.fillStyle = '#7ccb68'; c.beginPath(); c.ellipse(W * .3, H * 1.1, W * .6, H * .4, 0, 0, 7); c.fill(); c.fillStyle = '#5fb257'; c.beginPath(); c.ellipse(W * .85, H * 1.1, W * .5, H * .45, 0, 0, 7); c.fill(); }, [0, 0, .01], q, false, 160); const m = mat('#fff8ec'); for (const s of [-1, 1]) { box(.1, h + .2, .12, m, [s * (w / 2 + .03), 0, .04], q); box(w + .2, .1, .12, m, [0, s * (h / 2 + .03), .04], q); } box(.06, h, .08, m, [0, 0, .04], q); box(w, .06, .08, m, [0, 0, .04], q); box(w + .4, .07, .3, m, [0, -h / 2 - .08, .1], q); return q; };

export function bedroom() {
  const sc = new THREE.Scene(), st = new THREE.Group(); sc.background = new THREE.Color('#3a4a8a'); const L = lights(sc, { sky: '#e4e2ff', ground: '#d6a682', hemi: 2.1, sun: '#ffdca0', int: 2.6, dir: [6, 7, 7] });
  box(9, .1, 7, planks('#c98d5c', '#bd7f50'), [0, -.05, 0], st); const wall = tx('wp', () => texMat(canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#5f8fe0'; x.fillRect(0, 0, w, h); x.fillStyle = '#6b9aea'; for (let i = 0; i < 4; i++) x.fillRect(i * 64, 0, 32, h); }, [.8]))); box(9, 4, .1, wall, [0, 2, -2], st).castShadow = false; box(.1, 4, 7, wall, [-3.6, 2, 0], st).castShadow = false; box(9, .2, .05, mat('#fff8ec'), [0, .1, -1.93], st);
  windowBox(st, 1.55, 1.95, -1.93, 1.5, 1.35, 0); for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(1.55 + s * .98, 1.9, -1.8); st.add(g); for (let i = 0; i < 4; i++) cyl(.075, .09, 1.95, mat('#ffcf4d'), [(i - 1.5) * .12, 0, 0], g, 10); } cyl(.03, .03, 2.7, mat('#8d5b43'), [1.55, 2.92, -1.8], st).rotation.z = PI / 2;
  // lit : tête côté -x
  box(3, .34, 1.5, mat('#a8653f'), [-.7, .25, -1.05], st); rbox(.14, 1.25, 1.6, .06, mat('#a8653f'), [-2.25, .65, -1.05], st); rbox(.14, .75, 1.6, .06, mat('#a8653f'), [.86, .42, -1.05], st); rbox(2.95, .26, 1.42, .1, mat('#fff8ec'), [-.7, .52, -1.05], st);
  const pil = inked(RBox(.62, .26, 1.05, .12), toon('#ffffff'), st); pil.position.set(-1.78, .73, -1.05); pil.rotation.z = .16;
  // chevet
  rbox(.62, .62, .6, .04, mat('#c98a52'), [-1.95, .31, .22], st); box(.5, .2, .02, mat('#a8653f'), [-1.95, .42, .53], st); ball(.03, mat('#ffd35a'), [-1.95, .42, .56], st);
  // étagère, affiches
  box(1.5, .06, .3, mat('#c98a52'), [-1.2, 2.45, -1.8], st); const bk = ['#e8504a', '#3fa58a', '#ffc13d', '#7a5bd0', '#ff8f4a', '#3b7dd8']; let bx = -1.85; bk.forEach((c, i) => { const w = .08 + (i % 3) * .025; box(w, .34 + (i % 2) * .07, .22, mat(c), [bx += w + .012, 2.67, -1.8], st); }); ball(.15, mat('#e8504a'), [-.75, 2.63, -1.78], st);
  panel(.85, 1.1, (x, w, h) => { x.fillStyle = '#2a2350'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffc13d'; x.beginPath(); x.arc(w / 2, h * .42, w * .3, 0, 7); x.fill(); x.strokeStyle = '#ff6a4a'; x.lineWidth = 9; x.beginPath(); x.ellipse(w / 2, h * .42, w * .44, w * .11, -.35, 0, 7); x.stroke(); text(x, 'COSMOS', w / 2, h * .85, w * .19, '#fff'); }, [-.05, 1.75, -1.94], st);
  const rug = cyl(1.1, 1.1, .02, mat('#ff8a5c'), [.6, .012, .9], st, 40); rug.receiveShadow = true; cyl(.8, .8, .022, mat('#ffd9a8'), [.6, .014, .9], st, 40);
  bake(st); sc.add(st);
  // couverture animée
  sc.blanket = new THREE.Group(); sc.add(sc.blanket); const b = inked(RBox(2.05, .4, 1.5, .17), toon('#ff6b5e'), sc.blanket); b.position.set(-.12, .74, -1.05); const f = inked(RBox(.3, .42, 1.52, .15), toon('#fff0da'), sc.blanket); f.position.set(-1.1, .75, -1.05); for (let i = 0; i < 3; i++) { const q = rbox(.14, .012, 1.3, .005, mat('#ffd35a'), [-.55 + i * .5, .942, -1.05], sc.blanket); }
  sc.clock = clock(); sc.clock.position.set(-1.95, .62, .27); sc.add(sc.clock); sc.L = L; return sc;
}
export function clock() {
  const g = new THREE.Group(), a = (geo, c, p) => { const m = inked(geo, toon(c), g, false, .009); m.position.set(...p); return m; };
  a(RBox(.42, .2, .16, .05), '#2a2350', [0, .13, 0]); for (const s of [-1, 1]) { a(new THREE.SphereGeometry(.055, 18, 14, 0, 7, 0, PI / 2), '#ffc13d', [s * .11, .25, 0]); a(new THREE.SphereGeometry(.028, 12, 10), '#ffc13d', [s * .14, .015, .02]); } a(new THREE.CylinderGeometry(.012, .012, .07, 8), '#ffc13d', [0, .27, 0]);
  const c = document.createElement('canvas'); c.width = 512; c.height = 220; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(.345, .148), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); m.position.set(0, .13, .0815); g.add(m);
  const x = c.getContext('2d'), D = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abfgcd' }; const segs = { a: [0, 0, 1, 0], b: [1, 0, 1, 1], c: [1, 1, 1, 2], d: [0, 2, 1, 2], e: [0, 1, 0, 2], f: [0, 0, 0, 1], g: [0, 1, 1, 1] };
  g.show = (s, col = '#ff5a4a') => { if (g.s === s + col) return; g.s = s + col; x.fillStyle = '#170f38'; x.fillRect(0, 0, 512, 220); let px = 52; for (const ch of s) { if (ch === ':' || ch === ' ') { if (ch === ':') { x.fillStyle = col; for (const y of [82, 140]) { x.beginPath(); x.arc(px - 2, y, 10, 0, 7); x.fill(); } } px += 38; continue; } for (const k in segs) { const [a1, b1, a2, b2] = segs[k], on = D[ch].includes(k); x.strokeStyle = on ? col : 'rgba(255,90,74,.09)'; x.lineCap = 'round'; x.lineWidth = 17; const f = (b1 === b2) ? [12, 0] : [0, 12]; x.beginPath(); x.moveTo(px + a1 * 62 + f[0], 42 + b1 * 68 + f[1]); x.lineTo(px + a2 * 62 - f[0], 42 + b2 * 68 - f[1]); x.stroke(); } px += 102; } t.needsUpdate = true; }; g.show('07:59'); return g;
}
export function classroom(fond = false, tx1 = 'INTERRO', tx2 = 'SURPRISE !', nuit = false) {
  const sc = new THREE.Scene(), st = new THREE.Group(); sc.background = new THREE.Color('#e8d8b8'); const L = lights(sc, { sky: '#fff6e6', ground: '#d9a47a', hemi: 2.1, sun: '#ffe6b0', int: 2.5, dir: [-6, 7, 6] });
  box(12, .1, 10, planks('#d9a066', '#cf945a'), [0, -.05, 0], st); const w = plaster('#ffe2a6'); box(12, 4, .1, w, [0, 2, -4], st).castShadow = false; box(.1, 4, 10, w, [-5, 2, 0], st).castShadow = false; box(.1, 4, 10, w, [5, 2, 0], st).castShadow = false; box(12, 1, .06, mat('#6bb3a0'), [0, .5, -3.93], st);
  for (const z of [-2.2, .4, 3]) windowBox(st, -4.93, 2, z, 1.8, 1.7, PI / 2, nuit);
  if (!fond) {
  box(4.6, 1.75, .08, mat('#c98a52'), [0, 1.95, -3.92], st); panel(4.4, 1.55, (x, W, H) => { x.fillStyle = '#2f7a5c'; x.fillRect(0, 0, W, H); speckle(x, W, H, 260, ['rgba(255,255,255,.05)'], 60); text(x, tx1, W / 2, H * .3, H * .34, '#fff', HAND, 400); text(x, tx2, W / 2, H * .66, H * .34, '#ffe27a', HAND, 400); x.strokeStyle = '#ff9db0'; x.lineWidth = 7; x.beginPath(); x.moveTo(W * .3, H * .86); x.quadraticCurveTo(W * .5, H * .8, W * .7, H * .87); x.stroke(); }, [0, 1.95, -3.87], st); box(4.4, .05, .14, mat('#a8653f'), [0, 1.1, -3.85], st);
  } else {
    box(5.2, .12, .1, mat('#a8653f'), [-1.2, 1.75, -3.88], st); const cs = ['#e8504a', '#3b7dd8', '#ffc13d', '#3fa58a', '#c77dff', '#ff8f4a']; cs.forEach((c, i) => { const x = -3.4 + i * .88; ball(.035, mat('#ffd35a'), [x, 1.72, -3.8], st); if (i % 3 !== 1) { rbox(.46, .78, .2, .09, mat(c), [x, 1.3, -3.78], st); rbox(.3, .24, .1, .04, mat(new THREE.Color(c).multiplyScalar(.75).getStyle()), [x, 1.12, -3.66], st); } });
    box(1.9, 1.7, .4, mat('#d79a5f'), [3.4, .85, -3.7], st); for (let r = 0; r < 3; r++) { box(1.76, .46, .3, mat('#8d5b43'), [3.4, .34 + r * .54, -3.64], st); let x = 2.62; const q = rng(r + 5); while (x < 4.1) { const w = .06 + q() * .07; box(w, .28 + q() * .13, .24, mat(['#e8504a', '#3fa58a', '#ffc13d', '#7a5bd0', '#ff8f4a', '#3b7dd8', '#fff0da'][q() * 7 | 0]), [x + w / 2, .3 + r * .54, -3.56], st); x += w + .008; } }
    ball(.24, mat('#4aa3e0'), [3.0, 2.0, -3.7], st); cyl(.03, .1, .1, mat('#a8653f'), [3.0, 1.75, -3.7], st);
    panel(1.5, 1.05, (x, W, H) => { x.fillStyle = '#bfe6ff'; x.fillRect(0, 0, W, H); x.fillStyle = '#7ccb68'; const k = rng(8); for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(k() * W, H * (.2 + k() * .6), 20 + k() * 50, 14 + k() * 34, k() * 3, 0, 7); x.fill(); } x.strokeStyle = '#a8653f'; x.lineWidth = 14; x.strokeRect(0, 0, W, H); }, [-1.6, 2.75, -3.9], st);
  }
  [['#ff7f6a', 'x² + y²'], ['#5b8fe0', 'H₂O'], ['#ffc13d', 'ABC']].forEach(([c, t], i) => { const p = panel(.8, 1, (x, W, H) => { x.fillStyle = c; x.fillRect(0, 0, W, H); x.fillStyle = '#fff8ec'; x.fillRect(W * .08, H * .07, W * .84, H * .6); text(x, t, W / 2, H * .38, W * .24, INK); x.fillStyle = 'rgba(255,255,255,.7)'; for (const k of [.76, .85]) x.fillRect(W * .15, H * k, W * .7, H * .035); }, [4.93, 2.1, -2.6 + i * 1.7], st); p.rotation.y = -PI / 2; });
  const wd = mat('#e0a869'), mt = mat('#4a5a9a', { roughness: .4 }); sc.seats = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = -2.55 + c * 1.7, z = 1.9 - r * 1.75; sc.seats.push([x, z]); rbox(1.05, .06, .62, .025, wd, [x, .7, z + .52], st); for (const a of [-.45, .45]) for (const b of [.27, .77]) cyl(.022, .022, .68, mt, [x + a, .34, z + b], st, 8); rbox(.46, .05, .44, .02, wd, [x, .37, z - .02], st); rbox(.46, .32, .05, .02, wd, [x, .74, z - .26], st); for (const a of [-.2, .2]) { cyl(.018, .018, .86, mt, [x + a, .44, z - .25], st, 8); cyl(.018, .018, .37, mt, [x + a, .18, z + .17], st, 8); }
    const p = panel(.3, .4, (q, W, H) => { q.fillStyle = '#fff'; q.fillRect(0, 0, W, H); q.strokeStyle = '#9ab'; q.lineWidth = 2; for (let i = 0; i < 9; i++) { q.beginPath(); q.moveTo(8, 14 + i * 10); q.lineTo(W - 8 - (i * 17) % 24, 14 + i * 10); q.stroke(); } }, [x - .1, .735, z + .5], st); p.rotation.x = -PI / 2; p.rotation.z = PI; const pn = cyl(.012, .012, .2, mat('#3b7dd8'), [x + .22, .742, z + .5], st, 8); pn.rotation.set(PI / 2, 0, .5); }
  rbox(1.7, .07, .75, .03, mat('#b06f42'), [3, .8, -2.9], st); box(1.6, .75, .06, mat('#b06f42'), [3, .4, -2.6], st); ball(.08, mat('#ff4b4b'), [3.5, .92, -2.85], st);
  bake(st); sc.add(st); sc.L = L; return sc;
}
export function bathroom() {
  const sc = new THREE.Scene(), st = new THREE.Group(); sc.background = new THREE.Color('#8fd6cf'); const L = lights(sc, { sky: '#f0fbff', ground: '#cfa88a', hemi: 2.1, sun: '#ffe9c0', int: 2.3, dir: [-5, 7, 7] });
  // mur au miroir (z=0) percé : le "reflet" est un double derrière le mur
  const A = tiles('#63c3b4', '#e6fbf5', 1, 5), B = tiles('#7fd0c4', '#eafcf7', 1, 5), W = mat('#fffaf0', { roughness: .3 });
  box(8, 1.05, .1, A, [0, .525, 0], st); box(8, 1.6, .1, A, [0, 3.0, 0], st); box(3.35, 1.15, .1, A, [-2.45, 1.625, 0], st); box(3.35, 1.15, .1, A, [2.45, 1.625, 0], st);
  const fr = mat('#ffc75a', { roughness: .4 }); for (const s of [-1, 1]) { rbox(.1, 1.36, .16, .03, fr, [s * .8, 1.63, .03], st); rbox(1.56, .112, .15, .03, fr, [0, 1.63 + s * .63, .03], st); }
  box(9, 4, .1, B, [0, 2, -2.9], st); box(9, 4, .1, B, [0, 2, 2.9], st); box(.1, 4, 8, B, [-3.2, 2, 0], st).castShadow = false; box(9, .1, 8, tiles('#f4e3cf', '#d9bfa6', 1, 4), [0, -.05, 0], st);
  for (const z of [-2.8, 2.8]) { const f = z < 0 ? 1 : -1; rbox(.9, .06, .06, .02, fr, [.95, 1.75, z + f * .1], st); rbox(.7, .85, .07, .03, mat('#ff8a5c'), [.95, 1.35, z + f * .1], st); box(.7, .08, .075, mat('#fff0da'), [.95, 1.08, z + f * .1], st); rbox(.8, .5, .22, .03, mat('#d79a5f'), [-1.35, 2.1, z + f * .1], st); for (let i = 0; i < 4; i++) cyl(.05, .05, .2 + (i % 2) * .06, mat(['#ff6b8a', '#fff', '#5b8fe0', '#ffc13d'][i]), [-1.62 + i * .17, 2.46, z + f * .12], st, 12); }
  st.traverse(o => { if (o.isMesh && (o.material === A || o.material === B)) o.castShadow = false; }); rbox(1.7, .1, .62, .04, W, [0, .82, .33], st); rbox(1.6, .7, .5, .04, mat('#d79a5f'), [0, .42, .3], st); const s = cyl(.3, .22, .14, W, [0, .9, .34], st, 30); cyl(.03, .03, .22, mat('#cfd6e6', { roughness: .2, metalness: .5 }), [0, .97, .1], st); const tp = cyl(.025, .025, .2, mat('#cfd6e6', { roughness: .2, metalness: .5 }), [0, 1.07, .18], st); tp.rotation.x = PI / 2; cyl(.055, .05, .14, mat('#ff6b8a'), [.52, .94, .3], st);
  bake(st); sc.add(st); sc.L = L; return sc;
}
