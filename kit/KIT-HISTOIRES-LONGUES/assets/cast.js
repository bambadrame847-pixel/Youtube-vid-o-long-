// cast.js — personnages, ombres vivantes, accessoires
import { CFG } from "./config.js";
import * as THREE from "three";
import { makeChar } from "./char.js";
import { patch, scene } from "./engine.js";
import { M, rb, cy, sp, at } from "./town.js";
import { V, rng, lerp } from "./sb.js";

// ---------- ombres ----------
const flatM = new THREE.MeshBasicMaterial({ color: "#060410", transparent: true, opacity: 0.74, depthWrite: false, side: THREE.DoubleSide, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 });
export const RIM = { value: 1 };
const standM = new THREE.ShaderMaterial({ uniforms: { k: RIM }, side: THREE.DoubleSide, vertexShader: "varying vec3 n,p;void main(){n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}", fragmentShader: "varying vec3 n,p;uniform float k;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(-p))),2.2);gl_FragColor=vec4(vec3(.008,.006,.02)+vec3(.16,.1,.42)*f*k,1.);}" });
const eyeM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.75, 2), side: THREE.DoubleSide, depthTest: true, transparent: true, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -16 });
export const SHADOWS = [];
export function makeShadow(o, extra) {
  const c = makeChar(o), G = new THREE.Group(); G.matrixAutoUpdate = false; G.add(c.root); scene.add(G);
  c.faceMat.visible = false; extra && extra(c);
  const ms = []; c.root.traverse((m) => { if (m.isMesh) { if (m.material === c.faceMat) return; m.material = Array.isArray(m.material) ? m.material.map(() => flatM) : flatM; m.castShadow = m.receiveShadow = false; m.renderOrder = 3; ms.push(m); } });
  const eyes = new THREE.Group(); c.head.add(eyes); const e = [-1, 1].map((s) => { const x = new THREE.Mesh(new THREE.CircleGeometry(0.15, 72), eyeM); x.position.set(s * 0.25, 0.57, 0.72); x.renderOrder = 5; eyes.add(x); return x; });
  let flat = true; c.G = G; c.eyes = eyes;
  // k = 0 : à plat au sol, 1 : debout ; wall = z du mur
  c.mode = (k, y0 = 0, lx = 0.34, lz = 0.62, wall = null) => {
    const want = k < 0.03 || wall !== null; if (want !== flat) { flat = want; for (const m of ms) m.material = Array.isArray(m.material) ? m.material.map(() => (want ? flatM : standM)) : want ? flatM : standM; }
    if (wall !== null) G.matrix.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0.004, wall, 0, 0, 0, 1);
    else { const h = lerp(0.012, 1, k), q = 1 - k, y = y0 + (want ? 0.03 : 0); G.matrix.set(1, lx * q, 0, -lx * q * y0, 0, h, 0, y - h * y0, 0, lz * q, 1, -lz * q * y0, 0, 0, 0, 1); }
    G.matrixWorldNeedsUpdate = true;
  };
  c.blink = (open, look = 0, big = 1) => { eyes.visible = open > 0; e.forEach((x, i) => { x.scale.set(big, Math.max(0.05, open) * big * 1.25, 1); x.rotation.z = look * (i ? -1 : 1); }); };
  c.copy = (a) => { c.scale = a.scale; c.root.position.copy(a.root.position); c.root.rotation.copy(a.root.rotation); c.root.scale.copy(a.root.scale); c.hips.position.copy(a.hips.position); c.hips.rotation.copy(a.hips.rotation); c.neck.rotation.copy(a.neck.rotation); for (let i = 0; i < 2; i++) { c.arms[i].rotation.copy(a.arms[i].rotation); c.legs[i].rotation.copy(a.legs[i].rotation); } };
  c.clear = () => { c.reset(); G.visible = false; for (const a of c.arms) a.scale.setScalar(1); c.mode(0); c.blink(0); c.owned = false; }; SHADOWS.push(c); c.clear(); return c;
}

// ---------- personnages ----------
const curls = (c, col, n = 95) => { const m = M(col, "hair", { roughness: 0.7 }), r = rng(5); for (let i = 0; i < n; i++) { const a = r() * 6.283, e = Math.pow(r(), 0.75) * 1.45, front = Math.cos(a) > 0.55; const y = 1.0 + Math.sin(e) * 0.5 - (e < 0.35 && !front ? r() * 0.45 : 0), q = Math.cos(e * 0.96) * 0.74; const b = sp(0.15 + r() * 0.07, m, 10); at(c.head, b, Math.sin(a) * q, y, Math.cos(a) * q * 0.97); } };
const finish = (c) => { const hand = (o) => c.skin; c.root.traverse((m) => { if (!m.isMesh) return; for (const x of Array.isArray(m.material) ? m.material : [m.material]) { if (x === c.faceMat || x.transparent) continue; patch(x, x === c.skin ? "skin" : x.map || x.roughness === 0.6 || x.roughness === 0.65 ? "fabric" : "plastic", "local", 1); } }); return c; };
const DEF = {
  heros: { skin: "#7a4a2c", hair: "curly", hairColor: "#1a100b", shirtColor: "#ff7414", pants: "#2c5aa6", shoes: "#f5f5f5", seed: 5, ...CFG.LOOK },
  rival: { skin: "#f0c39a", hair: "spiky", hairColor: "#f0bd34", shirtColor: "#cf1f2c", pants: "#23252e", shoes: "#c9202c", seed: 9, shirt: (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 118, w, 34); g.fillRect(0, 162, w, 8); } },
  maman: { skin: "#7f4f31", hair: "long", hairColor: "#1c110c", lashes: true, shirtColor: "#f2c230", pants: "#3a3f78", shoes: "#8a3a2a", seed: 11, shirt: (g, w, h) => { g.fillStyle = "rgba(255,255,255,.55)"; for (let i = 0; i < 6; i++) g.fillRect(0, 40 + i * 36, w, 8); } },
  mamie: { skin: "#84553a", hair: "bun", hairColor: "#d9d7de", lashes: true, glasses: true, shirtColor: "#8f3fb0", pants: "#4a3a6a", shoes: "#ff7fa8", seed: 15, shirt: (g, w, h) => { g.fillStyle = "#f6e7d2"; g.beginPath(); g.moveTo(w / 2 - 44, 0); g.lineTo(w / 2, 100); g.lineTo(w / 2 + 44, 0); g.fill(); g.fillStyle = "#ffd65a"; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(w / 2, 120 + i * 36, 8, 0, 7); g.fill(); } } },
  soeur: { skin: "#84553a", hair: "pigtails", hairColor: "#1c110c", bow: "#ff4f7a", lashes: true, shirtColor: "#f7d23c", pants: "#ff8fb0", shoes: "#c9302c", seed: 16, shirt: (g, w, h) => { g.fillStyle = "#fff"; for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(20 + (i * 61) % 230, 40 + Math.floor(i / 4) * 54, 11, 0, 7); g.fill(); } } },
  facteur: { skin: "#e9bb90", hair: "short", hairColor: "#7a3f1c", shirtColor: "#2463b8", pants: "#1e2f56", shoes: "#2a1d14", seed: 18, shirt: (g, w, h) => { g.fillStyle = "#f7d23c"; g.fillRect(0, 150, w, 14); g.font = "bold 44px sans-serif"; g.textAlign = "center"; g.fillText(CFG.TXT.poste, w / 2, 128); } },
  maitresse: { skin: "#f0c8a4", hair: "bun", hairColor: "#a8431f", lashes: true, glasses: true, shirtColor: "#1f8f7a", pants: "#3f2f4a", shoes: "#7a2a3a", seed: 12, shirt: (g, w, h) => { g.fillStyle = "#f5f0e0"; g.fillRect(w / 2 - 26, 0, 52, h); } },
  agent: { skin: "#c98f63", hair: "short", hairColor: "#17110f", shirtColor: "#1b3378", pants: "#131b36", shoes: "#111", seed: 20, shirt: (g, w, h) => { g.fillStyle = "#f2c230"; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * 0.628 - 1.57, r = k % 2 ? 12 : 28; g.lineTo(80 + Math.cos(a) * r, 90 + Math.sin(a) * r); } g.fill(); } },
  garcon: { skin: "#84553a", hair: "short", hairColor: "#2a1a10", shirtColor: "#6f7f4a", pants: "#5a4632", shoes: "#c8452a", seed: 31, shirt: (g, w, h) => { g.fillStyle = "#e9dcc0"; g.fillRect(w / 2 - 34, 0, 68, 60); g.fillStyle = "#4a3622"; g.fillRect(52, 0, 20, h); g.fillRect(w - 72, 0, 20, h); } },
  petite: { skin: "#84553a", hair: "long", hairColor: "#1c110c", lashes: true, shirtColor: "#b48fd8", pants: "#e8dcf4", shoes: "#5a3a2a", seed: 32 },
  ob1: { skin: "#e9bb90", hair: "short", hairColor: "#7a3f1c", shirtColor: "#8fc0f0", pants: "#8fc0f0", shoes: "#f2f2f2", seed: 41, shirt: (g, w, h) => { g.fillStyle = "#fff"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(34 + (i % 3) * 92, 50 + Math.floor(i / 3) * 78, 16, 0, 7); g.fill(); } } },
  ob2: { skin: "#f3d2b4", hair: "pigtails", hairColor: "#a8632a", bow: "#4a6fb0", lashes: true, shirtColor: "#e9e2f2", pants: "#c9bfe0", shoes: "#2a1a14", seed: 42, shirt: (g, w, h) => { g.fillStyle = "#4a6fb0"; g.fillRect(0, 170, w, 26); g.fillStyle = "#fff"; g.beginPath(); g.arc(w / 2, 0, 74, 0, Math.PI); g.fill(); } },
  ob3: { skin: "#6f4329", hair: "curly", hairColor: "#111", shirtColor: "#9aa3ad", pants: "#5a3a7a", shoes: "#3a2414", seed: 43, shirt: (g, w, h) => { g.fillStyle = "#c3141c"; g.fillRect(w / 2 - 18, 30, 36, 170); g.fillRect(w / 2 - 70, 80, 140, 36); } },
  ob4: { skin: "#d9a57c", hair: "bun", hairColor: "#1a1216", lashes: true, shirtColor: "#f08ab0", pants: "#3f6fb0", shoes: "#fff", seed: 44, shirt: (g, w, h) => { g.fillStyle = "#ffe066"; g.beginPath(); g.arc(w / 2, 120, 48, 0, 7); g.fill(); } },
  ob5: { skin: "#f0c39a", hair: "spiky", hairColor: "#3a2414", shirtColor: "#2fa87a", pants: "#4a4f5c", shoes: "#d23b3b", seed: 45, shirt: (g, w, h) => { g.fillStyle = "#fff"; g.fillRect(0, 90, w, 22); g.fillRect(0, 140, w, 22); } },
  maire: { skin: "#f0c8a4", hair: "slick", hairColor: "#6b6b70", glasses: true, shirtColor: "#2a2f45", pants: "#1c2030", shoes: "#111", seed: 22, shirt: (g, w, h) => { g.fillStyle = "#fff"; g.beginPath(); g.moveTo(w / 2 - 40, 0); g.lineTo(w / 2, 90); g.lineTo(w / 2 + 40, 0); g.fill(); g.fillStyle = "#c0262d"; g.fillRect(w / 2 - 8, 10, 16, 70); g.fillStyle = "#2b59c3"; g.save(); g.translate(w / 2, h / 2); g.rotate(-0.7); g.fillRect(-200, -22, 400, 15); g.fillStyle = "#fff"; g.fillRect(-200, -7, 400, 15); g.fillStyle = "#d22a2a"; g.fillRect(-200, 8, 400, 15); g.restore(); } },
  maman2: { skin: "#f2c8a0", hair: "long", hairColor: "#f0bd34", lashes: true, shirtColor: "#2fae8a", pants: "#2f3f6a", shoes: "#f05a7a", seed: 23, shirt: (g, w, h) => { g.fillStyle = "#ffffff"; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(30 + (i % 4) * 66, 40 + Math.floor(i / 4) * 70, 13, 0, 7); g.fill(); } } },
  kid1: { skin: "#e8b98e", hair: "spiky", hairColor: "#1d1d22", shirtColor: "#2a6be0", pants: "#333a48", shoes: "#d23b3b", seed: 4, shirt: (g, w, h) => { g.fillStyle = "#fff"; g.font = "bold 58px sans-serif"; g.textAlign = "center"; g.fillText(CFG.TXT.tshirt, w / 2, 130); } },
  kid2: { skin: "#f3cfae", hair: "pigtails", hairColor: "#c24a1c", bow: "#35c0a0", lashes: true, shirtColor: "#b04fd0", pants: "#3a5a9a", shoes: "#333", seed: 8 },
  kid3: { skin: "#6f4329", hair: "short", hairColor: "#111", shirtColor: "#2fa84c", pants: "#2c2c35", shoes: "#fff", seed: 6, shirt: (g, w, h) => { g.fillStyle = "#fff"; g.font = "bold 90px sans-serif"; g.textAlign = "center"; g.fillText("23", w / 2, 160); } },
};
const capHat = (c, col) => { const m = M(col, "wool"), h = new THREE.Group(); at(h, cy(0.95, 0.8, 0.42, m, 32), 0, 0.28, 0); at(h, cy(0.8, 0.8, 0.22, M("#111522", "plastic"), 32), 0, 0.02, 0); const v = cy(0.55, 0.6, 0.07, M("#111522", "plastic", { roughness: 0.25 }), 24); v.scale.z = 0.7; at(h, v, 0, -0.06, 0.66, 0.2); at(h, sp(0.13, M("#f2c230", "metal", { metalness: 0.8, roughness: 0.25 }), 12), 0, 0.25, 0.86); at(c.head, h, 0, 1.28, 0); };
const hood = (c, col) => { const m = M(col, "fabric", { roughness: 0.8 }); const t = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.22, 12, 28), m); t.castShadow = t.receiveShadow = true; at(c.torso, t, 0, 1.03, -0.12, Math.PI / 2 + 0.25); at(c.torso, rb(1.25, 0.62, 0.14, m, 0.07), 0, -0.45, 0.5); for (const s of [-1, 1]) { at(c.torso, cy(0.045, 0.045, 0.75, M("#ffffff", "wool")), s * 0.28, 0.5, 0.55); at(c.torso, sp(0.07, M("#ffffff", "wool"), 8), s * 0.28, 0.12, 0.55); } };
for (const k in CFG.PERSOS || {}) DEF[k] = { seed: 50 + Object.keys(DEF).length, ...(DEF[k] || {}), ...CFG.PERSOS[k] };
export const C = {}, O = {};
for (const k in DEF) { const c = (C[k] = makeChar(DEF[k])); c.name = k; scene.add(c.root); finish(c); }
if (DEF.heros.hair === "curly") curls(C.heros, DEF.heros.hairColor); hood(C.heros, DEF.heros.hood || DEF.heros.shirtColor); capHat(C.facteur, "#1f57a8"); capHat(C.agent, "#16265c");
at(C.rival.torso, cy(0.5, 0.5, 0.1, M("#f2c230", "metal", { metalness: 0.2, roughness: 0.5 }), 5), 0, 0.35, 0.53, Math.PI / 2);
for (const k of Object.keys(DEF)) { const s = (O[k] = makeShadow(DEF[k])); if (k === "heros" && DEF.heros.hair === "curly") curls(s, "#1a100b"), s.head.traverse((m) => { if (m.isMesh && m.material !== s.faceMat && m.material.userData.k === "hair") { m.material = flatM; m.castShadow = false; m.renderOrder = 3; } }); C[k].sh = s; }
// les boucles de l'ombre de héros changent aussi de matière
{ const s = O.heros, balls = []; s.head.traverse((m) => { if (m.isMesh && m.geometry.type === "SphereGeometry" && m.geometry.parameters.radius < 0.23) balls.push(m); }); const old = s.mode; s.mode = (k, ...a) => { old(k, ...a); const f = k < 0.03 || (a[3] ?? null) !== null; for (const b of balls) b.material = f ? flatM : standM; }; }

O.girl = makeShadow(DEF.soeur); // l'ombre perdue (petite soeur… ou géante)

// ---------- accessoires ----------
export const PR = {};
const hold = (c, arm, o, x = 0, y = -1.95, z = 0.35) => { at(c.arms[arm], o, x, y, z); return o; };
const reg = (n, o) => { PR[n] = o; o.visible = false; return o; };
function nightlight() { // veilleuse champignon
  const g = new THREE.Group(), em = new THREE.MeshStandardMaterial({ color: "#ffd27a", emissive: "#ff9a2a", emissiveIntensity: 1.2, roughness: 0.4 }); at(g, cy(0.2, 0.3, 0.5, new THREE.MeshStandardMaterial({ color: "#fff0d0", emissive: "#ffc27a", emissiveIntensity: 0.6 }), 24), 0, 0.25, 0);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.52, 28, 16, 0, 6.3, 0, Math.PI / 2), em); cap.scale.y = 0.8; at(g, cap, 0, 0.45, 0); for (let i = 0; i < 7; i++) { const a = i * 0.9, d = sp(0.09, new THREE.MeshStandardMaterial({ color: "#fff", emissive: "#fff4d8", emissiveIntensity: 2 }), 10); d.scale.y = 0.5; at(g, d, Math.sin(a) * 0.36, 0.66 + 0.12 * (i % 2), Math.cos(a) * 0.36); } g.em = em; return g;
}
reg("veil", nightlight()); scene.add(PR.veil);
reg("veilH", hold(C.heros, 1, nightlight(), 0, -2.05, 0.1)); PR.veilH.rotation.x = Math.PI; // bras levé : lampe vers le haut
reg("veilF", hold(C.heros, 1, nightlight(), 0, -1.95, 0.55)); PR.veilF.rotation.x = Math.PI / 2;
const torch = () => { const g = new THREE.Group(); at(g, cy(0.16, 0.16, 0.9, M("#2a2d33", "metal", { metalness: 0.6, roughness: 0.4 })), 0, -0.4, 0); at(g, cy(0.28, 0.2, 0.3, M("#e0392d", "plastic")), 0, -0.95, 0, Math.PI); at(g, cy(0.24, 0.24, 0.04, new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.6, 3.6) })), 0, -1.12, 0); return g; };
const beamM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 1 } }, vertexShader: "varying vec2 u;varying vec3 n,p;void main(){u=uv;n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}", fragmentShader: "varying vec2 u;varying vec3 n,p;uniform float k;void main(){float f=pow(abs(dot(normalize(n),normalize(-p))),1.6);gl_FragColor=vec4(vec3(1.,.9,.62)*f*pow(u.y,1.7)*.55*k,1.);}" });
export const beam = (L = 26, R = 5.5) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.22, R, L, 40, 1, true), beamM); b.geometry.translate(0, -L / 2, 0); b.castShadow = false; return b; };
for (const k of ["facteur", "maitresse", "maman", "heros", "rival"]) { const t = torch(); at(t, beam(), 0, -1.1, 0); reg("torch_" + k, hold(C[k], 1, t, 0, -1.9, 0.15)); }
reg("phares", new THREE.Group()); for (const s of [-1, 1]) at(PR.phares, beam(34, 7), 4.4, 1.5, s * 1.25, 0, 0, Math.PI / 2 + 0.22); for (const s of [-1, 1]) at(PR.phares, sp(0.3, new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 5.6, 4.6) }), 12), 4.35, 1.5, s * 1.25); scene.add(PR.phares);
const colis = (m) => { const g = new THREE.Group(); [[0, 1.5], [0.12, 1.2], [-0.1, 0.95]].forEach(([x, w], i) => { const b = rb(w * 1.15, w * 0.8, w, m || M("#b98246", "plaster"), 0.05); at(g, b, x, i * 1.02, 0, 0, i * 0.2); if (!m) at(g, rb(w * 1.17, w * 0.82, 0.16, M("#e6c48a", "plastic"), 0.02), x, i * 1.02, 0, 0, i * 0.2); }); return g; };
{ const g = colis(flatM); g.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.renderOrder = 3; } }); at(O.facteur.hips, g, 0, 1.1, 1.7); reg("colisO", g); }
const cookie = (m) => { const g = new THREE.Group(); at(g, cy(0.55, 0.5, 0.16, m || M("#c98a42", "stone"), 28), 0, 0, 0, Math.PI / 2); if (!m) for (let i = 0; i < 8; i++) at(g, sp(0.09, M("#3a1d10", "plastic"), 8), Math.sin(i * 2.4) * 0.34 * ((i % 3) / 3 + 0.4), Math.cos(i * 2.4) * 0.34 * ((i % 3) / 3 + 0.4), 0.09); return g; };
reg("gouter", hold(C.heros, 1, cookie(), 0, -2.15, 0.35)); reg("gouterO", hold(O.heros, 1, cookie(flatM), 0, -2.15, 0.35)); PR.gouterO.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.renderOrder = 3; } });
reg("plat", (() => { const g = new THREE.Group(); at(g, cy(1.0, 0.7, 0.12, M("#f7f7f7", "plastic", { roughness: 0.2 }), 32), 0, 0, 0); for (let i = 0; i < 6; i++) { const k = cookie(); k.scale.setScalar(0.62); at(g, k, Math.sin(i * 1.05) * 0.5, 0.14 + (i % 2) * 0.06, Math.cos(i * 1.05) * 0.5, -Math.PI / 2 + 0.15); } return g; })()); at(C.mamie.hips, PR.plat, 0, 0.75, 1.75);
reg("tasse", hold(C.maitresse, 0, (() => { const g = new THREE.Group(); at(g, cy(0.24, 0.2, 0.5, M("#e0392d", "plastic", { roughness: 0.2 })), 0, 0, 0); at(g, new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.05, 8, 16), M("#e0392d", "plastic", { roughness: 0.2 })), 0.28, 0, 0); return g; })(), 0, -2.0, 0.3)); PR.tasse.rotation.x = Math.PI / 2;
// animaux : o = matière (null = couleur)
function beast(kind, m) {
  const g = new THREE.Group(), f = (c, k = "hair") => m || M(c, k, { roughness: 0.8 }); g.legs = [];
  if (kind === "chat" || kind === "chien") { const dog = kind === "chien", a = dog ? "#a8642c" : "#f08a2a", b = dog ? "#5a3216" : "#fff3e0", s = dog ? 1.45 : 1; const bd = rb(0.8, 0.75, 1.7, f(a), 0.32); at(g, bd, 0, 0.95, 0); const h = new THREE.Group(); at(g, h, 0, 1.55, 0.95); at(h, rb(0.95, 0.85, 0.8, f(a), 0.3), 0, 0, 0); at(h, rb(0.5, 0.36, dog ? 0.6 : 0.3, f(b), 0.14), 0, -0.14, dog ? 0.6 : 0.45); at(h, sp(0.09, f("#1a1010"), 8), 0, 0.0, dog ? 0.92 : 0.62); for (const q of [-1, 1]) { if (dog) at(h, rb(0.26, 0.75, 0.2, f(b), 0.1), q * 0.56, 0.02, 0, 0, 0, q * 0.25); else { const e = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.42, 4), f(a)); at(h, e, q * 0.3, 0.55, 0, 0, 0.78, 0); } if (!m) { const w = sp(0.15, M("#ffffff", "plastic", { roughness: 0.2 }), 12); w.scale.z = 0.5; at(h, w, q * 0.24, 0.14, 0.4); at(h, sp(0.085, M("#16110f", "plastic", { roughness: 0.1 }), 10), q * 0.23, 0.14, 0.49); } for (const z of [-0.6, 0.6]) { const l = new THREE.Group(); at(g, l, q * 0.28, 0.75, z); at(l, rb(0.28, 0.8, 0.3, f(z > 0 ? b : a), 0.1), 0, -0.36, 0); g.legs.push(l); } } const t = new THREE.Group(); at(g, t, 0, 1.2, -0.85); at(t, cy(0.1, 0.15, 1.1, f(a)), 0, 0.5, -0.15, -0.3); g.tail = t; g.hd = h; g.scale.setScalar(s); if (!m && !dog) for (let i = 0; i < 4; i++) at(g, rb(0.84, 0.1, 0.16, f("#c95f12"), 0.04), 0, 1.31, -0.6 + i * 0.35); }
  else if (kind === "souris") { const b = sp(0.3, f("#999"), 14); b.scale.set(0.8, 0.8, 1.4); at(g, b, 0, 0.28, 0); for (const q of [-1, 1]) at(g, cy(0.17, 0.17, 0.05, f("#999")), q * 0.2, 0.55, 0.25, Math.PI / 2); at(g, cy(0.03, 0.05, 1, f("#999"), 6), 0, 0.2, -0.8, 1.45); }
  else { const b = sp(0.5, f("#7d8494"), 18); b.scale.set(0.85, 0.85, 1.25); at(g, b, 0, 0.8, 0); const h = new THREE.Group(); at(g, h, 0, 1.35, 0.45); at(h, cy(0.18, 0.26, 0.5, f("#3f8f7a")), 0, -0.25, -0.05, 0.3); at(h, sp(0.26, f("#5a6274"), 14), 0, 0.08, 0.05); at(h, new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 8), f("#f0a030")), 0, 0.05, 0.4, Math.PI / 2); for (const q of [-1, 1]) { if (!m) at(h, sp(0.06, M("#ff7a1a", "plastic"), 8), q * 0.2, 0.13, 0.16); at(g, rb(0.14, 0.5, 1, f("#5a6274"), 0.07), q * 0.45, 0.85, -0.1); at(g, cy(0.04, 0.04, 0.45, f("#f0703a"), 6), q * 0.15, 0.22, 0.05); } g.hd = h; }
  scene.add(g); return g;
}
for (const k of ["chat", "chien", "pigeon"]) reg(k, beast(k));
for (const k of ["chat", "souris", "chien", "pigeon"]) { const G = new THREE.Group(); G.matrixAutoUpdate = false; const b = beast(k, flatM); b.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = false; m.renderOrder = 3; } }); G.add(b); G.b = b; G.matrix.set(1, 0.35, 0, 0, 0, 0.012, 0, 0.03, 0, 0.75, 1, 0, 0, 0, 0, 1); scene.add(G); reg(k + "O", G); }
// larmes lumineuses
PR.larmes = []; for (let i = 0; i < 8; i++) { const d = sp(0.22, new THREE.MeshStandardMaterial({ color: "#9fdcff", emissive: "#4fb4ff", emissiveIntensity: 1.6, roughness: 0.05 }), 14); d.scale.y = 1.5; d.castShadow = false; d.visible = false; scene.add(d); PR.larmes.push(d); }
