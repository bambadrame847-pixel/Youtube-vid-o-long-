// Moteur : shaders globaux (contour + onde de gel), matériaux, géométries, maths.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export { THREE };

/* ---------- onde de gel du temps : rayon autour d'un centre, appliquée à tous les matériaux ---------- */
export const G = {
  uFreezeC: { value: new THREE.Vector3() }, uFreezeR: { value: 0 }, uRing: { value: 0 },
};
const C = THREE.ShaderChunk;
C.clipping_planes_pars_vertex += `\nuniform float uOutline; varying vec3 vWP;\n`;
C.clipping_planes_pars_fragment += `\nuniform vec3 uFreezeC; uniform float uFreezeR,uRing,uKeep; varying vec3 vWP;\n`;
C.project_vertex = `
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
vWP = (modelMatrix * mvPosition).xyz;
mvPosition = modelViewMatrix * mvPosition;
if (uOutline > 0.0) mvPosition.xyz += normalize(normalMatrix * normal) * uOutline * (0.55 + 0.09 * -mvPosition.z);
gl_Position = projectionMatrix * mvPosition;`;
C.dithering_fragment += `
if (uFreezeR > 0.0) {
  float fd = distance(vWP, uFreezeC);
  float fk = (1.0 - smoothstep(uFreezeR - 1.2, uFreezeR, fd)) * (1.0 - uKeep);
  vec3 fc = gl_FragColor.rgb; float fl = dot(fc, vec3(.3,.59,.11));
  vec3 cold = mix(vec3(.06,.09,.30), vec3(.76,.90,1.0), pow(fl, 1.02));
  fc = mix(fc, mix(fc, cold, .84), fk);
  fc += (1.0 - smoothstep(0.0, .9, abs(fd - uFreezeR))) * vec3(.45,.8,1.) * uRing * (1.0 - uKeep);
  gl_FragColor.rgb = fc;
}`;
THREE.Material.prototype.onBeforeCompile = function (s) {
  Object.assign(s.uniforms, G, {
    uKeep: { value: this.userData.keep ? 1 : 0 }, uOutline: { value: this.userData.outline || 0 },
  });
};

/* ---------- maths ---------- */
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = k => (k = clamp(k), k * k * (3 - 2 * k));
export const out = k => 1 - Math.pow(1 - clamp(k), 3);
export const inn = k => Math.pow(clamp(k), 3);
export const back = k => { k = clamp(k) - 1; return 1 + 2.7 * k * k * k + 1.7 * k * k; };
export const seg = (t, a, b) => clamp((t - a) / (b - a));
const mixv = (a, b, k) => Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], k)) : lerp(a, b, k);
/** images clés : kf(t, [[t0,v0],[t1,v1,ease?]...]) — v nombre ou tableau */
export function kf(t, ks) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t <= ks[i][0])
    return mixv(ks[i - 1][1], ks[i][1], (ks[i][2] || smooth)(seg(t, ks[i - 1][0], ks[i][0])));
  return ks[ks.length - 1][1];
}
export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- textures dessinées ---------- */
export function canvasTex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1] ?? rep[0]); }
  return t;
}
export function speckle(x, w, h, n, cols, s = 3, seed = 1) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) { x.fillStyle = cols[r() * cols.length | 0]; const k = s * (.4 + r()); x.fillRect(r() * w, r() * h, k, k); }
}

/* ---------- matériaux ---------- */
export const INK = '#1d1450';
const grad = (() => {
  const d = new Uint8Array([135, 150, 205, 248, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 8, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
})();
const cache = new Map();
const memo = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
/** matériau personnage : aplat doux */
export const toon = (color, keep = false, glow = .38) => memo('t' + color + keep + glow, () => {
  const m = new THREE.MeshToonMaterial({ color, gradientMap: grad, emissive: color, emissiveIntensity: glow }); m.userData.keep = keep; return m;
});
export const inkMat = (keep = false, w = .017) => memo('i' + keep + w, () => {
  const m = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }); m.userData = { keep, outline: w }; return m;
});
export const mat = (color, o = {}) => memo('m' + color + JSON.stringify(o), () => new THREE.MeshStandardMaterial({ color, roughness: .85, ...o }));
export const texMat = (map, o = {}) => new THREE.MeshStandardMaterial({ map, roughness: .9, ...o });
export const flat = (map, o = {}) => new THREE.MeshBasicMaterial({ map, toneMapped: false, ...o });

/* ---------- géométries ---------- */
export function mesh(g, m, p, parent, cast = true) {
  const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; if (p) o.position.set(...p); parent?.add(o); return o;
}
/** ajoute un maillage + sa coque de contour */
export function inked(g, m, parent, keep = false, w = .017) {
  const o = mesh(g, m, null, parent); o.receiveShadow = false;
  const k = new THREE.Mesh(g, inkMat(keep, w)); o.add(k); k.frustumCulled = false; return o;
}
/** boîte avec UV en mètres */
export function box(w, h, d, m, p, parent, uv = 1) {
  const g = new THREE.BoxGeometry(w, h, d), a = g.attributes.uv;
  const s = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let i = 0; i < 24; i++) { const [su, sv] = s[i / 4 | 0]; a.setXY(i, a.getX(i) * su * uv, a.getY(i) * sv * uv); }
  return mesh(g, m, p, parent);
}
export const rbox = (w, h, d, r, m, p, parent) => mesh(new RoundedBoxGeometry(w, h, d, 4, r), m, p, parent);
export const RBox = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 4, r);
export const cyl = (r1, r2, h, m, p, parent, n = 20) => mesh(new THREE.CylinderGeometry(r1, r2, h, n), m, p, parent);
export const ball = (r, m, p, parent, sc) => { const o = mesh(new THREE.SphereGeometry(r, 28, 20), m, p, parent); if (sc) o.scale.set(...sc); return o; };
/** panneau dessiné, non éclairé ou éclairé */
export function panel(w, h, draw, p, parent, lit = true, res = 256) {
  const t = canvasTex(w * res | 0, h * res | 0, draw);
  const o = mesh(new THREE.PlaneGeometry(w, h), lit ? texMat(t) : flat(t), p, parent, false); return o;
}
/** fusionne un décor statique par matériau (beaucoup moins d'appels GPU) */
export function bake(group) {
  group.updateMatrixWorld(true); const by = new Map(), inv = group.matrixWorld.clone().invert();
  group.traverse(o => {
    if (!o.isMesh) return; let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(inv.clone().multiply(o.matrixWorld));
    const key = o.material.uuid + o.castShadow; (by.get(key) || by.set(key, { m: o.material, c: o.castShadow, l: [] }).get(key)).l.push(g);
  });
  group.clear();
  for (const { m, c, l } of by.values()) mesh(mergeGeometries(l), m, null, group, c);
  return group;
}

/* ---------- tube souple (bras, jambes, doigts) ---------- */
export class Tube {
  constructor(n = 14, k = 12) {
    this.n = n; this.k = k; this.cap = 4; this.rows = n + 1 + 2 * this.cap;
    const N = this.rows * (k + 1), g = this.geo = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(N * 2), 2));
    const ix = []; for (let i = 0; i < this.rows - 1; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j, b = a + k + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
    g.setIndex(ix);
  }
  /** f(s)->Vector3 , rad(s)->rayon , s de s0 à s1 */
  set(f, rad, s0 = 0, s1 = 1) {
    const { n, k, cap, rows, geo } = this, P = geo.attributes.position, N = geo.attributes.normal;
    const e = .002, T = s => f(Math.min(1, s + e)).sub(f(Math.max(0, s - e))).normalize();
    let ref = V(0, 0, 1); const t0 = T(s0); if (Math.abs(t0.z) > .8) ref = V(1, 0, 0);
    let U = ref.clone().addScaledVector(t0, -ref.dot(t0)).normalize();
    for (let i = 0; i < rows; i++) {
      let s, a = 0; // a = angle de calotte
      if (i < cap) { s = s0; a = -(1 - i / cap) * Math.PI / 2; } else if (i > cap + n) { s = s1; a = (i - cap - n) / cap * Math.PI / 2; } else s = lerp(s0, s1, (i - cap) / n);
      const t = T(s), c = f(s), r = rad(s); U.addScaledVector(t, -U.dot(t)).normalize(); const W = t.clone().cross(U);
      const ca = Math.max(Math.cos(a), .001), sa = Math.sin(a); c.addScaledVector(t, r * sa * .8);
      for (let j = 0; j <= k; j++) {
        const h = j / k * Math.PI * 2, d = U.clone().multiplyScalar(Math.cos(h)).addScaledVector(W, Math.sin(h)), q = i * (k + 1) + j;
        P.setXYZ(q, c.x + d.x * r * ca, c.y + d.y * r * ca, c.z + d.z * r * ca);
        N.setXYZ(q, d.x * ca + t.x * sa, d.y * ca + t.y * sa, d.z * ca + t.z * sa);
      }
    }
    P.needsUpdate = N.needsUpdate = true; return this;
  }
}
export const bez = (a, c, b) => s => V(0, 0, 0).addScaledVector(a, (1 - s) * (1 - s)).addScaledVector(c, 2 * s * (1 - s)).addScaledVector(b, s * s);
/** courbe à deux os passant par l'articulation ; renvoie {f, end} */
export function limb(a, b, l1, l2, pole) {
  let d = b.clone().sub(a), L = d.length(); const M = (l1 + l2) * .995; if (L > M) { b = a.clone().addScaledVector(d, M / L); L = M; d = b.clone().sub(a); }
  L = Math.max(L, .05); d.normalize(); const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(), m = a.clone().addScaledVector(d, x).addScaledVector(p, h * .85);
  const c = m.clone().multiplyScalar(2).addScaledVector(a, -.5).addScaledVector(b, -.5);
  return { f: bez(a, c, b), end: b, dir: b.clone().sub(c).normalize() };
}
