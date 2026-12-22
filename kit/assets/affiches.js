// Affiches des miniatures (format vertical 9:16) : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI }) {
const K = () => globalThis.KX;
return {
  // 1. le choc : la petite soeur souriante, son compteur rouge « 1 DAY LEFT »
  soeur1: { set: "house", mode: "morning", cam: [0, 5.0, 2.6, 0, 4.3, -3.6, 44], fn: () => { p(C.soeur, 0, -3.6, 0, "idle", "ok"); visage(C.soeur, "peur"); K().tag(C.soeur, "1", "r", { s: 1.2, k: 1.6 }); glow(0, 6, -1, 40, "#ff3020"); } },
  // 2. le retournement : le héros en larmes, c'est maintenant lui qui a 1 jour
  moi1: { set: "bed", mode: "dark", cam: [-4, 4.6, 8.2, -4, 3.9, 4.4, 62], fn: () => { p(C.heros, -4, 4.4, 0, "idle", "ok"); visage(C.heros, "triste-L"); K().tag(C.heros, "1", "r", { s: 1.0, k: 1.8 }); glow(-4, 6, 6, 50, "#ff2a20"); } },
  // 3. l'émotion : le câlin, les deux compteurs verts à 15 000
  calin: { set: "bed", mode: "dark", cam: [3.4, 5.2, 7.8, 2.1, 4.7, 2.4, 50], fn: () => { p(C.soeur, 3.0, 2.4, -PI / 2 + 0.3, "hug", "ok"); visage(C.soeur, "triste-L"); p(C.heros, 1.6, 2.4, PI / 2 - 0.6, "hug", "ok"); visage(C.heros, "triste-L"); K().tag(C.soeur, "15,000", "v", { s: 0.75, k: 1.4 }); K().tag(C.heros, "15,000", "v", { s: 0.75, k: 1.4 }); glow(2.3, 6, 4, 50, "#30ff7a"); } },
};
}
