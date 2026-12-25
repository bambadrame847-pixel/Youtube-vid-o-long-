// « THE WORST BABYSITTER » (comédie) : ce qui est propre à l'épisode — liste des règles de Mrs. Parker (fiches plein écran),
// gâteau d'anniversaire (sur la table, puis collé au plafond, puis sur la tête de Mr. Parker), papier toilette partout, dégâts de glaçage, bonbons,
// écran de caméra de surveillance sur le téléphone des parents.
// Unités : un enfant mesure environ 4, un adulte 5, une porte 7. Le sol est à y = 0.
export default async function (E) {
  const { THREE, C, O, P, K, PR, M, rb, cy, sp, at, V, model, loadModels, plane, tx, std, lum, add, decor, DESSINS, SETS, REF } = E;
  const H = SETS.house, T = REF.tableTop;

  // ---------- 1. fiches plein écran (zone visible en vertical : x de 200 à 568) ----------
  const main = (g, t, x, y, s, c = "#1f3a8a", rot = -0.03, al = "left") => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = c; g.font = `bold ${s}px 'Comic Sans MS', cursive`; g.textAlign = al; g.fillText(t, 0, 0); g.restore(); };
  const frigo = (g, w, h) => { const q = g.createLinearGradient(0, 0, w, 0); q.addColorStop(0, "#c9d2d8"); q.addColorStop(0.5, "#eef2f4"); q.addColorStop(1, "#c3ccd2"); g.fillStyle = q; g.fillRect(0, 0, w, h); };
  const REGLES = [["1. NO sugar", "after 7!"], ["2. Ben: bed at 8.", "Bo can stay up."], ["3. Do NOT let", "Biscuit inside!"], ["4. DON'T touch", "the cake!!"]];
  const liste = (g, w, h, n, extra) => {      // n = nombre de règles déjà cassées (barrées en rouge)
    frigo(g, w, h); g.save(); g.translate(w / 2, h / 2); g.rotate(0.02); g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = 18; g.shadowOffsetY = 6; g.fillStyle = "#fffdf4"; g.fillRect(-182, -262, 364, 524); g.shadowBlur = 0; g.shadowOffsetY = 0;
    g.strokeStyle = "rgba(90,140,220,.35)"; g.lineWidth = 2; for (let y = -190; y < 262; y += 38) { g.beginPath(); g.moveTo(-182, y); g.lineTo(182, y); g.stroke(); } g.strokeStyle = "rgba(220,60,60,.5)"; g.beginPath(); g.moveTo(-140, -262); g.lineTo(-140, 262); g.stroke();
    g.fillStyle = "#e0392d"; g.beginPath(); g.arc(0, -246, 18, 0, 7); g.fill(); g.restore();      // aimant
    main(g, "BABYSITTING RULES", w / 2, 78, 30, "#c3141c", 0.01, "center");
    REGLES.forEach(([a, b], i) => { const y = 140 + i * 104; main(g, a, 236, y, 30, "#1f3a8a", 0.01); main(g, b, 262, y + 36, 30, "#1f3a8a", 0.01);
      if (i < n) { g.strokeStyle = "#e0202a"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(228, y - 2); g.lineTo(548, y + 30); g.stroke(); g.beginPath(); g.moveTo(228, y + 34); g.lineTo(548, y + 2); g.stroke(); } });
    main(g, "Thanks!! - Mrs. P", 300, 532, 24, "#1f3a8a", 0.01); if (extra) extra(g);
  };
  for (let n = 0; n <= 4; n++) DESSINS["regles" + n] = (g, w, h) => liste(g, w, h, n);
  DESSINS.camera = (g, w, h) => {      // téléphone des parents : flux de la caméra du salon
    g.fillStyle = "#2a2a30"; g.fillRect(0, 0, w, h); g.fillStyle = "#111"; g.beginPath(); g.roundRect(214, 16, 340, 528, 40); g.fill(); g.fillStyle = "#1c2430"; g.fillRect(232, 70, 304, 420);
    g.fillStyle = "#d8b48a"; g.fillRect(232, 380, 304, 110); g.fillStyle = "#c4503f"; g.fillRect(232, 70, 304, 310); g.fillStyle = "#f2f2ee"; g.fillRect(232, 70, 304, 26);      // salon vu d'en haut
    g.fillStyle = "#ff8fb8"; g.beginPath(); g.ellipse(384, 104, 70, 22, 0, 0, 7); g.fill(); g.fillStyle = "#ffd6e2"; g.fillRect(352, 90, 64, 36);      // le gâteau au plafond
    g.strokeStyle = "#fff"; g.lineWidth = 5; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(240 + i * 50, 150 + (i % 2) * 40); g.bezierCurveTo(260 + i * 50, 300, 300 + i * 40, 200, 330 + i * 34, 360); g.stroke(); }      // papier toilette
    for (const [x, y, c, r] of [[300, 430, "#2f7de1", 16], [360, 444, "#e85a3a", 14], [420, 432, "#e85a3a", 14], [470, 452, "#a8642c", 18]]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.fillStyle = "#ff2a2a"; g.beginPath(); g.arc(258, 112, 9, 0, 7); g.fill(); g.font = "900 22px Montserrat, sans-serif"; g.textAlign = "left"; g.fillText("REC", 274, 120); g.fillStyle = "#fff"; g.font = "700 18px Montserrat, sans-serif"; g.fillText("LIVING ROOM  9:41 PM", 250, 474);
    g.fillStyle = "#fff"; g.font = "900 30px Montserrat, sans-serif"; g.textAlign = "center"; g.fillText("LIVE", 384, 52); g.fillStyle = "#444"; g.beginPath(); g.roundRect(334, 508, 100, 10, 5); g.fill();
  };

  // ---------- 2. le gâteau : sur la table, au plafond (K.chute(u) : 0 plafond -> 1 sur la tête de Mr. Parker) ----------
  const rose = M("#ff8fb8", "plastic"), creme = M("#fff3df", "plastic"), fraise = M("#e0283a", "plastic");
  const gateau = () => { const g = new THREE.Group(); at(g, cy(0.95, 0.95, 0.8, rose, 36), 0, 0.4, 0); at(g, cy(0.68, 0.68, 0.6, creme, 36), 0, 1.1, 0);
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; at(g, sp(0.13, creme, 10), Math.cos(a) * 0.93, 0.8, Math.sin(a) * 0.93); }
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; at(g, sp(0.12, fraise, 10), Math.cos(a) * 0.5, 1.45, Math.sin(a) * 0.5); }
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; at(g, cy(0.04, 0.04, 0.5, M(["#4fb0ff", "#ffd23f", "#7cd67c", "#c77dff", "#ff8c42"][i], "plastic"), 8), Math.cos(a) * 0.28, 1.65, Math.sin(a) * 0.28); }
    return g; };
  { const g = gateau(); g.position.set(0, T + 0.02, 0); add("gateauT", g, H); }
  { const g = new THREE.Group(); const c = gateau(); c.rotation.x = Math.PI; c.position.y = 0; g.add(c);
    const sm = new THREE.Mesh(new THREE.CircleGeometry(1.9, 24), M("#ff8fb8", "plastic")); sm.rotation.x = Math.PI / 2; sm.position.y = 0.02; sm.scale.set(1, 0.8, 1); g.add(sm);
    g.position.set(-5.0, 11.95, 3.0); add("gateauP", g, H);
    const tache = new THREE.Mesh(new THREE.CircleGeometry(1.7, 20), M("#ff8fb8", "plastic")); tache.rotation.x = Math.PI / 2; tache.position.set(-5.0, 11.96, 3.0); add("tacheP", tache, H);
    K.chute = (u) => { P.gateauP.visible = true; sm.visible = u < 0.02; P.tacheP.visible = u > 0.02; g.position.y = THREE.MathUtils.lerp(11.95, 5.55, u * u); c.rotation.z = u * 0.25; }; }

  // ---------- 3. papier toilette dans tout le salon, glaçage par terre, bonbons ----------
  { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.8, side: THREE.DoubleSide });
    const fil = (pts) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => V(x, y, z))); const tb = new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.09, 5, false), m); tb.scale.set(1, 1, 1); tb.castShadow = true; g.add(tb); };
    fil([[5.0, 3.2, 5.0], [7.0, 1.4, 2.0], [9.0, 3.0, -1.0], [11.0, 0.3, -3.0]]); fil([[13.5, 5.2, -2.0], [11.0, 2.0, 0.0], [8.5, 0.2, 2.6]]); fil([[6.0, 2.6, 3.0], [8.0, 6.0, 1.0], [10.0, 2.0, -0.5], [12.5, 4.6, 1.5]]);
    fil([[4.6, 3.6, -1.0], [6.6, 0.2, -2.6], [9.4, 4.8, -3.6], [13.2, 0.3, -4.6]]); fil([[7.2, 0.15, 4.0], [9.6, 0.15, 3.0], [12.0, 0.15, 3.6]]); fil([[2.0, 4.4, 2.4], [4.0, 0.6, 3.6], [6.0, 3.8, 5.6]]);
    for (const [x, z] of [[8.2, 0.6], [10.6, -2.2], [12.4, 2.4]]) { const r = cy(0.32, 0.32, 0.5, m, 16); r.rotation.z = Math.PI / 2; r.position.set(x, 0.32, z); g.add(r); }
    add("pq", g, H); }
  { const g = new THREE.Group(); const m = M("#ff8fb8", "plastic"); for (const [x, z, r] of [[1.2, 1.8, 0.9], [-1.4, 2.8, 0.6], [2.6, -2.4, 0.7], [-2.6, -3.4, 0.5], [3.8, 0.6, 0.5], [0.2, -4.2, 0.6], [-2.0, 6.0, 0.8], [-3.4, 6.8, 0.5]]) { const d = new THREE.Mesh(new THREE.CircleGeometry(r, 14), m); d.rotation.x = -Math.PI / 2; d.position.set(x, 0.12, z); g.add(d); }
    add("degats", g, H); }
  { const g = new THREE.Group(); at(g, cy(0.75, 0.5, 0.45, M("#7cc8ff", "plastic", { roughness: 0.2 }), 20), 0, 0.22, 0); for (let i = 0; i < 18; i++) at(g, sp(0.16, M(["#ff4f6a", "#ffd23f", "#7cd67c", "#c77dff", "#ff8c42"][i % 5], "plastic"), 10), Math.cos(i * 2.4) * 0.45 * (i % 3) / 2, 0.5 + (i % 4) * 0.1, Math.sin(i * 2.4) * 0.45 * (i % 3) / 2);
    g.position.set(-1.6, T + 0.02, -1.4); add("bonbons", g, H); }

  // ---------- 4. bouteille de soda dans la main de Ben ----------
  { const g = new THREE.Group(); const v = new THREE.MeshStandardMaterial({ color: "#3fbf5a", roughness: 0.15, transparent: true, opacity: 0.85 }); at(g, cy(0.22, 0.22, 0.9, v, 16), 0, 0, 0); at(g, cy(0.1, 0.2, 0.3, v, 16), 0, 0.6, 0); at(g, cy(0.11, 0.11, 0.12, M("#e0202a", "plastic"), 12), 0, 0.8, 0); at(g, cy(0.225, 0.225, 0.3, M("#e0202a", "plastic"), 16), 0, 0, 0);
    at(C.ben.arms[1], g, 0, -2.15, 0.35); add("soda", g, C.ben.arms[1]); }

  globalThis.KX = K;
}
