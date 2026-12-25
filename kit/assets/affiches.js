// Affiches des miniatures (format vertical 9:16) : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI }) {
const K = () => globalThis.KX;
const K3 = { s: 0.76 };
return {
  // 1. le baby-sitter paniqué sous le gâteau collé au plafond, papier toilette partout
  plafond: { set: "house", mode: "night", cam: [-3.2, 3.0, 9.8, -4.6, 6.4, 3.0, 54], fn: () => { P.pq.visible = true; P.degats.visible = true; K().chute(0); p(C.ado, -4.4, 4.6, 0.2, "shield", "ok"); visage(C.ado, "peur-cri"); glow(-4, 9, 6, 10, "#fff0d0"); } },
  // 2. le gâteau tombe sur la tête de Mr. Parker
  chute: { set: "house", mode: "night", cam: [-2.4, 6.0, 9.6, -4.6, 5.4, 3.0, 50], fn: () => { K().chute(0.82); p(C.mrp, -5.0, 3.0, 0.3, "idle", "ok"); visage(C.mrp, "peur-cri"); p(C.mrsp, -2.8, 4.8, 0.0, "cheek", "ok"); visage(C.mrsp, "peur-G"); glow(-4, 9, 6, 8, "#fff0d0"); } },
  // 3. les jumeaux identiques : lequel est Ben ?
  jumeaux: { set: "house", mode: "night", cam: [11.0, 3.6, 7.2, 11.0, 3.9, 1.0, 50], fn: () => { for (const k of ["phA", "phB", "photo"]) if (P[k]) P[k].visible = false; p(C.ben, 10.0, 1.8, 0.2, "hips", "ok", K3); visage(C.ben, "ok"); p(C.bo, 12.0, 1.8, -0.2, "hips", "ok", K3); visage(C.bo, "ok"); p(C.ado, 11.0, -0.6, 0, "idle", "ok"); visage(C.ado, "peur"); glow(9, 7, 4, 6, "#ffe2b0"); } },
};
}
