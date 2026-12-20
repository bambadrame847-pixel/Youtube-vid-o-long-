// Affiches des miniatures : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI, K }) {
return {
  // 1. peur : le Lampiste géant derrière Bambs, les lampadaires s'éteignent
  lampe: { set: "street", mode: "night", cam: [4.4, 3.2, 15.6, -0.8, 6.6, 0.4, 48], fn: () => {
    K.morts(-12); p(C.heros, 2.3, 8.2, 0.3, "idle", "ok", { s: 1.15 }); arm(C.heros, 0, -0.3, 0.5); arm(C.heros, 1, -0.3, 0.5); C.heros.neck.rotation.set(0.05, 0.35, 0.08); visage(C.heros, "peur-cri-G");
    conc(-3.6, 0.6, 0.45, "reach"); const c = O.conc; c.root.scale.setScalar(2.0); c.scale = 2.0; arm(c, 0, -1.6, 0.4); arm(c, 1, -1.9, 0.3); c.neck.rotation.set(0.35, 0.3, 0); c.blink(1, 0.3, 1.4); P.clesC.visible = false;
    glow(6, 7, 4, 30, "#ffd27a"); } },
  // 2. mystère : l'ombre de Bambs assise à sa place, à table, maman ne voit rien
  chaise: { set: "house", mode: "night", cam: [-2.6, 4.9, 4.0, 0.4, 4.0, -3.4, 44], fn: () => {
    P.assiette4.visible = true; glow(0, 8.6, 0, 26, "#ffcf8a");
    p(C.maman, 3.2, -1.4, -0.8, "hold", "rire");
    K.debout(C.heros, 0, -3.5, 0, "hold", { assis: 2.35, big: 1.35, look: -0.15 }); } },
  // 3. danger : l'ombre s'enfuit dans la rue, Bambs lui court après, les lampes meurent
  fuite: { set: "street", mode: "night", cam: [-9.5, 2.6, 9.0, -1.5, 4.0, 2.4, 48], fn: () => {
    K.morts(-6); K.debout(C.heros, -4.2, 2.2, -PI / 2 + 0.5, "run", { big: 1.4, look: 0.3 });
    p(C.heros, 2.4, 3.0, -PI / 2, "run", "ok", { s: 1.1 }); arm(C.heros, 0, -1.6, 0.2); visage(C.heros, "peur-cri-G"); glow(-9, 7, 3.9, 30, "#ffd27a"); } },
};
}
