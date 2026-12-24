import { mat, canvasTex, THREE } from '../engine/world.js';
import { put, B, basic } from '../engine/props.js';
const Cy = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
const shape = pts => new THREE.Shape(pts.map(p => new THREE.Vector2(...p)));
const wob = (i, k) => Math.sin(i * 12.9 + k * 4.1) * .5 + Math.sin(i * 5.3 + k) * .5;
const sky = stops => canvasTex(16, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); stops.forEach(s => q.addColorStop(...s)); g.fillStyle = q; g.fillRect(0, 0, w, h); });

function sun(s, c, k, x, y, z, r = 9) { const d = new THREE.DirectionalLight(c, k); d.position.set(x, y, z); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -r, right: r, top: r, bottom: -r, far: 50 }); d.shadow.bias = -.0008; d.shadow.normalBias = .03; s.add(d); return d; }

// The cliff. Ground is x < 0, the drop is x > 0. clear 0 = thick fog, 1 = the fog has gone.
export function cliff({ clear = 0 } = {}) {
  const s = new THREE.Scene(), col = (a, b) => new THREE.Color(a).lerp(new THREE.Color(b), clear), hex = (a, b) => '#' + col(a, b).getHexString();
  s.background = sky([[0, hex('#7d84a8', '#6d78bd')], [.4, hex('#a9aec6', '#c3a6cc')], [.65, hex('#cfd0dc', '#f7c4b4')], [1, hex('#8b93b0', '#8f8fc0')]]);
  s.fog = new THREE.Fog(col('#b4b8cc', '#d9b9c6'), 9, 34 + clear * 20);
  // cliff body: stacked sheets of paper, each one a little further back
  const layers = [['#6f8f7c', 0, -.22], ['#a08fa8', -.22, -1.1], ['#87799a', -1.1, -2.3], ['#6f6489', -2.3, -3.9], ['#5a5177', -3.9, -10]];
  layers.forEach(([c, y0, y1], k) => { const inX = -k * .22 + (k ? -.06 : .06), P = [[-16, y0], [inX, y0]]; const n = k ? 5 : 2; for (let i = 1; i <= n; i++) P.push([inX - .1 * k + wob(i, k) * (k ? .13 : .03), y0 + (y1 - y0) * i / n]); P.push([-16, y1]);
    put(s, new THREE.ExtrudeGeometry(shape(P), { depth: 7, bevelEnabled: false }), mat(c), 0, 0, -6 + (k ? .02 * -k : .1)); });
  // grass blades along the front and the edge
  for (let i = 0; i < 46; i++) { const h = .1 + .09 * (1 + wob(i, 2)), m = mat(i % 3 ? '#7fa189' : '#5d7d6d', { side: 2 }); put(s, new THREE.ShapeGeometry(shape([[-.05, 0], [.05, 0], [.03 * wob(i, 5), h]])), m, -.08 - i * .15 + .05 * wob(i, 1), 0, i % 2 ? .98 : -.9 - (i % 5) * .5); }
  // sea, far below
  put(s, new THREE.PlaneGeometry(90, 60), mat('#56669a'), 0, -9.5, -14, -Math.PI / 2);
  const waves = []; for (let r = 0; r < 6; r++) { const P = [[-22, -1]]; for (let i = 0; i <= 88; i++) P.push([-22 + i * .5, .16 * Math.abs(Math.sin(i * .8))]); P.push([22, -1]); waves.push(put(s, new THREE.ShapeGeometry(shape(P), 1), mat(['#7486b8', '#64759f', '#8a9ac6'][r % 3], { side: 2 }), r * .7, -8.9 + r * .45, -1 - r * 3)); }
  for (const [x, y, r] of [[.3, -8.8, .9], [1.3, -9, .6], [-.4, -8.9, .7]]) put(s, new THREE.DodecahedronGeometry(r), mat('#3f3a58'), x, y, .6);
  // headlands and a lighthouse in the mist
  for (const [z, c, x0, y] of [[-22, hex('#8289ab', '#7d70a8'), .4, .2], [-27, hex('#9ba1bf', '#a68cba'), -4, 1.6]]) { const P = [[x0 - 1.6, -12], [x0 - .9, y - 4], [x0 - .2, y - 1.6], [x0 + 1.3, y]]; for (let i = 1; i < 14; i++) P.push([x0 + 1.3 + i * 1.6, y + .5 * wob(i, z)]); P.push([x0 + 24, -12]); put(s, new THREE.ShapeGeometry(shape(P)), basic(c, { fog: false }), 0, 0, z); }
  const lh = new THREE.Group(); put(lh, Cy(.38, .55, 3), basic(hex('#c3c6d8', '#f3e4d0'), { fog: false }), 0, 1.5, 0); put(lh, Cy(.46, .46, .5), basic('#ffe2a0', { fog: false }), 0, 3.2, 0); put(lh, new THREE.ConeGeometry(.6, .6, 20), basic(hex('#8087ab', '#6b4a78'), { fog: false }), 0, 3.75, 0); lh.position.set(2.5, 0, -21.8); s.add(lh);
  // drifting paper fog banks
  const cloud = canvasTex(1024, 512, (g, w, h) => { const P = [[170, 330, 95], [330, 270, 135], [520, 220, 165], [710, 275, 130], [860, 335, 90]], draw = (c, d) => { g.fillStyle = c; g.beginPath(); for (const [x, y, r] of P) { g.moveTo(x + r, y + d); g.arc(x, y + d, r, 0, 7); } g.rect(170, 330 + d, 690, 90); g.fill(); }; draw('#ffffff', 0); g.globalCompositeOperation = 'source-atop'; draw('#d9dcea', 26); });
  const banks = []; for (const [x, y, z, k, o] of [[2.6, -3.6, .5, 4.4, .95], [-.6, -6.6, 1.3, 6, .95], [-3.4, .5, -5.5, 4.6, .8], [2.6, 3.9, -10, 6, .75], [-4.6, 5.6, -13, 7, .7]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(k, k / 2), basic('#eef0f8', { map: cloud, fog: false, transparent: true, opacity: o * (1 - clear * .35), depthWrite: false })); m.position.set(x, y, z); m.userData.x = x; s.add(m); banks.push(m); }
  s.add(new THREE.HemisphereLight(hex('#e8eaff', '#fff0e6'), '#5a5478', 1.75)); sun(s, hex('#dfe2ff', '#ffd2b0'), 1.3 + clear * .9, -4, 8, 7);
  s.userData.move = t => { banks.forEach((g, i) => g.position.x = g.userData.x + Math.sin(t * .25 + i * 2) * .7); waves.forEach((w, i) => w.position.x = i * .7 + Math.sin(t * .9 + i) * .35); };
  return s;
}

// The red kite. set(hand [x,y,z], kite [x,y,z], t)
export function kite(s) {
  const g = new THREE.Group(), red = o => new THREE.MeshStandardMaterial({ color: o, emissive: o, emissiveIntensity: .38, side: 2, roughness: 1, fog: false });
  put(g, new THREE.ShapeGeometry(shape([[0, .66], [.46, .14], [0, -.72], [-.46, .14]])), basic('#fbeedd', { fog: false }), 0, 0, -.02).scale.setScalar(1.12);
  put(g, new THREE.ShapeGeometry(shape([[0, .66], [.46, .14], [0, .14]])), red('#e8322e'), 0, 0, 0); put(g, new THREE.ShapeGeometry(shape([[0, .66], [-.46, .14], [0, .14]])), red('#c9211f'), 0, 0, 0);
  put(g, new THREE.ShapeGeometry(shape([[0, .14], [.46, .14], [0, -.72]])), red('#c9211f'), 0, 0, 0); put(g, new THREE.ShapeGeometry(shape([[0, .14], [-.46, .14], [0, -.72]])), red('#e8322e'), 0, 0, 0);
  const bows = [0, 1, 2, 3].map(() => put(g, new THREE.ShapeGeometry(shape([[-.13, .08], [0, 0], [.13, .08], [.13, -.08], [0, 0], [-.13, -.08]])), red('#e8322e'), 0, 0, .01)); s.add(g);
  const line = put(s, Cy(.009, .009, 1, 6), basic('#fff6ea', { fog: false }), 0, 0, 0); line.castShadow = false;
  return (h, k, t) => { g.scale.setScalar(.62); g.position.set(...k); g.rotation.z = -.35 + Math.sin(t * 2.1) * .12; bows.forEach((b, i) => { b.position.set(Math.sin(t * 5 - i) * .09 * (i + 1), -.92 - i * .24, .01); b.rotation.z = Math.sin(t * 5 - i) * .4; });
    const A = new THREE.Vector3(...h), Z = new THREE.Vector3(...k); line.position.copy(A).add(Z).multiplyScalar(.5); line.scale.y = A.distanceTo(Z); line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), Z.sub(A).normalize()); };
}

// The children's bedroom at night: one lamp, one window, one big bed. Children sit at z = 0, y = -.35.
export function bedroom() {
  const s = new THREE.Scene(); s.background = new THREE.Color('#1b1c3a');
  const wall = canvasTex(256, 256, (g, w) => { g.fillStyle = '#454a86'; g.fillRect(0, 0, w, w); g.fillStyle = '#5b61a3'; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = i * 85 + 42, y = j * 85 + (i % 2) * 42 + 20; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 5 : 12; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } }, 5, 3);
  put(s, new THREE.PlaneGeometry(10, 6), new THREE.MeshStandardMaterial({ map: wall, roughness: 1 }), 0, 3, -1.2); put(s, B(10, .1, 8), mat('#6b5470'), 0, -.05, 2);
  // bed
  const wood = mat('#8f5f58'); put(s, B(2.7, 1.45, .14), wood, 0, .73, -.75); put(s, B(2.86, .14, .2), mat('#a8736a'), 0, 1.5, -.75); for (const x of [-1.36, 1.36]) { put(s, B(.14, 1.7, .18), wood, x, .85, -.74); put(s, new THREE.SphereGeometry(.12, 18, 12), mat('#a8736a'), x, 1.78, -.74); }
  for (const x of [-.62, .62]) put(s, new THREE.SphereGeometry(1, 24, 16), mat('#f3e8e2'), x, .98, -.5, .2).scale.set(.56, .32, .15);
  put(s, B(2.5, .5, 3), mat('#f3e8e2'), 0, .3, .95);
  const q = ['#7f86c2', '#d98f8f', '#f0dcc0', '#5f8f94', '#b08fc4']; for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const c = mat(q[(i * 2 + j * 3) % 5]); put(s, B(.43, .1, .43), c, -1.07 + i * .43, .63, .46 + j * .43); }
  for (let i = 0; i < 6; i++) put(s, B(.43, .7, .06), mat(q[(i * 2 + 1) % 5]), -1.07 + i * .43, .3, 2.42);
  // window with the moon
  const cream = mat('#e9dcd8'); put(s, B(1.1, 1.4, .1), cream, .72, 2.95, -1.15); put(s, B(.94, 1.24, .12), basic('#23285c'), .72, 2.95, -1.14); put(s, new THREE.CircleGeometry(.2, 32), basic('#fdf0cf'), .9, 3.2, -1.07).castShadow = false; for (const [x, y] of [[.42, 3.35], [.5, 2.7], [1, 2.6], [.62, 3.05]]) put(s, new THREE.CircleGeometry(.018, 8), basic('#fff'), x, y, -1.07).castShadow = false; put(s, B(.05, 1.24, .16), cream, .72, 2.95, -1.12); put(s, B(.94, .05, .16), cream, .72, 2.95, -1.12);
  // lamp on a shelf
  put(s, B(.8, .07, .4), wood, -.85, 2.2, -1); put(s, Cy(.05, .13, .24), mat('#5f8f94'), -.95, 2.35, -.95); const sh = put(s, Cy(.12, .24, .28), new THREE.MeshStandardMaterial({ color: '#ffd891', emissive: '#ffb14d', emissiveIntensity: .9 }), -.95, 2.6, -.95); sh.castShadow = false;
  [['#d98f8f', .34], ['#f0dcc0', .4], ['#7f86c2', .3]].forEach(([c, h], i) => put(s, B(.09, h, .24), mat(c), -.68 + i * .1, 2.235 + h / 2, -.98));
  const lamp = s.userData.lamp = new THREE.PointLight('#ffb765', 9, 9, 1.4); lamp.position.set(-.95, 2.7, .3); s.add(lamp);
  s.add(new THREE.HemisphereLight('#a7adf0', '#4a3a60', 1.25)); sun(s, '#ffcf9c', 1.25, -3, 5, 6, 5);
  return s;
}

// open storybook
export function book(s) { const g = new THREE.Group(); for (const d of [-1, 1]) { put(g, B(.27, .34, .02), mat('#a33f52'), d * .135, 0, -.012, 0, -d * .3); put(g, B(.25, .31, .03), mat('#fdf3e2'), d * .13, 0, .012, 0, -d * .3); for (let i = 0; i < 4; i++) put(g, B(.17, .013, .004), mat('#8d83a0'), d * .13, .09 - i * .06, .032, 0, -d * .3); } s.add(g); return g; }

// A paper speech bubble carrying a small picture: lines | star | moon | crown | ship | dots
export function bubble(s, icon = 'lines', dir = 1, ink = '#4a4d85') {
  const t = canvasTex(320, 288, (g, w, h) => {
    const body = () => { g.beginPath(); g.roundRect(30, 24, 260, 176, 52); g.closePath(); g.moveTo(dir > 0 ? 80 : 240, 190); g.lineTo(dir > 0 ? 62 : 258, 262); g.lineTo(dir > 0 ? 150 : 170, 190); };
    g.lineJoin = 'round'; body(); g.strokeStyle = '#22a994'; g.lineWidth = 22; g.stroke(); body(); g.fillStyle = '#fffaf0'; g.fill();
    g.fillStyle = g.strokeStyle = ink; g.lineWidth = 15; g.lineCap = 'round'; const ln = (...p) => { g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); }, fl = (...p) => { g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.fill(); };
    if (icon === 'lines') { ln([80, 82], [240, 82]); ln([80, 114], [222, 114]); ln([80, 146], [180, 146]); }
    if (icon === 'dots') for (const x of [105, 160, 215]) { g.beginPath(); g.arc(x, 112, 15, 0, 7); g.fill(); }
    if (icon === 'star') { g.fillStyle = '#f0a03c'; fl(...Array.from({ length: 10 }, (_, k) => { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 27 : 62; return [160 + Math.cos(a) * r, 116 + Math.sin(a) * r]; })); }
    if (icon === 'moon') { g.fillStyle = '#7f86c2'; g.beginPath(); g.arc(160, 112, 58, 0, 7); g.fill(); g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(186, 96, 50, 0, 7); g.fill(); }
    if (icon === 'crown') { g.fillStyle = '#f0a03c'; fl([98, 158], [90, 76], [130, 112], [160, 58], [190, 112], [230, 76], [222, 158]); }
    if (icon === 'ship') { fl([88, 132], [232, 132], [206, 170], [114, 170]); g.fillStyle = '#d98f8f'; fl([166, 50], [166, 122], [224, 122]); g.fillStyle = '#7f86c2'; fl([154, 64], [154, 122], [104, 122]); }
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, .9), new THREE.MeshBasicMaterial({ map: t, color: '#c4c0cc', transparent: true, side: 2, depthWrite: false })); m.visible = false; m.renderOrder = 5; s.add(m); return m;
}

// A pram. The baby stands inside: its legs are hidden by the basket.
export function pram(s) {
  const g = new THREE.Group(), blue = mat('#5f8f94'), cream = mat('#f3e4d0'), wh = [];
  put(g, B(1.15, .5, .7), blue, 0, .72, 0); put(g, B(1.23, .09, .78), cream, 0, .98, 0); for (const x of [-.36, 0, .36]) put(g, new THREE.CircleGeometry(.07, 20), cream, x, .72, .36);
  const hood = new THREE.Shape(); hood.moveTo(-.6, 0); hood.absarc(0, 0, .8, Math.PI * .97, Math.PI * .03, true); hood.lineTo(-.6, 0); put(g, new THREE.ExtrudeGeometry(hood, { depth: .12, bevelEnabled: false }), mat('#497277'), 0, 1, -.4);
  for (const x of [-.4, .4]) { const w = new THREE.Group(); put(w, new THREE.TorusGeometry(.23, .035, 10, 30), mat('#3f3a58'), 0, 0, 0); for (let i = 0; i < 3; i++) put(w, B(.03, .44, .03), cream, 0, 0, 0, 0, 0, i * Math.PI / 3); w.position.set(x, .26, .4); g.add(w); wh.push(w); }
  s.add(g); g.userData.wheels = wh; return g;
}
