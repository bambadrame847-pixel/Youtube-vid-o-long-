// Affiches des miniatures : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI, K }) {
const { clock } = K; const MT = 4.32, BX = 96, BZ = -2.2, SO = 1.9;
const Pa = (x, z, ry, act, face) => { const c = p(C.papa, x, z, ry, act, face); const q = 1.15; c.root.scale.set(q * 1.22, q * 1.08, q * 1.18); c.scale = q * 1.1; return c; };
const assis = (c, x, z, ry, face, y) => { p(c, x, z, ry, "idle", face); const q = c.scale; c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = y + 0.47 * q - 2 * q; return c; };
const PaA = (x, z, ry, face, y) => { const c = Pa(x, z, ry, "idle", face); c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = y - 1.9; return c; };
return {
  // 1. Bambs au bord du lit, la nuit, le bocal brillant dans les mains, en larmes
  bocal: { set: "bed", mode: "night", cam: [3.8, 4.9, 6.6, 3.0, 4.2, 0.6, 40], fn: () => {
    p(C.heros, 1.4, 0.6, 0.2, "hold", "larme"); K.bocalH(1); visage(C.heros, "triste-L"); glow(1.6, 4.2, 2.0, 40, "#ffd98a"); glow(-3, 7, 3, 10, "#8fb4ff"); } },
  // 2. « Who are you? » : Nana perdue, Bambs en larmes à côté
  qui: { set: "house", mode: "night", cam: [-0.4, 5.6, 10.4, -2.6, 4.8, 6.6, 36], fn: () => {
    p(C.mamie, -2.4, 7.0, 0.35, "shield", "peur"); visage(C.mamie, "peur-L"); p(C.heros, -5.0, 7.8, 0.9, "idle", "pleure"); visage(C.heros, "triste-L"); glow(-1, 7, 10, 20, "#8fb4ff"); } },
  // 3. la lumière-souvenir qui s'envole vers Nana endormie
  orbe: { set: "house", mode: "night", cam: [12.6, 5.4, 4.0, 7.2, 4.6, 3.4, 44], fn: () => {
    assis(C.mamie, 6.2, 4.6, PI / 2, "dort", SO); p(C.heros, 8.8, 1.6, -0.71, "hold", "o"); K.bocalH(0.7); K.orbe(7.6, 5.6, 3.2, 2.4); visage(C.heros, "triste-L"); glow(7.6, 5.6, 3.6, 40, "#ffd98a"); } },
};
}
