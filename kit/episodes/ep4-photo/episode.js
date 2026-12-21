// CE QUI EST PROPRE À L'ÉPISODE « What if every photo you took showed tomorrow? »
// Décor : la chambre noire de Nana (lumière rouge, photos qui sèchent sur des fils, tiroir, crochet du chapeau de papi).
// Objets : l'appareil photo instantané (avec son compteur), les photos instantanées, la lampe-flash de l'homme au flash,
// le chapeau de papi, la crêpe, le parapluie de M. Park, le bord blanc de la photo au bout de la rue.
// Effet : le monde de la photo est en noir et blanc (K.bw), ses bords s'assombrissent quand elle finit de se développer.
import { grade } from "./engine.js";
export default async function (E) {
  const { THREE, C, O, P, K, CFG, M, rb, cy, sp, at, V, plane, tx, std, lum, add, decor, DESSINS, X, SETS, PR } = E;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const W = (k) => X[k] ?? 0; K.PR = PR; K.TT = E.REF.tableTop; K.MAT = E.REF.mattress;
  const ecrit = (g, t, x, y, px, col, font = "'Comic Sans MS', cursive") => { g.fillStyle = col; g.font = "bold " + px + "px " + font; g.textAlign = "center"; g.fillText(t, x, y); };

  // ---------- 0. noir et blanc (monde de la photo) ----------
  // s : saturation (0 = noir et blanc), v : assombrissement des bords
  K.bw = (s = 0, v = 0.45) => { grade.sat.value = s; grade.tint.value.set("#f2f4ff"); grade.vig.value = v; };
  { const s = O.heros, cl = s.clear; s.clear = () => { cl(); grade.vig.value = 0.28; grade.expo.value = 1; }; }
  // u : 0 normal, 1 tout blanc (le flash qui avale tout)
  K.blanc = (u = 1) => { grade.expo.value = 1 + u * 7; };

  // ---------- 1. l'appareil photo instantané ----------
  const NUM = {}; const num = (n) => (NUM[n] ||= tx(256, 128, (g, w, h) => { g.fillStyle = "#121212"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffb43a"; g.shadowColor = "#ffb43a"; g.shadowBlur = 12; g.font = "bold 92px Consolas, monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), w / 2, h / 2 + 4); }));
  const appareil = () => {
    const g = new THREE.Group(), cr = M("#efe6d2", "plastic", { roughness: 0.35 }), nr = M("#1d1d22", "plastic", { roughness: 0.4 });
    at(g, rb(1.7, 1.25, 1.1, cr, 0.18), 0, 0, 0); at(g, rb(1.72, 0.35, 1.12, nr, 0.08), 0, -0.48, 0);
    at(g, cy(0.42, 0.42, 0.3, nr, 24), 0, 0.02, 0.62, PI / 2); at(g, cy(0.3, 0.3, 0.06, M("#4a6a9a", "plastic", { roughness: 0.02, metalness: 0.4 }), 24), 0, 0.02, 0.78, PI / 2);
    at(g, rb(0.5, 0.3, 0.12, lum("#ffffff", 1.1), 0.04), 0.5, 0.45, 0.56); at(g, rb(0.22, 0.22, 0.1, nr, 0.04), -0.55, 0.45, 0.56);
    at(g, rb(0.18, 0.12, 0.18, M("#e0392d", "plastic"), 0.04), 0.6, 0.68, 0); at(g, rb(1.2, 0.05, 0.1, nr, 0.02), 0, -0.66, 0.5);
    const c = plane(0.42, 0.21, new THREE.MeshBasicMaterial({ map: num(3) })); c.position.set(-0.45, 0.66, 0.1); c.rotation.x = -PI / 2; g.add(c); g.cpt = c;
    g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); return g;
  };
  add("app", appareil()); add("appH", appareil(), C.heros.arms[1]); P.appH.position.set(0, -2.25, 0.55); P.appH.rotation.set(PI / 2, 0, 0); P.appH.scale.setScalar(0.8);
  // n : chiffre du compteur
  K.app = (x, y, z, ry = 0, s = 1, n = 3, rx = 0) => { const g = P.app; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(rx, ry, 0); g.scale.setScalar(s); g.cpt.material.map = num(n); };
  K.appH = (n = 3, rx = PI / 2) => { P.appH.visible = true; P.appH.cpt.material.map = num(n); P.appH.rotation.x = rx; };

  // ---------- 2. les photos instantanées ----------
  const imagePhoto = (g, w, h, k) => {
    g.fillStyle = "#fbfaf6"; g.fillRect(0, 0, w, h); const x0 = w * 0.08, y0 = w * 0.08, iw = w * 0.84, ih = iw;
    const q = g.createLinearGradient(0, y0, 0, y0 + ih); q.addColorStop(0, "#c9ccd2"); q.addColorStop(1, "#6b6e75"); g.fillStyle = q; g.fillRect(x0, y0, iw, ih);
    g.fillStyle = "#3a3c42";
    if (k === 0) { for (const [a, b, c2] of [[0.1, 0.55, 0.3], [0.45, 0.5, 0.28], [0.75, 0.58, 0.22]]) { g.fillRect(x0 + iw * a, y0 + ih * b, iw * c2, ih * (1 - b)); g.beginPath(); g.moveTo(x0 + iw * a - 8, y0 + ih * b); g.lineTo(x0 + iw * (a + c2 / 2), y0 + ih * (b - 0.15)); g.lineTo(x0 + iw * (a + c2) + 8, y0 + ih * b); g.fill(); } }
    else if (k === 1) { g.fillRect(x0 + iw * 0.2, y0 + ih * 0.55, iw * 0.6, ih * 0.08); for (const a of [0.25, 0.7]) g.fillRect(x0 + iw * a, y0 + ih * 0.6, iw * 0.05, ih * 0.3); }
    else { g.beginPath(); g.arc(x0 + iw * 0.5, y0 + ih * 0.45, iw * 0.16, 0, 7); g.fill(); g.fillRect(x0 + iw * 0.3, y0 + ih * 0.62, iw * 0.4, ih * 0.38); }
    g.fillStyle = "#ffffff"; g.globalAlpha = 0.85; g.beginPath(); g.arc(x0 + iw * 0.82, y0 + ih * 0.22, iw * 0.05, 0, 7); g.fill(); g.globalAlpha = 1;
  };
  const PH = [0, 1, 2].map((k) => tx(256, 310, (g, w, h) => imagePhoto(g, w, h, k)));
  const polaroid = (k = 0, s = 1) => { const m = plane(0.9 * s, 1.09 * s, new THREE.MeshStandardMaterial({ map: PH[Math.abs(Math.round(k)) % 3], roughness: 0.5, side: THREE.DoubleSide })); m.castShadow = true; return m; };
  { const g = new THREE.Group(); g.add(polaroid(0, 1.1)); add("polH", g, C.heros.arms[0]); g.position.set(0, -2.25, 0.5); g.rotation.set(-PI / 2 + 0.2, PI, 0); }
  K.polH = () => { P.polH.visible = true; };
  // photos posées ou tenues librement : pts = [[x, y, z, ry, rx, k, s]]
  { const g = new THREE.Group(); for (let i = 0; i < 10; i++) g.add(polaroid(i, 1)); add("pols", g); }
  K.pols = (pts) => { const g = P.pols; g.visible = true; g.position.set(W(K.cur()), 0, 0); g.children.forEach((m, i) => { const q = pts[i]; m.visible = !!q; if (q) { m.position.set(q[0], q[1], q[2]); m.rotation.set(q[4] ?? 0, q[3] ?? 0, 0, "YXZ"); m.scale.setScalar(q[6] ?? 1); } }); };

  // ---------- 3. l'homme au flash : chapeau de papi et lampe-flash ----------
  const chapeau = () => { const g = new THREE.Group(), m = M("#6d6a66", "fabric", { roughness: 0.9 }); at(g, cy(0.66, 0.74, 0.72, m, 28), 0, 0.4, 0); at(g, cy(1.12, 1.12, 0.07, m, 32), 0, 0.04, 0); at(g, cy(0.75, 0.75, 0.16, M("#2a2622", "fabric"), 28), 0, 0.15, 0); const f = rb(0.08, 0.6, 0.05, M("#d02a2a", "fabric"), 0.02); f.rotation.z = -0.5; f.position.set(0.55, 0.5, 0.3); g.add(f); g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g; };
  if (C.papi) { const h = chapeau(); add("chapP", h, C.papi.head); h.position.set(0, 1.18, 0); }
  add("chap", chapeau());
  K.chap = (x, y, z, ry = 0, s = 1) => { const g = P.chap; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(0, ry, 0.12); g.scale.setScalar(s); };
  {
    const g = new THREE.Group(); const ref = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.25, 0.6, 28, 1, true), M("#d8dbe0", "metal", { metalness: 0.9, roughness: 0.2, side: THREE.DoubleSide })); ref.rotation.x = PI / 2; g.add(ref);
    const d = new THREE.Mesh(new THREE.CircleGeometry(0.95, 28), lum("#ffffff", 3.0)); d.position.z = 0.28; g.add(d); g.d = d;
    const halo = new THREE.Mesh(new THREE.CircleGeometry(2.2, 28), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.35, fog: false, depthWrite: false })); halo.position.z = 0.32; g.add(halo); g.halo = halo;
    at(g, cy(0.1, 0.1, 1.2, M("#2a2a2a", "metal"), 8), 0, -0.9, -0.2); add("flash", g);
  }
  // on : 0 = éteint (lampe baissée), 1 = allumé
  K.flash = (x, y, z, ry = 0, on = 1, s = 1) => { const g = P.flash; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(0, ry, 0); g.scale.setScalar(s); g.d.material.color.set(on > 0.3 ? "#ffffff" : "#8a8a8a").multiplyScalar(on > 0.3 ? 3 * on : 1); g.halo.visible = on > 0.3; g.halo.material.opacity = 0.35 * on; };

  // ---------- 4. crêpe, parapluie, bord blanc de la photo ----------
  { const g = new THREE.Group(); at(g, cy(0.95, 0.95, 0.14, M("#e8b45a", "plastic", { roughness: 0.7 }), 28), 0, 0, 0); at(g, cy(0.55, 0.55, 0.15, M("#c98a36", "plastic", { roughness: 0.7 }), 20), 0.15, 0.01, 0.1); add("crepe", g); }
  K.crepe = (x, y, z, rx = 0, rz = 0) => { const g = P.crepe; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(rx, 0, rz); };
  { const g = new THREE.Group(), m = M("#1f57a8", "fabric", { side: THREE.DoubleSide, roughness: 0.6 }); const c = new THREE.Mesh(new THREE.SphereGeometry(2.0, 24, 10, 0, PI * 2, 0, PI / 2.4), m); c.scale.y = 0.6; c.castShadow = true; g.add(c); at(g, cy(0.06, 0.06, 3.2, M("#222", "metal"), 8), 0, -1.5, 0); add("para", g); }
  K.para = (x, y, z, rz = 0) => { const g = P.para; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(0, 0, rz); };
  {
    const g = new THREE.Group(); const w = new THREE.Mesh(new THREE.PlaneGeometry(220, 120), lum("#ffffff", 1.25)); w.rotation.y = -PI / 2; w.position.y = 40; g.add(w);
    const sol = new THREE.Mesh(new THREE.PlaneGeometry(30, 220), lum("#ffffff", 1.2)); sol.rotation.x = -PI / 2; sol.position.set(15, 0.06, 0); g.add(sol); add("bord", g);
  }
  K.bord = (x) => { const g = P.bord; g.visible = true; g.position.set(W(K.cur()) + x, 0, 10); };

  // ---------- 5. dessins plein écran ----------
  // sous l'appareil : la règle de Nana en lettres rouges
  DESSINS.regle = (g, w, h) => {
    const s = w / 768; g.fillStyle = "#24242a"; g.fillRect(0, 0, w, h); g.fillStyle = "#2e2e35"; for (let i = 0; i < 9; i++) g.fillRect(0, i * h / 9, w, 3);
    g.fillStyle = "#efe6d2"; g.beginPath(); g.roundRect(w * 0.1, h * 0.12, w * 0.8, h * 0.76, 30 * s); g.fill();
    ["NEVER POINT ME", "AT YOURSELF!"].forEach((t, i) => ecrit(g, t, w / 2, h * (0.38 + i * 0.2), 76 * s, "#d01818"));
    ecrit(g, "- Nana", w * 0.66, h * 0.78, 46 * s, "#d01818");
  };
  // dos de la première photo : l'énigme, écrite à la main
  DESSINS.devinette = (g, w, h) => {
    const s = w / 768; g.fillStyle = "#efe4c8"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(120,90,40,.12)"; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((i * 137) % w, (i * 241) % h, 20 + (i % 5) * 9, 0, 7); g.fill(); }
    ["I'M WHITE.", "I GO ALL THE WAY AROUND.", "EVERYTHING IS INSIDE ME,", "BUT I'M NEVER IN THE PICTURE.", "FIND ME, AND YOU CAN LEAVE."].forEach((t, i) => { g.save(); g.translate(w / 2, h * (0.2 + i * 0.15)); g.rotate((i % 2 ? 1 : -1) * 0.02); ecrit(g, t, 0, 0, 46 * s, "#2a2a6a"); g.restore(); });
  };
  // la toute première photo de papi : la rue vide, en noir et blanc
  DESSINS.rue = (g, w, h) => { g.fillStyle = "#fbfaf6"; g.fillRect(0, 0, w, h); const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "#d4d6da"); q.addColorStop(1, "#6a6c72"); g.fillStyle = q; g.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.68); g.fillStyle = "#3d3f45"; for (const [a, b] of [[0.14, 0.4], [0.36, 0.36], [0.58, 0.42], [0.76, 0.38]]) { g.fillRect(w * a, h * b, w * 0.14, h * (0.76 - b)); g.beginPath(); g.moveTo(w * a - 6, h * b); g.lineTo(w * (a + 0.07), h * (b - 0.07)); g.lineTo(w * (a + 0.14) + 6, h * b); g.fill(); } g.fillStyle = "#55575d"; g.fillRect(w * 0.1, h * 0.66, w * 0.8, h * 0.1); };

  // ---------- 6. NOUVEAU DÉCOR : la chambre noire de Nana ----------
  decor("labo", { w: 18, d: 14, h: 9, sol: ["#5a3a26", "#47301f"], mur: "#5a3a40", motif: "stripes", bas: "#3a272a", basH: 1.6, plafond: "#2a1e20", plinthe: "#1a1214", lampes: [[-4, 7.5, 3], [4, 7.5, 3], [-4, 7.5, -3], [4, 7.5, -3]] }, (S) => {
    const bois = M("#5c3a22", "wood");
    // table de travail au fond, bacs de développement
    at(S, rb(9, 0.3, 2.4, bois, 0.05), -1, 3.1, -5.6); for (const x of [-5, 3]) at(S, rb(0.3, 3.0, 2.2, bois, 0.04), x, 1.5, -5.6);
    for (const [x, c] of [[-3.6, "#c8c8c8"], [-1, "#d0d0a0"], [1.6, "#a8c0d8"]]) { at(S, rb(2.1, 0.35, 1.5, M("#e8e8e8", "plastic", { roughness: 0.3 }), 0.05), x, 3.43, -5.5); at(S, rb(1.8, 0.05, 1.2, M(c, "plastic", { roughness: 0.02, metalness: 0.2 }), 0.01), x, 3.6, -5.5); }
    // meuble à tiroirs (à droite)
    at(S, rb(2.6, 3.6, 2.0, M("#6b4426", "wood"), 0.06), 6.6, 1.8, -5.7); for (const y of [2.6, 1.2]) { at(S, rb(2.2, 0.9, 0.1, M("#7a5030", "wood"), 0.04), 6.6, y, -4.66); at(S, rb(0.6, 0.15, 0.15, M("#c8a050", "metal", { metalness: 0.8 }), 0.04), 6.6, y, -4.55); }
    // deux fils avec des photos qui sèchent
    for (const y of [6.7, 5.4]) { at(S, cy(0.02, 0.02, 15, M("#ddd", "plastic"), 4), 0, y, -3.8, 0, 0, PI / 2); for (let i = 0; i < 8; i++) { const p = polaroid(i + (y > 6 ? 0 : 1), 0.95); p.position.set(-6.3 + i * 1.7 + (y > 6 ? 0 : 0.85), y - 0.62, -3.8); p.rotation.z = sin(i * 3 + y) * 0.06; S.add(p); at(S, rb(0.1, 0.3, 0.1, M("#c89a60", "wood"), 0.02), p.position.x, y - 0.05, -3.78); } }
    // crochet au mur de gauche (le chapeau de papi y est posé dans les plans)
    at(S, cy(0.08, 0.08, 0.6, M("#c8a050", "metal", { metalness: 0.8 }), 8), -8.7, 6.2, -1, 0, 0, PI / 2);
    // photo de mariage encadrée au mur de gauche
    { const f = new THREE.Group(); at(f, rb(0.12, 2.0, 2.6, M("#c8a050", "metal", { metalness: 0.7, roughness: 0.3 }), 0.04), 0, 0, 0); const im = plane(2.2, 1.6, std(tx(440, 320, (g, w, h) => { g.fillStyle = "#d8cbb0"; g.fillRect(0, 0, w, h); for (const [x, c] of [[0.36, "#3a2a22"], [0.64, "#f4f0e8"]]) { g.fillStyle = "#5a3a28"; g.beginPath(); g.arc(w * x, h * 0.36, 42, 0, 7); g.fill(); g.fillStyle = c; g.fillRect(w * x - 50, h * 0.52, 100, h * 0.48); } }), { roughness: 0.6 })); im.position.x = 0.07; im.rotation.y = PI / 2; f.add(im); f.position.set(-8.9, 5.4, 2.4); S.add(f); }
    // ampoule rouge
    at(S, cy(0.03, 0.03, 1, M("#222", "plastic"), 6), 0, 8.5, 0); at(S, sp(0.34, lum("#ff3020", 2.4), 14), 0, 7.8, 0);
    const x0 = S.userData.x; S.userData.solids.push(new THREE.Box3(V(x0 - 5.5, 0, -7), V(x0 + 3.5, 3.3, -4.4)), new THREE.Box3(V(x0 + 5.2, 0, -7), V(x0 + 8, 3.7, -4.6)));
  });
}
