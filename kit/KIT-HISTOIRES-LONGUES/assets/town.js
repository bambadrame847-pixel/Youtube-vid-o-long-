// town.js — la rue : maisons, herbe, arbres, lampadaires, voitures, nuages. Tout est fusionné par matière.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/RoundedBoxGeometry.js";
import { patch } from "./engine.js";
import { rng, V } from "./sb.js";
export const UT = { value: 0 };
const cache = new Map();
export function M(col, k = "plastic", o = {}) { const id = col + k + JSON.stringify(o); if (!cache.has(id)) { const m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.6, ...o }); m.userData.k = k; patch(m, k); cache.set(id, m); } return cache.get(id); }
export const rb = (w, h, d, m, r = 0.06) => { const x = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m); x.castShadow = x.receiveShadow = true; return x; };
export const cy = (a, b, h, m, s = 20) => { const x = new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, s), m); x.castShadow = x.receiveShadow = true; return x; };
export const sp = (r, m, s = 20) => { const x = new THREE.Mesh(new THREE.SphereGeometry(r, s, Math.ceil(s * 0.7)), m); x.castShadow = x.receiveShadow = true; return x; };
export const at = (p, o, x, y, z, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); p.add(o); return o; };
export function bake(g, into) { // fusionne les maillages statiques par matière
  g.updateMatrixWorld(true); const by = new Map();
  g.traverse((o) => { if (!o.isMesh) return; let q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); for (const k of Object.keys(q.attributes)) if (!["position", "normal", "uv"].includes(k)) q.deleteAttribute(k); q.applyMatrix4(o.matrixWorld); const id = o.material.uuid + o.castShadow; if (!by.has(id)) by.set(id, { m: o.material, c: o.castShadow, l: [] }); by.get(id).l.push(q); });
  for (const { m, c, l } of by.values()) { const x = new THREE.Mesh(mergeGeometries(l), m); x.castShadow = c; x.receiveShadow = true; into.add(x); }
}
export const WIN = new THREE.MeshStandardMaterial({ color: "#8cc9ee", roughness: 0.08, metalness: 0.2 });
export const BULB = new THREE.MeshStandardMaterial({ color: "#fff3cf", emissive: "#ffd98a", emissiveIntensity: 0 });
export const LAMPS = [];
export const HX = [-54, -36, -18, 0, 18, 36, 54];

function house(i, side) {
  const g = new THREE.Group(), cols = [["#f0bf4a", "#a8322b"], ["#4f9fd8", "#2d3f73"], ["#e8695a", "#5b2f2a"], ["#57b98a", "#7a3f2a"], ["#f4e6c8", "#c2452f"], ["#b583d6", "#3d2f5c"], ["#f28a3c", "#33506b"]];
  const [wc, rc] = cols[(i * 3 + side * 2 + 4) % 7], wall = M(wc, "siding", { roughness: 0.7 }), roof = M(rc, "roof", { roughness: 0.75 }), white = M("#f7f3ea", "planks", { roughness: 0.6 }), wood = M("#8a5430", "planks");
  at(g, rb(11, 0.9, 9, M("#9a8d80", "stone"), 0.05), 0, 0.45, 0); at(g, rb(10.8, 8, 8.8, wall, 0.05), 0, 4.4, 0);
  const tri = new THREE.Shape(); tri.moveTo(-5.4, 0); tri.lineTo(0, 3.9); tri.lineTo(5.4, 0); const gab = new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 8.8, bevelEnabled: false }), wall); gab.castShadow = true; at(g, gab, 0, 8.4, -4.4);
  for (const s of [-1, 1]) { const r = rb(7.6, 0.42, 10.6, roof, 0.1); at(g, r, s * 2.95, 10.35, 0, 0, 0, -s * 0.626); at(g, rb(0.35, 0.5, 10.8, white, 0.05), s * 5.95, 8.28, 0); }
  at(g, rb(0.6, 0.4, 10.8, roof, 0.15), 0, 12.45, 0);
  at(g, rb(1.5, 4, 1.5, M("#a8472f", "brick")), 3, 12, -2); at(g, rb(1.9, 0.35, 1.9, M("#8d8378", "stone")), 3, 14.1, -2);
  const win = (x, y, w = 2, h = 2.1) => { at(g, rb(w + 0.5, h + 0.5, 0.22, white), x, y, 4.45); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), WIN); at(g, p, x, y, 4.575); at(g, rb(0.13, h, 0.1, white, 0.02), x, y, 4.6); at(g, rb(w, 0.13, 0.1, white, 0.02), x, y + 0.1, 4.6); at(g, rb(w + 0.9, 0.2, 0.6, white), x, y - h / 2 - 0.3, 4.65); for (const s of [-1, 1]) at(g, rb(0.75, h + 0.4, 0.16, M(rc, "planks")), x + s * (w / 2 + 0.72), y, 4.47); };
  win(2.5, 3.1); win(2.5, 6.7); { const p = new THREE.Mesh(new THREE.CircleGeometry(0.75, 24), WIN); at(g, p, 0, 10.2, 4.47); const t = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.12, 8, 28), white); at(g, t, 0, 10.2, 4.47); }
  for (let k = 0; k < 7; k++) at(g, sp(0.26, M(["#ff4d6d", "#ffd23f", "#ff8c42", "#ffffff"][(k + i) % 4], "plastic"), 8), 1.6 + k * 0.3, 2.02 + (k % 2) * 0.12, 5.0); at(g, rb(2.5, 0.45, 0.6, wood), 2.5, 1.7, 4.95);
  // porche
  at(g, rb(4.6, 0.5, 2.6, M("#a77a52", "planks")), -2.6, 0.6, 5.6); at(g, rb(3, 0.3, 0.8, M("#a9a197", "stone")), -2.6, 0.17, 7.2); for (const s of [-1, 1]) { at(g, cy(0.16, 0.2, 6.1, white), -2.6 + s * 2, 3.85, 6.6); at(g, rb(0.1, 0.1, 2, white), -2.6 + s * 2, 1.9, 5.6); for (let k = 0; k < 4; k++) at(g, rb(0.1, 1.1, 0.1, white, 0.02), -2.6 + s * 2, 1.35, 4.9 + k * 0.5); }
  at(g, rb(5.2, 0.35, 3.2, roof), -2.6, 7.05, 5.8, 0.16);
  at(g, rb(3.1, 6.0, 0.2, white), -2.6, 3.7, 4.45); at(g, rb(2.6, 5.6, 0.25, M(["#b8322a", "#2d6f9e", "#2f7a4a"][(i + side) % 3], "planks")), -2.6, 3.65, 4.52); at(g, sp(0.13, M("#e0b23a", "metal", { metalness: 0.9, roughness: 0.25 }), 12), -1.6, 3.3, 4.75);
  at(g, rb(1.8, 0.08, 1, M("#7a4a2c", "wool")), -2.6, 0.9, 5.7); at(g, sp(0.16, BULB, 10), -0.6, 5.0, 4.75);
  return g;
}
function car(col, police) {
  const g = new THREE.Group(), p = M(col, "metal", { roughness: 0.28, metalness: 0.35 }), dk = M("#17191d", "plastic"), ch = M("#d7dce2", "metal", { metalness: 0.9, roughness: 0.2 }), gl = M("#24384a", "plastic", { roughness: 0.08, metalness: 0.5 });
  at(g, rb(8.6, 1.5, 3.7, p, 0.45), 0, 1.55, 0); at(g, rb(4.7, 1.5, 3.2, gl, 0.5), -0.4, 2.85, 0); at(g, rb(4.1, 0.25, 3.3, p, 0.12), -0.4, 3.6, 0); for (const x of [-2.6, -0.3, 1.85]) for (const s of [-1, 1]) at(g, rb(0.22, 1.4, 0.16, p, 0.04), x, 2.9, s * 1.6);
  for (const x of [-2.75, 2.75]) for (const s of [-1, 1]) { at(g, cy(0.82, 0.82, 0.62, dk, 28), x, 0.82, s * 1.65, Math.PI / 2); at(g, cy(0.45, 0.45, 0.68, ch, 20), x, 0.82, s * 1.65, Math.PI / 2); }
  for (const s of [-1, 1]) at(g, rb(0.35, 0.35, 3.8, ch, 0.12), s * 4.3, 1.05, 0); if (police) { at(g, rb(3.4, 1.0, 3.76, M("#f5f5f5", "metal", { roughness: 0.3 }), 0.1), -0.4, 1.6, 0); at(g, rb(0.9, 0.3, 2.4, dk, 0.1), -0.4, 3.85, 0); }
  return g;
}
export function buildTown() {
  const T = new THREE.Group(), st = new THREE.Group(), solids = [], r = rng(11);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(260, 14), M("#54575f", "asphalt", { roughness: 0.9 })); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.02, 12); road.receiveShadow = true; T.add(road);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(500, 420), M("#3f8f2c", "ground", { roughness: 1 })); gr.rotation.x = -Math.PI / 2; gr.position.y = -0.02; gr.receiveShadow = true; T.add(gr);
  for (const [z, s] of [[2.5, 1], [21.5, -1]]) { at(st, rb(260, 0.3, 5, M("#cfc8bd", "slabs", { roughness: 0.85 }), 0.02), 0, 0.15, z); at(st, rb(260, 0.36, 0.35, M("#a59e94", "slabs")), 0, 0.18, z + s * 2.55); }
  for (let i = 0; i < 26; i++) { const l = rb(3, 0.02, 0.34, M("#f4d24a", "asphalt")); l.castShadow = false; at(st, l, -125 + i * 10, 0.035, 12); }
  for (const side of [0, 1]) HX.forEach((x, i) => {
    const h = house(i, side), z = side ? 34 : -10; at(st, h, x, 0, z, 0, side ? Math.PI : 0, 0); solids.push(new THREE.Box3(V(x - 5.6, 0, z - 4.7), V(x + 5.6, 12.4, z + 4.7)));
    const s = side ? -1 : 1, px = x - 2.6 * s, zz = side ? 25.6 : -1.4; at(st, rb(2.2, 0.1, 3.6, M("#c9b79c", "slabs")), px, 0.06, zz);
    for (const [a, b] of [[x - 8.6, px - 1.5], [px + 1.5, x + 8.6]]) { const n = Math.floor((b - a) / 0.62); for (let k = 0; k <= n; k++) at(st, rb(0.36, 1.5, 0.12, M("#fbf8f0", "planks"), 0.05), a + (k * (b - a)) / n, 0.8, side ? 24.4 : -0.4); at(st, rb(b - a, 0.16, 0.14, M("#fbf8f0", "planks")), (a + b) / 2, 1.1, side ? 24.5 : -0.5); }
    const mb = new THREE.Group(); at(mb, rb(0.22, 2.3, 0.22, M("#7a4b2a", "planks")), 0, 1.15, 0); at(mb, rb(0.75, 0.75, 1.15, M(["#2b6cb0", "#c0392b", "#e0a52a"][i % 3], "metal", { roughness: 0.4 }), 0.25), 0, 2.5, 0); at(st, mb, px - 3.0, 0, side ? 24.0 : 0.3);
    for (let k = 0; k < 3; k++) { const b = sp(0.95 + r() * 0.35, M("#2f7d2c", "ground"), 14); at(st, b, x - 4.4 + k * 4.4 + r(), 0.75, side ? 28.6 : -4.4 + r() * 0.3); }
  });
  for (let i = 0; i < 8; i++) for (const side of [0, 1]) {
    const x = -63 + i * 18, z = side ? 20.2 : 3.9, g = new THREE.Group(), im = M("#20262b", "metal", { metalness: 0.6, roughness: 0.45 });
    at(g, cy(0.32, 0.42, 0.8, im), 0, 0.7, 0); at(g, cy(0.11, 0.15, 7, im), 0, 4, 0); at(g, cy(0.55, 0.3, 0.2, im), 0, 7.4, 0); at(g, cy(0.42, 0.28, 0.95, BULB, 14), 0, 7.95, 0); at(g, cy(0.1, 0.62, 0.5, im), 0, 8.65, 0); at(st, g, x, 0, z); LAMPS.push(V(x, 7.6, z)); solids.push(new THREE.Box3(V(x - 0.3, 0, z - 0.3), V(x + 0.3, 8, z + 0.3)));
  }
  for (const [x, z, c, ry] of [[-30, 7.4, "#e0392d", 0], [27, 7.4, "#2f6fd0", 0], [-8, 16.6, "#f0a82a", Math.PI], [44, 16.6, "#35a06a", Math.PI]]) { at(st, car(c), x, 0, z, 0, ry); solids.push(new THREE.Box3(V(x - 4.5, 0, z - 2), V(x + 4.5, 3.8, z + 2))); }
  // arbres
  const leaf = [], trunks = M("#6b4a30", "bark", { roughness: 0.95 });
  const trees = []; for (let i = 0; i < 8; i++) { trees.push([-63 + i * 18, -5 - r() * 2, 1], [-63 + i * 18, 29.5 + r() * 2, 1]); } for (let i = 0; i < 46; i++) trees.push([-130 + r() * 260, r() > 0.5 ? -26 - r() * 45 : 50 + r() * 40, 1.1 + r() * 0.7]);
  for (const [x, z, s] of trees) {
    at(st, cy(0.28 * s, 0.5 * s, 4.6 * s, trunks, 12), x, 2.3 * s, z); if (s === 1) solids.push(new THREE.Box3(V(x - 0.5, 0, z - 0.5), V(x + 0.5, 9, z + 0.5)));
    const blobs = [[0, 6.6, 0, 2.1], [1.4, 5.6, 0.4, 1.5], [-1.3, 5.7, -0.4, 1.6], [0.2, 5.4, 1.3, 1.4], [-0.2, 7.9, -0.2, 1.4]], n = s === 1 ? 190 : 60;
    for (const [bx, by, bz, br] of blobs) { for (let k = 0; k < n; k++) { const a = r() * 6.283, c = r() * 2 - 1, q = Math.sqrt(1 - c * c), d = br * (0.82 + r() * 0.3); leaf.push([x + (bx + q * Math.cos(a) * d) * s, (by + c * d) * s, z + (bz + q * Math.sin(a) * d) * s, q * Math.cos(a), c, q * Math.sin(a), s * (s === 1 ? 1 : 1.9)]); } const core = sp(br * 0.86 * s, M("#22601f", "ground"), 10); at(st, core, x + bx * s, by * s, z + bz * s); }
  }
  bake(st, T);
  const sway = (amp) => (s) => { s.uniforms.uT = UT; s.vertexShader = "uniform float uT;\n" + s.vertexShader.replace("#include <begin_vertex>", `#include <begin_vertex>\nvec3 ip=instanceMatrix[3].xyz;float wv=sin(uT*1.9+ip.x*.35+ip.z*.22)+.5*sin(uT*4.1+ip.x*1.3);transformed.x+=${amp};`); };
  const im = (geo, mat, n, f, shadow) => { const m = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D(), c = new THREE.Color(); for (let i = 0; i < n; i++) { f(i, o, c); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c); } m.castShadow = !!shadow; m.receiveShadow = true; m.frustumCulled = false; T.add(m); return m; };
  const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute([0, -0.3, 0, 0.2, 0, 0.06, 0, 0.36, 0, 0, -0.3, 0, 0, 0.36, 0, -0.2, 0, 0.06], 3)); lg.setAttribute("normal", new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3));
  const lm = new THREE.MeshStandardMaterial({ roughness: 0.7, side: THREE.DoubleSide }); lm.onBeforeCompile = sway("wv*.05"); const vv = new THREE.Vector3();
  im(lg, lm, leaf.length, (i, o, c) => { const l = leaf[i]; o.position.set(l[0], l[1], l[2]); vv.set(l[0] + l[3] + r() - 0.5, l[1] + l[4] + r() - 0.5, l[2] + l[5] + r() - 0.5); o.lookAt(vv); o.rotateZ(r() * 6.28); o.scale.setScalar(l[6] * (0.9 + r() * 0.7)); c.setHSL(0.27 + r() * 0.07, 0.62, 0.2 + r() * 0.16); }, true);
  const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute([-0.045, 0, 0, 0.045, 0, 0, 0.03, 0.4, 0.05, -0.045, 0, 0, 0.03, 0.4, 0.05, -0.03, 0.4, 0.05, -0.03, 0.4, 0.05, 0.03, 0.4, 0.05, 0.01, 0.78, 0.2], 3)); bg.setAttribute("normal", new THREE.Float32BufferAttribute(Array(9).fill([0, 1, 0.25]).flat(), 3));
  const bm = new THREE.MeshStandardMaterial({ roughness: 0.75, side: THREE.DoubleSide }); bm.onBeforeCompile = sway("wv*.09*position.y");
  const lawn = () => { const z = r() > 0.35 ? -6.5 + r() * 6 : 24.6 + r() * 6; return [-72 + r() * 144, z]; }; const onPath = (x, z) => HX.some((h) => Math.abs(x - (z < 0 ? h - 2.6 : h + 2.6)) < 1.25);
  im(bg, bm, 62000, (i, o, c) => { let p = lawn(); while (onPath(...p)) p = lawn(); o.position.set(p[0], 0, p[1]); o.rotation.set(0, r() * 6.28, 0); const s = 0.75 + r() * 0.7; o.scale.set(s * 1.3, s, s); c.setHSL(0.255 + r() * 0.05, 0.7, 0.24 + r() * 0.17); });
  im(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshStandardMaterial({ roughness: 0.6 }), 900, (i, o, c) => { let p = lawn(); while (onPath(...p)) p = lawn(); o.position.set(p[0], 0.62 + r() * 0.25, p[1]); o.rotation.set(0, 0, 0); o.scale.set(1.2, 0.6, 1.2); c.set(["#ffffff", "#ffd23f", "#ff5d7a", "#ff9a3c", "#b46cff"][Math.floor(r() * 5)]); });
  // collines + nuages
  const hill = new THREE.Group(); for (let i = 0; i < 15; i++) { const h = sp(1, M(["#3c8a33", "#479a3c", "#357a3a"][i % 3], "ground"), 28); h.castShadow = false; h.scale.set(42 + r() * 30, 16 + r() * 20, 34); at(hill, h, -210 + i * 30, -5, i % 2 ? -130 - r() * 30 : 150); } for (const s of [-1, 1]) { const h = sp(1, M("#3c8a33", "ground"), 28); h.castShadow = false; h.scale.set(40, 26, 80); at(hill, h, s * 190, -6, 10); } bake(hill, T);
  const cloudM = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, emissive: "#cfe2ff", emissiveIntensity: 0.35 }), clouds = new THREE.Group(); for (let i = 0; i < 16; i++) { const x = -190 + i * 25, y = 48 + r() * 34, z = i % 3 ? -115 - r() * 40 : 130; for (let k = 0; k < 7; k++) { const b = sp(4 + r() * 4, cloudM, 14); b.castShadow = false; b.scale.y = 0.75; at(clouds, b, x + (k - 3) * 4.4, y + Math.sin(k * 1.9) * 2, z + r() * 4); } } const cg = new THREE.Group(); bake(clouds, cg); cg.traverse((o) => (o.receiveShadow = false)); T.add(cg);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, s: { value: 0 } }, vertexShader: "varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 p;uniform vec3 a,b;uniform float s;float h(vec3 q){return fract(sin(dot(floor(q),vec3(12.9,78.2,37.7)))*43758.5);}void main(){vec3 n=normalize(p);float k=pow(clamp(n.y*1.6,0.,1.),.6);vec3 c=mix(b,a,k);vec3 q=n*95.;float st=step(.9955,h(q))*smoothstep(.5,.1,length(fract(q)-.5));gl_FragColor=vec4(c+st*s*k*2.5,1.);}" })); sky.frustumCulled = false; T.add(sky);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(11, 28, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.6, 1.3), fog: false })); moon.position.set(150, 120, -150); T.add(moon);
  const police = car("#1d3f9e", true); const pg = new THREE.Group(); bake(police, pg); T.add(pg);
  return { T, solids, sky, moon, cloudM, police: pg };
}
