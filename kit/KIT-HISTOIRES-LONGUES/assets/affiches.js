// Affiches des miniatures : scènes montées exprès, jamais tirées de la vidéo.
// cam = [caméra x, y, z, regard x, y, z, angle]. visage(perso, "peur-cri") : peur | triste, -cri (hurle), -G / -D (regarde à gauche / à droite), -L (larmes).
export default function ({ THREE, CFG, C, O, P, X, SETS, REF, p, arm, visage, conc, accent, accent2, glow, beast, sheet, sin, PI, K }) {
const Pa = (x, z, ry, act, face) => { const c = p(C.papa, x, z, ry, act, face); c.root.scale.set(1.4, 1.24, 1.36); c.scale = 1.27; return c; };
return {
  // 1. le chausson fonce sur le nez de Bambs, caché derrière le rideau
  vol: { set: "house", mode: "day", cam: [7.0, 4.4, -0.6, 11.4, 4.0, -5.2, 46], fn: () => {
    K.desastre({}); K.cache(12.9, -5, 0); p(C.heros, 12.5, -5, -PI / 2 + 0.35, "shield", "peur", { s: 1.1 }); visage(C.heros, "peur-cri");
    K.ch(9.6, 3.3, -3.6, -PI / 2 + 0.5, 0.35, 1.8); glow(9.6, 4, -3.6, 22, "#ff7fb4"); } },
  // 2. le duel : deux chaussons face à face dans le grenier, Nana derrière
  duel: { set: "grenier", mode: "jour", cam: [1.6, 4.4, 4.6, -1.6, 4.4, -2.4, 42], fn: () => {
    p(C.mamie, -1.4, -5.6, 0.25, "hips", "smirk"); K.ch(-0.2, 3.2, -0.6, -2.6, 0, 1.6); K.ch(-2.6, 3.2, -1.2, 0.6, 0, 1.6, true); glow(-3, 6, 0, 30, "#ff7fb4"); } },
  // 3. BONK : papa assommé, étoiles qui tournent
  bonk: { set: "house", mode: "day", cam: [10.1, 6.4, 3.8, 10.6, 6.6, -4.8, 42], fn: () => {
    Pa(10.6, -4.8, -0.2, "brace", "choc"); visage(C.papa, "peur-cri"); K.bonk(10.6, 8.0, -4.8, 0.35, 1.3); K.ch(10.3, 7.75, -4.3, 0.2, 2.6, 1.4); glow(10.6, 8, -3, 26, "#ffe27a"); } },
};
}
