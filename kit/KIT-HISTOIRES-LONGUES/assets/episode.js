// CE QUI EST PROPRE À L'ÉPISODE « What if your mom's slipper never missed? »
// Décor : le grenier de Nana. Objets : le chausson rose (et le vert de Nana), la cuisine dévastée, le calendrier,
// le congélateur, le colis, les ballons, l'étoile filante, le livre du chausson, la boîte à biscuits.
export default async function (E) {
  const { THREE, C, O, P, K, CFG, M, rb, cy, sp, at, V, plane, tx, std, lum, add, decor, DESSINS, X, SETS, PR } = E;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const W = (k) => X[k] ?? 0; K.PR = PR; K.TT = E.REF.tableTop;

  // ---------- 1. le chausson (rose = maman, vert = Nana) ----------
  const chausson = (col, pom) => {
    const g = new THREE.Group(), f = M(col, "wool", { roughness: 0.95 }), s = M("#f6efe6", "plastic", { roughness: 0.6 });
    at(g, rb(0.62, 0.12, 1.25, s, 0.06), 0, 0.06, 0);
    const toe = sp(0.36, f, 16); toe.scale.set(0.95, 0.62, 1.05); at(g, toe, 0, 0.24, 0.26);
    at(g, rb(0.66, 0.28, 0.5, f, 0.12), 0, 0.22, -0.32);
    const fl = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.11, 10, 22), f); fl.rotation.x = PI / 2; at(g, fl, 0, 0.36, -0.12);
    at(g, sp(0.17, M(pom, "wool", { roughness: 0.95 }), 12), 0, 0.5, 0.3);
    g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
    return g;
  };
  add("ch", chausson("#ff7fb4", "#ffd2e6"));          // le chausson libre (vole)
  add("chV", chausson("#4fb06a", "#c8f0d2"));         // le chausson vert de Nana, libre
  K.ch = (x, y, z, ry = 0, rx = 0, s = 1.25, v = false) => { const g = v ? P.chV : P.ch; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(rx, ry, 0); g.scale.setScalar(s); return g; };
  // tenus à la main
  const tient = (c, n, col, pom) => { const g = chausson(col, pom); g.rotation.set(-PI / 2, 0, 0); g.scale.setScalar(1.15); add(n, g, c.arms[1]); g.position.set(0, -2.05, 0.15); return g; };
  tient(C.maman, "chM", "#ff7fb4", "#ffd2e6"); tient(C.mamie, "chN", "#4fb06a", "#c8f0d2");
  // aux pieds
  const pieds = (c, n, col, pom) => [0, 1].forEach((i) => { const g = chausson(col, pom); g.scale.set(1.75, 1.6, 1.0); add(n + i, g, c.legs[i]); g.position.set(0, -2.02, 0.1); });
  pieds(C.maman, "pdM", "#ff7fb4", "#ffd2e6"); pieds(C.mamie, "pdN", "#4fb06a", "#c8f0d2");
  K.pieds = (k = "M", n = 2) => { for (let i = 0; i < n; i++) P["pd" + k + i].visible = true; };

  // ---------- 2. petits objets tenus ----------
  const brosse = () => { const g = new THREE.Group(); at(g, rb(0.12, 0.12, 1.0, M("#2fa8e0", "plastic"), 0.04), 0, 0, 0); at(g, rb(0.14, 0.2, 0.25, M("#ffffff", "plastic"), 0.03), 0, 0.14, 0.42); return g; };
  { const g = brosse(); g.rotation.x = -PI / 2; add("brosseH", g, C.heros.arms[1]); g.position.set(0, -2.05, 0.3); }
  { const g = brosse(); g.rotation.x = -PI / 2; g.scale.setScalar(1.3); add("brosseP", g, C.papa.arms[1]); g.position.set(0, -2.1, 0.35); }
  const sandwich = () => { const g = new THREE.Group(); at(g, rb(0.9, 0.18, 0.7, M("#e3b268", "plastic"), 0.08), 0, 0, 0); at(g, rb(0.95, 0.08, 0.75, M("#5fbf4a", "plastic"), 0.03), 0, 0.12, 0); at(g, rb(0.9, 0.1, 0.7, M("#d9574a", "plastic"), 0.04), 0, 0.2, 0); at(g, rb(0.9, 0.18, 0.7, M("#e3b268", "plastic"), 0.08), 0, 0.33, 0); return g; };
  { const g = sandwich(); g.rotation.x = -PI / 2; add("sandP", g, C.papa.arms[1]); g.position.set(0, -2.1, 0.4); }
  add("sand", sandwich());
  K.sand = (x, y, z, r = 0) => { P.sand.visible = true; P.sand.position.set(W(K.cur()) + x, y, z); P.sand.rotation.set(r, r, 0); };
  { const g = new THREE.Group(); at(g, rb(1.0, 1.3, 0.2, M("#7a2a3a", "plastic"), 0.05), 0, 0, 0); at(g, rb(0.9, 1.2, 0.22, M("#f6efe0", "plastic"), 0.03), 0.04, 0, 0); g.rotation.set(-0.4, 0, 0); add("livreM", g, C.maman.arms[1]); g.position.set(0.5, -2.0, 0.5); }
  // cornet de glace
  const cornet = () => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.9, 14), M("#d9a24a", "plastic")); c.rotation.x = PI; at(g, c, 0, 0, 0); at(g, sp(0.33, M("#ff9fc4", "plastic", { roughness: 0.3 }), 14), 0, 0.5, 0); return g; };
  { const g = cornet(); g.rotation.x = -PI / 2; add("glaceG", g, C.garcon.arms[1]); g.position.set(0, -2.05, 0.4); }
  { const g = cornet(); g.rotation.x = -PI / 2; add("glaceR", g, C.rival.arms[1]); g.position.set(0, -2.05, 0.4); }
  // chaussette de Lulu
  const chaussette = () => { const g = new THREE.Group(), m = M("#ff6fae", "wool", { roughness: 0.95 }); at(g, rb(0.36, 0.7, 0.36, m, 0.15), 0, 0.35, 0); at(g, rb(0.36, 0.32, 0.6, m, 0.15), 0, 0.05, 0.14); at(g, rb(0.38, 0.12, 0.38, M("#ffffff", "wool"), 0.05), 0, 0.68, 0); return g; };
  add("sock", chaussette());
  K.sock = (x, y, z, rx = 0, ry = 0, s = 1) => { P.sock.visible = true; P.sock.position.set(W(K.cur()) + x, y, z); P.sock.rotation.set(rx, ry, 0); P.sock.scale.setScalar(s); };
  // farine sur Lulu et glaçage sur le nez de Biscuit
  { const g = new THREE.Group(), m = M("#ffffff", "plaster", { roughness: 1 }); for (const [x, y, z, r] of [[-0.5, 1.3, 0.52, 0.35], [0.4, 0.6, 0.52, 0.42], [0.1, 1.6, 0.52, 0.28], [-0.2, 0.2, 0.52, 0.3]]) { const d = cy(r, r, 0.04, m, 16); d.rotation.x = PI / 2; at(g, d, x, y, z); } add("farL", g, C.soeur.torso); g.position.set(0, -1, 0); }
  { const g = new THREE.Group(), m = M("#ffffff", "plaster", { roughness: 1 }); for (const [x, y, r] of [[-0.3, 0.75, 0.22], [0.35, 0.95, 0.18], [0, 1.25, 0.25]]) { const d = cy(r, r, 0.04, m, 16); d.rotation.x = PI / 2; at(g, d, x, y, 0.74); } add("farLt", g, C.soeur.head); }
  { const d = sp(0.2, M("#ff8fc0", "plastic", { roughness: 0.3 }), 12); add("glacage", d, PR.chien.hd); d.position.set(0, 0.12, 0.95); }

  // ---------- 3. la maison : calendrier, marques sur le frigo, désastre, boue, boîte à biscuits ----------
  const H = SETS.house, HX = H.userData.x;
  const calTex = (mode) => tx(512, 640, (g, w, h) => {
    g.fillStyle = "#fffdf6"; g.fillRect(0, 0, w, h); g.fillStyle = mode ? "#3a6fd0" : "#e0392d"; g.fillRect(0, 0, w, 120);
    g.fillStyle = "#fff"; g.font = "bold 70px sans-serif"; g.textAlign = "center"; g.fillText(mode ? "MAY 2039" : "MAY", w / 2, 88);
    g.fillStyle = "#333"; g.font = "bold 34px sans-serif"; for (let i = 0; i < 35; i++) { const x = 40 + (i % 7) * 72, y = 175 + Math.floor(i / 7) * 92; if (i < 31) g.fillText(String(i + 1), x + 10, y); }
    const di = mode ? 11 : 16, cx = 50 + (di % 7) * 72, cyy = 163 + Math.floor(di / 7) * 92;
    g.strokeStyle = "#e01020"; g.lineWidth = mode ? 14 : 8; g.beginPath(); g.ellipse(cx, cyy, mode ? 50 : 38, mode ? 44 : 32, 0, 0, 7); g.stroke();
    g.fillStyle = "#e01020"; g.font = (mode ? "bold 44px" : "bold 22px") + " 'Comic Sans MS', cursive"; g.fillText(mode ? "LULU 18!" : "MOM'S B-DAY", cx + (mode ? 40 : 10), cyy + (mode ? 82 : 52));
  });
  const CAL = [calTex(0), calTex(1)];
  const cal = plane(2.2, 2.75, std(CAL[0], { roughness: 0.7 })); cal.position.set(11.2, 6.4, -11.94); H.add(cal);
  at(H, cy(0.08, 0.08, 0.1, M("#e0392d", "plastic")), 11.2, 7.8, -11.9, PI / 2);
  K.cal = (m = 0) => { cal.material.map = CAL[m]; cal.material.needsUpdate = true; };
  // les marques sur le frigo
  const TALLY = {};
  const tallyTex = (n) => (TALLY[n] ||= tx(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "rgba(255,255,255,0.0)"; g.fillRect(0, 0, w, h); g.strokeStyle = "#1a1a28"; g.lineWidth = 9; g.lineCap = "round"; for (let i = 0; i < n; i++) { const gi = Math.floor(i / 5), k = i % 5, col = gi % 4, row = Math.floor(gi / 4), x0 = 40 + col * 115, y0 = 40 + row * 110; g.beginPath(); if (k < 4) { g.moveTo(x0 + k * 20, y0); g.lineTo(x0 + k * 20 + 3, y0 + 80); } else { g.moveTo(x0 - 10, y0 + 66); g.lineTo(x0 + 82, y0 + 12); } g.stroke(); } }));
  const tal = plane(2.0, 2.0, new THREE.MeshStandardMaterial({ map: tallyTex(57), transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -4 })); tal.position.set(-12.2, 5.6, -9.0); H.add(tal);
  K.marques = (n) => { tal.material.map = tallyTex(n); tal.material.needsUpdate = true; };
  K.marques(57);
  // reset à chaque image
  { const s = O.heros, cl = s.clear; s.clear = () => { cl(); K.cal(0); K.marques(57); }; }

  // le désastre (cuisine)
  const DZ = new THREE.Group(); DZ.position.x = HX; add("desastre", DZ);
  {
    const fm = M("#fbfbf6", "plaster", { roughness: 1 });
    for (const [x, z, r] of [[-3, -7, 2.4], [-6.5, -6, 1.8], [0.5, -6.5, 2.0], [-9.5, -7.5, 1.6], [3.5, -4.5, 1.2], [-1.5, -3.2, 1.1]]) { const d = cy(r, r * 1.05, 0.05, fm, 24); d.scale.z = 0.7; at(DZ, d, x, 0.03, z); }
    for (const x of [-8.4, -4.66, 2.82]) { const d = cy(0.9, 1.0, 0.05, fm, 16); at(DZ, d, x + 0.4, 3.95, -10.4); }
    // gâteau collé au plafond
    const pk = M("#ffc0d6", "plastic", { roughness: 0.4 }), cr = M("#fff3df", "plastic", { roughness: 0.4 });
    at(DZ, cy(1.6, 1.4, 0.7, pk, 32), -3, 11.6, -6.5); at(DZ, cy(1.2, 1.1, 0.5, cr, 32), -3, 11.05, -6.5);
    for (let i = 0; i < 7; i++) { const d = cy(0.12, 0.05, 0.6 + (i % 3) * 0.3, pk, 8); at(DZ, d, -3 + sin(i * 0.9) * 1.3, 11.0 - (i % 3) * 0.15, -6.5 + cos(i * 0.9) * 1.0); }
    for (let i = 0; i < 10; i++) at(DZ, sp(0.1, M("#e0392d", "plastic"), 8), -3 + sin(i * 0.63) * 1.5, 11.25, -6.5 + cos(i * 0.63) * 1.2);
    // casseroles par terre
    const mt = M("#b9c2cc", "metal", { metalness: 0.7, roughness: 0.3 });
    at(DZ, cy(0.7, 0.6, 0.6, mt, 22), -5.5, 0.3, -4.5, 0.4); at(DZ, rb(1.4, 0.08, 0.16, mt, 0.03), -6.6, 0.2, -4.3, 0, 0.5);
    at(DZ, cy(0.6, 0.5, 0.5, mt, 22), 1.6, 0.25, -8.2, 1.2);
    // le trou dans le mur (à droite du calendrier)
    const trou = tx(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#120a06"; g.beginPath(); const n = 22; for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2, r = 200 + ((i * 37) % 5) * 12; g.lineTo(256 + cos(a) * r, 290 + sin(a) * r * 0.85); } g.closePath(); g.fill(); g.strokeStyle = "#e8d9c4"; g.lineWidth = 14; g.stroke(); });
    at(DZ, plane(3.4, 3.4, new THREE.MeshStandardMaterial({ map: trou, transparent: true, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -4 })), 10.2, 1.6, -11.9);
    for (let i = 0; i < 6; i++) at(DZ, rb(0.4, 0.2, 0.3, M("#e8d9c4", "plaster"), 0.04), 9 + i * 0.5, 0.1, -11.2 + (i % 2) * 0.4, 0, i);
    // la chaussette rose par terre et les lunettes de Nana sur le batteur
    const s = chaussette(); s.rotation.set(PI / 2, 0, 0.6); at(DZ, s, 4.2, 0.2, -6.0); DZ.sockSol = s;
    const lun = new THREE.Group(), lm = M("#2a1a12", "plastic"); for (const q of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 8, 20), lm); at(lun, r, q * 0.28, 0, 0); } at(lun, rb(0.14, 0.04, 0.04, lm, 0.01), 0, 0, 0); at(DZ, lun, 2.82, 6.2, -10.3, -0.3); DZ.lun = lun;
    // le batteur (sur le meuble de droite)
    const bat = new THREE.Group(), bm = M("#ff6f61", "plastic", { roughness: 0.3 }); at(bat, rb(1.0, 0.3, 1.4, bm, 0.12), 0, 0.15, 0); at(bat, rb(0.5, 1.6, 0.5, bm, 0.15), 0, 1.0, -0.45); at(bat, rb(0.8, 0.6, 1.6, bm, 0.25), 0, 1.9, 0.0); at(bat, cy(0.55, 0.4, 0.8, mt, 20), 0, 0.7, 0.25); at(DZ, bat, 2.82, 3.92, -10.4); DZ.bat = bat;
  }
  // traces de pattes dans la farine (une piste du frigo jusqu'au trou)
  const PAT = new THREE.Group(); PAT.position.x = HX; add("pattes", PAT);
  { const pm = M("#6a4a2a", "plaster", { roughness: 1 }); for (let i = 0; i < 16; i++) { const u = i / 15, x = lerp(-6, 9.6, u), z = -6.6 + sin(u * 5) * 1.0 + (i % 2 ? 0.35 : -0.35); const d = cy(0.2, 0.2, 0.03, pm, 10); at(PAT, d, x, 0.07, z); for (let k = 0; k < 3; k++) at(PAT, cy(0.07, 0.07, 0.03, pm, 8), x + 0.24, 0.07, z - 0.2 + k * 0.2); } }
  function lerp(a, b, u) { return a + (b - a) * u; }
  K.desastre = (o = {}) => { DZ.visible = true; DZ.sockSol.visible = o.sock !== false; DZ.lun.visible = o.lunettes !== false; DZ.bat.position.y = 3.92 + (o.secoue ? Math.abs(sin(o.secoue * 30)) * 0.15 : 0); if (o.pattes !== false) PAT.visible = true; };
  // boue (bottes de papa)
  const BOUE = new THREE.Group(); BOUE.position.x = HX; add("boue", BOUE);
  { const bm = M("#4a2e18", "plaster", { roughness: 1 }); for (let i = 0; i < 9; i++) { const d = rb(0.8, 0.04, 1.5, bm, 0.2); at(BOUE, d, -13 + i * 2.2 + (i % 2) * 0.6, 0.04, 5 - i * 0.4 + (i % 2 ? 0.7 : 0), 0, 0.1); } }
  K.boue = () => (BOUE.visible = true);
  // boîte à biscuits sur la table
  { const g = new THREE.Group(); at(g, cy(0.75, 0.75, 1.5, new THREE.MeshStandardMaterial({ color: "#d8f0ff", transparent: true, opacity: 0.45, roughness: 0.05 }), 24), 0, 0.75, 0); at(g, cy(0.82, 0.82, 0.22, M("#e0392d", "plastic"), 24), 0, 1.6, 0); at(g, sp(0.18, M("#e0392d", "plastic"), 10), 0, 1.78, 0); const ck = cy(0.4, 0.4, 0.1, M("#c98a42", "stone"), 18); ck.rotation.z = PI / 2; at(g, ck, 0, 0.5, 0); g.ck = ck; add("bocal", g); }
  K.bocal = (x, z, vide = false) => { P.bocal.visible = true; P.bocal.position.set(HX + x, 4.85, z); P.bocal.ck.visible = !vide; };

  // ---------- 4. le rideau de cachette (salon, devant la fenêtre est) ----------
  {
    const g = new THREE.Group(), m1 = M("#2f8f8a", "fabric", { roughness: 0.9 }), m2 = M("#287a76", "fabric", { roughness: 0.9 });
    for (let i = 0; i < 9; i++) at(g, cy(0.28, 0.32, 7.6, i % 2 ? m1 : m2, 12), 0, 5.15, -2.0 + i * 0.5);
    at(g, cy(0.1, 0.1, 6, M("#e3a92c", "metal", { metalness: 0.6, roughness: 0.3 }), 10), 0, 9.05, 0, PI / 2);
    add("cache", g);
  }
  K.cache = (x, z, sec = 0) => { const g = P.cache; g.visible = true; g.position.set(HX + x, 0, z); g.rotation.y = 0; g.children.forEach((c, i) => { if (i < 9) c.rotation.z = sin(sec * 30 + i) * 0.02 * (sec ? 1 : 0); }); };

  // ---------- 5. le congélateur ----------
  {
    const g = new THREE.Group(), wm = M("#f2f5f8", "plastic", { roughness: 0.3 });
    at(g, rb(4.2, 2.8, 2.4, wm, 0.15), 0, 1.4, 0); at(g, rb(3.9, 0.1, 2.1, M("#bfe6ff", "plastic", { roughness: 0.2 }), 0.02), 0, 2.76, 0);
    const pois = M("#3fb04a", "plastic", { roughness: 0.5 }); for (let i = 0; i < 4; i++) at(g, rb(0.9, 0.35, 0.7, pois, 0.15), -1.3 + i * 0.85, 2.95, 0.2 - (i % 2) * 0.6, 0, i * 0.3);
    const lid = new THREE.Group(); lid.position.set(0, 2.8, -1.2); at(lid, rb(4.25, 0.3, 2.45, wm, 0.12), 0, 0.15, 1.22); g.add(lid); g.lid = lid;
    add("congel", g);
  }
  K.congel = (x, z, ry = 0, ouv = 0) => { const g = P.congel; g.visible = true; g.position.set(HX + x, 0, z); g.rotation.y = ry; g.lid.rotation.x = -ouv * 1.4; };

  // ---------- 6. le colis ----------
  const lab = (t, c) => tx(512, 256, (g, w, h) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.strokeStyle = c; g.lineWidth = 12; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = c; g.font = "bold 62px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; const L = t.split("|"); L.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (L.length - 1) / 2) * 72)); });
  const LAB = [lab("NORTH|POLE", "#1f57a8"), lab("RETURN TO|SENDER", "#e01020")];
  const colis = () => { const g = new THREE.Group(); at(g, rb(1.8, 1.3, 1.4, M("#c08a4a", "plastic", { roughness: 0.8 }), 0.05), 0, 0, 0); at(g, rb(1.82, 0.2, 1.42, M("#e8c88a", "plastic"), 0.02), 0, 0.3, 0); const l = plane(1.3, 0.65, std(LAB[0], { roughness: 0.6 })); at(g, l, 0, -0.15, 0.71); g.l = l; return g; };
  { const g = colis(); add("colisF", g, C.facteur.hips); g.position.set(0, 0.9, 1.7); }
  { const g = colis(); add("colisP", g, C.papa.hips); g.position.set(0, 0.9, 1.7); }
  add("colis", colis());
  K.colis = (k, lb = 0, x, y, z, ry = 0) => { const g = P[k]; g.visible = true; g.l.material.map = LAB[lb]; g.l.material.needsUpdate = true; if (x !== undefined) { g.position.set(W(K.cur()) + x, y, z); g.rotation.y = ry; } };

  // ---------- 7. les ballons ----------
  {
    const g = new THREE.Group(), cols = ["#ff4f7a", "#ffd23f", "#3fa8ff", "#7bdc5a", "#c77dff", "#ff8c42"];
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.4 + (i % 5) * 0.32, y = 6.4 + (i % 4) * 0.7 + Math.floor(i / 9) * 0.6; const b = sp(0.62, new THREE.MeshStandardMaterial({ color: cols[i % 6], roughness: 0.15, metalness: 0.05 }), 18); b.scale.y = 1.18; const bx = sin(a) * r * 1.6, bz = cos(a) * r * 1.6; at(g, b, bx, y, bz); const L = Math.hypot(bx, y - 1.6, bz); const st = cy(0.015, 0.015, L, M("#eeeeee", "plastic"), 4); st.position.set(bx / 2, (y + 1.6) / 2, bz / 2); st.lookAt(new THREE.Vector3(bx, y, bz)); st.rotateX(PI / 2); g.add(st); }
    const ch = chausson("#ff7fb4", "#ffd2e6"); ch.scale.setScalar(1.25); ch.position.set(0, 1.0, 0); ch.rotation.set(0.3, 0, 0.2); g.add(ch);
    add("ballons", g);
  }
  K.ballons = (x, y, z, s = 1, sw = 0) => { const g = P.ballons; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.scale.setScalar(s); g.rotation.z = sin(sw) * 0.05; };

  // ---------- 8. l'étoile filante ----------
  {
    const g = new THREE.Group(); at(g, sp(0.6, lum("#fff2c0", 6), 14), 0, 0, 0);
    const tr = new THREE.Mesh(new THREE.ConeGeometry(0.55, 9, 16, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.7, 0.9), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); tr.position.y = 4.6; g.add(tr);
    add("etoile", g);
  }
  K.etoile = (x, y, z, ang = 0.6, s = 1) => { const g = P.etoile; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(0, 0, ang); g.scale.setScalar(s); };

  // ---------- 9. BONK : petites étoiles qui tournent ----------
  {
    const g = new THREE.Group(), sm = lum("#ffd84a", 2.2), shape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * PI * 2, r = i % 2 ? 0.12 : 0.3; shape[i ? "lineTo" : "moveTo"](sin(a) * r, cos(a) * r); }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: false });
    for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(geo, sm); g.add(m); }
    add("bonk", g);
  }
  K.bonk = (x, y, z, t, s = 1) => { const g = P.bonk; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.scale.setScalar(s); g.children.forEach((m, i) => { const a = t * 5 + i * 1.2566; m.position.set(cos(a) * 1.1, sin(a * 2) * 0.12, sin(a) * 1.1); m.rotation.y = t * 3; }); };

  // ---------- 10. la voiture (papa la soulève) et la fontaine du parc ----------
  {
    const g = new THREE.Group(), bm = M("#e0392d", "plastic", { roughness: 0.25 }), gm = M("#bfe4ff", "plastic", { roughness: 0.05 }), tm = M("#1a1a1e", "plastic", { roughness: 0.7 });
    at(g, rb(7.4, 1.6, 3.4, bm, 0.3), 0, 1.5, 0); at(g, rb(4.2, 1.5, 3.1, bm, 0.3), -0.3, 2.9, 0); at(g, rb(4.0, 1.2, 3.15, gm, 0.1), -0.3, 2.95, 0);
    for (const [x, z] of [[-2.4, 1.6], [2.4, 1.6], [-2.4, -1.6], [2.4, -1.6]]) at(g, cy(0.85, 0.85, 0.6, tm, 20), x, 0.85, z, PI / 2);
    for (const z of [-1.1, 1.1]) at(g, sp(0.3, lum("#fff4c0", 1.5), 10), 3.7, 1.7, z);
    add("auto", g);
  }
  K.auto = (x, z, lift = 0, ry = 0) => { const g = P.auto; g.visible = true; g.position.set(W(K.cur()) + x - 3.5, 0.3, z); g.rotation.set(0, ry, lift); g.position.x += 3.5 * cos(lift); g.position.y += 3.5 * sin(lift); };
  {
    const g = new THREE.Group(), st = M("#c9c2b6", "stone"), wa = new THREE.MeshStandardMaterial({ color: "#5fb8e8", roughness: 0.05, metalness: 0.1 });
    at(g, cy(3.2, 3.4, 1.0, st, 36), 0, 0.5, 0); at(g, cy(2.9, 2.9, 0.1, wa, 36), 0, 0.92, 0); at(g, cy(0.4, 0.55, 2.6, st, 18), 0, 2.0, 0); at(g, cy(1.2, 0.8, 0.4, st, 24), 0, 3.3, 0); at(g, cy(1.0, 1.0, 0.06, wa, 24), 0, 3.5, 0);
    for (let i = 0; i < 8; i++) { const d = sp(0.12, new THREE.MeshStandardMaterial({ color: "#bfe8ff", roughness: 0.05, transparent: true, opacity: 0.8 }), 8); at(g, d, sin(i * 0.785) * 1.4, 2.6, cos(i * 0.785) * 1.4); }
    add("fontaine", g);
  }
  K.fontaine = (x, z) => { P.fontaine.visible = true; P.fontaine.position.set(W(K.cur()) + x, 0.3, z); P.fontaine.scale.setScalar(0.75); };
  // éclaboussure (grande gerbe d'eau)
  { const g = new THREE.Group(); for (let i = 0; i < 18; i++) { const d = sp(0.22 + (i % 3) * 0.08, new THREE.MeshStandardMaterial({ color: "#cfeeff", roughness: 0.05, transparent: true, opacity: 0.85 }), 8); g.add(d); } add("gerbe", g); }
  K.gerbe = (x, y, z, t) => { const g = P.gerbe; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.children.forEach((d, i) => { const a = i * 2.4, u = (t * 1.4 + i * 0.05) % 1; d.position.set(sin(a) * u * 2.4, 3.2 * u - 3.6 * u * u + 0.4, cos(a) * u * 2.4); d.scale.setScalar(1 - u * 0.6); }); };

  // ---------- 11. NOUVEAU DÉCOR : le grenier de Nana ----------
  let ROCK = null, COF = null;
  decor("grenier", { w: 22, d: 16, h: 10, sol: ["#a8763f", "#7f5428"], mur: "#b9875a", motif: "stripes", bas: "#6b4426", basH: 1.2, plafond: "#5a3a20", plinthe: "#e3c48a", lampes: [[-5, 8, 2], [5, 8, 2], [-5, 8, -4], [5, 8, -4]] }, (S) => {
    const wd = M("#6b4426", "wood"), wd2 = M("#8a5a30", "wood"), bx = M("#c4925a", "plastic", { roughness: 0.85 }), bx2 = M("#b07a40", "plastic", { roughness: 0.85 });
    // poutres en pente
    for (let i = 0; i < 6; i++) { at(S, rb(0.5, 0.6, 17, wd, 0.06), -10 + i * 4, 9.4, 0); }
    for (const s of [-1, 1]) at(S, rb(22, 0.6, 0.6, wd, 0.06), 0, 8.8, s * 5);
    // fenêtre ronde au fond (lune)
    at(S, cy(1.6, 1.6, 0.1, lum("#a8c8ff", 1.2), 32), 0, 6.6, -7.92, PI / 2); at(S, new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.18, 10, 40), wd2), 0, 6.6, -7.88); at(S, rb(3.2, 0.14, 0.14, wd2, 0.03), 0, 6.6, -7.85); at(S, rb(0.14, 3.2, 0.14, wd2, 0.03), 0, 6.6, -7.85);
    // piles de cartons
    for (const [x, z, n] of [[-9, -6.2, 3], [-6.8, -6.6, 2], [8.8, -6.2, 3], [9.2, -3.4, 2], [-9.4, 4.5, 2], [6.6, -6.8, 1]]) for (let k = 0; k < n; k++) at(S, rb(1.9 - k * 0.15, 1.4, 1.7, k % 2 ? bx : bx2, 0.05), x + k * 0.12, 0.7 + k * 1.4, z, 0, k * 0.2);
    // vieux lampadaire et tapis
    at(S, cy(3.2, 3.2, 0.05, M("#8a2a3a", "wool"), 36), 0, 0.03, 0); at(S, cy(0.08, 0.08, 5, M("#3a2a1a", "metal")), 4.6, 2.5, -2.4); const ab = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.0, 20, 1, true), M("#f2d28a", "fabric")); at(S, ab, 4.6, 5.3, -2.4); at(S, sp(0.3, lum("#ffcf7a", 3), 10), 4.6, 5.0, -2.4);
    // le fauteuil à bascule
    const R = new THREE.Group(); for (const s of [-1, 1]) { const rk = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.12, 8, 30, 1.3), wd2); rk.rotation.set(0, PI / 2, -PI / 2 - 0.65); rk.position.set(s * 1.2, 2.75, 0); R.add(rk); at(R, rb(0.25, 2.2, 0.25, wd2, 0.05), s * 1.2, 1.3, -0.8); at(R, rb(0.25, 4.6, 0.25, wd2, 0.05), s * 1.2, 2.6, -1.3, -0.15); at(R, rb(0.2, 0.2, 1.8, wd2, 0.05), s * 1.25, 2.9, 0.1); }
    at(R, rb(2.6, 0.3, 2.0, M("#c0304a", "fabric"), 0.12), 0, 2.15, -0.2); at(R, rb(2.4, 2.6, 0.3, M("#c0304a", "fabric"), 0.12), 0, 3.6, -1.35, -0.15); R.position.set(-3.5, 0, -3.2); R.rotation.y = 0.35; S.add(R); ROCK = R;
    // le coffre (le livre est dedans)
    const cf = new THREE.Group(); at(cf, rb(2.8, 1.5, 1.7, M("#5a321a", "wood"), 0.08), 0, 0.75, 0); for (const x of [-1.0, 1.0]) at(cf, rb(0.2, 1.55, 1.75, M("#e3a92c", "metal", { metalness: 0.5, roughness: 0.4 }), 0.03), x, 0.76, 0);
    const lid = new THREE.Group(); lid.position.set(0, 1.5, -0.85); at(lid, rb(2.85, 0.4, 1.75, M("#6a3a1e", "wood"), 0.1), 0, 0.2, 0.85); lid.add(); cf.add(lid); cf.lid = lid;
    const bk = new THREE.Group(); at(bk, rb(1.3, 0.3, 1.0, M("#6b1a2a", "plastic", { roughness: 0.5 }), 0.05), 0, 0, 0); at(bk, rb(0.7, 0.02, 0.2, lum("#ffd24a", 1.4), 0.01), 0, 0.16, 0); bk.position.set(0, 1.35, 0); cf.add(bk); cf.bk = bk;
    cf.position.set(3.2, 0, -4.6); cf.rotation.y = -0.3; S.add(cf); COF = cf;
  });
  K.bascule = (t, amp = 0.07) => { ROCK.rotation.x = sin(t * 2.2) * amp; };
  K.coffre = (o = 0, livre = true) => { COF.lid.rotation.x = -o * 1.6; COF.bk.visible = livre; };
  { const s = O.heros, cl = s.clear; s.clear = () => { cl(); K.bascule(0, 0); K.coffre(0, true); }; }
  // Nana assise dans le fauteuil
  K.nanaAssise = (face = "doux", act = "idle", t = 0, amp = 0.07) => { K.bascule(t, amp); const c = C.mamie; K.p(c, -3.5 + 0.1, -3.25, 0.35, act, face); const q = c.scale; c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = 2.3 + 0.47 * q - 2 * q; c.root.rotation.x = sin(t * 2.2) * amp; return c; };
  K.assis = (c, x, z, ry, face = "ok", y = 2.3, act = "idle") => { K.p(c, x, z, ry, act, face); const q = c.scale; c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = y + 0.47 * q - 2 * q; return c; };

  // ---------- 12. le livre du chausson (plein écran : "bed night dessin:livre1") ----------
  const vieux = (g, w, h) => { g.fillStyle = "#f1dfa6"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(120,80,20,.14)"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((i * 137) % w, (i * 89) % h, 30 + (i % 5) * 14, 0, 7); g.fill(); } g.strokeStyle = "rgba(110,70,20,.4)"; g.lineWidth = 4; g.strokeRect(14, 14, w - 28, h - 28); };
  const slip = (g, x, y, s, a, col = "#ff7fb4") => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = col; g.strokeStyle = "#3a1a10"; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 60, 26, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#ffd2e6"; g.beginPath(); g.arc(34, -14, 14, 0, 7); g.fill(); g.restore(); };
  const lignes = (g, x, y, n) => { g.strokeStyle = "#b8a070"; g.lineWidth = 3; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x - 30 - i * 10, y - 20 + i * 20); g.lineTo(x - 90 - i * 20, y - 20 + i * 20); g.stroke(); } };
  DESSINS.plan = (g, w, h, { txt }) => { g.fillStyle = "#fbfbf7"; g.fillRect(0, 0, w, h); g.strokeStyle = "#e8e2d6"; g.lineWidth = 6; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.stroke(); }
    txt("TOP SECRET", 80, 60, "#e01020"); txt("1. FREEZER", 190, 52, "#1f3f8a"); txt("2. NORTH POLE", 280, 52, "#1f3f8a"); txt("3. BALLOONS", 370, 52, "#1f3f8a"); txt("4. ???", 460, 52, "#1f3f8a"); slip(g, 640, 120, 0.8, -0.3); g.strokeStyle = "#e01020"; g.lineWidth = 10; g.beginPath(); g.moveTo(590, 70); g.lineTo(690, 170); g.moveTo(690, 70); g.lineTo(590, 170); g.stroke(); };
  DESSINS.livre1 = (g, w, h, { txt }) => { g.fillStyle = "#6b1a2a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#e3b23c"; g.lineWidth = 10; g.strokeRect(30, 30, w - 60, h - 60); g.lineWidth = 3; g.strokeRect(48, 48, w - 96, h - 96); txt("THE", 170, 62, "#ffd24a"); txt("SLIPPER", 260, 96, "#ffd24a"); slip(g, w / 2, 380, 1.6, -0.15); };
  DESSINS.livre2 = (g, w, h, { txt }) => { vieux(g, w, h); g.fillStyle = "#c9a36a"; g.fillRect(40, 40, w - 80, 330);
    g.fillStyle = "#3f7a3a"; g.beginPath(); g.ellipse(520, 250, 130, 70, 0, 0, 7); g.fill(); g.fillRect(600, 120, 40, 120); g.beginPath(); g.ellipse(640, 120, 46, 30, 0, 0, 7); g.fill(); for (const x of [440, 480, 560, 600]) g.fillRect(x, 300, 22, 60); g.beginPath(); g.moveTo(400, 250); g.lineTo(300, 300); g.lineTo(410, 270); g.fill();
    g.fillStyle = "#7a3a1a"; g.beginPath(); g.arc(150, 170, 26, 0, 7); g.fill(); g.fillRect(130, 198, 40, 80); g.lineWidth = 10; g.strokeStyle = "#7a3a1a"; g.beginPath(); g.moveTo(140, 278); g.lineTo(125, 345); g.moveTo(160, 278); g.lineTo(175, 345); g.moveTo(170, 215); g.lineTo(230, 160); g.moveTo(130, 215); g.lineTo(100, 255); g.stroke();
    slip(g, 330, 150, 0.8, 0.4); lignes(g, 290, 150); slip(g, 600, 105, 0.5, -0.6); g.fillStyle = "#ffd24a"; g.font = "bold 40px sans-serif"; g.fillText("BONK", 650, 70);
    txt("This is why there are", 430, 40, "#3a1d08"); txt("no more dinosaurs.", 485, 40, "#3a1d08"); };
  DESSINS.livre3 = (g, w, h, { txt }) => { vieux(g, w, h);
    g.fillStyle = "#b9c2cc"; g.fillRect(300, 150, 120, 150); g.beginPath(); g.ellipse(360, 120, 60, 54, 0, 0, 7); g.fill(); g.fillStyle = "#3a3a44"; g.fillRect(320, 110, 80, 12); g.fillStyle = "#b9c2cc"; g.fillRect(310, 300, 40, 80); g.fillRect(370, 300, 40, 80); g.fillRect(250, 160, 50, 30); g.fillRect(420, 160, 50, 30);
    g.strokeStyle = "#3a3a44"; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < 6; i++) { g.moveTo(312 + i * 20, 70); g.lineTo(318 + i * 20, 90); } g.stroke();
    slip(g, 420, 70, 0.8, 0.5); g.fillStyle = "#e01020"; g.font = "bold 46px sans-serif"; g.fillText("BONK!", 470, 60);
    txt("Sir Gerald. Fourth helmet", 440, 38, "#3a1d08"); txt("this week.", 490, 38, "#3a1d08"); };
  DESSINS.livre4 = (g, w, h, { txt }) => { vieux(g, w, h);
    txt("Every girl in this family", 90, 38, "#3a1d08"); txt("gets a slipper at eighteen.", 140, 38, "#3a1d08"); txt("And one lesson: how to throw it.", 200, 34, "#6b1a10");
    g.fillStyle = "#fff"; g.save(); g.translate(384, 370); g.rotate(-0.05); g.fillRect(-170, -120, 340, 240); g.fillStyle = "#e8d4a8"; g.fillRect(-155, -105, 310, 180);
    const pp = (x, y, s, skin, hair, shirt, bun) => { g.fillStyle = skin; g.beginPath(); g.arc(x, y, 26 * s, 0, 7); g.fill(); g.fillStyle = hair; g.beginPath(); g.arc(x, y - 8 * s, 27 * s, PI, 0); g.fill(); if (bun) { g.beginPath(); g.arc(x, y - 36 * s, 12 * s, 0, 7); g.fill(); } else g.fillRect(x - 27 * s, y - 8 * s, 10 * s, 40 * s), g.fillRect(x + 17 * s, y - 8 * s, 10 * s, 40 * s); g.fillStyle = shirt; g.fillRect(x - 28 * s, y + 28 * s, 56 * s, 50 * s); g.fillStyle = "#222"; g.beginPath(); g.arc(x - 9 * s, y, 3.5 * s, 0, 7); g.arc(x + 9 * s, y, 3.5 * s, 0, 7); g.fill(); };
    pp(-60, -30, 1.1, "#7f4f31", "#1c110c", "#f2c230"); pp(65, -36, 1.2, "#84553a", "#2a1810", "#8f3fb0", true);
    slip(g, -20, 40, 0.45, -0.3); slip(g, 120, 48, 0.45, 0.2, "#4fb06a");
    g.fillStyle = "#3a1d08"; g.font = "italic 26px Georgia"; g.textAlign = "center"; g.fillText("Rosie, 18, and Mama", 0, 106); g.restore(); };

  // ---------- 13. la fleur de Noodle et le panier de Biscuit ----------
  { const g = new THREE.Group(); at(g, cy(0.04, 0.04, 1.2, M("#2f8f3a", "plastic"), 6), 0, 0, 0); for (let i = 0; i < 6; i++) at(g, sp(0.16, M("#ff5f8a", "plastic"), 8), sin(i * 1.05) * 0.18, 0.62, cos(i * 1.05) * 0.18); at(g, sp(0.12, M("#ffd23f", "plastic"), 8), 0, 0.64, 0); g.rotation.x = -PI / 2; add("fleur", g, C.papa.arms[1]); g.position.set(0, -2.05, 0.6); }
  { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.45, 12, 32), M("#8a4a2a", "fabric")); t.rotation.x = PI / 2; at(g, t, 0, 0.4, 0); at(g, cy(1.5, 1.5, 0.3, M("#e05a4a", "wool"), 28), 0, 0.2, 0); add("panier", g); }
  K.panier = (x, z) => { P.panier.visible = true; P.panier.position.set(HX + x, 0, z); };
}
