// Affiches des miniatures : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI, K }) {
const { clock } = K; const MT = 4.32, BX = 96, BZ = -2.2;
const Pa = (x, z, ry, act, face) => { const c = p(C.papa, x, z, ry, act, face); const q = 1.15; c.root.scale.set(q * 1.22, q * 1.08, q * 1.18); c.scale = q * 1.1; return c; };
const assis = (c, x, z, ry, face, y) => { p(c, x, z, ry, "idle", face); const q = c.scale; c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = y + 0.47 * q - 2 * q; return c; };
const PaA = (x, z, ry, face, y) => { const c = Pa(x, z, ry, "idle", face); c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = y - 1.9; return c; };
return {
  // 1. minuit moins deux : Biscuit parle en pleurant, Bambs en larmes, le réveil à 11:58
  minuit: { set: "bed", mode: "night", cam: [-0.2, 7.2, 6.8, -4.2, 5.2, -0.4, 52], fn: () => {
    assis(C.heros, -6.0, 0.4, 0.5, "larme", MT); K.dog(-3.2, -0.6, 0.15, 1, { pose: "couche", y: MT, mood: "larme", talk: 1 }); clock("11:58", -2.4, MT, 2.4); glow(-3, 7, 0, 18, "#8fb4ff"); } },
  // 2. papa pleure seul sur le banc, cravate ; Bambs et Biscuit cachés derrière l'arbre
  banc: { set: "street", mode: "day", cam: [98, 5.8, 9.5, 92, 4.8, -3.8, 46], fn: () => {
    K.parc(); PaA(BX + 1.6, BZ, -0.2, "pleure", K.BANC); K.cravate(1); p(C.heros, 87.0, -5.4, PI / 2 + 0.3, "wall", "larme", { y: 0 }); K.dog(87.6, -3.4, 0.9, 1, { y: 0, pose: "assis", mood: "triste" }); } },
  // 3. gros plan : Biscuit, des larmes plein les yeux
  chien: { set: "street", mode: "day", cam: [BX - 5.6, 3.3, 4.6, BX - 7.0, 2.7, 1.0, 30], fn: () => {
    K.parc(); K.dog(BX - 7.0, 1.0, 0.35, 1, { y: 0, pose: "assis", mood: "larme", talk: 1 }); } },
};
}
