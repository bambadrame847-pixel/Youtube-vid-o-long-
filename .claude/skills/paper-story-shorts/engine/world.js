import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { drawCharacter, badgeColor } from './characters.js';
import { WORLD, BADGE } from '../story/style.js';

let seed = 7; const R = (a = 1, b = 0) => { seed = (seed * 16807) % 2147483647; return b + (seed / 2147483647) * (a - b); };
const canvasTex = (w, h, f, rx = 1, ry = 1) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t; };
const paper = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = 205 + R(50); g.fillStyle = `rgba(${v},${v},${v},.5)`; g.fillRect(R(w), R(h), R(3), 1); } });
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, map: paper, roughness: .95, ...o });

async function svgTex(svg, r = 1) { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await i.decode(); const c = document.createElement('canvas'); c.width = Math.round(900 * r); c.height = Math.round(1200 * r); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

export class Actor {
  constructor(scene, spec, { h = 1.8, res = .6, light = .5 } = {}) {
    this.spec = spec; this.h = h; this.res = res; this.k = light; this.g = new THREE.Group();
    this.m = new THREE.MeshStandardMaterial({ map: paper, emissiveMap: paper, emissive: 0xffffff, emissiveIntensity: .75, alphaTest: .5, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 1 });
    const o = new THREE.Mesh(new THREE.PlaneGeometry(h * .75, h), this.m); o.geometry.translate(0, h * .46, 0); o.castShadow = true; this.g.add(o);
    if (light) { this.l = new THREE.PointLight('#fff', 0, 8, 1.3); this.l.position.set(0, h * .42, 1.1); this.g.add(this.l); }
    scene.add(this.g);
  }
  tint(c) { this.m.color.set(c); return this; }
  at(x, z, y = 0, tilt = 0, rot = 0) { this.g.position.set(x, y, z); this.g.rotation.set(0, rot, tilt); return this; }
  async set(pose) {
    const k = JSON.stringify(pose); if (k === this.key) return; this.key = k;
    const [a, b] = await Promise.all([svgTex(drawCharacter(this.spec, pose, false, this.res), this.res), svgTex(drawCharacter(this.spec, pose, true, this.res), this.res)]);
    if (this.m.map !== paper) { this.m.map.dispose(); this.m.emissiveMap.dispose(); } this.m.map = a; this.m.emissiveMap = b;
    if (this.l) { const v = BADGE.icon === 'none' ? 0 : pose.value ?? BADGE.max; this.l.color.set(badgeColor(v)); this.l.intensity = v > 0 ? this.k : 0; }
  }
}
export { mat, paper, canvasTex, R, house };
export const reseed = n => { seed = n; };

function house(scene, x, z, side, w, h, col, lit) {
  const g = new THREE.Group(), d = 2.6;
  const add = (geo, m, px, py, pz) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(w, h, d), mat(col), 0, h / 2, 0);
  const s = new THREE.Shape([[-w / 2 - .22, 0], [0, w * .62], [w / 2 + .22, 0]].map(p => new THREE.Vector2(...p)));
  add(new THREE.ExtrudeGeometry(s, { depth: d + .4, bevelEnabled: false }), mat(WORLD.roofs[Math.floor(R(WORLD.roofs.length))]), 0, h, -d / 2 - .2);
  const cream = mat('#e9d9ba'), dark = mat('#241f3d'), glow = new THREE.MeshStandardMaterial({ color: '#ffcf73', emissive: '#ffae42', emissiveIntensity: 1.1 });
  const rows = Math.floor((h - 1.5) / 1.15), cols = w > 2.4 ? 3 : 2;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const px = (c - (cols - 1) / 2) * w / cols, py = 2.05 + r * 1.15; add(new THREE.BoxGeometry(.56, .76, .1), cream, px, py, d / 2); { const v = R(), o = add(new THREE.BoxGeometry(.4, .6, .12), v < lit ? glow : dark, px, py, d / 2 + .01); (scene.userData.win ??= []).push({ o, v, glow, dark }); } add(new THREE.BoxGeometry(.05, .6, .16), cream, px, py, d / 2); add(new THREE.BoxGeometry(.66, .08, .24), cream, px, py - .4, d / 2 + .05); }
  add(new THREE.BoxGeometry(.8, 1.36, .1), cream, -w / 4, .68, d / 2); add(new THREE.BoxGeometry(.62, 1.24, .14), mat('#6b3a2e'), -w / 4, .62, d / 2);
  const aw = add(new THREE.BoxGeometry(w * .92, .06, .8), mat(WORLD.awnings[Math.floor(R(WORLD.awnings.length))]), 0, 1.5, d / 2 + .34); aw.rotation.x = .35;
  g.position.set(x, 0, z); g.rotation.y = side * -Math.PI / 2; scene.add(g);
}

export function town({ lit = .12, dusk = 1, side = false } = {}) {
  seed = 7; const scene = new THREE.Scene(); scene.fog = new THREE.Fog(WORLD.fog, 9, 34);
  scene.background = canvasTex(16, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); (dusk > .5 ? WORLD.duskSky : WORLD.nightSky).forEach(s => q.addColorStop(...s)); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  const road = canvasTex(512, 512, (g, w) => { g.fillStyle = WORLD.road[0]; g.fillRect(0, 0, w, w); for (let y = 0; y < 8; y++) for (let x = -1; x < 6; x++) { const v = R(18); g.fillStyle = WORLD.road[1]; g.globalAlpha = .82 + v / 100; g.beginPath(); g.roundRect(x * 86 + (y % 2) * 43 + 4, y * 64 + 4, 78, 56, 14); g.fill(); g.globalAlpha = 1; } }, 5, 14);
  const gnd = new THREE.Mesh(new THREE.PlaneGeometry(12, 44), new THREE.MeshStandardMaterial({ map: road, roughness: .85 })); gnd.rotation.x = -Math.PI / 2; gnd.position.z = -14; gnd.receiveShadow = true; scene.add(gnd);
  if (side) { gnd.geometry = new THREE.PlaneGeometry(60, 14); gnd.position.z = 1; road.repeat.set(25, 5.8); }
  const cols = WORLD.walls;
  if (side) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(60, .16, 1.6), mat(WORLD.sidewalk)); w.position.set(0, .08, -2.1); w.receiveShadow = true; scene.add(w);
    for (let i = 0, x = -16; i < 14; i++) { const wd = R(3, 2.2); x += wd / 2; house(scene, x, -4.2, 0, wd, R(5, 3.2), cols[i % cols.length], lit); x += wd / 2 + .1; }
    for (let x = -14; x < 20; x += 4.3) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .07, 2.8), mat('#2b2442')); p.position.set(x, 1.4, -1.5); p.castShadow = true; scene.add(p); const b = new THREE.Mesh(new THREE.BoxGeometry(.3, .4, .3), mat('#d8c79c')); b.position.set(x, 2.95, -1.5); scene.add(b); }
  } else for (const s of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(1.1, .16, 44), mat(WORLD.sidewalk)); w.position.set(s * 3.1, .08, -14); w.receiveShadow = true; scene.add(w);
    for (let i = 0, z = 1.5; i < 9; i++) { const wd = R(3, 2.2); z -= wd / 2; house(scene, s * 4.9, z, s, wd, R(5.2, 3.2), cols[(i * 2 + (s > 0 ? 3 : 0)) % cols.length], lit); z -= wd / 2 + .12; }
    for (let i = 0; i < 5; i++) { const z = -1.5 - i * 4, p = new THREE.Mesh(new THREE.CylinderGeometry(.05, .07, 2.8), mat('#2b2442')); p.position.set(s * 2.7, 1.4, z); p.castShadow = true; scene.add(p); const b = new THREE.Mesh(new THREE.BoxGeometry(.3, .4, .3), new THREE.MeshStandardMaterial({ color: '#d8c79c', emissive: '#ffb347', emissiveIntensity: lit > .5 ? 1.5 : .05 })); b.position.set(s * 2.7, 2.95, z); scene.add(b); (scene.userData.lamps ??= []).push(b.material); }
  }
  for (const [z, c, hh] of [[-26, WORLD.hills[0], 7], [-29, WORLD.hills[1], 10]]) { const sh = new THREE.Shape(); sh.moveTo(-22, 0); for (let x = -22; x <= 22; x += 2.2) sh.lineTo(x, hh * (.55 + R(.4))); sh.lineTo(22, 0); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: c, fog: false })); m.position.z = z; if (dusk > .5) scene.add(m); }
  // bunting, moon, stars, paper clouds
  const fc = WORLD.flags;
  if (!side && WORLD.bunting) for (const [z, y0] of [[-.6, 3.75], [-4.2, 4.3], [-8.5, 4.7]]) for (let i = 0; i < 17; i++) { const u = i / 16 * 2 - 1, y = y0 - .75 * (1 - u * u); const t = new THREE.Shape([[-.17, 0], [.17, 0], [0, -.36]].map(q => new THREE.Vector2(...q))); const m = new THREE.Mesh(new THREE.ShapeGeometry(t), mat(fc[i % fc.length], { side: THREE.DoubleSide, map: null })); m.position.set(u * 3.7, y, z); m.rotation.z = u * .38; m.castShadow = true; scene.add(m); }
  const moon = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshBasicMaterial({ color: dusk > .5 ? '#ffd9a8' : '#e9e6ff', fog: false })); moon.position.set(3.2, 15.5, -31); scene.add(moon);
  for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(R(.07, .03), 6), new THREE.MeshBasicMaterial({ color: '#fff3d6', fog: false })); m.position.set(R(13, -13), R(26, 11), -32); scene.add(m); }
  for (const [x, y, k] of [[-4.6, 12.2, 1.1], [4.4, 11, .9], [-1, 18, .8]]) for (const [dx, dy, r] of [[-1.3, 0, .6], [-.5, .35, .85], [.5, .25, .75], [1.3, 0, .55]]) { const m = new THREE.Mesh(new THREE.CircleGeometry(r * k, 32), new THREE.MeshBasicMaterial({ color: dusk > .5 ? WORLD.clouds[0] : WORLD.clouds[1], fog: false })); m.position.set(x + dx * k, y + dy * k, -30 + dx * .01); scene.add(m); }
  const hemi = scene.userData.hemi = new THREE.HemisphereLight(dusk > .5 ? WORLD.skyLight[0] : WORLD.skyLight[1], '#4a2f45', dusk > .5 ? 2 : 1.25); scene.add(hemi);
  const sun = new THREE.DirectionalLight(dusk > .5 ? WORLD.sunLight[0] : WORLD.sunLight[1], dusk > .5 ? 2.1 : .5); sun.position.set(-3.5, 7, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, far: 40 }); sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; scene.add(sun);
  return scene;
}

export function lightUp(scene, k) { for (const w of scene.userData.win) w.o.material = w.v < k ? w.glow : w.dark; for (const m of scene.userData.lamps || []) m.emissiveIntensity = .05 + 1.45 * k; }
export function room() {
  reseed(11); const scene = new THREE.Scene(); scene.background = new THREE.Color('#2a1f3f');
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; scene.add(o); return o; }, B = (...a) => new THREE.BoxGeometry(...a);
  const wp = canvasTex(256, 256, (g, w) => { g.fillStyle = WORLD.wallpaper[0]; g.fillRect(0, 0, w, w); g.fillStyle = WORLD.wallpaper[1]; for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 30, w); g.fillStyle = WORLD.wallpaper[2]; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(i * 64 + 47, j * 64 + (i % 2) * 32 + 16, 6, 0, 7); g.fill(); } }, 5, 3);
  add(new THREE.PlaneGeometry(10, 6), new THREE.MeshStandardMaterial({ map: wp, roughness: 1 }), 0, 3, -1.2);
  add(B(10, .1, 8), mat(WORLD.floor[0]), 0, -.05, 2); add(B(10, .26, .1), mat('#efe0c0'), 0, .13, -1.14);
  for (let i = -8; i < 9; i++) add(B(.02, .02, 8), mat(WORLD.floor[1]), i * .55, 0, 2);
  add(B(1.3, 1.6, .1), mat('#efe0c0'), 1.35, 2.75, -1.15); add(B(1.1, 1.4, .12), new THREE.MeshStandardMaterial({ color: '#2b2f6b', emissive: '#2b2f6b', emissiveIntensity: .6 }), 1.35, 2.75, -1.14); add(B(.06, 1.4, .16), mat('#efe0c0'), 1.35, 2.75, -1.14); add(B(1.1, .06, .16), mat('#efe0c0'), 1.35, 2.75, -1.14);
  add(B(.9, .7, .08), mat('#c99a4a'), -1.3, 2.9, -1.15); add(B(.74, .54, .1), mat('#5a9a94'), -1.3, 2.9, -1.14); const c = add(new THREE.CircleGeometry(.14, 24), mat('#efe0c0'), -1.3, 2.92, -1.08); c.castShadow = false;
  scene.add(new THREE.HemisphereLight(WORLD.skyLight[0], '#5a3540', 1.7)); const s = new THREE.DirectionalLight('#ffc79a', 2); s.position.set(-3, 5, 6); s.castShadow = true; s.shadow.mapSize.set(2048, 2048); Object.assign(s.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); s.shadow.bias = -.0008; s.shadow.normalBias = .03; scene.add(s);
  return scene;
}

export class Stage {
  constructor(W, H) { const r = this.r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); r.setSize(W, H); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
    this.c = new EffectComposer(r, new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType })); this.p = new RenderPass(new THREE.Scene(), new THREE.Camera()); this.c.addPass(this.p); this.c.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), .28, .55, .82)); this.c.addPass(new OutputPass()); }
  draw(scene, cam) { this.p.scene = scene; this.p.camera = cam; this.c.render(); return this.r.domElement; }
}

export { THREE };
