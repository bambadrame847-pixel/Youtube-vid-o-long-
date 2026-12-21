// Affiches des miniatures : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI, K }) {
const Pa = (x, z, ry, act, face) => { const c = p(C.papa, x, z, ry, act, face); c.root.scale.set(1.4, 1.24, 1.36); c.scale = 1.27; return c; };
const Gp = (x, z, ry, act, face) => { const c = p(C.papi, x, z, ry, act, face); c.root.scale.set(1.21, 1.19, 1.21); c.scale = 1.15; P.chapP.visible = true; return c; };
const FM = (x, z, ry, act = "idle") => { Gp(x, z, ry, act, "ok"); C.papi.root.updateMatrixWorld(true); const v = new THREE.Vector3(); C.papi.head.getWorldPosition(v); K.flash(v.x - X[K.cur()] + Math.sin(ry) * 1.0, v.y + 0.5, v.z + Math.cos(ry) * 1.0, ry, 1); };
return {
  // 1. le selfie interdit : Bambs tourne l'appareil vers lui, l'homme au flash juste derrière
  selfie: { set: "street", mode: "night", cam: [2.4, 5.6, 13.5, 1.6, 6.0, 2, 44], fn: () => {
    p(C.heros, -0.8, 5.2, 0.35, "point", "peur", { s: 1.05 }); visage(C.heros, "peur-cri"); K.appH(1, PI / 2 + PI);
    FM(4.6, -1.6, -0.2, "reach"); glow(4.4, 5, 0.2, 40, "#ffffff"); glow(0, 6, 8, 14, "#8fb4ff"); } },
  // 2. la chaise vide au petit-déjeuner, l'homme au flash derrière
  chaise: { set: "house", mode: "day", cam: [0, 5.4, -4.5, 0, 4.6, 4, 46], fn: () => {
    FM(0, 6.2, PI, "idle"); glow(0, 6.4, 4.8, 40, "#ffffff"); K.pols([[-2.2, 3.4, 0.6, PI + 0.3, -0.6, 0, 1.6]]); } },
  // 3. la course vers le bord blanc de la photo
  bord: { set: "street", mode: "day", cam: [59, 5.4, 23, 63, 6.2, 9, 52], fn: () => {
    K.bord(70); p(C.heros, 61, 9.8, PI / 2 - 0.45, "run", "peur", { s: 1.05 }); visage(C.heros, "peur-cri"); Gp(58.4, 8.8, PI / 2 - 0.45, "run", "peur"); glow(66, 8, 9, 40, "#ffffff"); } },
};
}
