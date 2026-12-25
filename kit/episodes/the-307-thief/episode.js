// « THE 3:07 THIEF » (Love meter, mystère) : ce qui est propre à l'épisode — jauge de cœur au-dessus des têtes, fiches du dossier d'enquête,
// chambre d'Emma (tableau d'enquête), traces de farine, poêle à pancakes.
// Unités : un enfant mesure environ 4, un adulte 5, une porte 7. Le sol est à y = 0.
export default async function (E) {
  const { THREE, C, O, P, K, PR, M, rb, cy, sp, at, V, model, loadModels, plane, tx, std, lum, add, decor, DESSINS, SETS } = E;
  // les jauges (sprites) ne doivent pas passer dans l'occlusion ambiante GTAO : sinon un rectangle sombre apparaît derrière
  { const { GTAOPass } = await import("three/addons/postprocessing/GTAOPass.js"); const o = GTAOPass.prototype._overrideVisibility;
    GTAOPass.prototype._overrideVisibility = function () { o.call(this); const c = this._visibilityCache; this.scene.traverse((x) => { if (x.isSprite && x.visible) { x.visible = false; c.push(x); } }); }; }
  const halo = tx(256, 256, (g, w, h) => { const q = g.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2); q.addColorStop(0, "rgba(255,255,255,.8)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, w, h); });

  // ---------- 1. jauge de cœur : K.coeur(perso, pourcentage, { y, s, k, f }) — k = halo rose, f = flash rouge (baisse) ----------
  const heart = (g, x, y, r) => { g.beginPath(); g.moveTo(x, y + r * 0.9); g.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.25, x, y - r * 0.45); g.bezierCurveTo(x + r * 0.9, y - r * 1.25, x + r * 1.5, y - r * 0.1, x, y + r * 0.9); g.closePath(); };
  const dessine = (cv, v, f) => {
    const g = cv.getContext("2d"), W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
    const col = v >= 60 ? ["#ff7ab6", "#ff2f7d"] : v >= 25 ? ["#ffc46a", "#ff8a1f"] : ["#c3c7cf", "#7d838e"];
    g.save(); g.shadowColor = f > 0 ? `rgba(255,30,40,${0.9 * f})` : "rgba(0,0,0,.5)"; g.shadowBlur = f > 0 ? 40 : 12;
    g.fillStyle = "rgba(24,12,34,.82)"; g.beginPath(); g.roundRect(16, 40, W - 32, H - 80, (H - 80) / 2); g.fill(); g.restore();
    g.lineWidth = 6; g.strokeStyle = f > 0 ? `rgba(255,${120 - 90 * f},${140 - 100 * f},1)` : "rgba(255,255,255,.85)"; g.beginPath(); g.roundRect(16, 40, W - 32, H - 80, (H - 80) / 2); g.stroke();
    const q = g.createLinearGradient(0, 30, 0, 130); q.addColorStop(0, col[0]); q.addColorStop(1, col[1]); g.fillStyle = q; heart(g, 92, 86, 44); g.fill(); g.lineWidth = 5; g.strokeStyle = "#fff"; g.stroke();
    g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.ellipse(74, 70, 11, 7, -0.6, 0, 7); g.fill();
    const x0 = 160, x1 = 430, y0 = 70, hb = 34; g.fillStyle = "rgba(255,255,255,.18)"; g.beginPath(); g.roundRect(x0, y0, x1 - x0, hb, hb / 2); g.fill();
    if (v > 0.5) { const qb = g.createLinearGradient(0, y0, 0, y0 + hb); qb.addColorStop(0, col[0]); qb.addColorStop(1, col[1]); g.fillStyle = qb; g.beginPath(); g.roundRect(x0, y0, Math.max(hb, (x1 - x0) * Math.min(1, v / 100)), hb, hb / 2); g.fill(); }
    g.fillStyle = "#ffffff"; g.font = "900 54px Montserrat, sans-serif"; g.textAlign = "right"; g.textBaseline = "middle"; g.fillText(Math.round(v) + "%", W - 30, H / 2 + 3);
  };
  const JAUGES = {};
  const jauge = (nom, par, y, z = 0) => {
    const cv = document.createElement("canvas"); cv.width = 600; cv.height = 172; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const g = new THREE.Group();
    const hm = new THREE.SpriteMaterial({ map: halo, color: "#ff4f9a", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }); const h = new THREE.Sprite(hm); h.scale.set(6, 2.6, 1); g.add(h);
    const sm = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false, toneMapped: false }); const s = new THREE.Sprite(sm); s.renderOrder = 5; g.add(s);
    g.position.set(0, y, z); add("jauge_" + nom, g, par); JAUGES[nom] = { cv, t, s, h, g, y, key: "" };
  };
  for (const [nom, c] of Object.entries(C)) if (c && c.head) jauge(nom, c.head, 2.5);
  if (PR.chat) jauge("chat", PR.chat, 3.3, 0.9);
  const nomDe = (c) => typeof c === "string" ? c : c === PR.chat ? "chat" : Object.keys(JAUGES).find((k) => C[k] === c);
  K.coeur = (c, v, o = {}) => { const T = JAUGES[nomDe(c)]; if (!T) return; T.g.visible = true; const f = Math.round((o.f || 0) * 10) / 10; const key = Math.round(v) + "|" + f; if (key !== T.key) { dessine(T.cv, v, f); T.t.needsUpdate = true; T.key = key; }
    const sc = o.s || 1; T.s.scale.set(2.5 * sc, 0.72 * sc, 1); T.g.position.y = o.y ?? T.y; T.s.material.opacity = o.a ?? 1;
    const k = o.k || 0; T.h.visible = k > 0.02 || f > 0; T.h.material.color.set(f > 0 ? "#ff2030" : "#ff5fa8").multiplyScalar(Math.max(k, f) * 0.8); T.h.scale.set(6 * sc, 2.6 * sc, 1); };
  K.coeurOff = () => { for (const k in JAUGES) JAUGES[k].g.visible = false; };

  // ---------- 2. fiches du dossier d'enquête (plein écran : dessin:dossier, suspects, suspectsC, suspectsM, suspectsX, note, voleur, ferme, rouvert) ----------
  const typo = (g, t, x, y, s, c = "#2a2018", al = "left", f = "800") => { g.fillStyle = c; g.font = `${f} ${s}px 'Courier New', monospace`; g.textAlign = al; g.textBaseline = "alphabetic"; g.fillText(t, x, y); };
  const main = (g, t, x, y, s, c = "#c3141c", rot = -0.06) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = c; g.font = `bold ${s}px 'Comic Sans MS', cursive`; g.textAlign = "center"; g.fillText(t, 0, 0); g.restore(); };
  const tampon = (g, t, x, y, s, rot = -0.18, c = "#d0202a") => { g.save(); g.translate(x, y); g.rotate(rot); g.font = `900 ${s}px Montserrat, sans-serif`; const w = g.measureText(t).width; g.strokeStyle = c; g.lineWidth = s * 0.12; g.globalAlpha = 0.9; g.strokeRect(-w / 2 - s * 0.35, -s * 0.85, w + s * 0.7, s * 1.25); g.fillStyle = c; g.textAlign = "center"; g.fillText(t, 0, 0); g.restore(); };
  const bureau = (g, w, h) => { const q = g.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, w * 0.75); q.addColorStop(0, "#5a4030"); q.addColorStop(1, "#1e140e"); g.fillStyle = q; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(0,0,0,.18)"; g.lineWidth = 3; for (let y = 10; y < h; y += 26) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 8, w * 0.7, y - 8, w, y + 4); g.stroke(); } };
  const chemise = (g, x, y, w, h, rot = -0.025) => { g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot); g.shadowColor = "rgba(0,0,0,.55)"; g.shadowBlur = 24; g.shadowOffsetY = 10; g.fillStyle = "#e6c487"; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 10); g.fill(); g.shadowBlur = 0; g.shadowOffsetY = 0;
    g.fillStyle = "#dcb574"; g.beginPath(); g.roundRect(-w / 2 + 30, -h / 2 - 34, 210, 44, 10); g.fill(); g.restore(); };
  const tete = (g, x, y, s, kind) => {      // petit portrait dessiné dans un polaroid
    const peau = { mom: "#f3d0ae", leo: "#9a6a48", emma: "#f0c09a", q: "#3a3a44" }[kind] || "#f08a2a";
    if (kind === "cat") { g.fillStyle = "#f08a2a"; g.beginPath(); g.moveTo(x - 44 * s, y - 20 * s); g.lineTo(x - 36 * s, y - 70 * s); g.lineTo(x - 8 * s, y - 40 * s); g.lineTo(x + 8 * s, y - 40 * s); g.lineTo(x + 36 * s, y - 70 * s); g.lineTo(x + 44 * s, y - 20 * s); g.fill(); g.beginPath(); g.ellipse(x, y, 52 * s, 44 * s, 0, 0, 7); g.fill();
      g.fillStyle = "#fff3e0"; g.beginPath(); g.ellipse(x, y + 18 * s, 24 * s, 16 * s, 0, 0, 7); g.fill(); g.fillStyle = "#2a1a10"; for (const q of [-1, 1]) { g.beginPath(); g.ellipse(x + q * 20 * s, y - 8 * s, 6 * s, 9 * s, 0, 0, 7); g.fill(); } g.beginPath(); g.arc(x, y + 8 * s, 5 * s, 0, 7); g.fill();
      g.strokeStyle = "#2a1a10"; g.lineWidth = 2.5 * s; for (const q of [-1, 1]) for (const k of [-6, 4]) { g.beginPath(); g.moveTo(x + q * 26 * s, y + (12 + k) * s); g.lineTo(x + q * 62 * s, y + (8 + k * 1.6) * s); g.stroke(); } return; }
    if (kind === "q") { g.fillStyle = "#3a3a44"; g.beginPath(); g.arc(x, y - 6 * s, 40 * s, 0, 7); g.fill(); g.fillRect(x - 56 * s, y + 38 * s, 112 * s, 50 * s); g.fillStyle = "#fff"; g.font = `900 ${60 * s}px Montserrat, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", x, y - 4 * s); return; }
    const hc = { mom: "#d8b060", leo: "#1e140e", emma: "#7a3e1a" }[kind]; const tc = { mom: "#3aa0a0", leo: "#6c7480", emma: "#c8a26a" }[kind];
    g.fillStyle = tc; g.beginPath(); g.roundRect(x - 56 * s, y + 34 * s, 112 * s, 60 * s, 18 * s); g.fill();
    g.fillStyle = hc; if (kind === "mom") { g.beginPath(); g.ellipse(x, y + 6 * s, 50 * s, 56 * s, 0, 0, 7); g.fill(); }
    if (kind === "emma") for (const q of [-1, 1]) { g.beginPath(); g.arc(x + q * 48 * s, y - 12 * s, 16 * s, 0, 7); g.fill(); }
    g.fillStyle = peau; g.beginPath(); g.roundRect(x - 38 * s, y - 40 * s, 76 * s, 78 * s, 24 * s); g.fill();
    g.fillStyle = hc; g.beginPath(); g.ellipse(x, y - 38 * s, 42 * s, kind === "leo" ? 26 * s : 20 * s, 0, Math.PI, 0); g.fill(); if (kind === "leo") for (let i = -3; i <= 3; i++) { g.beginPath(); g.arc(x + i * 12 * s, y - 50 * s, 10 * s, 0, 7); g.fill(); }
    g.fillStyle = "#1a1010"; for (const q of [-1, 1]) { g.beginPath(); g.arc(x + q * 14 * s, y - 6 * s, 5 * s, 0, 7); g.fill(); }
    g.strokeStyle = "#7a2a1a"; g.lineWidth = 3 * s; g.beginPath(); g.arc(x, y + 12 * s, 10 * s, 0.2, Math.PI - 0.2); g.stroke();
  };
  const polaroid = (g, x, y, s, kind, nom, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.shadowColor = "rgba(0,0,0,.5)"; g.shadowBlur = 14; g.shadowOffsetY = 6; g.fillStyle = "#fbfaf4"; g.fillRect(-80 * s, -96 * s, 160 * s, 196 * s); g.shadowBlur = 0; g.shadowOffsetY = 0;
    g.fillStyle = kind === "q" ? "#c9c9cc" : "#bcd6e8"; g.fillRect(-66 * s, -82 * s, 132 * s, 130 * s); g.save(); g.beginPath(); g.rect(-66 * s, -82 * s, 132 * s, 130 * s); g.clip(); tete(g, 0, -8 * s, 0.95 * s, kind); g.restore();
    g.fillStyle = "#2a2018"; g.font = `bold ${22 * s}px 'Comic Sans MS', cursive`; g.textAlign = "center"; g.fillText(nom, 0, 82 * s); g.fillStyle = "#d0202a"; g.beginPath(); g.arc(0, -88 * s, 9 * s, 0, 7); g.fill(); g.restore(); };
  const croix = (g, x, y, r) => { g.strokeStyle = "#d0202a"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke(); };
  const liege = (g, w, h) => { g.fillStyle = "#b98a52"; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${90 + Math.random() * 60},${60 + Math.random() * 40},30,${0.25 + Math.random() * 0.3})`; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } g.strokeStyle = "#6a4626"; g.lineWidth = 22; g.strokeRect(0, 0, w, h); };
  // zone visible en format vertical : x de 200 à 568 environ
  const tableau = (g, w, h, v) => {      // v : 0 aucun suspect éliminé, 1 chat, 2 chat + maman (Léo entouré), 3 tous
    liege(g, w, h); const P3 = [[312, 196, "cat", "WHISKERS", -0.08], [462, 330, "mom", "MOM", 0.06], [312, 462, "leo", "LEO", -0.04]];
    g.strokeStyle = "#d0202a"; g.lineWidth = 4; g.beginPath(); g.moveTo(312, 128); g.lineTo(462, 262); g.lineTo(312, 394); g.stroke();
    typo(g, "SUSPECTS", w / 2, 78, 54, "#fbfaf4", "center", "900");
    P3.forEach(([x, y, k, n, r]) => polaroid(g, x, y, 0.72, k, n, r));
    if (v >= 1) croix(g, 312, 190, 52); if (v >= 2) croix(g, 462, 324, 52); if (v >= 3) croix(g, 312, 456, 52);
    if (v === 2) { g.strokeStyle = "#ffe14a"; g.lineWidth = 8; g.beginPath(); g.ellipse(312, 462, 82, 96, -0.04, 0, 7); g.stroke(); main(g, "3 WEEKS!", 470, 486, 34, "#ffe14a", -0.08); }
  };
  DESSINS.dossier = (g, w, h) => { bureau(g, w, h); chemise(g, 200, 60, 368, 470); typo(g, "CASE #307", 236, 72, 28, "#5a4020");
    const L = [["VICTIM:", "EMMA, 11"], ["MISSING:", "38% OF HER LOVE"], ["WHEN:", "3:07 EVERY NIGHT"]];
    L.forEach(([a, b], i) => { typo(g, a, 226, 140 + i * 104, 28, "#5a4020"); typo(g, b, 226, 182 + i * 104, i === 1 ? 31 : 36, "#1a120c", "left", "900"); });
    tampon(g, "OPEN", 400, 478, 60, -0.16); };
  DESSINS.suspects = (g, w, h) => tableau(g, w, h, 0);
  DESSINS.suspectsC = (g, w, h) => tableau(g, w, h, 1);
  DESSINS.suspectsM = (g, w, h) => tableau(g, w, h, 2);
  DESSINS.suspectsX = (g, w, h) => tableau(g, w, h, 3);
  DESSINS.note = (g, w, h) => { bureau(g, w, h); g.save(); g.translate(w / 2, h / 2); g.rotate(-0.04); g.shadowColor = "rgba(0,0,0,.5)"; g.shadowBlur = 22; g.shadowOffsetY = 8; g.fillStyle = "#ffe97a"; g.fillRect(-176, -190, 352, 380); g.shadowBlur = 0; g.shadowOffsetY = 0; g.fillStyle = "rgba(0,0,0,.06)"; g.fillRect(-176, -190, 352, 40); g.restore();
    main(g, "Have a great", w / 2, 196, 40, "#2a3a8a", -0.04); main(g, "day,", w / 2, 246, 40, "#2a3a8a", -0.04); main(g, "Detective!", w / 2, 318, 54, "#2a3a8a", -0.04); g.fillStyle = "#ff3d7f"; heart(g, w / 2 - 62, 392, 24); g.fill(); main(g, "Mom", w / 2 + 30, 408, 50, "#2a3a8a", -0.04); };
  DESSINS.voleur = (g, w, h) => { bureau(g, w, h); chemise(g, 200, 60, 368, 470, 0.02); typo(g, "THE THIEF:", w / 2, 132, 42, "#1a120c", "center", "900"); polaroid(g, w / 2, 290, 1.05, "emma", "", -0.05); main(g, "EMMA", w / 2, 488, 76, "#d0202a", -0.06); };
  DESSINS.ferme = (g, w, h) => { bureau(g, w, h); chemise(g, 200, 60, 368, 470, -0.02); typo(g, "CASE #307", 236, 72, 28, "#5a4020"); typo(g, "THE 3:07", 230, 200, 50, "#1a120c", "left", "900"); typo(g, "THIEF", 230, 258, 50, "#1a120c", "left", "900"); typo(g, "SOLVED.", 230, 318, 36, "#5a4020"); tampon(g, "CLOSED", w / 2, 450, 66, -0.16); };
  DESSINS.rouvert = (g, w, h) => { bureau(g, w, h); chemise(g, 200, 60, 368, 470, 0.02); polaroid(g, w / 2, 236, 1.08, "cat", "WHISKERS", -0.06); main(g, "0% ?!", w / 2, 418, 74, "#d0202a", 0.05); tampon(g, "REOPENED", w / 2, 498, 46, -0.12); };

  // ---------- 3. la chambre d'Emma (tableau d'enquête au mur) ----------
  await loadModels(["bedSingle", "sideTable", "desk", "chairDesk", "lampSquareTable", "rugRound", "bookcaseOpen", "books", "cardboardBoxClosed"]);
  const boardT = tx(768, 520, (g, w, h) => { liege(g, w, h); [[130, 170, "cat", "WHISKERS", -0.1], [384, 150, "mom", "MOM", 0.05], [630, 175, "leo", "LEO", 0.08]].forEach(([x, y, k, n, r]) => polaroid(g, x, y, 0.95, k, n, r));
    g.strokeStyle = "#d0202a"; g.lineWidth = 4; g.beginPath(); g.moveTo(130, 82); g.lineTo(384, 64); g.lineTo(630, 88); g.lineTo(390, 420); g.closePath(); g.stroke();
    g.fillStyle = "#fbfaf4"; g.fillRect(300, 370, 180, 110); typo(g, "3:07", 390, 445, 56, "#d0202a", "center", "900"); });
  decor("chambreE", { w: 16, d: 14, h: 10, sol: ["#8a6a8f", "#6f5276"], mur: "#5d4b8a", motif: "stripes", bas: "#3a2f5c", basH: 3, plinthe: "#efe6f6", plafond: "#e8e2f0",
    lampes: [[-4, 8, -2], [4, 8, -2], [-4, 8, 4], [4, 8, 4]],
    ouvertures: [{ wall: "N", at: -4.4, w: 3.6, h: 3.4, y0: 4.6, kind: "window", outside: "street", curtains: "#c86aa0" }] }, (S) => {
    model(S, "bedSingle", { w: 4.4, x: -4.4, z: -3.6, solid: true, colors: { carpet: "#e86aa8", carpetWhite: "#fff0f6", wood: "#8a5a3a" } });
    model(S, "sideTable", { h: 2.4, x: -1.2, z: -5.8, solid: true });
    model(S, "desk", { w: 4.4, x: 4.4, z: -5.6, solid: true }); model(S, "chairDesk", { h: 3.6, x: 4.4, z: -3.4, ry: Math.PI });
    model(S, "lampSquareTable", { h: 1.6, x: 5.9, y: 2.75, z: -5.9 }); model(S, "books", { h: 0.6, x: 3.0, y: 2.75, z: -5.8 });
    model(S, "rugRound", { w: 6, x: 0.8, z: 1.6 }); model(S, "bookcaseOpen", { h: 6, x: 7.2, z: 1.4, ry: -Math.PI / 2, solid: true });
    const b = plane(4.6, 3.1, std(boardT)); at(S, b, 4.4, 6.6, -6.92);
    const lam = new THREE.PointLight("#ffd9a0", 0, 12, 1.6); lam.position.set(5.9, 4.6, -5.4); S.add(lam); K.lampeE = (k) => { lam.intensity = k; };
  });

  // ---------- 4. objets de la maison : traces de farine, poêle + pancake (brûlé ou non), tasse, carton de Léo ----------
  const H = SETS.house;
  { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: "#fbfbf6", emissive: "#9a9a90", emissiveIntensity: 0.7, roughness: 0.9, transparent: true, opacity: 0.95 });
    for (let i = 0; i < 14; i++) { const u = i / 13, x = 11 - u * 11.2, z = 6.2 - u * 13.4, q = i % 2 ? 1 : -1, f = new THREE.Mesh(new THREE.CircleGeometry(0.45, 16), m); f.scale.set(0.7, 1.3, 1); f.rotation.set(-Math.PI / 2, 0, Math.atan2(11.2, 13.4)); f.position.set(x + q * 0.35, 0.14, z); g.add(f); }
    const tas = new THREE.Mesh(new THREE.CircleGeometry(1.6, 24), m); tas.rotation.x = -Math.PI / 2; tas.scale.set(1.4, 0.8, 1); tas.position.set(12, 0.13, 6.6); g.add(tas); add("farine", g, H); }
  { const g = new THREE.Group(); at(g, cy(0.95, 0.85, 0.22, M("#24262c", "metal", { metalness: 0.6, roughness: 0.35 }), 24), 0, 0.11, 0); at(g, rb(1.6, 0.12, 0.22, M("#24262c", "plastic"), 0.05), 1.6, 0.18, 0);
    const cr = cy(0.72, 0.72, 0.12, M("#e0a752", "plastic", { roughness: 0.7 }), 24); at(g, cr, 0, 0.26, 0); g.userData.cr = cr; g.position.set(-0.92, 3.95, -9.7); add("poele", g, H);
    K.brule = (k) => { cr.material.color.set("#e0a752").lerp(new THREE.Color("#2a1a10"), k); }; }
  { const g = new THREE.Group(); at(g, cy(0.32, 0.28, 0.6, M("#f2f2f2", "plastic"), 16), 0, 0.3, 0); at(g, cy(0.27, 0.27, 0.04, M("#5a3018", "plastic"), 16), 0, 0.58, 0); g.position.set(1.1, 3.62, -0.6); add("tasse", g, H); }
  { const c = model(H, "cardboardBoxClosed", { h: 1.8, x: 9.4, z: 5.6, ry: 0.3 }); H.remove(c); add("carton", c, H); }

  globalThis.KX = K;
}
