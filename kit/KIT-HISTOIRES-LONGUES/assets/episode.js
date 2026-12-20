// CE QUI EST PROPRE À L'ÉPISODE « What if your shadow got home before you? »
// Décor : la tour des lanternes (intérieur) + la tour vue de la rue. Objets : horloge de Nana, lanternes, cuillère, couvercles des réverbères éteints.
// Antagoniste : le Lamplighter (long manteau, haut chapeau, trousseau de clés). Ombres vivantes : K.debout, K.retard, K.etire.
export default async function (E) {
  const { THREE, C, O, P, K, CFG, M, rb, cy, sp, at, V, model, loadModels, plane, tx, std, lum, add, decor, DESSINS, makeShadow, PR, X, SETS } = E;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos;

  // ---------- cadran d'horloge (aiguilles à l'heure voulue) ----------
  const DIAL = {};
  const dial = (h, m) => (DIAL[h + ":" + m] ||= tx(512, 512, (g, w) => {
    g.fillStyle = "#fff3d2"; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = "#6b4520"; g.stroke();
    g.fillStyle = "#2a1a0c"; for (let i = 0; i < 60; i++) { g.save(); g.translate(256, 256); g.rotate(i * PI / 30); g.fillRect(i % 5 ? -2 : -6, -232, i % 5 ? 4 : 12, i % 5 ? 14 : 34); g.restore(); }
    g.font = "bold 52px Georgia"; g.textAlign = "center"; g.textBaseline = "middle"; for (let i = 1; i <= 12; i++) g.fillText(String(i), 256 + sin(i * PI / 6) * 172, 256 - cos(i * PI / 6) * 172);
    const hand = (a, L, W, c) => { g.save(); g.translate(256, 256); g.rotate(a); g.fillStyle = c; g.beginPath(); g.moveTo(-W, 20); g.lineTo(0, -L); g.lineTo(W, 20); g.closePath(); g.fill(); g.restore(); };
    hand(((h % 12) + m / 60) * PI / 6, 120, 14, "#1a0f08"); hand(m * PI / 30, 196, 9, "#b0101a"); g.fillStyle = "#1a0f08"; g.beginPath(); g.arc(256, 256, 16, 0, 7); g.fill();
  }));
  const setDial = (mesh, s) => { const [h, m] = s.split(":").map(Number); mesh.material.map = dial(h, m); mesh.material.emissiveMap = mesh.material.map; mesh.material.needsUpdate = true; };

  let HG = null;
  // ---------- 1. la grande horloge de Nana, dans la maison (mur ouest) ----------
  {
    const g = new THREE.Group(), wd = M("#5a321a", "wood"), wd2 = M("#7a4a26", "wood"), gold = M("#e3a92c", "metal", { metalness: 0.5, roughness: 0.35 });
    at(g, rb(1.9, 7.6, 1.3, wd, 0.08), 0, 3.8, 0); at(g, rb(2.2, 0.5, 1.5, wd2, 0.08), 0, 7.75, 0); at(g, rb(2.1, 0.4, 1.45, wd2, 0.06), 0, 0.2, 0);
    const d = plane(1.5, 1.5, new THREE.MeshStandardMaterial({ map: dial(8, 59), emissive: "#fff0c8", emissiveMap: dial(8, 59), emissiveIntensity: 0.35, roughness: 0.5 })); at(g, d, 0, 6.3, 0.67); g.dial = d;
    at(g, new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.07, 10, 40), gold), 0, 6.3, 0.68);
    const pend = new THREE.Group(); pend.position.set(0, 5.2, 0.5); at(pend, cy(0.04, 0.04, 2.6, gold, 8), 0, -1.3, 0); at(pend, cy(0.34, 0.34, 0.08, gold, 24), 0, -2.6, 0.02, PI / 2); g.add(pend); g.pend = pend;
    at(g, plane(1.3, 3.4, new THREE.MeshStandardMaterial({ color: "#1a0e08", roughness: 0.9 })), 0, 3.5, 0.56);
    const porte = new THREE.Group(); porte.position.set(-0.68, 0, 0.66); const vitre = new THREE.Group(); at(vitre, rb(1.36, 3.6, 0.08, wd2, 0.03), 0.68, 3.5, 0); at(vitre, plane(1.05, 3.1, new THREE.MeshStandardMaterial({ color: "#bfe4ff", transparent: true, opacity: 0.18, roughness: 0.05 })), 0.68, 3.5, 0.05); at(vitre, sp(0.08, gold, 10), 1.22, 3.5, 0.08); porte.add(vitre); g.add(porte); g.porte = porte;
    const pap = new THREE.Group(); at(pap, rb(0.7, 0.5, 0.05, M("#f0dc9a", "plastic"), 0.02), 0, 0, 0, -0.2, 0.3, 0.1); at(g, pap, 0.1, 2.4, 0.6); g.pap = pap;
    g.position.set(-14.15, 0, -7.6); g.rotation.y = PI / 2; SETS.house.add(g); HG = g;
  }
  K.horloge = (h = "8:59", porte = 0, bal = 0, papier = false) => { const g = HG; setDial(g.dial, h); g.porte.rotation.y = -porte * 1.6; g.pend.rotation.z = bal; g.pap.visible = papier; };

  // ---------- 2. la cuillère de Nana ----------
  { const g = new THREE.Group(), m = M("#d9dee6", "metal", { metalness: 0.7, roughness: 0.25 }); at(g, rb(0.09, 0.04, 1.0, m, 0.02), 0, 0, 0); const b = sp(0.2, m, 14); b.scale.set(1, 0.35, 1.4); at(g, b, 0, 0, 0.6); add("cuillere", g); }
  K.cuillere = (x, y, z, r = 0) => { const g = P.cuillere; g.visible = true; g.position.set(X.house + x, y, z); g.rotation.set(r, r * 2, 0); };

  // ---------- 3. assiette de biscuits (Lulu) ----------
  K.plat = (x, y, z, set = "house") => { PR.plat.visible = true; PR.plat.position.set(X[set] + x, y, z); };

  // ---------- 4. réverbères éteints, un par un (couvercles sombres sur les ampoules) ----------
  { const g = new THREE.Group(), m = M("#1a1d26", "metal", { metalness: 0.4, roughness: 0.5 }); g.caps = []; for (let i = 0; i < 8; i++) for (const z of [3.9, 20.2]) { const c = cy(0.5, 0.36, 1.05, m, 14); c.position.set(-63 + i * 18, 7.95, z); g.add(c); g.caps.push(c); } add("morts", g); }
  K.morts = (lim) => { const g = P.morts; g.visible = true; for (const c of g.caps) c.visible = c.position.x < lim; };

  // ---------- 5. la tour vue de la rue ----------
  {
    const g = new THREE.Group(), st = M("#8a8194", "stone"), dk = M("#3a2f4a", "stone");
    at(g, cy(4.2, 5.0, 26, st, 32), 0, 13, 0); at(g, cy(5.4, 5.4, 0.8, dk, 32), 0, 26.4, 0);
    at(g, cy(3.4, 3.4, 3.6, lum("#ffcf6a", 2.4), 24), 0, 28.6, 0); for (let i = 0; i < 8; i++) at(g, rb(0.3, 3.8, 0.3, dk, 0.05), sin(i * PI / 4) * 3.5, 28.6, cos(i * PI / 4) * 3.5);
    const r = new THREE.Mesh(new THREE.ConeGeometry(4.6, 4.4, 24), M("#5a2030", "roof")); r.castShadow = true; at(g, r, 0, 32.6, 0);
    at(g, plane(3, 6, lum("#ffc65a", 1.8)), 0, 3, 4.75); at(g, rb(3.8, 0.5, 0.6, dk, 0.05), 0, 6.2, 4.7);
    for (const y of [10, 16, 21]) at(g, plane(1.2, 2, lum("#ffb84a", 1.2)), 0, y, 4.5);
    g.position.set(-90, 0, -6); g.rotation.y = 0.5; add("tourExt", g);
  }

  // ---------- 6. NOUVEAU DÉCOR : la salle des lanternes, en haut de la tour ----------
  await loadModels(["stairs"]);
  const LAN = [], ON = M("#ffcf5a", "plastic"), CORE = lum("#ffc24a", 3.2), COREOFF = M("#2a2433", "plastic", { roughness: 0.4 }), FR = M("#2b2433", "metal", { metalness: 0.5, roughness: 0.4 });
  const lanterne = (s = 1) => { const g = new THREE.Group(); at(g, rb(0.9, 0.14, 0.9, FR, 0.04), 0, 0.07, 0); at(g, rb(0.9, 0.14, 0.9, FR, 0.04), 0, 1.25, 0); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) at(g, rb(0.08, 1.2, 0.08, FR, 0.02), a * 0.4, 0.66, b * 0.4); const c1 = rb(0.5, 0.8, 0.5, CORE, 0.12), c0 = rb(0.5, 0.8, 0.5, COREOFF, 0.12); at(g, c1, 0, 0.66, 0); at(g, c0, 0, 0.66, 0); at(g, new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 8, 16), FR), 0, 1.45, 0); g.on = (v) => { c1.visible = v; c0.visible = !v; }; g.scale.setScalar(s); return g; };
  let NL = null, CAD = null;
  const NOMS = ["MILLER", "OKAFOR", "CHEN", "DIAZ", "PIKE", "NOVAK", "SILVA", "KOWALSKI"];
  const tagTex = (t, c = "#f6e7c0") => tx(256, 96, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); g.strokeStyle = "#6b4520"; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = "#3a1d08"; g.font = "bold 46px Georgia"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t, w / 2, h / 2 + 3); });
  decor("tour", { w: 26, d: 20, h: 13, sol: ["#5a4636", "#3e3026"], mur: "#33305e", motif: "stars", bas: "#2a2140", basH: 1.6, plafond: "#1c1630", plinthe: "#e3a92c", lampes: [[-7, 10.5, 3], [7, 10.5, 3], [-7, 10.5, -5], [7, 10.5, -5]] }, (S) => {
    const pl = M("#4a3524", "wood");
    // étagères du fond (z = -9.4) : 4 rangées de 13 lanternes ; étiquettes sur la rangée du bas
    for (let r = 0; r < 4; r++) { at(S, rb(24, 0.25, 1.4, pl, 0.04), 0, 1.2 + r * 2.6, -9.2); for (let i = 0; i < 13; i++) { const l = lanterne(); l.position.set(-11 + i * (22 / 12), 1.33 + r * 2.6, -9.2); S.add(l); LAN.push(l); if (r === 0 && i >= 3 && i <= 9) { const tg = plane(0.9, 0.34, std(tagTex(NOMS[i - 3]), { roughness: 0.6 })); at(S, tg, -11 + i * (22 / 12), 1.0, -8.48); } } }
    // étagères des côtés (x = ±12.4) : 3 rangées de 7
    for (const s of [-1, 1]) for (let r = 0; r < 3; r++) { at(S, rb(1.4, 0.25, 14, pl, 0.04), s * 12.2, 1.2 + r * 2.6, -1); for (let i = 0; i < 7; i++) { const l = lanterne(); l.position.set(s * 12.2, 1.33 + r * 2.6, -7 + i * 2); S.add(l); LAN.push(l); } }
    // la lanterne de la famille, sur un socle au centre
    at(S, cy(0.9, 1.1, 2.6, M("#3a2a40", "stone"), 20), 0, 1.3, -3); const n = lanterne(1.7); n.position.set(0, 2.6, -3); S.add(n); NL = n;
    const tg = plane(1.5, 0.56, std(tagTex(CFG.HEROS.toUpperCase(), "#ffe9a8"), { roughness: 0.5 })); at(S, tg, 0, 2.2, -2.08);
    // escalier qui arrive dans la salle
    model(S, "stairs", { h: 5.2, x: 9.6, z: 6.2, ry: -PI / 2, colors: {} });
    // grande horloge de la tour, mur de gauche
    const cad = plane(4.2, 4.2, new THREE.MeshStandardMaterial({ map: dial(8, 57), emissive: "#ffe9b8", emissiveMap: dial(8, 57), emissiveIntensity: 0.5, roughness: 0.5 })); cad.position.set(-12.9, 9.6, 5.2); cad.rotation.y = PI / 2; S.add(cad); CAD = cad;
    at(S, new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.16, 10, 48), M("#e3a92c", "metal", { metalness: 0.5, roughness: 0.35 })), -12.88, 9.6, 5.2, 0, PI / 2, 0);
    // tapis et poutres
    at(S, cy(5, 5, 0.06, M("#6a1a2a", "wool"), 40), 0, 0.03, 1); for (let i = 0; i < 5; i++) at(S, rb(0.5, 0.6, 20, M("#2a1d14", "wood")), -10 + i * 5, 12.5, 0);
  });
  K.lanternes = (n) => LAN.forEach((l, i) => l.on(i < n));
  K.notre = (v) => NL.on(v);
  K.cadran = (s) => setDial(CAD, s);
  K.lanternes(LAN.length); K.notre(true);

  // ---------- 7. la feuille de l'énigme (plein écran : "bed night dessin:noteD") ----------
  const vieux = (g, w, h) => { g.fillStyle = "#f1dfa6"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(120,80,20,.16)"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc((i * 137) % w, (i * 89) % h, 30 + (i % 5) * 14, 0, 7); g.fill(); } g.strokeStyle = "rgba(110,70,20,.35)"; g.lineWidth = 3; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2 + 6, h); g.stroke(); };
  const L = ["I have one eye, and no face.", "I sleep in a drawer,", "and I wake up with a click.", "Point me at someone who is lost,", "and they will never be alone again."];
  const note = (n) => (g, w, h, { txt }) => { vieux(g, w, h); txt("To the child whose", 70, 40, "#6b1a10"); txt("shadow runs late.", 116, 40, "#6b1a10"); const lines = [[L[0]], [L[0], L[1], L[2]], L][n - 1] || []; lines.forEach((t, i) => txt(t, 200 + i * 62, 36, "#22180c")); };
  DESSINS.noteA = note(0); DESSINS.noteB = note(1); DESSINS.noteC = note(2); DESSINS.noteD = note(3);
  DESSINS.noteE = (g, w, h, { txt }) => { vieux(g, w, h); txt("Before nine.", 200, 58, "#22180c"); txt("Always before nine.", 270, 58, "#22180c"); txt("- Walter", 420, 64, "#6b1a10"); };

  // ---------- 8. l'antagoniste : le Lamplighter ----------
  O.conc = makeShadow({ hair: "slick", seed: 7 }, (c) => { const m = M("#000000", "plastic"); at(c.head, cy(0.62, 0.7, 1.5, m, 28), 0, 1.95, 0); at(c.head, cy(1.35, 1.35, 0.08, m, 32), 0, 1.22, 0); at(c.hips, cy(1.2, 2.0, 3.6, m, 28), 0, -0.55, 0); at(c.hips, cy(1.25, 1.25, 1.1, m, 28), 0, 1.6, 0); at(c.torso, rb(2.4, 0.9, 1.5, m, 0.3), 0, 1.3, 0); });
  at(O.conc.arms[1], P.clesC, 0, -2.3, 0.35); K.L = O.conc;

  // ---------- 9. ombres vivantes ----------
  // s.st = ombre debout (k : 0 au sol -> 1 debout, wall : plaquée sur un mur) ; s.ov(s) = retouche après copie (retard) ; s.et = [lx, lz] étirement
  const wrap = (s) => { const oc = s.copy, ocl = s.clear, om = s.mode; s.clear = () => { s.st = null; s.ov = null; s.et = null; ocl(); }; s.copy = (a) => { if (s.st) return; oc(a); if (s.ov) s.ov(s); }; s.mode = (k, ...r) => (s.st ? (s.st.wall !== undefined ? om(0, 0, 0, 0, s.st.wall) : om(s.st.k, 0)) : s.et ? om(k, r[0] || 0, s.et[0], s.et[1]) : om(k, ...r)); };
  for (const k in C) if (C[k].sh) wrap(C[k].sh);
  // remise à zéro à chaque image (la première ombre est vidée au début de chaque image) : horloges, lanternes
  { const s = O.heros, cl = s.clear; s.clear = () => { cl(); K.horloge("8:59", 0, 0, false); K.cadran("8:57"); K.lanternes(LAN.length); K.notre(true); }; }
  // ombre debout d'un personnage (le personnage lui-même reste caché, sauf si on le repose après avec p)
  K.debout = (c, x, z, ry = 0, act = "idle", o = {}) => {
    const s = c.sh; K.p(c, x, z, ry, act, "ok", o);
    if (o.assis !== undefined) { const q = c.scale; c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = o.assis + 0.47 * q - 2 * q; }
    if (o.arms) o.arms(c);
    s.st = null; s.ov = null; s.copy(c); c.reset(); c.root.visible = false;
    s.st = o.wall !== undefined ? { wall: o.wall } : { k: o.k ?? 1 }; s.G.visible = true; s.owned = true; s.mode(0); s.blink(o.eyes ?? 1, o.look || 0, o.big || 1); return s;
  };
  K.retard = (c, f) => { c.sh.ov = f; };
  K.etire = (c, lx, lz) => { c.sh.et = [lx, lz]; };
  // un personnage assis sur une chaise (hauteur d'assise y)
  K.assis = (c, x, z, ry, face = "ok", y = 2.3, act = "idle") => { K.p(c, x, z, ry, act, face); const q = c.scale; c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = y + 0.47 * q - 2 * q; return c; };
  K.tas = (x, z) => { P.tas.visible = true; P.tas.position.set(X.tour + x, 0, z); };
}
