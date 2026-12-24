import { THREE } from './monde.js';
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

export { W, H, cl, E, O, back, L, L2, mix, cam, look, blink, walk, label, pop, puff, star };
