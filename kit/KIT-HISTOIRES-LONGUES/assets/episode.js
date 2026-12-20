// CE QUI EST PROPRE À L'ÉPISODE : nouveaux décors, objets, dessins, monstre. À réécrire pour chaque histoire (ceci est un exemple qui marche).
// Unités : un enfant mesure environ 4, un adulte 5, une porte 7. Le sol est à y = 0. Le centre de la pièce est en x = 0, z = 0, la caméra vient plutôt des z positifs.
export default async function (E) {
  const { THREE, C, O, P, K, CFG, M, rb, cy, sp, at, V, model, loadModels, plane, tx, std, lum, add, decor, DESSINS, makeShadow } = E;
  // M(couleur, matière) : plastic | fabric | wool | planks | wood | metal | plaster | hair | skin
  // rb(largeur, hauteur, profondeur, M) boîte arrondie · cy(rayon haut, rayon bas, hauteur, M) cylindre · sp(rayon, M) boule · at(parent, objet, x, y, z, rx, ry, rz) pose l'objet
  // lum(couleur, force) : matière lumineuse · std(tx(l, h, (g, l, h) => dessin canvas)) : matière dessinée · plane(l, h, matière) : panneau

  // ---------- 1. un nouveau décor : s("...", "grenier jour ws:heros", ...) ; lumières possibles : jour | couloir | noir ----------
  await loadModels(["cardboardBoxClosed", "cardboardBoxOpen", "lampSquareFloor"]);      // les noms sont ceux du dossier models
  decor("grenier", { w: 24, d: 18, h: 11, sol: ["#8a5a34", "#6d4426"], mur: "#b98a5a", motif: "stripes", bas: "#6b4528", basH: 2.5, plafond: "#4a3220" }, (S) => {
    for (const [n, o] of [["cardboardBoxClosed", { w: 3, x: -9, z: -6 }], ["cardboardBoxOpen", { w: 3.4, x: -5, z: -6.4, ry: 0.3 }], ["cardboardBoxClosed", { w: 2.4, x: 9, z: -6, ry: 0.4 }], ["lampSquareFloor", { h: 6, x: 10, z: 4 }]]) model(S, n, { ...o, solid: true });
    for (let i = 0; i < 5; i++) at(S, rb(0.5, 0.6, 18, M("#5a3a22", "wood")), -10 + i * 5, 10.4, 0);      // poutres
  });

  // ---------- 2. un nouvel objet : P.coffre.visible = true dans un plan (tous les objets sont cachés au début de chaque plan) ----------
  { const g = new THREE.Group(); at(g, rb(3, 1.6, 1.8, M("#8a5430", "wood"), 0.1), 0, 0.8, 0); const c = new THREE.Group(); at(c, rb(3, 0.5, 1.8, M("#9a6238", "wood"), 0.12), 0, 0.25, 0.9); c.position.set(0, 1.6, -0.9); g.add(c); at(g, rb(0.4, 0.6, 0.15, M("#e3a92c", "metal", { metalness: 0.5, roughness: 0.3 })), 0, 1.45, 0.95); g.couvercle = c; add("coffre", g); g.position.set(E.X.grenier, 0, -3.5); }
  K.coffre = (u) => { P.coffre.visible = true; P.coffre.couvercle.rotation.x = -u * 1.7; };      // une fonction utilisable dans shots.js : K.coffre(0.5)

  // ---------- 3. un nouveau dessin d'enfant : "bed night dessin:cle" en plein écran, ou sheet("cle", x, y, z) posé au sol ----------
  DESSINS.cle = (g, l, h, { hach, bon, txt }) => { hach("#e3a92c", () => g.arc(260, 260, 90, 0, 7)); hach("#e3a92c", () => g.rect(350, 235, 260, 50)); hach("#e3a92c", () => g.rect(520, 285, 40, 70)); };

  // ---------- 4. un autre monstre : il remplace la grande silhouette et garde les mêmes commandes conc(x, z, angle, "walk") ----------
  // O.conc = makeShadow({ hair: "long", seed: 3 }, (c) => { const m = M("#000000", "plastic"); at(c.head, cy(0, 0.5, 1.6, m, 20), -0.5, 1.6, 0, 0, 0, 0.3); at(c.head, cy(0, 0.5, 1.6, m, 20), 0.5, 1.6, 0, 0, 0, -0.3); });
}
