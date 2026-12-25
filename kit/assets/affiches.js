// Affiches des miniatures (format vertical 9:16) : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI }) {
const K = () => globalThis.KX;
return {
  // 1. le vol : Emma se réveille, sa jauge chute en rouge
  vol: { set: "chambreE", mode: "noir", cam: [-3.0, 5.7, 2.8, -4.3, 5.0, -3.4, 40], fn: () => { p(C.emma, -4.4, -3.6, 0.25, "sitg", "ok", { y: 1.9 }); visage(C.emma, "peur"); K().coeur(C.emma, 52, { y: 1.75, s: 0.9, f: 1 }); glow(-4.4, 6.2, -1.4, 18, "#6f8cff"); } },
  // 2. le suspect : Léo dans la cuisine, la nuit, jauge presque vide
  leo: { set: "house", mode: "night", cam: [0.2, 5.5, -1.4, -0.6, 4.9, -7.4, 42], fn: () => { P.poele.visible = true; p(C.leo, -0.6, -7.4, 0.3, "idle", "ok"); visage(C.leo, "peur-G"); K().coeur(C.leo, 12, { y: 1.75, s: 0.9 }); glow(-0.6, 6, -5, 4, "#ffd0a0"); } },
  // 3. l'enquête : Emma devant son tableau de suspects
  enquete: { set: "chambreE", mode: "jour", cam: [2.2, 4.9, 1.6, 2.9, 5.0, -4.6, 44], fn: () => { p(C.emma, 2.8, -4.4, 0.25, "point", "ok"); visage(C.emma, "peur-D"); K().coeur(C.emma, 55, { y: 1.75, s: 0.9 }); glow(3, 5.8, -1, 2, "#ffcf80"); } },
};
}
