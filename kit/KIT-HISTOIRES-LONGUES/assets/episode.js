// CE QUI EST PROPRE À L'ÉPISODE « What if your dreams came true every morning? »
// Décor : la cave (escalier, tuyaux, machine à laver, petite porte en bois avec l'énigme).
// Objets : le Grumble (nuage vivant), la veilleuse lune, le duvet gris, les flaques, la pizza géante, les pigeons,
// le balai qui nettoie tout seul, le dessin de papa sur le frigo, les plaques des portes du couloir des rêves, l'arc-en-ciel, le cerf-volant.
export default async function (E) {
  const { THREE, C, O, P, K, CFG, M, rb, cy, sp, at, V, plane, tx, std, lum, add, decor, DESSINS, X, SETS, PR } = E;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const W = (k) => X[k] ?? 0; K.PR = PR; K.TT = E.REF.tableTop; K.MAT = E.REF.mattress;
  const ecrit = (g, t, x, y, px, col, font = "'Comic Sans MS', cursive") => { g.fillStyle = col; g.font = "bold " + px + "px " + font; g.textAlign = "center"; g.fillText(t, x, y); };

  // ---------- 1. le Grumble : un gros nuage gris qui grogne ----------
  {
    const G = new THREE.Group(), body = new THREE.Group(); G.add(body);
    const m1 = M("#6a7388", "wool", { roughness: 0.95 }), m2 = M("#596276", "wool", { roughness: 0.95 }), m3 = M("#7d869a", "wool", { roughness: 0.95 });
    for (const [x, y, z, r, k] of [[0, 2.4, 0, 2.3, 0], [-2.2, 2.0, 0.2, 1.7, 1], [2.2, 2.0, 0.2, 1.7, 1], [-1.2, 3.8, -0.2, 1.6, 2], [1.3, 3.9, -0.3, 1.5, 2], [0, 4.4, -0.6, 1.5, 0], [-3.4, 1.5, -0.2, 1.2, 2], [3.4, 1.5, -0.2, 1.2, 2], [-1.4, 1.0, 0.8, 1.3, 0], [1.4, 1.0, 0.8, 1.3, 1], [0, 0.9, 0.6, 1.2, 2], [-2.6, 3.2, -0.8, 1.2, 0], [2.6, 3.2, -0.8, 1.2, 0]]) { const s = sp(r, [m1, m2, m3][k], 20); s.scale.set(1, 0.86, 0.9); at(body, s, x, y, z); }
    const eye = (x) => { const e = new THREE.Group(); const w = sp(0.5, lum("#ffffff", 1.6), 16); w.scale.set(0.9, 1.1, 0.5); e.add(w); const p = sp(0.13, M("#08080c", "plastic"), 10); p.position.set(0, -0.05, 0.24); e.add(p); e.position.set(x, 3.0, 2.0); e.p = p; return e; };
    const eL = eye(-0.75), eR = eye(0.75); G.add(eL, eR); G.eyes = [eL, eR];
    const sour = new THREE.Group(); for (const s of [-1, 1]) at(sour, rb(0.8, 0.14, 0.1, M("#4a5062", "plastic"), 0.05), s * 0.75, 3.75, 2.05, 0, 0, s * 0.25); G.add(sour); G.sour = sour;
    const bo = sp(0.5, M("#2a2030", "plastic"), 14); bo.scale.set(1.2, 0.5, 0.3); bo.position.set(0, 2.0, 2.05); G.add(bo); G.bo = bo;
    const pluie = new THREE.Group(), pm = lum("#bfe0ff", 0.9); for (let i = 0; i < 34; i++) { const d = cy(0.035, 0.035, 0.7, pm, 5); d.position.set(-3.4 + (i * 0.73) % 6.8, 0, -0.8 + ((i * 0.37) % 1.6)); d.ph = (i * 0.61) % 1; pluie.add(d); } G.add(pluie); G.pluie = pluie;
    const lar = new THREE.Group(); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const d = sp(0.16, lum("#bfe0ff", 1.2), 8); d.scale.set(0.8, 1.3, 0.8); d.position.set(s * 0.75, 0, 2.2); d.ph = k / 4; d.sx = s; lar.add(d); } G.add(lar); G.lar = lar;
    G.traverse((m) => { if (m.isMesh) m.castShadow = true; }); pluie.traverse((m) => (m.castShadow = false)); lar.traverse((m) => (m.castShadow = false));
    add("grumble", G);
    // o : yeux (0 fermés à 1 ouverts), regard, pleure, pluie, bouche (0..1), triste, ombre (silhouette noire), ry
    const sombre = M("#141420", "wool", { roughness: 1 }), mats = new Map(); body.traverse((m) => { if (m.isMesh) mats.set(m, m.material); });
    K.grumble = (x, y, z, s = 1, t = 0, o = {}) => {
      const g = P.grumble; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.scale.setScalar(s); g.rotation.set(0, o.ry ?? 0, 0);
      body.children.forEach((m, i) => { m.scale.x = 1 + sin(t * 1.6 + i) * 0.04; m.material = o.ombre ? sombre : mats.get(m); });
      body.position.y = sin(t * 1.3) * 0.15; const ey = o.yeux ?? 1;
      for (const e of g.eyes) { e.visible = ey > 0.02; e.scale.set(1, Math.max(0.05, ey), 1); e.p.position.x = (o.regard ?? 0) * 0.18; }
      g.sour.visible = !!o.triste; g.bo.visible = (o.bouche ?? 0) > 0.02; g.bo.scale.set(1.2, 0.2 + (o.bouche ?? 0) * 0.7, 0.3);
      g.pluie.visible = !!o.pluie; g.pluie.children.forEach((d) => { const u = (t * 1.4 + d.ph) % 1; d.position.y = 0.6 - u * 5.5; });
      g.lar.visible = !!o.pleure; g.lar.children.forEach((d) => { const u = (t * 0.9 + d.ph) % 1; d.position.set(d.sx * (0.75 + u * 0.2), 2.55 - u * 2.6, 2.25); });
      return g;
    };
  }
  // une patte de nuage (le Grumble touche une porte)
  { const g = new THREE.Group(), m = M("#6a7388", "wool", { roughness: 0.95 }); for (const [x, y, r] of [[0, 0, 0.7], [0.5, 0.5, 0.45], [-0.5, 0.5, 0.45], [0, 0.75, 0.45]]) at(g, sp(r, m, 14), x, y, 0); add("patte", g); }
  K.patte = (x, y, z, ry = 0, s = 1) => { const g = P.patte; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.y = ry; g.scale.setScalar(s); };
  // le petit monstre vert de Lulu (dernier plan)
  { const g = new THREE.Group(), m = M("#5fcf6a", "wool", { roughness: 0.95 }); for (const [x, y, r] of [[0, 0.5, 0.55], [-0.4, 0.35, 0.35], [0.4, 0.35, 0.35]]) at(g, sp(r, m, 14), x, y, 0); for (const s of [-1, 1]) { at(g, sp(0.16, lum("#ffffff", 1.4), 10), s * 0.2, 0.62, 0.45); at(g, sp(0.06, M("#08080c", "plastic"), 8), s * 0.2, 0.6, 0.58); } add("vert", g); }
  K.vert = (x, y, z, ry = 0, s = 1) => { const g = P.vert; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.y = ry; g.scale.setScalar(s); };

  // ---------- 2. la veilleuse lune (libre, et dans la main de Bambs) ----------
  const LON = lum("#ffe27a", 2.2), LOFF = M("#cfc39a", "plastic");
  const lune = () => { const g = new THREE.Group(); at(g, cy(0.32, 0.4, 0.18, M("#3a3f5a", "plastic", { roughness: 0.4 }), 18), 0, 0.09, 0); const l = sp(0.42, LON, 20); l.position.y = 0.55; g.add(l); const c = sp(0.36, M("#3a3f5a", "plastic"), 16); c.position.set(0.22, 0.62, 0.12); g.add(c); g.l = l; return g; };
  add("veil", lune()); add("veilH", lune(), C.heros.arms[1]); P.veilH.position.set(0, -2.2, 0.35); P.veilH.rotation.set(PI / 2, 0, 0);
  K.veil = (x, y, z, on = 1, s = 1) => { const g = P.veil; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.scale.setScalar(s); g.l.material = on ? LON : LOFF; };
  // la poêle à frire (main gauche)
  { const g = new THREE.Group(), m = M("#2a2a30", "metal", { metalness: 0.6, roughness: 0.4 }); at(g, cy(0.7, 0.6, 0.14, m, 22), 0, 0, -1.0); at(g, rb(0.16, 0.1, 1.1, M("#6b4426", "wood"), 0.03), 0, 0, 0); add("poele", g, C.heros.arms[0]); g.position.set(0, -2.15, 0.2); g.rotation.set(-PI / 2, 0, 0); }

  // ---------- 3. duvet gris, flaques ----------
  { const g = new THREE.Group(), m = M("#a3abbb", "wool", { roughness: 1 }); for (let i = 0; i < 12; i++) { const s = sp(0.22 + (i % 3) * 0.07, m, 10); s.scale.set(1.2, 0.6, 1); g.add(s); } add("duvet", g); }
  K.duvet = (pts) => { const g = P.duvet; g.visible = true; g.position.set(W(K.cur()), 0, 0); g.children.forEach((s, i) => { const q = pts[i]; s.visible = !!q; if (q) s.position.set(q[0], q[1] + 0.12, q[2]); }); };
  { const g = new THREE.Group(), m = M("#9fd0ff", "plastic", { roughness: 0.02, metalness: 0.2, transparent: true, opacity: 0.75 }); for (let i = 0; i < 5; i++) { const d = cy(1, 1, 0.03, m, 24); g.add(d); } add("flaques", g); }
  K.flaques = (pts) => { const g = P.flaques; g.visible = true; g.position.set(W(K.cur()), 0.03, 0); g.children.forEach((d, i) => { const q = pts[i]; d.visible = !!q; if (q) { d.position.set(q[0], 0, q[1]); d.scale.set(q[2], 1, q[2] * 0.7); } }); };

  // ---------- 4. la rue : voiture, pizza géante, pigeons, cerf-volant, arc-en-ciel ----------
  {
    const g = new THREE.Group(), bm = M("#e0392d", "plastic", { roughness: 0.25 }), gm = M("#bfe4ff", "plastic", { roughness: 0.05 }), tm = M("#1a1a1e", "plastic", { roughness: 0.7 });
    at(g, rb(7.4, 1.6, 3.4, bm, 0.3), 0, 1.5, 0); at(g, rb(4.2, 1.5, 3.1, bm, 0.3), -0.3, 2.9, 0); at(g, rb(4.0, 1.2, 3.15, gm, 0.1), -0.3, 2.95, 0);
    for (const [x, z] of [[-2.4, 1.6], [2.4, 1.6], [-2.4, -1.6], [2.4, -1.6]]) at(g, cy(0.85, 0.85, 0.6, tm, 20), x, 0.85, z, PI / 2);
    for (const z of [-1.1, 1.1]) at(g, sp(0.3, lum("#fff4c0", 1.5), 10), 3.7, 1.7, z);
    add("auto", g);
  }
  K.auto = (x, z, ry = 0) => { const g = P.auto; g.visible = true; g.position.set(W(K.cur()) + x, 0.3, z); g.rotation.set(0, ry, 0); };
  {
    const g = new THREE.Group(), cr = M("#e0a24a", "plastic", { roughness: 0.6 }), ch = M("#ffd24a", "plastic", { roughness: 0.5 }), pe = M("#c0302a", "plastic", { roughness: 0.5 });
    at(g, cy(4.2, 4.2, 0.35, ch, 40), 0, 0, 0); const t = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.4, 10, 44), cr); t.rotation.x = PI / 2; g.add(t);
    for (let i = 0; i < 11; i++) { const a = i * 2.39, r = 0.9 + (i % 4) * 0.8; at(g, cy(0.45, 0.45, 0.1, pe, 16), cos(a) * r, 0.22, sin(a) * r); }
    for (let i = 0; i < 4; i++) { const k = rb(8.2, 0.05, 0.06, M("#b8722a", "plastic"), 0.01); k.rotation.y = i * PI / 4; k.position.y = 0.2; g.add(k); }
    g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); add("pizza", g);
  }
  K.pizza = (x, y, z, s = 1, rz = 0.05) => { const g = P.pizza; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.scale.setScalar(s); g.rotation.set(0, 0, rz); };
  // une part de pizza tenue (facteur, héros)
  const part = () => { const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.12, 3, 1, false, 0, 0.9), M("#ffd24a", "plastic")); g.add(s); at(g, cy(0.12, 0.12, 0.05, M("#c0302a", "plastic"), 10), 0.35, 0.08, 0.2); return g; };
  { const g = part(); add("partF", g, C.facteur.arms[1]); g.position.set(0, -2.1, 0.4); g.rotation.set(PI / 2, 0, 0); }
  { const g = part(); add("partH", g, C.heros.arms[1]); g.position.set(0, -2.1, 0.4); g.rotation.set(PI / 2, 0, 0); }
  // pigeons (copies)
  { const g = new THREE.Group(); for (let i = 0; i < 16; i++) { const b = PR.pigeon.clone(true); b.visible = true; g.add(b); } add("pigeons", g); }
  K.pigeons = (x0, z0, n = 16, t = 0, sx = 1.4, sz = 1.1) => { const g = P.pigeons; g.visible = true; g.position.set(W(K.cur()) + x0, K.cur() === "street" ? 0.3 : 0, z0); g.children.forEach((b, i) => { b.visible = i < n; b.position.set(((i % 6) - 2.5) * sx + (i % 2) * 0.3, 0, Math.floor(i / 6) * sz); b.rotation.y = sin(i * 2.1) * 0.9 + sin(t * 2 + i) * 0.2; }); };
  // cerf-volant rouge et son fil
  { const g = new THREE.Group(), m = M("#e0392d", "fabric", { side: THREE.DoubleSide }); const sh = new THREE.Shape(); sh.moveTo(0, 1.6); sh.lineTo(1.1, 0); sh.lineTo(0, -2.0); sh.lineTo(-1.1, 0); sh.lineTo(0, 1.6); g.add(new THREE.Mesh(new THREE.ShapeGeometry(sh), m)); at(g, rb(2.2, 0.06, 0.06, M("#6b4426", "wood"), 0.01), 0, 0, 0.02); at(g, rb(0.06, 3.6, 0.06, M("#6b4426", "wood"), 0.01), 0, -0.2, 0.02); for (let i = 0; i < 5; i++) at(g, rb(0.35, 0.2, 0.02, M(["#ffd24a", "#2f6fd0"][i % 2], "fabric"), 0.01), sin(i) * 0.2, -2.3 - i * 0.55, 0, 0, 0, 0.5); add("kite", g); }
  { const l = cy(0.015, 0.015, 1, M("#f6f0e0", "plastic"), 4); add("fil", l); }
  K.kite = (x, y, z, t, hx, hy, hz) => { const g = P.kite; g.visible = true; const X0 = W(K.cur()); g.position.set(X0 + x + sin(t * 1.3) * 0.4, y + sin(t * 1.9) * 0.3, z); g.rotation.set(0, 0, sin(t * 1.5) * 0.25); if (hx !== undefined) { const a = V(X0 + hx, hy, hz), b = g.position.clone(), f = P.fil; f.visible = true; f.position.copy(a).add(b).multiplyScalar(0.5); f.scale.set(1, a.distanceTo(b), 1); f.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); } };
  // arc-en-ciel
  { const g = new THREE.Group(); ["#ff3b30", "#ff9500", "#ffd60a", "#34c759", "#0a84ff", "#5e5ce6"].forEach((c, i) => { const t = new THREE.Mesh(new THREE.TorusGeometry(18 - i * 0.9, 0.45, 8, 60, PI), lum(c, 0.9)); g.add(t); }); add("arc", g); }
  K.arc = (x, y, z, s = 1) => { const g = P.arc; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.scale.setScalar(s); };
  // balai magique (la maison se nettoie toute seule) + étincelles
  { const g = new THREE.Group(); at(g, cy(0.08, 0.08, 5, M("#b88a50", "wood"), 8), 0, 2.6, 0); at(g, rb(1.4, 0.3, 0.5, M("#3a8fd0", "fabric"), 0.08), 0, 0.15, 0); add("balai", g); }
  K.balai = (x, z, t) => { const g = P.balai; g.visible = true; g.position.set(W(K.cur()) + x + sin(t * 3) * 0.8, 0, z); g.rotation.set(0, 0, sin(t * 3) * 0.25); };
  { const g = new THREE.Group(); for (let i = 0; i < 14; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), lum("#fff6b0", 2.5)); g.add(s); } add("brille", g); }
  K.brille = (x, y, z, t, r = 2.5) => { const g = P.brille; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.children.forEach((s, i) => { const a = i * 2.4 + t * 0.6; s.position.set(cos(a) * r * ((i % 3) / 3 + 0.4), sin(i * 1.7 + t) * r * 0.5, sin(a) * r * 0.5); s.scale.setScalar(0.6 + 0.5 * Math.abs(sin(t * 4 + i))); }); };
  // veste à paillettes de Nana
  { const g = new THREE.Group(), m = M("#ffd24a", "metal", { metalness: 0.8, roughness: 0.25 }); at(g, rb(2.05, 1.9, 1.15, m, 0.12), 0, 1.05, 0); add("veste", g, C.mamie.torso); g.position.set(0, -1, 0); }

  // ---------- 5. la maison : le dessin de papa sur le frigo ----------
  const dessinGrumble = (g, w, h) => {
    const s = w / 768; g.fillStyle = "#fffaf0"; g.fillRect(0, 0, w, h); g.lineCap = g.lineJoin = "round";
    g.fillStyle = "#8f97a9"; for (const [x, y, r] of [[0.5, 0.38, 120], [0.32, 0.44, 90], [0.68, 0.44, 90], [0.42, 0.26, 80], [0.6, 0.26, 78]]) { g.beginPath(); g.arc(x * w, y * h, r * s, 0, 7); g.fill(); }
    for (const q of [-1, 1]) { g.fillStyle = "#fff"; g.beginPath(); g.ellipse(w * 0.5 + q * 46 * s, h * 0.37, 26 * s, 32 * s, 0, 0, 7); g.fill(); g.fillStyle = "#111"; g.beginPath(); g.arc(w * 0.5 + q * 46 * s, h * 0.38, 7 * s, 0, 7); g.fill(); }
    g.strokeStyle = "#3a8fe0"; g.lineWidth = 6 * s; for (let i = 0; i < 9; i++) { const x = w * (0.28 + i * 0.055), y = h * (0.64 + (i % 3) * 0.05); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8 * s, y + 30 * s); g.stroke(); }
    g.strokeStyle = "#ffcf2a"; g.lineWidth = 10 * s; g.beginPath(); g.moveTo(w * 0.82, h * 0.5); g.lineTo(w * 0.77, h * 0.66); g.lineTo(w * 0.82, h * 0.66); g.lineTo(w * 0.76, h * 0.84); g.stroke();
    g.strokeStyle = "#2f6fd0"; g.lineWidth = 7 * s; const bx = w * 0.16, by = h * 0.7; g.beginPath(); g.arc(bx, by, 22 * s, 0, 7); g.moveTo(bx, by + 22 * s); g.lineTo(bx, by + 80 * s); g.moveTo(bx - 30 * s, by + 46 * s); g.lineTo(bx + 30 * s, by + 46 * s); g.stroke();
    ecrit(g, "GRUMBLE", w * 0.5, h * 0.12, 54 * s, "#2a3050"); ecrit(g, "DANNY, 8", w * 0.76, h * 0.95, 40 * s, "#e01020");
  };
  DESSINS.grumble = (g, w, h) => dessinGrumble(g, w, h);
  const H = SETS.house;
  { const d = plane(2.0, 1.46, new THREE.MeshStandardMaterial({ map: tx(768, 560, (g, w, h) => dessinGrumble(g, w, h)), roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -4 })); d.position.set(-12.2, 5.6, -9.0); H.add(d); at(H, sp(0.12, M("#e0392d", "plastic"), 10), -12.2, 6.3, -8.95); }

  // ---------- 6. l'énigme (gravée sur la petite porte) et les plaques du couloir des rêves ----------
  const enigme = (g, w, h) => {
    const s = w / 768; g.fillStyle = "#7a4a26"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(40,20,8,.35)"; g.lineWidth = 3; for (let y = 10; y < h; y += 26) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 8, w * 0.6, y - 8, w, y + 3); g.stroke(); }
    ["I'M BIG AND GREY.", "I GRUMBLE,", "BUT I DON'T BITE.", "I CRY,", "BUT I'M NOT SAD.", "WHAT AM I?"].forEach((t, i) => { g.font = "bold " + 58 * s + "px Georgia, serif"; g.textAlign = "center"; g.fillStyle = "#3a1c0a"; g.fillText(t, w / 2 + 2, 90 * s + i * 78 * s + 2); g.fillStyle = "#e8c48a"; g.fillText(t, w / 2, 90 * s + i * 78 * s); });
  };
  DESSINS.enigme = (g, w, h) => enigme(g, w, h);
  const plaque = (a, b) => tx(512, 200, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "#f0cf7a"); q.addColorStop(1, "#b5852c"); g.fillStyle = q; g.fillRect(0, 0, w, h); g.strokeStyle = "#6b4a14"; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16); ecrit(g, a, w / 2, 86, 64, "#3a2408", "Georgia, serif"); ecrit(g, b, w / 2, 160, 44, "#5a3a10", "Georgia, serif"); });
  const HA = SETS.hall;
  for (const [s, z, a, b] of [[-1, 0, "MR. PARK", "FLYING FISH"], [1, -7, "LULU", "MORE PIGEONS"], [-1, -14, "NANA", "DANCE BATTLE 3"], [1, -21, "BAMBS", "GIANT PIZZA"], [-1, -28, "MOM", "CLEAN HOUSE"], [1, -42, "DANNY", "FIRST DREAM"], [-1, -35, "MRS. LEE", "TALKING CAT"], [1, -28, "COACH", "WINNING GOAL"], [-1, -7, "TOMMY", "CANDY RIVER"], [1, 0, "MAYA", "MOON TRIP"], [1, -14, "MR. PARK", "MORE FISH"], [-1, -21, "LULU", "PONY"], [1, -35, "ZOE", "BIG BROTHER"], [-1, -42, "SAM", "SNOW DAY"]]) {
    const m = plane(2.2, 0.86, std(plaque(a, b), { roughness: 0.4 })); m.position.set(s * 5.72, 8.05, z); m.rotation.y = -s * PI / 2; HA.add(m);
  }

  // ---------- 7. NOUVEAU DÉCOR : la cave ----------
  let PP = null;
  decor("cave", { w: 22, d: 16, h: 9, carrelage: true, sol: ["#8a8f99", "#6f747e"], mur: "#8b8e96", motif: "stripes", bas: "#5c6068", basH: 1.4, plafond: "#4a4d55", plinthe: "#3f424a", lampes: [[-5, 7, 0], [5, 7, 0], [-5, 7, -5], [5, 7, -5]] }, (S) => {
    const mt = M("#9aa3ad", "metal", { metalness: 0.6, roughness: 0.35 }), cu = M("#b87333", "metal", { metalness: 0.7, roughness: 0.3 }), wd = M("#7a4a26", "wood"), bx = M("#c4925a", "plastic", { roughness: 0.85 });
    // tuyaux au plafond et le long du mur du fond
    for (const [z, m, r] of [[-6.6, mt, 0.32], [-5.8, cu, 0.2], [-2, mt, 0.26]]) at(S, cy(r, r, 22, m, 14), 0, 8.2, z, 0, 0, PI / 2);
    for (const x of [-8, 3.2, 6.4]) at(S, cy(0.2, 0.2, 8.2, cu, 12), x, 4.1, -7.6);
    // escalier (à droite, monte vers le fond)
    for (let i = 0; i < 9; i++) { const h = 0.5 + i * 0.85; at(S, rb(3.2, h, 1.1, M(i % 2 ? "#8a5a30" : "#7a4a26", "wood"), 0.04), 8.9, h / 2, 5.6 - i * 1.1); }
    at(S, rb(0.15, 0.15, 11, wd, 0.03), 7.2, 5.2, 1.2, 0.66, 0, 0);
    // machine à laver
    { const g = new THREE.Group(); at(g, rb(2.6, 3.0, 2.4, M("#f2f2f2", "plastic", { roughness: 0.3 }), 0.2), 0, 1.5, 0); at(g, cy(0.85, 0.85, 0.12, M("#9fc4e0", "plastic", { roughness: 0.05 }), 28), 0, 1.6, 1.22, PI / 2); const r = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.12, 8, 28), mt); r.position.set(0, 1.6, 1.24); g.add(r); at(g, rb(2.4, 0.3, 0.3, M("#cfd6dc", "plastic"), 0.05), 0, 2.8, 1.05); g.position.set(-5.4, 0, -6.3); S.add(g); }
    // cartons, ampoule
    for (const [x, z, n] of [[-9.6, -1.5, 3], [-9.4, 2.5, 2], [4.2, -6.8, 2], [-9.2, 5.6, 1]]) for (let k = 0; k < n; k++) at(S, rb(1.8 - k * 0.15, 1.3, 1.6, bx, 0.05), x + k * 0.1, 0.65 + k * 1.3, z, 0, k * 0.2);
    at(S, cy(0.03, 0.03, 1.4, M("#222", "plastic"), 6), -1, 8.3, -1); at(S, sp(0.3, lum("#ffe9b0", 2.5), 12), -1, 7.5, -1);
    // la petite porte en bois (au fond)
    const pg = new THREE.Group(); pg.position.set(-1.6, 0, -7.85); S.add(pg); PP = pg;
    for (const s of [-1, 1]) at(pg, rb(0.25, 2.9, 0.3, M("#4a2a14", "wood"), 0.04), s * 1.0, 1.45, 0); at(pg, rb(2.25, 0.3, 0.3, M("#4a2a14", "wood"), 0.04), 0, 2.95, 0);
    const lu = plane(1.8, 2.75, lum("#cfe6ff", 2.2)); lu.position.set(0, 1.4, -0.02); pg.add(lu); pg.lu = lu;
    const vt = new THREE.Group(); vt.position.set(-0.9, 0, 0.05); pg.add(vt); const pan = rb(1.8, 2.8, 0.12, M("#7a4a26", "planks"), 0.04); pan.position.set(0.9, 1.4, 0); vt.add(pan);
    const en = plane(1.5, 1.15, std(tx(768, 590, (g, w, h) => enigme(g, w, h)), { roughness: 0.8 })); en.position.set(0.9, 1.95, 0.07); vt.add(en);
    const tr = new THREE.Group(); const ks = sp(0.16, M("#1a1a1a", "plastic"), 12); ks.scale.set(1, 1, 0.3); tr.add(ks); const kc = sp(0.13, M("#7a4a26", "planks"), 12); kc.scale.set(1, 1, 0.4); kc.position.set(0.07, 0.04, 0.02); tr.add(kc); tr.position.set(1.5, 1.05, 0.07); vt.add(tr);
    pg.vt = vt;
  });
  K.petite = (o = 0, s = 1) => { PP.vt.rotation.y = -o * 1.7; PP.lu.visible = o > 0.02; PP.scale.set(s, s, 1); };
  { const s = O.heros, cl = s.clear; s.clear = () => { cl(); K.petite(0, 1); }; }
}
