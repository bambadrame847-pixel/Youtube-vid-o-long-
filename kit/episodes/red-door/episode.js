// « RED DOOR » : ce qui est propre à l'épisode — portes lumineuses de la rue, couloir de l'étage, couverture, téléphone, chats, citrouilles, soupe.
// Unités : un enfant mesure environ 4, un adulte 5, une porte 7. Le sol est à y = 0.
export default async function (E) {
  const { THREE, C, O, P, K, PR, M, rb, cy, sp, at, V, model, loadModels, plane, tx, std, lum, add, decor } = E;
  const COL = { blue: "#3f8cff", green: "#34e07a", yellow: "#ffd23a", white: "#f4f6ff", red: "#ff2418", off: "#000000" };
  const HX = [-54, -36, -18, 0, 18, 36, 54];

  // ---------- 1. portes lumineuses de la rue : K.rue({ 0: "blue", 18: "yellow", ... }) ----------
  // maisons du côté nord (z = -10), porte en x - 2.6, face à la rue (+z)
  const rue = new THREE.Group(); const RP = {};
  const halo = tx(256, 256, (g, w, h) => { const q = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); q.addColorStop(0, "rgba(255,255,255,.55)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  for (const x of HX) {
    const g = new THREE.Group(); g.position.set(x - 2.6, 3.65, -5.33);
    const m = new THREE.MeshBasicMaterial({ color: "#3f8cff", fog: false }); const pn = plane(2.62, 5.62, m); g.add(pn);
    // petites fenêtres de la porte pour qu'on lise « une porte » et pas un écran
    for (const [a, b] of [[-0.6, 1.6], [0.6, 1.6]]) { const w = plane(0.7, 1.1, new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.35, fog: false })); at(g, w, a, b, 0.01); }
    const hm = new THREE.MeshBasicMaterial({ map: halo, color: "#3f8cff", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); const hl = plane(9, 9.5, hm); at(g, hl, 0, -0.2, 0.25);
    // flaque de lumière sur le porche
    const fm = new THREE.MeshBasicMaterial({ map: halo, color: "#3f8cff", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); const fl = plane(6, 4.5, fm); fl.rotation.x = -Math.PI / 2; at(g, fl, 0, -2.72, 1.9); fl.rotation.x = -Math.PI / 2;
    rue.add(g); RP[x] = { g, m, hm, fm };
  }
  add("rue", rue);
  K.rue = (map = {}, k = 1) => { P.rue.visible = true; for (const x of HX) { const c = map[x] || "blue", R = RP[x]; R.g.visible = c !== "off"; const col = new THREE.Color(COL[c] || c); R.m.color.copy(col).multiplyScalar(c === "white" ? 1.15 * k : c === "red" ? 0.9 * k : 1.2 * k); R.hm.color.copy(col).multiplyScalar(0.75 * k); R.fm.color.copy(col).multiplyScalar(0.6 * k); } };

  // fenêtre de ma chambre (maison x = 0, fenêtre haute à droite) qui brille en rouge : K.fen(k)
  { const g = new THREE.Group(); g.position.set(2.5, 6.7, -5.38); const m = new THREE.MeshBasicMaterial({ color: "#ff2418", fog: false }); g.add(plane(2.0, 2.1, m)); const hm = new THREE.MeshBasicMaterial({ map: halo, color: "#ff2418", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); at(g, plane(7, 7, hm), 0, 0, 0.2); add("fen", g); K.fen = (k = 1) => { P.fen.visible = true; m.color.set("#ff2418").multiplyScalar(1.4 * k); hm.color.set("#ff2418").multiplyScalar(0.9 * k); }; }

  // planches clouées sur la porte de la maison vide (x = 54) : P.planches
  { const g = new THREE.Group(); const m = M("#8a6a4a", "wood"); for (const [y, r] of [[2.2, 0.35], [3.8, -0.3], [5.2, 0.25]]) at(g, rb(3.4, 0.5, 0.15, m, 0.04), 0, y, 0, 0, 0, r); g.position.set(51.4, 0, -5.2); add("planches", g); }
  // ---------- 2. 11 chats sur le porche du voisin (maison x = -18) ----------
  { const g = new THREE.Group(); const src = PR.chat; const pos = [[-21.6, 0.85, -4.2, 0.3], [-20.4, 0.85, -3.6, -0.4], [-19.4, 0.85, -4.6, 0.9], [-22.6, 0.3, -2.4, 0.2], [-18.2, 0.3, -2.2, -0.7], [-16.6, 0.3, -3.0, 0.5], [-23.6, 0.3, -1.4, 1.2], [-15.2, 0.3, -1.6, -0.3], [-20.0, 0.3, -1.2, 0.1], [-24.4, 0.3, -3.2, 0.7], [-17.4, 0.3, -0.9, -1.1]];
    pos.forEach(([x, y, z, r], i) => { const c = src.clone(true); c.visible = true; c.position.set(x, y, z); c.rotation.y = r; c.scale.setScalar(0.42 + (i % 3) * 0.05); c.traverse((m) => { if (m.isMesh && i % 3 === 1) { m.material = m.material.clone(); m.material.color.multiplyScalar(i % 2 ? 0.45 : 1.25); } }); g.add(c); });
    add("chats", g); }

  // ---------- 3. soupes sur le porche jaune (maison x = 18) ----------
  { const g = new THREE.Group(); const cols = ["#d23b3b", "#2f6fd0", "#f2a22a", "#2fae5a", "#e8e0d0"];
    [[14.2, -4.0], [15.4, -3.6], [16.5, -4.1], [14.8, -4.8], [16.0, -4.9]].forEach(([x, z], i) => { const p = new THREE.Group(); at(p, cy(0.5, 0.42, 0.75, M(cols[i], "metal", { roughness: 0.35, metalness: 0.4 }), 24), 0, 0.37, 0); at(p, cy(0.53, 0.53, 0.08, M("#d7dce2", "metal", { metalness: 0.8, roughness: 0.25 }), 24), 0, 0.78, 0); at(p, sp(0.1, M("#222", "plastic"), 10), 0, 0.86, 0); p.position.set(x, 0.85, z); g.add(p); });
    const note = plane(0.9, 0.7, std(tx(200, 160, (q, w, h) => { q.fillStyle = "#fff8d8"; q.fillRect(0, 0, w, h); q.fillStyle = "#c3141c"; q.font = "bold 34px 'Comic Sans MS', cursive"; q.textAlign = "center"; q.fillText("Get well", w / 2, 70); q.fillText("soon ♥", w / 2, 115); }))); note.rotation.x = -1.2; at(g, note, 15.4, 1.25, -3.3, -1.2); add("soupes", g); }

  // ---------- 4. citrouilles d'Halloween sur les porches ----------
  { const g = new THREE.Group(); const face = std(tx(128, 128, (q, w, h) => { q.fillStyle = "#ff8a1c"; q.fillRect(0, 0, w, h); q.fillStyle = "#ffe066"; q.beginPath(); q.moveTo(30, 50); q.lineTo(50, 30); q.lineTo(58, 56); q.fill(); q.beginPath(); q.moveTo(98, 50); q.lineTo(78, 30); q.lineTo(70, 56); q.fill(); q.beginPath(); q.moveTo(24, 76); q.lineTo(104, 76); q.lineTo(64, 104); q.fill(); }), { emissive: "#ff7a10", emissiveIntensity: 0.25 });
    for (const x of [-36, -18, 18, 36, 54]) for (const k of [0, 1]) { const p = new THREE.Group(); const b = sp(0.75 - k * 0.2, face, 18); b.scale.y = 0.8; at(p, b, 0, 0.6 - k * 0.15, 0, 0, -Math.PI / 2); at(p, cy(0.07, 0.09, 0.4, M("#3f6b2a", "wood"), 8), 0, 1.25 - k * 0.3, 0); p.position.set(x - 4.6 + k * 4.2, 0.85, -3.9); g.add(p); }
    add("citrouilles", g); }

  // ---------- 5. téléphone de maman (main droite) ----------
  { const t = rb(0.32, 0.62, 0.09, M("#15171c", "plastic", { roughness: 0.25 }), 0.05); const s = plane(0.26, 0.5, lum("#7fb4ff", 1.4)); at(t, s, 0, 0, 0.05); at(C.maman.arms[1], t, 0.42, -1.75, 0.12, 0, Math.PI / 2, 0); add("tel", t, C.maman.arms[1]); }

  // ---------- 6. la couverture de bébé (dans les bras de papa) ----------
  const couv = (g, bebe) => { const m = std(tx(256, 256, (q, w, h) => { q.fillStyle = "#9fd0ff"; q.fillRect(0, 0, w, h); q.fillStyle = "#ffffff"; for (let i = 0; i < 9; i++) { const x = 40 + (i % 3) * 88, y = 40 + Math.floor(i / 3) * 88; q.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 9 : 22; q.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } q.fill(); } q.strokeStyle = "#ffd23a"; q.lineWidth = 12; q.strokeRect(6, 6, w - 12, h - 12); }), { roughness: 0.95 });
    if (bebe) { at(g, rb(1.5, 1.0, 1.0, m, 0.45), 0, 0, 0); const hd = sp(0.36, M("#c98f63", "skin"), 18); at(g, hd, 0.62, 0.22, 0.05); at(g, rb(0.5, 0.1, 0.5, m, 0.04), 0.6, 0.55, 0.0, 0, 0, -0.4); }
    else { at(g, rb(1.9, 0.5, 1.15, m, 0.22), 0, 0, 0); at(g, rb(1.7, 0.42, 0.9, m, 0.2), 0, 0.36, -0.05, 0.12); } return g; };
  { const g = couv(new THREE.Group(), false); at(C.papa.hips, g, 0, 1.0, 1.45); add("couv", g, C.papa.hips); }
  { const g = couv(new THREE.Group(), true); at(C.papa.hips, g, 0, 1.0, 1.5); add("bebe", g, C.papa.hips); }

  // ---------- 7. trombone (gros plan crochetage) ----------
  { const g = new THREE.Group(); const m = M("#c9ced6", "metal", { metalness: 0.9, roughness: 0.2 }); const t = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.025, 8, 20, Math.PI), m); at(g, t, 0, 0, 0); at(g, cy(0.025, 0.025, 0.5, m, 8), 0.12, -0.25, 0); at(g, cy(0.025, 0.025, 0.7, m, 8), -0.12, -0.35, 0); at(C.heros.arms[1], g, 0, -2.05, 0.15, 0.4, 0, 0); add("trombone", g, C.heros.arms[1]); }

  // ---------- 8. l'étage : couloir avec 4 portes lumineuses + fenêtre au fond ----------
  await loadModels(["pottedPlant", "sideTableDrawers", "lampSquareTable", "rugRectangle"]);
  const DOORS = {};
  decor("etage", { w: 11, d: 30, h: 11, sol: ["#9a6236", "#7d4a26"], mur: "#cbb79a", motif: "stripes", bas: "#6e8a9a", basH: 3.2, plafond: "#efe6d6",
    lampes: [[0, 9, -9], [0, 9, 1], [0, 9, 10], [0, 9, -13]],
    ouvertures: [{ wall: "N", at: 0, w: 4.4, h: 4.8, y0: 3.6, kind: "window", outside: "street", curtains: "#7a2a3a" }, { wall: "S", at: 0, w: 4.6, h: 8, kind: "gap" }] }, (S) => {
    const porte = (nom, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g);
      const fr = M("#f4efe4", "planks"); for (const s of [-1, 1]) at(g, rb(0.36, 7.4, 0.34, fr, 0.06), s * 1.85, 3.7, 0.05); at(g, rb(4.06, 0.4, 0.36, fr, 0.06), 0, 7.35, 0.05);
      const pm = new THREE.MeshStandardMaterial({ color: "#e9e2d2", roughness: 0.6 }); at(g, rb(3.3, 7.1, 0.2, pm, 0.04), 0, 3.55, 0); for (const [y, h] of [[2.0, 2.6], [5.2, 2.6]]) at(g, rb(2.5, h, 0.08, M("#ddd4c0", "planks"), 0.04), 0, y, 0.12);
      at(g, sp(0.16, M("#e0b23a", "metal", { metalness: 0.9, roughness: 0.25 }), 12), 1.25, 3.4, 0.25);
      const m = new THREE.MeshBasicMaterial({ color: "#3f8cff", transparent: true, opacity: 0.62, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); at(g, plane(3.4, 7.2, m), 0, 3.55, 0.2);
      const hm = new THREE.MeshBasicMaterial({ map: halo, color: "#3f8cff", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); at(g, plane(8, 9.5, hm), 0, 3.6, 0.3);
      const sm = new THREE.MeshBasicMaterial({ map: halo, color: "#3f8cff", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); const sl = plane(6, 4, sm); sl.rotation.x = -Math.PI / 2; at(g, sl, 0, 0.04, 1.6, -Math.PI / 2);
      DOORS[nom] = { m, hm, sm, pm }; };
    porte("bain", -5.3, -8, Math.PI / 2); porte("placard", -5.3, 4, Math.PI / 2); porte("parents", 5.3, -4, -Math.PI / 2); porte("moi", 5.3, 8, -Math.PI / 2);
    // plaque « BATHROOM » pour qu'on lise la porte
    const pl = plane(1.9, 0.5, std(tx(256, 70, (q, w, h) => { q.fillStyle = "#f8f4ea"; q.fillRect(0, 0, w, h); q.fillStyle = "#2a3a5a"; q.font = "bold 40px sans-serif"; q.textAlign = "center"; q.fillText("BATH", w / 2, 50); }))); at(S, pl, -5.05, 6.2, -8, 0, Math.PI / 2);
    model(S, "sideTableDrawers", { h: 3, x: -4.4, z: -1.8, ry: Math.PI / 2, solid: true }); model(S, "lampSquareTable", { h: 2.4, x: -4.4, z: -1.8 }); model(S, "pottedPlant", { h: 5, x: 4.3, z: -11.6, solid: true }); model(S, "rugRectangle", { w: 4.2, x: 0, z: 0, ry: Math.PI / 2, colors: { carpet: "#7a2a3a" } });
    for (const [x, z, c] of [[-5.42, -3.4, "#2f6fd0"], [5.42, 2.4, "#e0392d"]]) { const f = new THREE.Group(); at(f, rb(1.9, 2.3, 0.12, M("#3a2a1a", "wood"), 0.04), 0, 0, 0); at(f, plane(1.6, 2.0, std(tx(160, 200, (q, w, h) => { q.fillStyle = "#f6ecd6"; q.fillRect(0, 0, w, h); q.fillStyle = c; q.beginPath(); q.arc(w / 2, 80, 34, 0, 7); q.fill(); q.fillRect(w / 2 - 30, 116, 60, 70); }))), 0, 0, 0.07); f.position.set(x, 6.4, z); f.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; S.add(f); }
    // rambarde de l'escalier (au fond, côté sud)
    const rm = M("#7a4a2c", "wood"); at(S, rb(0.3, 3.6, 0.3, rm, 0.05), -2.6, 1.8, 14.6); at(S, rb(0.3, 3.6, 0.3, rm, 0.05), 2.6, 1.8, 14.6); at(S, rb(5.6, 0.3, 0.4, rm, 0.06), 0, 3.6, 14.6);
  });
  // K.etage(k) : toutes les portes bleues ; ma porte passe du bleu (k = 0) au rouge (k = 1)
  K.etage = (k = 0) => { const B = new THREE.Color(COL.blue), R = new THREE.Color(COL.red); for (const n in DOORS) { const c = n === "moi" ? B.clone().lerp(R, k) : B.clone(), D = DOORS[n], f = n === "moi" ? 1 + 0.2 * k : 1; D.m.color.copy(c).multiplyScalar(0.9 * f); D.hm.color.copy(c).multiplyScalar((n === "moi" ? 0.55 - 0.25 * k : 0.55) * f); D.sm.color.copy(c).multiplyScalar(0.5 * f); D.pm.color.set("#e9e2d2").lerp(new THREE.Color("#a01010"), n === "moi" ? k : 0); D.m.opacity = n === "moi" ? 0.62 - 0.25 * k : 0.62; } };
  K.etage(0); globalThis.KX = K;      // utilisé par affiches.js
}
