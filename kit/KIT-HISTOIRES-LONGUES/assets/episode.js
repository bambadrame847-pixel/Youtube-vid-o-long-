// CE QUI EST PROPRE À L'ÉPISODE « What if you could give your memories to Grandma? »
// (repris de l'épisode 5 : Biscuit, le parc, la cravate...) + le bocal à souvenirs, la lumière-souvenir,
// les crêpes dinosaures, la cabane en couvertures, la télécommande, la boîte en bois, le livre « Our stories ».
// ÉPISODE 5 :
// Biscuit, le vieux chien de la famille, parle pendant une journée (mâchoire, langue, sourcils, larmes, assis, couché).
// Le parc au bout de la rue (banc, arbres, étang), la cravate et le téléphone de papa, la guitare vendue,
// la tirelire de Bambs, le skateboard d'anniversaire, la lettre, le carton du vœu.
import { grade } from "./engine.js";
export default async function (E) {
  const { THREE, C, O, P, K, CFG, M, rb, cy, sp, at, V, plane, tx, std, lum, add, decor, DESSINS, X, SETS, PR } = E;
  const PI = Math.PI, sin = Math.sin, cos = Math.cos;
  const W = (k) => X[k] ?? 0; K.PR = PR; K.TT = E.REF.tableTop; K.MAT = E.REF.mattress;
  const ecrit = (g, t, x, y, px, col, font = "'Comic Sans MS', cursive") => { g.fillStyle = col; g.font = "bold " + px + "px " + font; g.textAlign = "center"; g.fillText(t, x, y); };
  { const s = O.heros, cl = s.clear; s.clear = () => { cl(); grade.vig.value = 0.28; grade.expo.value = 1; }; }
  // souvenir doux : bords sombres
  K.doux = (v = 0.5) => { grade.vig.value = v; };

  // ---------- 1. Biscuit qui parle ----------
  const D = PR.chien, h = D.hd, brun = "#5a3216";
  const oreilles = h.children.filter((m) => Math.abs(Math.abs(m.position.x) - 0.56) < 0.01);
  const jp = new THREE.Group(); jp.position.set(0, -0.3, 0.32); h.add(jp);
  at(jp, rb(0.46, 0.13, 0.6, M(brun, "hair", { roughness: 0.8 }), 0.06), 0, -0.02, 0.3);
  const bouche = rb(0.4, 0.1, 0.5, M("#5a1418", "plastic", { roughness: 0.6 }), 0.04); at(h, bouche, 0, -0.3, 0.62);
  const langue = rb(0.24, 0.05, 0.36, M("#ff6f8a", "plastic", { roughness: 0.4 }), 0.03); at(jp, langue, 0, 0.07, 0.34);
  const lgSort = rb(0.24, 0.42, 0.06, M("#ff6f8a", "plastic", { roughness: 0.4 }), 0.03); at(h, lgSort, 0.08, -0.55, 0.88);
  const sourcils = [-1, 1].map((q) => { const b = rb(0.28, 0.06, 0.06, M("#24140a", "plastic"), 0.02); at(h, b, q * 0.24, 0.33, 0.42); return b; });
  const paupieres = [-1, 1].map((q) => { const b = rb(0.34, 0.2, 0.12, M("#a8642c", "hair"), 0.05); at(h, b, q * 0.24, 0.15, 0.45); return b; });
  const larmes = [-1, 1].map((q) => { const b = sp(0.06, M("#8fd0ff", "plastic", { roughness: 0.05, metalness: 0.2 }), 8); b.scale.y = 1.5; at(h, b, q * 0.3, 0.02, 0.47); return b; });
  // dog(x, z, angle, t, { talk: 0..1, mood: ok|joie|triste|larme|pense|dort|peur, pose: debout|assis|couche, y, tilt, nx })
  K.dog = (x, z, ry, t, o = {}) => {
    K.beast("chien", x, z, ry, t); const m = o.mood || "ok", sad = m === "triste" || m === "larme";
    if (o.y !== undefined) D.position.y = o.y;
    D.scale.setScalar(o.s ?? 1.45); D.rotation.set(0, ry, 0); D.legs.forEach((l) => { l.scale.y = 1; if (o.pose || o.still) l.rotation.x = 0; });
    if (o.pose === "assis") { D.rotation.x = -0.55; D.legs.forEach((l) => { if (l.position.z > 0) { l.rotation.x = 0.55; l.scale.y = 1.25; } else l.rotation.x = -1.25; }); }
    if (o.pose === "couche") { D.position.y -= 0.78; D.legs.forEach((l) => (l.rotation.x = l.position.z > 0 ? -PI / 2 : PI / 2)); }
    h.rotation.set((o.pose === "assis" ? 0.45 : 0) + (o.nx ?? (sad ? 0.25 : -0.05)) + sin(t * 2.2) * 0.03, 0, o.tilt ?? (m === "pense" ? 0.3 : 0));
    if (o.pose === "couche") h.rotation.x += 0.15;
    const tk = o.talk ? Math.max(0, sin(t * 13)) * 0.32 * o.talk : 0;
    jp.rotation.x = m === "joie" ? 0.28 : m === "peur" ? 0.35 : tk; bouche.visible = jp.rotation.x > 0.05;
    lgSort.visible = m === "joie" && !o.talk;
    sourcils.forEach((b, i) => { const q = i ? -1 : 1; b.rotation.z = sad ? q * 0.45 : m === "pense" ? (i ? 0.25 : 0) : m === "peur" ? q * 0.3 : q * -0.08; b.position.y = m === "joie" || m === "peur" ? 0.38 : 0.33; });
    paupieres.forEach((b) => (b.visible = m === "dort"));
    larmes.forEach((b, i) => { b.visible = m === "larme"; b.position.y = 0.02 - ((t * 0.5 + i * 0.25) % 0.5); });
    oreilles.forEach((e) => { const q = Math.sign(e.position.x); e.rotation.z = q * (sad ? 0.05 : m === "joie" ? 0.45 : 0.25); e.rotation.x = sad ? 0.35 : 0; });
    D.tail.rotation.x = sad || m === "dort" ? -2.0 : 0; D.tail.rotation.z = sad ? sin(t * 3) * 0.1 : m === "dort" ? 0 : sin(t * (m === "joie" ? 22 : 12)) * (m === "joie" ? 0.8 : 0.45);
    return D;
  };

  // ---------- 2. papa : cravate et téléphone ----------
  { const g = new THREE.Group(), r = M("#b8262e", "fabric", { roughness: 0.6 }); at(g, rb(0.36, 0.26, 0.1, r, 0.04), 0, 0.78, 0); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.26, 1.35, 4), r); b.rotation.y = PI / 4; b.scale.z = 0.35; at(g, b, 0, 0.0, 0); add("cravate", g, C.papa.torso); g.position.set(0, 0.95, 0.55); }
  K.cravate = (on = 1) => { P.cravate.visible = !!on; };
  { const g = new THREE.Group(); at(g, rb(0.55, 0.95, 0.1, M("#1d1f24", "plastic", { roughness: 0.2 }), 0.06), 0, 0, 0); const e = plane(0.46, 0.8, lum("#9fd0ff", 1.4)); e.position.z = 0.06; g.add(e); add("tel", g, C.papa.arms[1]); g.position.set(0, -2.2, 0.45); g.rotation.set(-0.6, 0, 0); }
  K.tel = () => { P.tel.visible = true; };

  // ---------- 3. objets ----------
  // guitare (x, y, z, angle, inclinaison) ; crochet vide au mur
  const guitare = () => { const g = new THREE.Group(), b = M("#c8792a", "wood", { roughness: 0.4 }), n = M("#3a2414", "wood"); const c1 = cy(0.95, 0.95, 0.4, b, 28); c1.rotation.x = PI / 2; c1.position.y = -0.9; g.add(c1); const c2 = cy(0.72, 0.72, 0.4, b, 28); c2.rotation.x = PI / 2; c2.position.y = 0.35; g.add(c2); at(g, cy(0.28, 0.28, 0.42, n, 20), 0, -0.55, 0.02, PI / 2); at(g, rb(0.26, 2.6, 0.14, n, 0.04), 0, 1.9, 0.12); at(g, rb(0.4, 0.6, 0.16, n, 0.05), 0, 3.4, 0.12); g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); return g; };
  add("guit", guitare()); K.guit = (x, y, z, ry = 0, rz = 0) => { const g = P.guit; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(0, ry, rz); };
  { const g = new THREE.Group(); at(g, cy(0.07, 0.07, 0.6, M("#c8a050", "metal", { metalness: 0.8 }), 8), 0, 0, 0.3, PI / 2); const ms = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 4.8), new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.3, depthWrite: false })); ms.position.set(0, -1.6, 0.02); g.add(ms); add("crochet", g); }
  K.crochet = (x, y, z, ry = 0) => { const g = P.crochet; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(0, ry, 0); };
  // tirelire cochon
  { const g = new THREE.Group(), r = M("#ff8fb0", "plastic", { roughness: 0.25 }); const b = sp(0.7, r, 20); b.scale.set(1, 0.85, 1.2); g.add(b); at(g, cy(0.28, 0.3, 0.25, r, 16), 0, 0, 0.88, PI / 2); for (const q of [-1, 1]) { at(g, sp(0.08, M("#c0306a", "plastic"), 8), q * 0.1, 0, 1.01); at(g, sp(0.08, M("#111", "plastic"), 8), q * 0.3, 0.25, 0.75); const e = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.3, 4), r); at(g, e, q * 0.35, 0.62, 0.45); for (const z of [-0.45, 0.45]) at(g, cy(0.12, 0.12, 0.35, r, 10), q * 0.35, -0.65, z); } at(g, rb(0.36, 0.04, 0.08, M("#222", "plastic")), 0, 0.6, 0); add("cochon", g); }
  K.cochon = (x, y, z, ry = 0, s = 1) => { const g = P.cochon; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(0, ry, 0); g.scale.setScalar(s); };
  // skateboard d'anniversaire
  { const g = new THREE.Group(); at(g, rb(3.0, 0.14, 0.9, M("#7a3fd0", "planks"), 0.07), 0, 0.42, 0); at(g, rb(1.2, 0.02, 0.5, M("#f2c230", "plastic")), 0, 0.5, 0); for (const x of [-1, 1]) for (const z of [-0.33, 0.33]) at(g, cy(0.17, 0.17, 0.14, M("#ff5d73", "plastic"), 16), x, 0.17, z, PI / 2); add("planche", g); }
  K.planche = (x, y, z, ry = 0, rx = 0) => { const g = P.planche; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(rx, ry, 0); };
  // la lettre (posée à plat)
  { const m = plane(1.6, 2.1, std(tx(256, 336, (g, w, hh) => { g.fillStyle = "#fbfaf6"; g.fillRect(0, 0, w, hh); g.fillStyle = "#2a3a6a"; g.fillRect(20, 20, 60, 30); g.fillStyle = "#555"; for (let i = 0; i < 9; i++) g.fillRect(24, 80 + i * 24, w - 48 - (i % 3) * 30, 6); }))); m.rotation.x = -PI / 2; const g = new THREE.Group(); g.add(m); add("lettre", g); }
  K.lettre = (x, y, z, ry = 0) => { const g = P.lettre; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.set(0, ry, 0); };
  // ballon de foot
  { const g = new THREE.Group(); g.add(sp(0.55, M("#ffffff", "plastic", { roughness: 0.4 }), 18)); for (let i = 0; i < 6; i++) { const q = sp(0.18, M("#1a1a1a", "plastic"), 8); q.position.setFromSphericalCoords(0.48, 0.5 + (i % 3) * 1.0, i * 2.1); g.add(q); } add("ballon", g); }
  K.ballon = (x, y, z) => { const g = P.ballon; g.visible = true; g.position.set(W(K.cur()) + x, y, z); };

  // ---------- 4. le parc au bout de la rue (dans « street », autour de x = 96) ----------
  {
    const g = new THREE.Group(), bois = M("#8a5a32", "planks", { roughness: 0.7 }), fer = M("#2a2d33", "metal", { metalness: 0.6, roughness: 0.4 });
    // banc : assise à y = 2.3, face à la route (+z), centré en x = 96, z = -2.2
    at(g, rb(7, 0.3, 1.8, bois, 0.06), 96, 2.15, -2.2); at(g, rb(7, 1.4, 0.25, bois, 0.06), 96, 3.5, -3.15, -0.12); for (const x of [-3, 3]) { at(g, rb(0.25, 2.1, 1.6, fer, 0.04), 96 + x, 1.05, -2.2); at(g, rb(0.25, 1.6, 0.25, fer, 0.04), 96 + x, 3.3, -3.2); }
    for (const [x, z, s] of [[86, -7, 1.2], [104, -8, 1.4], [113, -3, 1.1], [80, -2, 1.0], [97, -13, 1.6]]) { at(g, cy(0.5 * s, 0.7 * s, 6 * s, M("#6b4426", "wood"), 10), x, 3 * s, z); for (let k = 0; k < 4; k++) at(g, sp(2.2 * s, M(["#3f9a3c", "#358a32", "#4caa44"][k % 3], "ground"), 14), x + sin(k * 2) * 1.6 * s, 7 * s + (k % 2) * 1.2 * s, z + cos(k * 2) * 1.4 * s); }
    const e = new THREE.Mesh(new THREE.CircleGeometry(5, 36), M("#4aa8e0", "plastic", { roughness: 0.05, metalness: 0.3 })); e.rotation.x = -PI / 2; e.scale.set(1.5, 1, 1); e.position.set(108, 0.05, -14); g.add(e);
    for (const [x, z] of [[106, -13], [110, -15]]) { at(g, sp(0.5, M("#ffd23f", "plastic"), 10), x, 0.4, z); at(g, sp(0.3, M("#ffd23f", "plastic"), 10), x + 0.4, 0.85, z); }
    for (let i = 0; i < 40; i++) at(g, sp(0.16, M(["#ff6f91", "#ffd23f", "#ffffff", "#c77dff"][i % 4], "plastic"), 6), 82 + (i * 37) % 34, 0.25, -5 - (i * 13) % 9);
    at(g, cy(0.6, 0.5, 1.8, M("#2f7d4a", "metal"), 14), 101.5, 0.9, -2);
    at(g, rb(0.25, 4, 0.25, bois), 88, 2, -0.8); at(g, rb(3.2, 1.1, 0.15, M("#2f7d4a", "planks"), 0.05), 88, 4.2, -0.8);
    const pa = plane(3.0, 0.95, new THREE.MeshBasicMaterial({ map: tx(320, 100, (c, w, hh) => { c.fillStyle = "#2f7d4a"; c.fillRect(0, 0, w, hh); ecrit(c, "MAPLE PARK", w / 2, 66, 46, "#fff6df", "Arial"); }) })); pa.position.set(88, 4.2, -0.71); g.add(pa);
    g.traverse((m) => { if (m.isMesh) m.castShadow = true; }); add("parc", g);
  }
  K.parc = () => { const g = P.parc; g.visible = true; g.position.set(W("street"), 0, 0); };
  K.BANC = 2.3;

  // ---------- 5. dessins plein écran ----------
  DESSINS.voeu = (g, w, hh) => {
    const s = w / 768; g.fillStyle = "#fff0f4"; g.fillRect(0, 0, w, hh); g.strokeStyle = "#ff8fb0"; g.lineWidth = 16 * s; g.strokeRect(30 * s, 30 * s, w - 60 * s, hh - 60 * s);
    ecrit(g, "ONE WISH.", w / 2, hh * 0.3, 76 * s, "#d0307a"); ecrit(g, "ONE DAY.", w / 2, hh * 0.48, 76 * s, "#d0307a"); ecrit(g, "UNTIL MIDNIGHT.", w / 2, hh * 0.66, 62 * s, "#1f6fe0");
    ecrit(g, "Love, Nana", w * 0.68, hh * 0.84, 40 * s, "#555");
  };
  DESSINS.lettre = (g, w, hh) => {
    const s = w / 768; g.fillStyle = "#fbfaf6"; g.fillRect(0, 0, w, hh); g.fillStyle = "#2a3a6a"; g.fillRect(60 * s, 50 * s, 150 * s, 50 * s);
    g.textAlign = "left"; g.fillStyle = "#222"; g.font = `${34 * s}px Georgia, serif`;
    ["Dear employee,", "", "We are sorry to tell you", "that your job ends today.", "", "Thank you for your work."].forEach((t, i) => g.fillText(t, 70 * s, (170 + i * 54) * s));
  };
  DESSINS.non = (g, w, hh) => {
    const s = w / 768; g.fillStyle = "#1d1f24"; g.fillRect(0, 0, w, hh); g.fillStyle = "#eef3fa"; g.beginPath(); g.roundRect(w * 0.3, hh * 0.04, w * 0.4, hh * 0.92, 24 * s); g.fill();
    g.textAlign = "left"; ["Application: NOT SELECTED", "Application: NOT SELECTED", "Application: NOT SELECTED", "Interview: Saturday 10:00", "Application: NOT SELECTED"].forEach((t, i) => { g.fillStyle = i === 3 ? "#d8f0d8" : "#ffe0e0"; g.fillRect(w * 0.32, hh * (0.1 + i * 0.17), w * 0.36, hh * 0.13); g.fillStyle = i === 3 ? "#1d7a3a" : "#c0303a"; g.font = `bold ${19 * s}px Arial`; g.fillText(t, w * 0.335, hh * (0.18 + i * 0.17)); });
  };

  // ---------- 6. ÉPISODE 6 : le bocal à souvenirs ----------
  const verre = new THREE.MeshPhysicalMaterial({ color: "#d8ecff", transparent: true, opacity: 0.32, roughness: 0.05, metalness: 0, depthWrite: false });
  const lumi = (c, k = 2.2) => lum(c, k);
  const bocal = () => {
    const g = new THREE.Group(); const v = cy(0.55, 0.55, 1.25, verre, 24); v.position.y = 0.62; g.add(v);
    at(g, cy(0.6, 0.6, 0.2, M("#c8a050", "metal", { metalness: 0.7, roughness: 0.3 }), 24), 0, 1.33, 0);
    at(g, cy(0.57, 0.57, 0.06, M("#9a7a3a", "metal", { metalness: 0.6 }), 24), 0, 0.03, 0);
    const tg = plane(0.42, 0.3, std(tx(96, 64, (c, w, hh) => { c.fillStyle = "#e9d9b0"; c.fillRect(0, 0, w, hh); c.strokeStyle = "#7a5a2a"; c.lineWidth = 3; c.strokeRect(3, 3, w - 6, hh - 6); c.fillStyle = "#6a4a2a"; c.fillRect(14, 22, 68, 5); c.fillRect(14, 36, 50, 5); })));
    tg.position.set(0.25, 0.75, 0.57); tg.rotation.z = -0.15; g.add(tg);
    const o = sp(0.3, lumi("#ffd98a", 2.6), 18); o.position.y = 0.62; g.add(o); g.orbe = o;
    g.traverse((m) => { if (m.isMesh && m !== v) m.castShadow = true; }); return g;
  };
  add("bocal", bocal()); add("bocalH", bocal(), C.heros.arms[1]); P.bocalH.position.set(0, -2.05, 0.75); P.bocalH.rotation.x = 1.25; P.bocalH.scale.setScalar(0.9);
  const allume = (g, v) => { g.orbe.visible = v > 0.01; g.orbe.scale.setScalar(Math.max(0.01, v) * (1 + Math.sin(performance.now() * 0.004) * 0.04)); };
  // bocal posé : K.bocal(x, y, z, lumière 0..1, taille) ; bocal tenu par Bambs (action « hold ») : K.bocalH(lumière)
  K.bocal = (x, y, z, v = 0, s = 1) => { const g = P.bocal; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.scale.setScalar(s); allume(g, v); return g; };
  K.bocalH = (v = 0) => { P.bocalH.visible = true; allume(P.bocalH, v); return P.bocalH; };
  // la lumière-souvenir : K.orbe(x, y, z, taille) ; K.vol(u, de, vers) entre deux objets ou points [x, y, z] (coordonnées du décor)
  add("orbe", (() => { const g = new THREE.Group(); g.add(sp(0.26, lumi("#fff1b8", 3), 16)); const h2 = sp(0.5, new THREE.MeshBasicMaterial({ color: "#ffd98a", transparent: true, opacity: 0.25, depthWrite: false }), 16); g.add(h2); return g; })());
  K.orbe = (x, y, z, s = 1) => { const g = P.orbe; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.scale.setScalar(s); return g; };
  const pt = (a) => { if (Array.isArray(a)) return new THREE.Vector3(W(K.cur()) + a[0], a[1], a[2]); a.updateWorldMatrix(true, true); return a.getWorldPosition(new THREE.Vector3()); };
  K.tete = (c) => { c.root.updateMatrixWorld(true); return c.head; };
  K.vol = (u, a, b, s = 1, arc = 1.2) => { const A = pt(a), B = pt(b), q = A.lerp(B, u); q.y += Math.sin(u * PI) * arc; const g = P.orbe; g.visible = u > 0 && u < 1; g.position.copy(q); g.scale.setScalar(s); return q; };
  // crêpes dinosaures dans une assiette
  { const g = new THREE.Group(), pa = M("#d9993f", "plastic", { roughness: 0.6 }), ch = M("#3a2010", "plastic");
    at(g, cy(1.25, 1.1, 0.1, M("#ffffff", "plastic", { roughness: 0.2 }), 28), 0, 0.05, 0);
    for (let k = 0; k < 3; k++) { const d = new THREE.Group(); const b = cy(0.62, 0.62, 0.1, pa, 20); b.scale.set(1.3, 1, 0.9); d.add(b); at(d, cy(0.28, 0.28, 0.1, pa, 14), 0.85, 0, -0.35); at(d, rb(0.5, 0.1, 0.2, pa, 0.05), -0.95, 0, 0.1, 0.4); for (const q of [-0.3, 0.1, 0.5]) at(d, cy(0.12, 0.12, 0.1, pa, 8), q, 0, -0.62); at(d, sp(0.06, ch, 6), 0.92, 0.07, -0.42); d.position.y = 0.16 + k * 0.11; d.rotation.y = k * 0.5; g.add(d); }
    add("crepes", g); }
  K.crepes = (x, y, z, ry = 0) => { const g = P.crepes; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.y = ry; };
  // cabane en couvertures (x, z, angle) : 5 de long, ouverte devant (+z)
  { const g = new THREE.Group(); const t1 = std(tx(128, 128, (c, w, hh) => { for (let i = 0; i < 8; i++) { c.fillStyle = ["#e94f64", "#ffd23f", "#4aa8e0", "#7bd389"][i % 4]; c.fillRect(0, i * 16, w, 16); } }));
    t1.side = THREE.DoubleSide; for (const q of [-1, 1]) { const m = plane(3.4, 5, t1); m.rotation.set(-PI / 2, q * 0.62, 0, "ZYX"); m.rotation.order = "YXZ"; m.rotation.set(-PI / 2 + 0.0, 0, q * 0.0); const p2 = new THREE.Group(); p2.add(m); m.rotation.set(0, 0, 0); m.position.set(0, 0, 0); p2.rotation.set(0, 0, q * 0.95); p2.position.set(q * 1.15, 1.45, 0); const mm = plane(3.4, 5, t1); mm.rotation.x = -PI / 2; p2.remove(m); p2.add(mm); g.add(p2); }
    const fond = plane(4.2, 3.0, t1); fond.position.set(0, 1.4, -2.5); g.add(fond); add("fort", g); }
  K.fort = (x, z, ry = 0) => { const g = P.fort; g.visible = true; g.position.set(W(K.cur()) + x, 0, z); g.rotation.y = ry; };
  // télécommande dans la main de Nana
  { const g = new THREE.Group(); at(g, rb(0.32, 0.9, 0.12, M("#1d1f24", "plastic", { roughness: 0.3 }), 0.05), 0, 0, 0); at(g, sp(0.07, lumi("#ff3b30", 1.5), 8), 0, 0.3, 0.07); add("remote", g, C.mamie.arms[1]); g.position.set(0, -2.0, 0.4); g.rotation.x = -0.6; }
  K.remote = () => { P.remote.visible = true; };
  // la vieille boîte en bois
  { const g = new THREE.Group(), b = M("#7a4a26", "wood", { roughness: 0.6 }); at(g, rb(1.6, 0.7, 1.1, b, 0.06), 0, 0.35, 0); const c2 = rb(1.6, 0.12, 1.1, b, 0.05); c2.position.set(0, 0.75, -0.6); c2.rotation.x = -1.2; c2.geometry.translate(0, 0, 0.55); g.add(c2); add("boite", g); }
  K.boite = (x, y, z, ry = 0) => { const g = P.boite; g.visible = true; g.position.set(W(K.cur()) + x, y, z); g.rotation.y = ry; };
  // le livre « Our stories » tenu par Bambs : tenir("livre")
  DESSINS.etiquette = (g, w, hh) => { const s = w / 768; g.fillStyle = "#3a2a1a"; g.fillRect(0, 0, w, hh); g.fillStyle = "#e9d9b0"; g.beginPath(); g.moveTo(w * 0.14, hh * 0.12); g.lineTo(w * 0.86, hh * 0.12); g.lineTo(w * 0.86, hh * 0.88); g.lineTo(w * 0.14, hh * 0.88); g.lineTo(w * 0.06, hh * 0.5); g.closePath(); g.fill(); g.fillStyle = "#3a2a1a"; g.beginPath(); g.arc(w * 0.13, hh * 0.5, 14 * s, 0, 7); g.fill();
    ecrit(g, "One memory a night.", w * 0.52, hh * 0.34, 46 * s, "#5a3a1a", "Georgia, serif"); ecrit(g, "Give it with love.", w * 0.52, hh * 0.52, 46 * s, "#5a3a1a", "Georgia, serif"); ecrit(g, "What you give away,", w * 0.52, hh * 0.7, 38 * s, "#8a2a1a", "Georgia, serif"); ecrit(g, "you keep no more.", w * 0.52, hh * 0.82, 38 * s, "#8a2a1a", "Georgia, serif"); };
  DESSINS.livre = (g, w, hh) => { const s = w / 768; g.fillStyle = "#2f6fbf"; g.fillRect(0, 0, w, hh); g.fillStyle = "#ffd23f"; g.fillRect(24 * s, 24 * s, w - 48 * s, hh - 48 * s); g.fillStyle = "#2f6fbf"; g.fillRect(34 * s, 34 * s, w - 68 * s, hh - 68 * s);
    ecrit(g, "OUR STORIES", w / 2, hh * 0.24, 72 * s, "#ffffff"); ecrit(g, "by Bambs & Nana", w / 2, hh * 0.36, 34 * s, "#ffe9a0");
    g.fillStyle = "#d9993f"; g.beginPath(); g.ellipse(w * 0.25, hh * 0.65, 70 * s, 45 * s, 0, 0, 7); g.fill(); g.beginPath(); g.arc(w * 0.33, hh * 0.56, 24 * s, 0, 7); g.fill(); g.fillStyle = "#3a2010"; g.beginPath(); g.arc(w * 0.34, hh * 0.55, 5 * s, 0, 7); g.fill();
    for (let i = 0; i < 4; i++) { g.fillStyle = ["#e94f64", "#ffd23f", "#7bd389", "#ffffff"][i]; g.beginPath(); g.moveTo(w * (0.43 + i * 0.03), hh * 0.8); g.lineTo(w * 0.5, hh * 0.5); g.lineTo(w * (0.58 - i * 0.0), hh * 0.8); g.fill(); }
    g.fillStyle = "#fff6c0"; g.beginPath(); g.arc(w * 0.76, hh * 0.64, 60 * s, 0, 7); g.fill(); g.fillStyle = "#2f6fbf"; g.beginPath(); g.arc(w * 0.8, hh * 0.6, 52 * s, 0, 7); g.fill(); };
  DESSINS.note = (g, w, hh) => { const s = w / 768; g.fillStyle = "#3a2a1a"; g.fillRect(0, 0, w, hh); g.fillStyle = "#fbf3dc"; g.fillRect(w * 0.12, hh * 0.16, w * 0.76, hh * 0.68);
    ecrit(g, "Memories are", w / 2, hh * 0.38, 70 * s, "#2a3a8a"); ecrit(g, "for sharing.", w / 2, hh * 0.55, 70 * s, "#2a3a8a"); ecrit(g, "Love, Nana", w * 0.64, hh * 0.74, 40 * s, "#8a2a4a"); };
}
