// « ONE DAY » : ce qui est propre à l'épisode — compteurs de jours lumineux au-dessus des têtes, assiette de pancakes.
// Unités : un enfant mesure environ 4, un adulte 5, une porte 7. Le sol est à y = 0.
export default async function (E) {
  const { THREE, C, O, P, K, PR, M, rb, cy, sp, at, V, model, loadModels, plane, tx, std, lum, add, decor } = E;
  // les compteurs (sprites) ne doivent pas passer dans l'occlusion ambiante GTAO : sinon un rectangle sombre apparaît derrière
  { const { GTAOPass } = await import("three/addons/postprocessing/GTAOPass.js"); const o = GTAOPass.prototype._overrideVisibility;
    GTAOPass.prototype._overrideVisibility = function () { o.call(this); const c = this._visibilityCache; this.scene.traverse((x) => { if (x.isSprite && x.visible) { x.visible = false; c.push(x); } }); }; }
  const halo = tx(256, 256, (g, w, h) => { const q = g.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2); q.addColorStop(0, "rgba(255,255,255,.75)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, w, h); });

  // ---------- 1. compteurs de jours : K.tag(perso, "21,550", "d" | "r" | "v", { s, y, rot, a, k }) ----------
  // d = compteur normal (bleu glacier), r = alerte rouge (1 jour), v = vert (le nombre remonte)
  const STY = { d: { fond: "rgba(8,16,34,.9)", bord: "#5fd6ff", ink: "#e9fbff", glow: "#5fd6ff", lab: "#8fe6ff" }, r: { fond: "rgba(40,4,8,.92)", bord: "#ff3b30", ink: "#ff5a4e", glow: "#ff2a20", lab: "#ff8a80" }, v: { fond: "rgba(4,30,14,.9)", bord: "#45ff8a", ink: "#d9ffe6", glow: "#30ff7a", lab: "#8affb4" } };
  const dessine = (cv, txt, kind) => {
    const g = cv.getContext("2d"), W = cv.width, H = cv.height, S = STY[kind] || STY.d; g.clearRect(0, 0, W, H);
    const x0 = 40, y0 = 30, w = W - 80, h = H - 60, r = 60;
    g.save(); g.beginPath(); g.moveTo(x0 + r, y0); g.arcTo(x0 + w, y0, x0 + w, y0 + h, r); g.arcTo(x0 + w, y0 + h, x0, y0 + h, r); g.arcTo(x0, y0 + h, x0, y0, r); g.arcTo(x0, y0, x0 + w, y0, r); g.closePath();
    g.shadowColor = S.glow; g.shadowBlur = 26; g.fillStyle = S.fond; g.fill(); g.shadowBlur = 0; g.lineWidth = 10; g.strokeStyle = S.bord; g.stroke(); g.restore();
    let fs = 124; g.font = `900 ${fs}px Montserrat, sans-serif`; const mw = g.measureText(txt).width, maxW = w - 70; if (mw > maxW) { fs = Math.floor(fs * maxW / mw); g.font = `900 ${fs}px Montserrat, sans-serif`; }
    g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = S.glow; g.shadowBlur = 22; g.fillStyle = S.ink; g.fillText(txt, W / 2, H / 2 - 14); g.shadowBlur = 0;
    g.font = "800 30px Montserrat, sans-serif"; g.fillStyle = S.lab; g.fillText(txt === "1" ? "DAY LEFT" : "DAYS LEFT", W / 2, H - 62);
  };
  const TAGS = {};
  for (const [nom, c] of Object.entries(C)) {
    if (!c || !c.head) continue;
    const cv = document.createElement("canvas"); cv.width = 640; cv.height = 280; const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const g = new THREE.Group();
    const hm = new THREE.SpriteMaterial({ map: halo, color: "#5fd6ff", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }); const h = new THREE.Sprite(hm); g.add(h);
    const sm = new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: false, toneMapped: false }); const s = new THREE.Sprite(sm); s.renderOrder = 5; g.add(s);
    g.position.set(0, 2.5, 0); add("tag_" + nom, g, c.head); TAGS[nom] = { cv, t, s, h, g, key: "" };
  }
  const nomDe = (c) => typeof c === "string" ? c : Object.keys(TAGS).find((k) => C[k] === c);
  K.tag = (c, txt, kind = "d", o = {}) => { const T = TAGS[nomDe(c)]; if (!T) return; T.g.visible = true; const key = txt + "|" + kind; if (key !== T.key) { dessine(T.cv, txt, kind); T.t.needsUpdate = true; T.key = key; }
    const sc = o.s || 1; T.s.scale.set(2.2 * sc, 0.96 * sc, 1); T.s.material.rotation = o.rot ?? 0; if (o.lie) T.g.position.set(0, 0.3, 2.8); else T.g.position.set(0, o.y ?? 2.5, 0); T.s.material.opacity = o.a ?? 1;
    const k = o.k ?? 1; T.h.visible = true; T.h.material.color.set(STY[kind]?.glow || "#5fd6ff").multiplyScalar((kind === "d" ? 0.18 : 0.55) * k); T.h.scale.set(4.4 * sc, 2.4 * sc, 1); };
  K.num = (v) => Math.round(v).toLocaleString("en-US");

  // ---------- 2. assiette de pancakes coupés en tout petits morceaux (table de la maison) ----------
  { const g = new THREE.Group(); at(g, cy(1.0, 0.8, 0.1, M("#f7f7f7", "plastic", { roughness: 0.2 }), 32), 0, 0, 0); const pm = M("#d99a4a", "plastic", { roughness: 0.6 });
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.15 + (i % 6) * 0.12; at(g, rb(0.2, 0.12, 0.2, pm, 0.04), Math.cos(a) * r, 0.12 + (i % 3) * 0.04, Math.sin(a) * r, 0, a, 0); }
    add("pancakes", g); K.pancakes = (dx = 0, dz = 0) => { P.pancakes.visible = true; P.pancakes.position.copy(P.gateau.position); P.pancakes.position.x += dx; P.pancakes.position.z += dz; }; }
  globalThis.KX = K;
}
