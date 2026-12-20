// Affiches des miniatures : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI, K }) {
const Pa = (x, z, ry, act, face) => { const c = p(C.papa, x, z, ry, act, face); c.root.scale.set(1.4, 1.24, 1.36); c.scale = 1.27; return c; };
return {
  // 1. la poursuite : Bambs court vers nous, le Grumble juste derrière, l'horloge au fond
  chasse: { set: "hall", mode: "couloir", cam: [0.6, 5.0, 15.5, 0, 6.0, -2, 52], fn: () => {
    p(C.heros, -2.4, 7.0, 0.15, "run", "peur", { s: 1.05 }); visage(C.heros, "peur-cri");
    K.grumble(1.6, 0, -4.5, 1.3, 1.0, { yeux: 1, bouche: 0.8, regard: 0 }); glow(0, 9, -3, 30, "#9fb6ff"); } },
  // 2. le Grumble pleure au-dessus de Bambs assis par terre
  pleure: { set: "hall", mode: "couloir", cam: [-2.6, 2.4, 15.5, 0.3, 6.4, 0, 52], fn: () => {
    p(C.heros, 2.0, 6.8, -0.35, "sitg", "peur"); visage(C.heros, "peur");
    K.grumble(-0.8, 0, -0.5, 1.25, 1.0, { yeux: 1, bouche: 0.5, triste: 1, pleure: 1, pluie: 1 }); } },
  // 3. dans le noir : deux yeux blancs, Bambs plaqué contre sa porte
  yeux: { set: "hall", mode: "noir", cam: [-3, 3.4, -10, 1.8, 5.4, -24, 50], fn: () => {
    K.grumble(0, 0, -27, 1.3, 1.0, { ombre: 1, yeux: 1 }); p(C.heros, 4.9, -20.5, -PI / 2 - 0.5, "wall", "peur"); visage(C.heros, "peur-cri-G");
    glow(4.9, 5, -20.5, 12, "#ffe9a8"); } },
};
}
