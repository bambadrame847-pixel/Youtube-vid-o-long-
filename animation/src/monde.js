import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { perso, batColor } from './perso.js';

let seed = 7; const R = (a = 1, b = 0) => { seed = (seed * 16807) % 2147483647; return b + (seed / 2147483647) * (a - b); };
const canvasTex = (w, h, f, rx = 1, ry = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; };
const paper = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = 205 + R(50); g.fillStyle = `rgba(${v},${v},${v},.5)`; g.fillRect(R(w), R(h), R(3), 1); } });
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, map: paper, roughness: .95, ...o });

async function svgTex(svg) { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await i.decode(); const c = document.createElement('canvas'); c.width = 900; c.height = 1200; c.getContext('2d').drawImage(i, 0, 0, 900, 1200); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

export async function addPerso(scene, spec, pose, { x = 0, z = 0, y = 0, h = 1.8, rot = 0, tilt = 0, light = 1, flip = false } = {}) {
  const map = await svgTex(perso(spec, pose)), em = await svgTex(perso(spec, pose, true));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(h * .75, h), new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: 0xffffff, emissiveIntensity: .75, alphaTest: .5, transparent: false, side: THREE.DoubleSide, roughness: 1 }));
  m.geometry.translate(0, h * .46, 0); m.castShadow = true; m.receiveShadow = false;
  const g = new THREE.Group(); g.add(m); if (flip) m.scale.x = -1; g.position.set(x, y, z); g.rotation.set(0, rot, tilt); scene.add(g);
  const pct = pose.pct ?? 100;
  if (pct > 0 && light) { const l = new THREE.PointLight(batColor(pct), light, 8, 1.3); l.position.set(0, h * .42, 1.1); g.add(l); }
  return g;
}

function house(scene, x, z, side, w, h, col, lit) {
  const g = new THREE.Group(), d = 2.6;
  const add = (geo, m, px, py, pz) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(w, h, d), mat(col), 0, h / 2, 0);
  const s = new THREE.Shape([[-w / 2 - .22, 0], [0, w * .62], [w / 2 + .22, 0]].map(p => new THREE.Vector2(...p)));
  add(new THREE.ExtrudeGeometry(s, { depth: d + .4, bevelEnabled: false }), mat(['#8c3d3f', '#5d3f6b', '#38506f', '#a1583c'][Math.floor(R(4))]), 0, h, -d / 2 - .2);
  const cream = mat('#e9d9ba'), dark = mat('#241f3d'), glow = new THREE.MeshStandardMaterial({ color: '#ffcf73', emissive: '#ffae42', emissiveIntensity: 1.1 });
  const rows = Math.floor((h - 1.5) / 1.15), cols = w > 2.4 ? 3 : 2;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const px = (c - (cols - 1) / 2) * w / cols, py = 2.05 + r * 1.15; add(new THREE.BoxGeometry(.56, .76, .1), cream, px, py, d / 2); add(new THREE.BoxGeometry(.4, .6, .12), R() < lit ? glow : dark, px, py, d / 2 + .01); add(new THREE.BoxGeometry(.05, .6, .16), cream, px, py, d / 2); add(new THREE.BoxGeometry(.66, .08, .24), cream, px, py - .4, d / 2 + .05); }
  add(new THREE.BoxGeometry(.8, 1.36, .1), cream, -w / 4, .68, d / 2); add(new THREE.BoxGeometry(.62, 1.24, .14), mat('#6b3a2e'), -w / 4, .62, d / 2);
  const aw = add(new THREE.BoxGeometry(w * .92, .06, .8), mat(['#c9504a', '#3a8f8d', '#d79a3e'][Math.floor(R(3))]), 0, 1.5, d / 2 + .34); aw.rotation.x = .35;
  g.position.set(x, 0, z); g.rotation.y = side * -Math.PI / 2; scene.add(g);
}

export function town({ lit = .12, dusk = 1 } = {}) {
  seed = 7; const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#40305f', 9, 34);
  scene.background = canvasTex(16, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); (dusk > .5 ? [[0, '#1c1d4b'], [.4, '#553a78'], [.62, '#b4527a'], [.75, '#ee8a62']] : [[0, '#090a20'], [.45, '#171638'], [.75, '#33285a']]).forEach(s => q.addColorStop(...s)); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  const road = canvasTex(512, 512, (g, w) => { g.fillStyle = '#3a3150'; g.fillRect(0, 0, w, w); for (let y = 0; y < 8; y++) for (let x = -1; x < 6; x++) { const v = R(18); g.fillStyle = `rgb(${104 + v},${90 + v},${120 + v})`; g.beginPath(); g.roundRect(x * 86 + (y % 2) * 43 + 4, y * 64 + 4, 78, 56, 14); g.fill(); } }, 5, 14);
  const gnd = new THREE.Mesh(new THREE.PlaneGeometry(12, 44), new THREE.MeshStandardMaterial({ map: road, roughness: .85 })); gnd.rotation.x = -Math.PI / 2; gnd.position.z = -14; gnd.receiveShadow = true; scene.add(gnd);
  const cols = ['#c98d74', '#7f93b5', '#c7a56c', '#a07ea6', '#7fa496', '#c97f86'];
  for (const s of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(1.1, .16, 44), mat('#8d7f9c')); w.position.set(s * 3.1, .08, -14); w.receiveShadow = true; scene.add(w);
    for (let i = 0, z = 1.5; i < 9; i++) { const wd = R(3, 2.2); z -= wd / 2; house(scene, s * 4.9, z, s, wd, R(5.2, 3.2), cols[(i * 2 + (s > 0 ? 3 : 0)) % 6], lit); z -= wd / 2 + .12; }
    for (let i = 0; i < 5; i++) { const z = -1.5 - i * 4, p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .07, 2.8), mat('#2b2442')); p.position.set(s * 2.7, 1.4, z); p.castShadow = true; scene.add(p); const b = new THREE.Mesh(new THREE.BoxGeometry(.3, .4, .3), new THREE.MeshStandardMaterial({ color: '#d8c79c', emissive: '#ffb347', emissiveIntensity: lit > .5 ? 1.5 : .05 })); b.position.set(s * 2.7, 2.95, z); scene.add(b); }
  }
  for (const [z, c, hh] of [[-26, '#5b3a68', 7], [-29, '#7d466f', 10]]) { const sh = new THREE.Shape(); sh.moveTo(-22, 0); for (let x = -22; x <= 22; x += 2.2) sh.lineTo(x, hh * (.55 + R(.4))); sh.lineTo(22, 0); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: c, fog: false })); m.position.z = z; if (dusk > .5) scene.add(m); }
  // guirlandes de fanions, nuages en papier, étoiles
  const fc = ['#d9574f', '#e0a63f', '#3f9c98', '#c77fc4', '#efe0c0'];
  for (const [z, y0] of [[-.6, 3.75], [-4.2, 4.3], [-8.5, 4.7]]) for (let i = 0; i < 17; i++) { const u = i / 16 * 2 - 1, y = y0 - .75 * (1 - u * u); const t = new THREE.Shape([[-.17, 0], [.17, 0], [0, -.36]].map(q => new THREE.Vector2(...q))); const m = new THREE.Mesh(new THREE.ShapeGeometry(t), mat(fc[i % 5], { side: THREE.DoubleSide, map: null })); m.position.set(u * 3.7, y, z); m.rotation.z = u * .38; m.castShadow = true; scene.add(m); }
  const moon = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshBasicMaterial({ color: dusk > .5 ? '#ffd9a8' : '#e9e6ff', fog: false })); moon.position.set(3.2, 15.5, -31); scene.add(moon);
  for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(R(.07, .03), 6), new THREE.MeshBasicMaterial({ color: '#fff3d6', fog: false })); m.position.set(R(13, -13), R(26, 11), -32); scene.add(m); }
  for (const [x, y, k] of [[-4.6, 12.2, 1.1], [4.4, 11, .9], [-1, 18, .8]]) for (const [dx, dy, r] of [[-1.3, 0, .6], [-.5, .35, .85], [.5, .25, .75], [1.3, 0, .55]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r * k, 32), new THREE.MeshBasicMaterial({ color: dusk > .5 ? '#8a5c94' : '#29264f', fog: false })); m.position.set(x + dx * k, y + dy * k, -30 + dx * .01); scene.add(m); }
  scene.add(new THREE.HemisphereLight(dusk > .5 ? '#b9a5ff' : '#5a62b8', '#4a2f45', dusk > .5 ? 2 : 1.25));
  const sun = new THREE.DirectionalLight(dusk > .5 ? '#ffb58a' : '#7f8fe8', dusk > .5 ? 2.1 : .5); sun.position.set(-3.5, 7, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, far: 40 }); sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; scene.add(sun);
  return scene;
}

export function render(scene, cam, W, H, bloom = .28) {
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, H); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15; document.body.prepend(r.domElement);
  const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType }), c = new EffectComposer(r, rt);
  c.addPass(new RenderPass(scene, cam)); c.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), bloom, .55, .82)); c.addPass(new OutputPass()); c.render();
}
export { THREE };
