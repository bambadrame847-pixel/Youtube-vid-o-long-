// « PRICELESS » : ce qui est propre à l'épisode — étiquettes de prix au-dessus des têtes, affiches de récompense, liasse de billets, bébé dans les bras de papa.
// Unités : un enfant mesure environ 4, un adulte 5, une porte 7. Le sol est à y = 0.
export default async function (E) {
  const { THREE, C, O, P, K, PR, M, rb, cy, sp, at, V, model, loadModels, plane, tx, std, lum, add, decor } = E;
  const HX = [-54, -36, -18, 0, 18, 36, 54];
  // les étiquettes (sprites) ne doivent pas passer dans l'occlusion ambiante GTAO : sinon un rectangle sombre apparaît derrière
  { const { GTAOPass } = await import("three/addons/postprocessing/GTAOPass.js"); const o = GTAOPass.prototype._overrideVisibility;
    GTAOPass.prototype._overrideVisibility = function () { o.call(this); const c = this._visibilityCache; this.scene.traverse((x) => { if (x.isSprite && x.visible) { x.visible = false; c.push(x); } }); }; }
  const halo = tx(256, 256, (g, w, h) => { const q = g.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2); q.addColorStop(0, "rgba(255,255,255,.75)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, w, h); });

  // ---------- 1. étiquettes de prix : K.tag(perso, "$80,000", "w" | "z" | "g" | "p", { s, y, rot, a, k }) ----------
  // w = étiquette blanche, z = zéro (grise, texte rouge), g = or brillant, p = PRICELESS (or + lumière)
  const dessine = (cv, txt, kind) => {
    const g = cv.getContext("2d"), W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
    g.save(); g.beginPath(); g.moveTo(26, H / 2); g.lineTo(100, 34); g.lineTo(W - 40, 34); g.quadraticCurveTo(W - 14, 34, W - 14, 60); g.lineTo(W - 14, H - 60); g.quadraticCurveTo(W - 14, H - 34, W - 40, H - 34); g.lineTo(100, H - 34); g.closePath();
    let fill, ink, edge;
    if (kind === "g" || kind === "p") { const q = g.createLinearGradient(0, 34, 0, H - 34); q.addColorStop(0, "#fff2a8"); q.addColorStop(0.45, "#ffd23a"); q.addColorStop(1, "#d9921a"); fill = q; ink = "#3a1f00"; edge = "#fff6c8"; }
    else if (kind === "z") { fill = "#cfd2d6"; ink = "#d8231f"; edge = "#5a5e66"; }
    else { fill = "#fbf6e8"; ink = "#1b1b1b"; edge = "#3a3a3a"; }
    g.shadowColor = kind === "p" ? "rgba(255,230,120,.95)" : "rgba(0,0,0,.45)"; g.shadowBlur = kind === "p" ? 30 : 10; g.fillStyle = fill; g.fill(); g.shadowBlur = 0; g.lineWidth = 9; g.strokeStyle = edge; g.stroke(); g.restore();
    g.fillStyle = "#3a3a3a"; g.beginPath(); g.arc(82, H / 2, 15, 0, 7); g.fill(); g.fillStyle = "rgba(255,255,255,.6)"; g.beginPath(); g.arc(82, H / 2, 7, 0, 7); g.fill();
    let fs = 118; g.font = `900 ${fs}px Montserrat, sans-serif`; const maxW = W - 170; const mw = g.measureText(txt).width; if (mw > maxW) { fs = Math.floor(fs * maxW / mw); g.font = `900 ${fs}px Montserrat, sans-serif`; }
    g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = ink; g.fillText(txt, (W + 112) / 2, H / 2 + 6);
    if (kind === "p") { g.fillStyle = "#ffffff"; for (const [x, y, r] of [[140, 58, 9], [W - 60, 64, 11], [W - 120, H - 52, 8], [200, H - 50, 7]]) { g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, l = k % 2 ? r * 0.35 : r * 1.6; g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); } g.fill(); } }
  };
  const TAGS = {};
  for (const [nom, c] of Object.entries(C)) {
    if (!c || !c.head) continue;
    const cv = document.createElement("canvas"); cv.width = 640; cv.height = 256; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const g = new THREE.Group();
    const hm = new THREE.SpriteMaterial({ map: halo, color: "#ffd23a", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }); const h = new THREE.Sprite(hm); h.scale.set(7, 4, 1); g.add(h);
    const sm = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false, toneMapped: false }); const s = new THREE.Sprite(sm); s.scale.set(3.0, 1.2, 1); s.renderOrder = 5; g.add(s);
    g.position.set(0, 3.0, 0); add("tag_" + nom, g, c.head); TAGS[nom] = { cv, t, s, h, g, key: "" };
  }
  const nomDe = (c) => typeof c === "string" ? c : Object.keys(TAGS).find((k) => C[k] === c);
  K.tag = (c, txt, kind = "w", o = {}) => { const T = TAGS[nomDe(c)]; if (!T) return; T.g.visible = true; const key = txt + "|" + kind; if (key !== T.key) { dessine(T.cv, txt, kind); T.t.needsUpdate = true; T.key = key; }
    const sc = o.s || 1; T.s.scale.set(2.3 * sc, 0.92 * sc, 1); T.s.material.rotation = o.rot ?? 0; T.g.position.y = o.y ?? 2.5; T.s.material.opacity = o.a ?? 1;
    T.h.visible = kind === "g" || kind === "p"; T.h.material.color.set(kind === "p" ? "#fff0a0" : "#ffc830").multiplyScalar(kind === "p" ? 1.3 * (o.k ?? 1) : 0.55 * (o.k ?? 1)); T.h.scale.set((kind === "p" ? 8 : 4.6) * sc, (kind === "p" ? 4.6 : 2.6) * sc, 1); };
  K.money = (v) => "$" + Math.round(v).toLocaleString("en-US");

  // ---------- 2. affiche de récompense ----------
  const AFF = tx(512, 720, (g, w, h) => {
    g.fillStyle = "#f3e6c4"; g.fillRect(0, 0, w, h); g.strokeStyle = "#6a4a2a"; g.lineWidth = 14; g.strokeRect(10, 10, w - 20, h - 20);
    g.textAlign = "center"; g.fillStyle = "#c3141c"; g.font = "900 104px Montserrat, sans-serif"; g.fillText("REWARD", w / 2, 120);
    g.fillStyle = "#e9dcbc"; g.fillRect(126, 150, 260, 250); g.strokeStyle = "#3a2a1a"; g.lineWidth = 6; g.strokeRect(126, 150, 260, 250);
    g.fillStyle = "#2468c4"; g.fillRect(160, 330, 192, 70); g.fillStyle = "#c98f63"; g.beginPath(); g.ellipse(256, 270, 72, 80, 0, 0, 7); g.fill();
    g.fillStyle = "#2a1810"; g.beginPath(); g.moveTo(178, 250); for (let i = 0; i <= 8; i++) g.lineTo(178 + i * 19.5, i % 2 ? 168 : 210); g.lineTo(334, 250); g.lineTo(178, 250); g.fill();
    g.fillStyle = "#fff"; for (const x of [228, 284]) { g.beginPath(); g.arc(x, 276, 14, 0, 7); g.fill(); } g.fillStyle = "#111"; for (const x of [228, 284]) { g.beginPath(); g.arc(x, 278, 7, 0, 7); g.fill(); } g.fillStyle = "#6a2a1a"; g.beginPath(); g.arc(256, 316, 12, 0, Math.PI); g.fill();
    g.fillStyle = "#1d7a35"; g.font = "900 78px Montserrat, sans-serif"; g.fillText("$1,000,000", w / 2, 490);
    g.fillStyle = "#2a1a0a"; g.font = "800 34px Montserrat, sans-serif"; g.fillText("BRING US THE", w / 2, 552); g.fillText("MILLION-DOLLAR KID", w / 2, 594);
    g.fillStyle = "#6a4a2a"; g.font = "italic 700 34px Georgia, serif"; g.fillText("— The Mayor", w / 2, 664);
  });
  const affiche = (s = 1) => plane(2.2 * s, 3.1 * s, std(AFF, { roughness: 0.9 }));
  // affiches collées sur les façades + panneau sur le trottoir (x 6.5, z 2.2) : P.affiches
  { const g = new THREE.Group(); HX.forEach((x, i) => { const a = affiche(); a.position.set(x + 0.9, 3.3, -5.2); a.rotation.z = i % 2 ? 0.05 : -0.04; g.add(a); });
    const pan = new THREE.Group(); const wm = M("#6a4a2c", "wood"); at(pan, rb(0.3, 5.2, 0.3, wm, 0.05), 0, 2.6, -0.1); at(pan, rb(2.9, 3.8, 0.18, wm, 0.06), 0, 4.0, 0.0); at(pan, affiche(1.12), 0, 4.0, 0.11); pan.position.set(6.5, 0, 2.2); g.add(pan);
    add("affiches", g); }

  // ---------- 3. liasse de billets dans la main du maire ----------
  { const g = new THREE.Group(); const bill = std(tx(256, 128, (q, w, h) => { q.fillStyle = "#7fbf7a"; q.fillRect(0, 0, w, h); q.strokeStyle = "#2f6a35"; q.lineWidth = 8; q.strokeRect(8, 8, w - 16, h - 16); q.fillStyle = "#2f6a35"; q.font = "900 64px Montserrat, sans-serif"; q.textAlign = "center"; q.textBaseline = "middle"; q.fillText("$100", w / 2, h / 2 + 4); }), { roughness: 0.8 });
    for (let i = 0; i < 3; i++) at(g, rb(1.2, 0.18, 0.6, bill, 0.02), 0, i * 0.2, 0, 0, i * 0.12, 0); at(g, rb(0.3, 0.66, 0.64, M("#f2e6c8", "plastic"), 0.02), 0, 0.2, 0);
    at(C.maire.arms[1], g, 0.0, -1.95, 0.35, 0, 0, Math.PI / 2); add("cash", g, C.maire.arms[1]); }

  // ---------- 4. bébé dans les bras de papa (souvenir) ----------
  { const g = new THREE.Group(); const m = std(tx(256, 256, (q, w, h) => { q.fillStyle = "#9fd0ff"; q.fillRect(0, 0, w, h); q.fillStyle = "#ffffff"; for (let i = 0; i < 9; i++) { const x = 40 + (i % 3) * 88, y = 40 + Math.floor(i / 3) * 88; q.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 9 : 22; q.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } q.fill(); } }), { roughness: 0.95 });
    at(g, rb(1.5, 1.0, 1.0, m, 0.45), 0, 0, 0); at(g, sp(0.36, M("#c98f63", "skin"), 18), 0.62, 0.22, 0.05);
    const cv = document.createElement("canvas"); cv.width = 640; cv.height = 256; dessine(cv, "$1,000,000", "g"); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false, toneMapped: false })); s.scale.set(1.9, 0.76, 1); s.position.set(0.3, 1.35, 0.1); g.add(s);
    at(C.papa.hips, g, 0, 1.0, 1.5); add("bebe", g, C.papa.hips); }
  globalThis.KX = K;
}
