// Affiches des miniatures (format vertical 9:16) : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI }) {
const K = () => globalThis.KX;
return {
  // 1. la menace : le héros à un million, terrifié, le maire et sa liasse derrière lui
  million: { set: "street", mode: "day", cam: [0.5, 4.7, 7.4, 0.2, 4.7, 1.0, 42], fn: () => { p(C.maire, 2.2, -1.6, -0.35, "show", "smirk"); P.cash.visible = true; K().tag(C.maire, "$40,000,000", "g", { s: 0.8 }); p(C.heros, -0.2, 2.2, 0.15, "idle", "ok"); visage(C.heros, "peur-cri"); K().tag(C.heros, "$1,000,000", "g", { s: 1.15, k: 1.4 }); glow(0, 6, 4, 40, "#ffc830"); } },
  // 2. le miracle : l'étiquette PRICELESS qui s'allume au-dessus du héros
  priceless: { set: "street", mode: "night", cam: [-2.6, 4.9, 1.6, -2.6, 4.75, -4.2, 42], fn: () => { p(C.heros, -2.6, -4.2, 0, "idle", "etoile", { nx: -0.15 }); K().tag(C.heros, "PRICELESS", "p", { s: 1.25, k: 1.8 }); glow(-2.6, 7, -1, 70, "#ffe08a"); } },
  // 3. l'émotion : papa en larmes, son étiquette à 20 dollars
  papa: { set: "house", mode: "night", cam: [8.6, 5.6, 3.6, 8.6, 5.4, -2.6, 42], fn: () => { p(C.papa, 8.6, -2.6, 0, "idle", "ok"); visage(C.papa, "triste-L"); C.papa.neck.rotation.set(0.1, 0, -0.05); K().tag(C.papa, "$20", "z", { s: 1.1 }); glow(8.6, 6, 0, 30, "#8aa0ff"); } },
};
}
