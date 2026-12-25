// Affiches des miniatures (format vertical 9:16) : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI }) {
const K = () => globalThis.KX;
return {
  // 1. le choc : papa, le nez rouge aveuglant
  papa: { set: "house", mode: "night", cam: [7.2, 5.1, 2.2, 9.6, 4.6, -1.6, 42], fn: () => { p(C.papa, 9.6, -1.6, -0.6, "idle", "ok"); visage(C.papa, "peur"); K().nez(C.papa, 0.8); glow(8.6, 5.6, 0.6, 7, "#ff2010"); } },
  // 2. la trahison : le héros en larmes, le bracelet d'hôpital à la main
  bracelet: { set: "house", mode: "night", cam: [9.4, 4.4, -0.9, 7.4, 3.6, 1.6, 44], fn: () => { P.bracelet.visible = true; p(C.heros, 7.4, 1.6, 2.5, "show", "ok"); visage(C.heros, "triste-L"); glow(8.4, 5, 0, 24, "#7a90ff"); } },
  // 3. l'espoir : maman à l'hôpital, son nez reste éteint
  maman: { set: "hopital", mode: "jour", cam: [0.4, 5.0, -0.4, -1.6, 4.3, -4.6, 44], fn: () => { p(C.maman, -1.6, -4.6, 0.4, "sitg", "ok", { y: 1.9 }); visage(C.maman, "triste-L"); glow(-0.6, 6, -2, 24, "#ffe2b0"); } },
};
}
