import { town, room, Actor, Stage, mat, THREE } from './monde.js';
import { handAt } from './perso.js';
import { MOTS, GROUPES, FORTS } from './mots.js';
const W = 1080, H = 1920, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const E = (t, a, b) => { const x = cl((t - a) / (b - a)); return x * x * (3 - 2 * x); };          // douce
const O = (t, a, b) => { const x = cl((t - a) / (b - a)); return 1 - (1 - x) ** 3; };             // sortie rapide
const back = (t, a, b) => { const x = cl((t - a) / (b - a)) - 1; return 1 + 2.7 * x ** 3 + 1.7 * x ** 2; };
const L = (a, b, k) => a + (b - a) * k, L2 = (a, b, k) => [L(a[0], b[0], k), L(a[1], b[1], k)];
const mix = (p, q, k) => { const o = { ...(k < .5 ? p : q) }; for (const n of new Set([...Object.keys(p), ...Object.keys(q)])) { const a = p[n], b = q[n]; if (Array.isArray(a) && Array.isArray(b)) o[n] = L2(a, b, k); else if (typeof a === 'number' && typeof b === 'number') o[n] = L(a, b, k); } return o; };
const cam = f => new THREE.PerspectiveCamera(f, W / H, .1, 80), look = (c, x, y, z, a, b, d) => { c.position.set(x, y, z); c.lookAt(a, b, d); return c; };
const blink = (t, o) => (t + o) % 2.7 < .12;
const walk = (ph, amp, run = 0) => { const s = Math.sin(ph), k = Math.cos(ph);
  return { ll: [s * amp + run * 6, s * amp - Math.max(0, k) * (28 + run * 50)], rl: [-s * amp + run * 6, -s * amp - Math.max(0, -k) * (28 + run * 50)],
    la: [-s * amp * .9, -s * amp * .9 + 18 + run * 62], ra: [s * amp * .9, s * amp * .9 + 18 + run * 62], feet: 1 }; };

function label(scene, txt, col) { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); g.font = '900 150px M'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 34; g.strokeStyle = '#f6ead4'; g.strokeText(txt, 256, 180); g.fillStyle = col; g.fillText(txt, 256, 180);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(1, .5), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false })); m.renderOrder = 9; m.visible = false; scene.add(m); return m; }
const pop = (m, t, t0, x, y, z, d = .8, k = 1) => { m.visible = t >= t0 && t < t0 + d; if (m.visible) { const s = back(t, t0, t0 + .18) * k; m.scale.set(s, s, s); m.position.set(x, y + (t - t0) * .45, z); m.material.opacity = 1 - E(t, t0 + d * .65, t0 + d); } };
function puff(scene, n, col) { return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.CircleGeometry(.13, 20), new THREE.MeshStandardMaterial({ color: col, side: 2 })); m.visible = false; scene.add(m); return m; }); }
function star(r, k = .42, n = 9) { const s = new THREE.Shape(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, q = i % 2 ? r * k : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } return new THREE.ShapeGeometry(s); }

// --- PLANS -------------------------------------------------------------
const PLANS = [
{ a: 0, b: 1.5, make() { // la rue
  const s = town({ lit: .35 }), c = cam(50);
  const P = [['b', -.95, 1.3, 82, 1.85], ['e', 1.05, .2, 64, 1.98], ['girl', .25, -1.1, 96, 1.3], ['c', -1.5, -2.2, 47, 1.95], ['f', 1.55, -3, 73, 1.85], ['a', -.5, -4.3, 58, 2], ['d', .75, -6, 90, 1.85], ['c', -1.4, -7.5, 35, 1.95]].map(([n, x, z, pct, h], i) => ({ x, z, pct, i, a: new Actor(s, n, { h, light: i < 4 ? .5 : 0, res: i < 3 ? 1 : .6 }) }));
  return async (t, q) => { for (const { a, x, z, pct, i } of P) { const w = Math.sin(q * 11 + i * 2), wave = i === 2 || i === 1;
      a.at(x, z + t * .35, Math.abs(Math.sin(q * 5.5 + i)) * .045, w * .025);
      await a.set({ pct, mouth: 'smile', eyes: blink(q, i * .7) ? 'closed' : 'open', look: [x > 0 ? -5 : 5, 0], brow: -3, head: w * 3, la: wave ? [120, 165 + w * 22] : [16 + w * 14, 6 + w * 18], ra: [-16 + w * 14, -6 + w * 18], ll: [5 + w * 9, w * 7], rl: [-5 + w * 9, w * 7] }); }
    const k = O(t, 0, 1.6); return [s, look(c, L(.7, .12, k), L(2.7, 1.2, k), L(8.2, 3.9, k), 0, L(1.5, 1.15, k), -2)]; }; } },

{ a: 1.5, b: 4.1, make() { // le berceau
  const s = room(), c = cam(44), A = new Actor(s, 'f', { h: 1.9, res: 1, light: 0 }), B = new Actor(s, 'a', { h: 2.05, res: 1, light: 0 }), N = new Actor(s, 'baby', { h: 1.15, res: 1.4, light: 1.6 });
  const wood = mat('#c98a4b'), g = new THREE.Group(), add = (w, h, d, x, y, z, m = wood) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); };
  add(1.3, .09, .09, 0, .74, 1.15); add(1.3, .09, .09, 0, .2, 1.15); for (let i = 0; i < 8; i++) add(.05, .5, .05, -.56 + i * .16, .47, 1.15); for (const x of [-.65, .65]) { add(.1, 1, .1, x, .5, 1.15); add(.1, 1, .1, x, .5, .35); } add(1.24, .46, .06, 0, .45, 1.06, mat('#6fa8b8')); s.add(g);
  const rays = new THREE.Mesh(star(1.25, .5, 14), new THREE.MeshBasicMaterial({ color: '#a7ffb4', transparent: true, opacity: 0 })); rays.position.set(0, 1.2, -1); s.add(rays);
  const on = 2.32;
  return async (t, q) => { const k = E(t, on, on + .25), b = back(t, on, on + .35), w = Math.sin(q * 9);
    A.at(-.82, .35, 0, -.05 - .03 * k); B.at(.86, .3, 0, .05 + .03 * k); N.at(0, .85, .42 + (t > on ? Math.abs(Math.sin((q - on) * 8)) * .06 : 0), w * .03);
    const ad = { pct: 76, look: [9, 8], turn: 14, head: 9, brow: -5, mouth: k > .5 ? 'laugh' : 'flat', eyes: k > .5 && (q % .9 < .5) ? 'open' : k > .5 ? 'closed' : 'wide', la: L2([20, 40], [38, 118], k), ra: L2([-16, 8], [-22, 60], k) };
    await A.set(ad); await B.set({ ...ad, pct: 61, look: [-9, 8], turn: -14, head: -9, ra: L2([-20, -40], [-38, -118], k), la: L2([16, -8], [22, -60], k) });
    await N.set({ pct: t < on ? 0 : Math.min(100, Math.round((q - on) * 420)), eyes: t < on ? 'closed' : 'open', mouth: t < on ? 'flat' : 'laugh', brow: -3, head: w * 5, la: L2([30, 60], [125 + w * 14, 150], k), ra: L2([-30, -60], [-125 + w * 14, -150], k) });
    rays.material.opacity = .5 * k; rays.scale.setScalar(.2 + b * 1.35); rays.rotation.z = t * .5;
    const z = E(t, 1.5, 4.1), pun = O(t, on, on + .3); return [s, look(c, L(-.35, .1, z), 1.45 - z * .2, 5.3 - z * .4 - pun * .4, 0, 1.12 - pun * .04, .4)]; }; } },

{ a: 4.1, b: 7.15, make() { // la prise
  const s = room(), c = cam(44), M = new Actor(s, 'c', { h: 2, res: 1.2, light: .5 });
  const box = (w, h, d, m, x, y, z, p = s) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; p.add(o); return o; }, cream = mat('#f6ead4'), dk = mat('#2a1f33');
  box(.46, .46, .08, cream, .95, 1.42, -1.1); box(.34, .34, .1, mat('#d8c7a4'), .95, 1.42, -1.09); box(.05, .12, .12, dk, .88, 1.42, -1.09); box(.05, .12, .12, dk, 1.02, 1.42, -1.09);
  const pl = new THREE.Group(); box(.24, .2, .16, mat('#d9574f'), 0, 0, 0, pl); box(.12, .03, .05, mat('#ddd'), .17, .05, 0, pl); box(.12, .03, .05, mat('#ddd'), .17, -.05, 0, pl); s.add(pl);
  const cm = mat('#d9574f'); let cable; const S = [star(.95), star(.6, .4, 7)].map((g, i) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: i ? '#fff7d0' : '#ffc93c', side: 2 })); m.position.set(.86, 1.42, -.6 + i * .03); s.add(m); return m; });
  const flash = new THREE.PointLight('#ffe08a', 0, 9, 1); flash.position.set(.9, 1.5, .3); s.add(flash); const sm = puff(s, 5, '#6a6276'), Z = 5.74;
  return async (t, q) => { const reach = E(t, 4.7, 5.6), hit = t >= Z && t < Z + .5, after = E(t, Z + .5, Z + .75), j = hit ? Math.sin(q * 95) : 0;
    const la = L2(L2([50, 95], [82, 96], reach), [24, 12], after);
    const pose = { pct: t < Z ? 52 : Math.max(44, 52 - Math.round((q - Z) * 18)), la, ra: hit ? [-120 + j * 20, -150] : L2([-20, 30], [-20, -8], after), turn: L(12, 0, after), look: L2([10, 2], [0, 0], after), brow: hit ? -10 : L(-4, 7, after), eyes: hit ? 'wide' : after > .5 ? (blink(q, .95) ? 'closed' : 'half') : 'wide', mouth: hit ? 'open' : after > .5 ? 'flat' : 'smile', head: hit ? j * 9 : L(6, -4, after), ll: hit ? [22 + j * 12, 6] : [5, 0], rl: hit ? [-22 + j * 12, -6] : [-5, 0] };
    const y = hit ? .12 + Math.abs(j) * .06 : 0, x = L(-.55, -.32, reach) - after * .15; M.at(x, -.3, y, j * .05); await M.set(pose);
    const [hx, hy] = handAt(pose, 'la', 2), px = x + hx + .08, py = hy + y; pl.position.set(px, py, -.2); pl.rotation.z = L(0, -1.3, after);
    if (cable) { s.remove(cable); cable.geometry.dispose(); } cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[x + .02, .8 + y, -.24], [x + .2, .5 + y, 0], [px - .3, py - .45, 0], [px - .1, py, -.2]].map(v => new THREE.Vector3(...v))), 24, .022, 8), cm); s.add(cable);
    S.forEach((m, i) => { m.visible = hit; m.rotation.z = q * (i ? 40 : -25); m.scale.setScalar(.7 + .4 * Math.abs(Math.sin(q * 60 + i))); }); flash.intensity = hit ? 9 + 6 * j : 0;
    sm.forEach((m, i) => { const u = t - Z - .45 - i * .1; m.visible = u > 0 && u < 1.1; m.position.set(x + Math.sin(i * 2 + u * 3) * .16, 2 + u * .55, -.1); m.scale.setScalar(.5 + u); });
    const z = E(t, 4.1, 5.6), sh = hit ? .05 : 0; return [s, look(c, .1 + Math.sin(t * 80) * sh, 1.35 + Math.cos(t * 95) * sh, 4.7 - z * .7 + after * .35 - E(t, 6.4, 7.15) * .2, .08, 1.3, -.5)]; }; } },

{ a: 7.15, b: 12.55, make() { // marcher, courir, s'arrêter
  const s = town({ side: true, lit: .3 }), c = cam(46), F = new Actor(s, 'b', { h: 1.9, res: 1, light: .4 }), M = new Actor(s, 'e', { h: 2, res: 1, light: .6 }), D = puff(s, 14, '#a08bb0');
  const l1 = label(s, '-1', '#e08a1e'), l2 = [9.6, 9.95, 10.3, 10.65, 11].map(() => label(s, '-5', '#e2362c')), stop = 11.36;
  const xF = t => -4.2 + (t - 7.15) * .75, xm = t => { const v = 4.3, t0 = 8.75; if (t < stop) return -6.6 + (t - t0) * v; const u = Math.min(t - stop, .5); return -6.6 + (stop - t0) * v + v * u - v * u * u; };
  return async (t, q) => { const wp = q * 5.6; F.at(xF(t), -.3, Math.abs(Math.cos(wp)) * .04); await F.set({ ...walk(wp, 20), pct: t < 8.32 ? 40 : 39, mouth: 'smile', turn: 14, look: [7, 0], eyes: blink(q, .2) ? 'closed' : 'open', head: Math.sin(wp * 2) * 2 });
    const x = xm(t), st = O(t, stop, stop + .3), rel = E(t, stop + .4, stop + .65), rp = q * 15, burn = cl((q - 9.12) / 2.1);
    M.g.visible = t > 8.7; const r = { ...walk(rp, 40, 1), pct: 0, turn: 16, look: [9, 0], mouth: 'laugh', brow: -4, head: 0, lean: 0 };
    const sk = { ...r, ll: [38, 20], rl: [-4, -42], la: [70, 110], ra: [-80, -110], mouth: 'open', eyes: 'wide' }, fr = { ...r, ll: [6, 0], rl: [-6, 0], la: [16, 6], ra: [-16, -6], turn: 0, look: [0, 10], mouth: 'worry', brow: -10, eyes: 'wide', head: 6 };
    M.at(x, .55, t < stop ? Math.abs(Math.sin(rp)) * .13 : 0, L(L(-.17, .2, st), 0, rel)); await M.set({ ...mix(mix(r, sk, st), fr, rel), pct: Math.round(L(52, 27, burn)), feet: 1 });
    pop(l1, t, 8.32, xF(t) + .1, 2.05, .2, .8, .9); l2.forEach((m, i) => pop(m, t, 9.6 + i * .35, x - .35 - (t - 9.6 - i * .35) * .5, 1.95, .9, .7, .95));
    D.forEach((m, i) => { const t0 = i < 7 ? 9 + i * .33 : stop + (i - 7) * .05, u = t - t0; m.visible = u > 0 && u < .6; m.position.set(xm(t0) - .1 + (i < 7 ? -u * .5 : u * .9), .1 + u * .5 + (i % 3) * .06, .75); m.scale.setScalar((.6 + u * 2) * (1 - u / .6)); });
    const f = E(t, 8.85, 9.5), cx = L(xF(t) + .1, x + .15, f), z = L(4.6, 5, f) - rel * 1.5; return [s, look(c, cx, 1.25, z, cx, L(1.2, 1.25, rel), 0)]; }; } },

{ a: 12.55, b: 14.45, make() { // la danse
  const s = town({ lit: .85 }), c = cam(46), warm = new THREE.PointLight('#ffb45e', 14, 14, 1); warm.position.set(0, 3.2, 1.6); s.add(warm);
  const A = new Actor(s, 'd', { h: 1.9, res: 1, light: .4 }), B = new Actor(s, 'c', { h: 2.02, res: 1, light: .4 }), X = [['a', -1.6, -2.4], ['f', 1.55, -2.8], ['b', .1, -4.4]].map(([n, x, z]) => [new Actor(s, n, { h: 1.9, light: 0 }), x, z]);
  const conf = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.07, .1), mat(['#d9574f', '#e0a63f', '#3f9c98', '#c77fc4'][i % 4], { side: 2, map: null })); s.add(m); return m; }), Z = 13.5;
  return async (t, q) => { const T = Math.min(q, Z), k = O(t, Z, Z + .28), b = Math.sin(T * 13), h = Math.abs(Math.sin(T * 13)) * .14 * (1 - k); warm.intensity = 14 * (1 - k);
    const dn = d => ({ mouth: 'laugh', eyes: 'closed', brow: -4, head: b * 10 * d, la: [130 + b * 25, 160 + b * 20], ra: [-60 + b * 50, -110 + b * 60], ll: [18 + b * 22, b * 10], rl: [-18 + b * 22, b * 10] });
    const st = { mouth: 'worry', eyes: 'wide', look: [0, 10], brow: -9, head: 0, la: [15, 6], ra: [-15, -6], ll: [5, 0], rl: [-5, 0] };
    A.at(-.62, 1, h, b * .1 * (1 - k)); await A.set({ ...mix(dn(1), st, k), pct: Math.max(33, 41 - Math.floor((T - 12.55) * 8)) }); B.at(.66, .9, .14 * (1 - k) - h, -b * .1 * (1 - k)); await B.set({ ...mix(dn(-1), st, k), pct: Math.max(21, 29 - Math.floor((T - 12.55) * 8)) });
    for (const [a, x, z] of X) { a.at(x, z, h); await a.set({ ...mix(dn(x > 0 ? 1 : -1), st, k), pct: x > 0 ? 38 : 26 }); }
    conf.forEach((m, i) => { const u = t - 12.2; m.position.set(Math.sin(i * 7.3) * 1.9 + Math.sin(u * 3 + i) * .1, Math.max(.02, 3.6 + (i % 7) * .35 - u * 1.5 - (i % 5) * .2), Math.cos(i * 3.1) * 1.2 + .8); m.rotation.set(m.position.y < .03 ? -1.57 : u * 5 + i, u * 3, i); });
    const z = E(t, 12.55, Z); return [s, look(c, Math.sin(T * 1.6) * .3, 1.15, 5.9 - z * .4 - k * .3, 0, 1.25, 0)]; }; } },

{ a: 14.45, b: 16.8, make() { // le câlin manqué
  const s = town({ dusk: 1, lit: .08 }), c = cam(44), A = new Actor(s, 'a', { h: 2.02, res: 1.2, light: .5 }), B = new Actor(s, 'e', { h: 1.98, res: 1.2, light: .5 });
  return async (t, q) => { const o = back(t, 14.5, 14.85), st = E(t, 14.5, 15.1), see = E(t, 15.15, 15.35), dn = E(t, 15.55, 16.05), bk = E(t, 15.7, 16.4);
    const x = L(L(1.05, .7, st), .88, bk), p = d => { const base = { mouth: 'laugh', eyes: 'open', turn: 14 * d, look: [9 * d, 0], brow: -4, head: 4 * d, la: L2([16, 8], d > 0 ? [82, 100] : [70, 112], o), ra: L2([-16, -8], d > 0 ? [-70, -112] : [-82, -100], o) };
      const seen = { ...base, mouth: 'flat', eyes: 'wide', look: [0, 11], turn: 0, head: 3 * d, brow: -7 }, low = { ...seen, mouth: 'worry', eyes: 'half', look: [-4 * d, 7], head: 9 * d, brow: -11, la: [10, 2], ra: [-10, -2] }; return mix(mix(base, seen, see), low, dn); };
    A.at(-x, .7, 0, -.05 * st * (1 - dn)); B.at(x, .62, 0, .05 * st * (1 - dn)); await A.set({ ...p(1), pct: 18 }); await B.set({ ...p(-1), pct: 23 });
    const z = E(t, 14.45, 15.4), out = E(t, 15.6, 16.8); return [s, look(c, 0, 1.2, 5.9 - z * .4 + out * .3, 0, 1.22, 0)]; }; } },
];

// --- ASSEMBLAGE --------------------------------------------------------
await document.fonts.load('900 100px M'); const stage = new Stage(W, H), out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d');
const vg = g.createRadialGradient(W / 2, H / 2, H * .34, W / 2, H / 2, H * .62); vg.addColorStop(0, '#0b061c00'); vg.addColorStop(1, '#0b061c99');
let cur, fn;
function sub(t) { const i = GROUPES.findIndex(([a, b], n) => t >= MOTS[a][1] - .04 && t < Math.min(MOTS[b - 1][2] + .35, n + 1 < GROUPES.length ? MOTS[GROUPES[n + 1][0]][1] - .04 : 99)); if (i < 0) return; const [a, b] = GROUPES[i];
  g.save(); g.font = '900 100px M'; g.lineJoin = 'round'; const sp = 28, ws = MOTS.slice(a, b).map(m => g.measureText(m[0]).width), tot = ws.reduce((p, q) => p + q, 0) + sp * (b - a - 1), k = Math.min(1, 960 / tot) * (.82 + .18 * back(t, MOTS[a][1] - .04, MOTS[a][1] + .12)); g.translate(W / 2, 1420); g.scale(k, k); let x = -tot / 2;
  for (let n = a; n < b; n++) { const said = t >= MOTS[n][1] - .03, act = said && t < (n + 1 < b ? MOTS[n + 1][1] : 99) - .03; g.save(); g.translate(x + ws[n - a] / 2, 0); const z = act ? 1.08 : 1; g.scale(z, z); g.textAlign = 'center'; g.lineWidth = 26; g.strokeStyle = '#140d24'; g.strokeText(MOTS[n][0], 0, 0); g.fillStyle = said && FORTS[n] ? FORTS[n] : act ? '#ffe27a' : '#fff'; g.fillText(MOTS[n][0], 0, 0); g.restore(); x += ws[n - a] + sp; } g.restore(); }
window.frame = async n => { const t = n / 30, q = Math.floor(n / 2) / 15, P = PLANS.find(p => t < p.b) || PLANS.at(-1); if (P !== cur) { cur = P; fn = P.make(); } const [s, c] = await fn(t, Math.max(q, P.a)); g.drawImage(stage.draw(s, c), 0, 0); g.fillStyle = vg; g.fillRect(0, 0, W, H); sub(t); return out.toDataURL('image/jpeg', .94).slice(23); };
window.ready = true;
