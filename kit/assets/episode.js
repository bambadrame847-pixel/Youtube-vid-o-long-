// « THE ONLY LIE » : ce qui est propre à l'épisode — un nez pour chaque personnage (il brille en rouge quand on ment), une chambre d'hôpital, un bracelet d'hôpital.
// Unités : un enfant mesure environ 4, un adulte 5, une porte 7. Le sol est à y = 0.
export default async function (E) {
  const { THREE, C, O, P, K, PR, M, rb, cy, sp, at, V, model, loadModels, plane, tx, std, lum, add, decor, DESSINS } = E;
  // les halos (sprites) ne doivent pas passer dans l'occlusion ambiante GTAO : sinon un rectangle sombre apparaît derrière
  { const { GTAOPass } = await import("three/addons/postprocessing/GTAOPass.js"); const o = GTAOPass.prototype._overrideVisibility;
    GTAOPass.prototype._overrideVisibility = function () { o.call(this); const c = this._visibilityCache; this.scene.traverse((x) => { if (x.isSprite && x.visible) { x.visible = false; c.push(x); } }); }; }
  const halo = tx(256, 256, (g, w, h) => { const q = g.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2); q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(0.35, "rgba(255,255,255,.45)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, w, h); });

  // ---------- 1. les nez : K.nez(perso, k) — k = 0 nez éteint, 1 rouge vif, 2 aveuglant ----------
  const NEZ = {};
  for (const [nom, c] of Object.entries(C)) {
    if (!c || !c.head || !c.skin) continue;
    const m = c.skin.clone(); m.emissive = new THREE.Color("#ff1208"); m.emissiveIntensity = 0;
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), m); n.scale.set(1, 0.85, 0.75); n.position.set(0, 0.5, 0.63); n.castShadow = true; c.head.add(n);
    const hm = new THREE.SpriteMaterial({ map: halo, color: "#ff2010", transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, fog: false, toneMapped: false });
    const h = new THREE.Sprite(hm); h.position.set(0, 0.5, 0.78); h.visible = false; c.head.add(h);
    NEZ[nom] = { m, h, base: c.skinBase.clone() };
  }
  const nomDe = (c) => typeof c === "string" ? c : Object.keys(NEZ).find((k) => C[k] === c);
  K.nez = (c, k = 1) => { const N = NEZ[nomDe(c)]; if (!N) return; const a = Math.min(1, k);
    N.m.color.copy(N.base).lerp(new THREE.Color("#ff2a1a"), a); N.m.emissiveIntensity = 1.6 * k;
    N.h.visible = k > 0.02; N.h.scale.setScalar(0.9 + 1.6 * k); N.h.material.opacity = Math.min(1, 0.55 + 0.25 * k); };
  // chaque plan repart d'un nez éteint
  K.nezOff = () => { for (const k in NEZ) K.nez(k, 0); };

  // ---------- 2. bracelet d'hôpital (tenu par le héros) + dessin plein écran ----------
  const bracelet = (g, w, h, date) => {
    g.fillStyle = "#e8eef2"; g.fillRect(0, 0, w, h); const x0 = 200, x1 = 568, c = (x0 + x1) / 2;
    g.fillStyle = "#ffffff"; g.strokeStyle = "#9fb3c0"; g.lineWidth = 6; g.beginPath(); g.roundRect(x0, 30, x1 - x0, h - 60, 30); g.fill(); g.stroke();
    g.fillStyle = "#3f7fd0"; g.fillRect(x0, 30, x1 - x0, 70); g.fillStyle = "#fff"; g.font = "800 26px Montserrat, sans-serif"; g.textAlign = "center"; g.fillText("ST. MARY HOSPITAL", c, 75);
    g.fillStyle = "#33465a"; g.font = "700 28px Montserrat, sans-serif"; g.fillText("PATIENT", c, 150);
    g.fillStyle = "#1c2a3a"; g.font = "900 64px Montserrat, sans-serif"; g.fillText("SARAH", c, 215);
    g.fillStyle = "#33465a"; g.font = "700 28px Montserrat, sans-serif"; g.fillText("ADMITTED", c, 285);
    g.fillStyle = date ? "#d0202a" : "#1c2a3a"; g.font = "900 46px Montserrat, sans-serif"; g.fillText("YESTERDAY", c, 340);
    g.fillStyle = "#33465a"; g.font = "700 26px Montserrat, sans-serif"; g.fillText("ROOM 12", c, 400);
    for (let i = 0; i < 30; i++) { g.fillStyle = "#1c2a3a"; g.fillRect(c - 105 + i * 7, 430, i % 3 ? 3 : 5, 70); }
    if (date) { g.strokeStyle = "#d0202a"; g.lineWidth = 8; g.beginPath(); g.ellipse(c, 325, 165, 42, 0, 0, 7); g.stroke(); }
  };
  DESSINS.bracelet = (g, w, h) => bracelet(g, w, h, false);
  DESSINS.braceletD = (g, w, h) => bracelet(g, w, h, true);

  // ---------- 3. la chambre d'hôpital ----------
  await loadModels(["bedSingle", "chair", "pottedPlant", "sideTable", "lampWall"]);
  decor("hopital", { w: 18, d: 16, h: 11, carrelage: true, sol: ["#dfe7ea", "#c8d3d8"], mur: "#d6ece6", bas: "#8fc3b8", basH: 3, plinthe: "#f4f8f8", plafond: "#f4f6f6",
    lampes: [[-4, 8.5, -3], [4, 8.5, -3], [-4, 8.5, 4], [4, 8.5, 4]],
    ouvertures: [{ wall: "N", at: 5.2, w: 4.4, h: 4.6, y0: 3.4, kind: "window", outside: "street", curtains: "#8fb8d8" }] }, (S) => {
    const bed = model(S, "bedSingle", { w: 4.4, x: -1.6, z: -4.6, solid: true, colors: { carpet: "#e8f0f4", carpetWhite: "#ffffff", wood: "#c9d6dc" } });
    model(S, "sideTable", { h: 2.4, x: 1.6, z: -6.6, solid: true }); model(S, "chair", { h: 3.6, x: 3.8, z: -1.0, ry: -2.2 }); model(S, "pottedPlant", { h: 4.2, x: 7.6, z: -6.6 });
    // moniteur cardiaque (écran vert) + perche à perfusion
    const ecran = tx(256, 180, (g, w, h) => { g.fillStyle = "#041810"; g.fillRect(0, 0, w, h); g.strokeStyle = "#39ff8a"; g.lineWidth = 4; g.beginPath(); let x = 0; g.moveTo(0, 110); for (const [dx, y] of [[40, 110], [10, 100], [8, 116], [10, 40], [10, 150], [10, 110], [50, 110], [10, 100], [8, 116], [10, 40], [10, 150], [10, 110], [60, 110]]) { x += dx; g.lineTo(x, y); } g.stroke(); g.fillStyle = "#39ff8a"; g.font = "bold 34px sans-serif"; g.fillText("72", 190, 44); });
    const mon = new THREE.Group(); at(mon, rb(2.0, 1.5, 0.6, M("#cfd6da", "plastic"), 0.1), 0, 0, 0); at(mon, plane(1.7, 1.2, new THREE.MeshBasicMaterial({ map: ecran, fog: false, toneMapped: false })), 0, 0, 0.31); at(mon, cy(0.08, 0.08, 4.2, M("#9aa4aa", "metal", { metalness: 0.7 }), 10), 0, -2.6, -0.1); at(mon, cy(0.7, 0.7, 0.12, M("#9aa4aa", "metal"), 16), 0, -4.7, -0.1);
    mon.position.set(2.0, 4.75, -5.6); mon.rotation.y = -0.5; S.add(mon);
    const iv = new THREE.Group(); const pm = M("#b8c2c8", "metal", { metalness: 0.8, roughness: 0.3 }); at(iv, cy(0.06, 0.06, 7.2, pm, 10), 0, 3.6, 0); at(iv, cy(0.7, 0.7, 0.1, pm, 16), 0, 0.05, 0); at(iv, rb(1.2, 0.08, 0.08, pm, 0.02), 0, 7.1, 0);
    at(iv, rb(0.6, 0.9, 0.25, new THREE.MeshStandardMaterial({ color: "#dff2ff", transparent: true, opacity: 0.7, roughness: 0.1 }), 0.1), 0.45, 6.4, 0); iv.position.set(-5.0, 0, -6.2); S.add(iv);
    // croix bleue au mur
    const cr = new THREE.Group(); const cm = M("#3f7fd0", "plastic"); at(cr, rb(0.5, 1.6, 0.08, cm, 0.04), 0, 0, 0); at(cr, rb(1.6, 0.5, 0.08, cm, 0.04), 0, 0, 0); cr.position.set(-1.6, 7.6, -7.9); S.add(cr);
    S.userData.bed = bed;
  });

  // ---------- 4. bracelet tenu en main (petit objet) ----------
  { const t = tx(512, 160, (g, w, h) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.fillStyle = "#3f7fd0"; g.fillRect(0, 0, 70, h); g.fillStyle = "#1c2a3a"; g.font = "900 40px Montserrat, sans-serif"; g.fillText("SARAH", 90, 70); g.font = "700 26px Montserrat, sans-serif"; g.fillText("ST. MARY HOSPITAL", 90, 115); });
    const g = new THREE.Group(); at(g, plane(1.1, 0.34, std(t)), 0, 0, 0); at(g, plane(1.1, 0.34, M("#f2f4f6", "plastic")), 0, 0, -0.01, 0, Math.PI, 0);
    at(C.heros.arms[1], g, 0, -2.25, 0.35, -1.2, 0, 0); add("bracelet", g, C.heros.arms[1]); }

  globalThis.KX = K;
}
