// Affiches des miniatures (format vertical 9:16) : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI }) {
const K = () => globalThis.KX;
return {
  // 1. la peur : le héros qui brille en rouge devant sa porte rouge
  rouge: { set: "etage", mode: "noir", cam: [-0.6, 4.0, -0.4, 3.0, 3.9, 4.0, 40], fn: () => { K().etage(1); p(C.heros, 2.5, 3.1, -2.45, "show", "ok", { s: 0.86 }); C.heros.red(1); arm(C.heros, 0, -1.2, 0.3); arm(C.heros, 1, -1.2, 0.3); C.heros.neck.rotation.set(0.05, 0.1, 0.06); visage(C.heros, "peur-cri"); glow(3, 4, 6, 80, "#ff2418"); accent2.intensity = 0; } },
  // 2. l'émotion : papa en larmes avec la couverture, le héros rouge de dos
  papa: { set: "etage", mode: "noir", cam: [0.9, 4.6, 3.2, 0.0, 4.4, 9.2, 40], fn: () => { K().etage(1); P.couv.visible = true; p(C.papa, 0, 9.4, PI, "hold", "ok"); visage(C.papa, "triste-L"); C.papa.neck.rotation.set(0.12, 0, -0.06); p(C.heros, 1.5, 5.2, -0.3, "idle", "ok", { s: 0.82 }); C.heros.red(1); glow(0.5, 6, 7, 50, "#ff4030"); } },
  // 3. le danger : tous les voisins fixent la fenêtre rouge, Mrs. Lee pointe
  voisins: { set: "street", mode: "night", cam: [1.4, 3.0, 2.6, 0.6, 3.6, 14, 50], fn: () => { K().rue({ 0: "red", "-18": "green", 18: "yellow", "-36": "blue", 36: "blue", "-54": "blue", 54: "blue" }); K().fen(1); for (const [k, x, z, r] of [["pyj1", -2.6, 14.2, PI + 0.15], ["pyj2", 3.8, 14.8, PI - 0.1], ["voisin", 5.6, 13.0, PI - 0.2], ["pyj3", -5.2, 15.6, PI + 0.3], ["facteur", 8.0, 16.2, PI - 0.3]]) p(C[k], x, z, r, "fige", "peur"); p(C.mamie, 0.4, 11.2, PI, "point", "peur"); glow(1, 5, 2, 90, "#ff2418"); } },
};
}
