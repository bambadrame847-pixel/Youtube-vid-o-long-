/* PERSONNAGES de l'épisode 1 : costumes, coiffures, poses. La tête vient de studio/visage.js */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { trait, fusion, motif } from '../../studio/trait.js';
import { toon } from '../../studio/matiere.js';
import { tete, meches, blanc, RAYON } from '../../studio/visage.js';
import { membre, entre } from '../../studio/mouvement.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), { sin, cos, PI, abs, max, min } = Math;
const caps = (r, l, a = 14, b = 40) => new THREE.CapsuleGeometry(r, l, a, b);
const bille = (r, a = 40, b = 30) => new THREE.SphereGeometry(r, a, b);
function pose(parent, geo, mat, w, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
  parent.add(m); if (w) trait(m, w); return m;
}
const colle = (parent, geo, mat, support, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.receiveShadow = true; parent.add(m); motif(m, support); return m; };

/* ---------- poses de bras : [x vers l'extérieur, y, z devant, doigts pliés, index tendu, direction main x y z, force, roulis] ---------- */
export const POSES = {
  rest: [.42, .57, .07, .35, 0, 0, -1, .1, .3, 0], hip: [.29, .69, .1, .8, 0, -1, -.3, 0, .7, 0],
  lap: [.17, .75, .33, .25, 0, 0, -.2, 1, .8, 0], point: [.31, 1.0, .47, .95, 1, .1, .05, 1, .9, 0],
  point_cam: [.24, .98, .47, .95, 1, 0, .05, 1, .9, 0], reach: [.33, .98, .46, .1, 0, .1, 0, 1, .8, 0],
  grab: [.34, 1.43, .2, .3, 0, 0, 1, .2, .7, 0], tug0: [.32, 1.0, .47, .12, 0, .05, .25, 1, .8, 0],
  tug1: [.37, .86, .15, 1, 0, 0, .2, 1, .8, 0], up: [.52, 1.38, .1, .15, 0, .3, 1, 0, .7, 0],
  finger: [.45, 1.06, .3, .95, 1, .05, 1, .1, 1, 0], chest: [.12, .83, .3, .25, 0, -1, .3, 0, .9, 0],
  give: [.27, .88, .42, .08, 0, .1, .1, 1, .9, 1.4], open: [.55, .88, .26, .08, 0, .8, .35, .5, .8, 1],
  shrug: [.52, .96, .22, .08, 0, .9, .3, .2, .9, 1.4], clap: [.055, .98, .38, .05, 0, -.1, .5, 1, .9, 0],
  mouth: [.1, 1.05, .45, .35, 0, -.6, .8, -.1, .9, 0], eat: [.14, 1.03, .45, .8, 0, -.5, .7, 0, .8, 0],
  write_up: [.2, 1.2, .46, .85, 0, 0, .5, 1, .8, 0], wave: [.52, 1.3, .16, .05, 0, .15, 1, 0, .9, 0],
  watch: [.05, .93, .38, .6, 0, -1, 0, .2, .9, 0], carry: [.17, .84, .38, .2, 0, -.05, 0, 1, .7, 0],
  carry1: [.2, .74, .4, .6, 0, -.6, .1, .6, .7, 0], behind: [.16, .68, -.3, .5, 0, -1, 0, 0, .7, 0],
  head: [.485, 1.4, .1, .15, 0, -.35, 1, 0, .9, 0], grip: [.27, .7, .28, .9, 0, 0, -.3, 1, .7, 0],
  spin: [.42, 1.46, .2, .1, 0, 0, 1, .1, .9, 0], throw: [.3, 1.38, .4, .1, 0, 0, .3, 1, .7, 0],
  throwB: [.42, 1.42, -.1, .1, 0, 0, .6, -1, .7, 0], phone: [.475, 1.2, .16, .75, 0, -.2, 1, 0, .9, 0],
  show: [.47, .95, .32, .1, 0, 0, 1, .05, .95, 0], show2: [.27, .93, .42, .55, 0, 0, .6, .5, .8, 0],
  openhand: [.42, .95, .36, 0, 0, .1, .9, .4, .95, 0], sleeve: [.63, .78, .42, .85, 0, 1, 0, .3, .8, 0],
  shoulder: [.64, .84, .2, .25, 0, 1, .05, .15, .8, 0], pat: [.57, 1.3, .1, .3, 0, 1, -.1, .1, .9, 0], reachover: [.3, .82, .46, .3, 0, .2, 0, 1, .9, 0],
  mic: [.07, 1.02, .46, 1, 0, -.3, .8, .1, .8, 0], tete2: [.4, 1.2, -.26, .4, 0, -1, .4, 0, .8, 0]
};
/* poses posées sur la table : yT = dessus de table dans le repère du corps */
export function poseBras(nom, yT, couche) {
  if (couche && nom === 'behind') return POSES.tete2;
  if (nom === 'table') return [.27, yT, .4, .3, 0, -.25, 0, 1, .9, 0];
  if (nom === 'write') return [.2, yT + .02, .43, .85, 0, -.3, -.2, 1, .8, 0];
  if (nom === 'cheek') return [.36, .98, .24, .45, 0, -.25, 1, 0, .9, 0];
  if (nom === 'gripT') return [.33, yT, .38, .9, 0, 0, -.1, 1, .8, 0];
  return POSES[nom] ?? POSES.rest;
}

/* ---------- main : paume, trois doigts à deux phalanges, un pouce ---------- */
const gPaume = bille(.074, 40, 30), gPh1 = caps(.0265, .045, 10, 20), gPh2 = caps(.0245, .036, 10, 20), gPo = caps(.026, .05, 10, 20);
function main(c, mat, ep = .009) {
  const G = new THREE.Group(), L = [], sous = [], doigts = [];
  const paume = pose(G, gPaume, mat, ep, 0, .03, 0); paume.scale.set(1, 1.08, .72); L.push(paume); sous.push(0);
  for (let i = 0; i < 3; i++) {
    const a = new THREE.Group(); a.position.set((i - 1) * .043, .085 - abs(i - 1) * .008, 0); a.rotation.z = -(i - 1) * .16; G.add(a);
    const m1 = pose(a, gPh1, mat, ep, 0, .028, 0), b = new THREE.Group(); b.position.y = .058; a.add(b);
    const m2 = pose(b, gPh2, mat, ep, 0, .022, 0); L.push(m1, m2); sous.push(i + 1, i + 1); doigts.push([a, b]);
  }
  const p = new THREE.Group(); p.position.set(-c * .06, .02, .02); p.rotation.z = c * .85; G.add(p);
  L.push(pose(p, gPo, mat, ep, 0, .032, 0)); sous.push(4); fusion(L, sous);
  const plie = (k, ind) => doigts.forEach(([a, b], i) => { const q = i === (c > 0 ? 0 : 2) && ind > 0 ? k * (1 - ind) : k;
    a.rotation.x = q * 1.45; b.rotation.x = q * 1.6; });
  return { G, plie, pouce: p, c };
}

/* ---------- corps ---------- */
const HANCHE = .58, EPAULE = 1.0, TETE = 1.36;
export function perso(d) {
  const root = new THREE.Group(), corps = new THREE.Group(), buste = new THREE.Group(); root.add(corps); corps.add(buste);
  root.scale.setScalar(d.e); buste.position.y = HANCHE;
  const haut = toon(d.haut), bas = toon(d.bas), peau = blanc(), manche = d.manche ? toon(d.manche) : haut;
  const gB = caps(.21, .3, 24, 64); gB.scale((d.large ?? 1), 1, .88 * (d.large ?? 1));
  const tronc = pose(buste, gB, haut, .013, 0, .21, 0);
  const T = tete({ cils: d.cils, bas: d.basB, sh: d.sh, db: d.db, plus: d.larme ? (x, a, b) => larme(P)(x, a, b) : undefined });
  const cou = new THREE.Group(); cou.position.y = 1.1 - HANCHE; buste.add(cou); T.G.position.y = TETE - 1.1; cou.add(T.G);
  const bras = [-1, 1].map(c => {
    const b1 = pose(corps, caps(d.brasR ?? .07, .28), manche, .013), nu = d.court ? peau : manche;
    const b2 = pose(corps, caps((d.brasR ?? .07) * .94, .24), nu, .013); if (!d.court) fusion([b1, b2]);
    const poignet = pose(corps, new THREE.CylinderGeometry(.079, .079, .055, 40, 1), toon(d.poignet ?? d.haut), .009);
    const m = main(c, peau); corps.add(m.G); return { c, b1, b2, poignet, m };
  });
  const jambes = [-1, 1].map(c => {
    const nu = d.short ? peau : bas;
    const j1 = pose(corps, caps(d.short ? .105 : .092, .3), bas, .013), j2 = pose(corps, caps(.082, .28), nu, .013); if (!d.short) fusion([j1, j2]);
    const pied = new THREE.Group(); corps.add(pied);
    const s = pose(pied, bille(.1, 48, 32), toon(d.chaussure ?? 0xffffff), .011, 0, .035, .05); s.scale.set(.92, .72, 1.45);
    const sem = pose(pied, new THREE.CylinderGeometry(.098, .1, .036, 48, 1), toon(d.semelle ?? 0xf3efe6), .008, 0, -.034, .05); sem.scale.z = 1.5;
    return { c, j1, j2, pied };
  });
  const bassin = pose(buste, bille(.2, 48, 32), bas, .013, 0, -.02, 0); bassin.scale.set((d.large ?? 1) * 1.0, .62, .9); fusion([bassin, jambes[0].j1, jambes[1].j1], [0, 1, 2]);
  const P = { d, root, corps, buste, tronc, cou, T, bras, jambes, e: d.e, HANCHE, EPAULE, TETE };
  d.costume?.(P); return P;
}

/* ---------- aides costume ---------- */
const anneau = (y, h, c, k = 1.012, o = {}) => { // bande qui épouse le buste (capsule r .21, demi-longueur .15)
  const pts = []; for (let i = 0; i <= 10; i++) { const q = y - h / 2 + h * i / 10, d = max(0, abs(q) - .15); pts.push(new THREE.Vector2(Math.sqrt(max(0, .0441 - d * d)) * k, q)); }
  const g = new THREE.LatheGeometry(pts, 64); g.scale(o.l ?? 1, 1, .88 * (o.l ?? 1)); return g; };
const col = (P, r, t, c, y = .335, w = .009) => { const m = pose(P.buste, new THREE.TorusGeometry(r, t, 18, 56), toon(c), w, 0, .21 + y - .06, 0); m.rotation.x = PI / 2; m.scale.set(1, .9, 1.2); return m; };
const bouton = (P, x, y, z, r, c) => { const m = pose(P.buste, new THREE.CylinderGeometry(r, r, .016, 28), toon(c, { k: 3 }), .006, x, y, z); m.rotation.x = PI / 2; return m; };
/* calotte de cheveux : sphère découpée, un peu plus grande que la tête */
const calotte = (k, bas, incl = 0) => { const g = new THREE.SphereGeometry(RAYON * k, 72, 48, 0, PI * 2, 0, bas); g.rotateX(incl); return g; };
const chev = c => toon(c, { k: 4, side: THREE.DoubleSide });
/* point de la tête : az (0 = devant, + à droite), h (hauteur en degrés) */
const surT = (az, h, k = 1) => { const a = az * PI / 180, b = h * PI / 180; return V(sin(a) * cos(b), sin(b), cos(a) * cos(b)).multiplyScalar(RAYON * k); };
const boucles = (P, L, r, mat, w = .011) => { const M = L.map(([a, h, k = 1, q = 1]) => { const p = surT(a, h, k); return pose(P.T.G, bille(r * q, 32, 24), mat, w, p.x, p.y, p.z); }); fusion(M); return M; };
const moustache = (P, c, l = 1, ep = 1) => { const m = chev(c), M = [-1, 1].map(s => { const pts = [V(.004 * s, 0, 0), V(.06 * s * l, .012, .0), V(.12 * s * l, -.012, -.02), V(.165 * s * l, .02, -.055)];
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, .03 * ep, 16), o = pose(P.T.G, g, m, .008, 0, -.125, RAYON * .985);
    const b = pose(P.T.G, bille(.03 * ep, 20, 16), m, .008, .165 * s * l, -.105, RAYON * .985 - .055); return [o, b]; }).flat(); fusion(M); };

/* gant : posé sur la main droite du héros (ou de Nana jeune sur la photo) */
export function gant(P, i = 1) {
  const b = P.bras[i], cuir = toon(0xffc21f, { k: 3 }); b.m.G.traverse(o => { if (o.isMesh && !o.material.isShaderMaterial) o.material = cuir; });
  b.m.G.scale.setScalar(1.16);
  const G = new THREE.Group(); b.m.G.add(G);
  const m = pose(G, new THREE.CylinderGeometry(.085, .068, .085, 40, 1), cuir, .009, 0, -.045, 0);
  const l = colle(G, new THREE.CylinderGeometry(.0865, .083, .02, 40, 1, true), toon(0xd9480f), m, 0, -.012 - .022, 0); l.position.y = -.02;
  const e = colle(b.m.G, etoile(.03, .012), toon(0xd9480f), b.m.G.children[0], 0, .035, -.053); e.rotation.y = PI;
}
export function etoile(r, ep) { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, q = i % 2 ? r * .45 : r; s[i ? 'lineTo' : 'moveTo'](cos(a) * q, sin(a) * q); } s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: ep, bevelEnabled: false }); }

const larme = P => (x, mx, my) => { const k = P.larme ?? 0; if (k < .02) return; x.save(); x.globalAlpha = min(1, k); x.fillStyle = '#8fd6ff'; x.strokeStyle = '#2a1470'; x.lineWidth = 6;
  for (const s of [-1, 1]) { const cx = 256 + s * 108, cy = 318 + ((P.tl ?? 0) * 46 + (s > 0 ? 20 : 0)) % 46; x.beginPath(); x.moveTo(cx, cy - 22); x.bezierCurveTo(cx + 18, cy + 2, cx + 13, cy + 18, cx, cy + 18); x.bezierCurveTo(cx - 13, cy + 18, cx - 18, cy + 2, cx, cy - 22); x.fill(); x.stroke(); } x.restore(); };

/* ---------- la distribution ---------- */
export const DEFS = {
  /* MILO : blouson tomate à bande crème, col montant */
  h: { e: .9, larme: 1, haut: 0xe8432a, bas: 0x2d3c70, poignet: 0xfff3dc, chaussure: 0xfffaf0, semelle: 0xe8432a, costume(P) {
    meches(P.T.G); const t = P.tronc;
    colle(P.buste, anneau(.03, .085, 0, 1.012), toon(0xfff3dc), t, 0, .21, 0); colle(P.buste, anneau(.03, .02, 0, 1.02), toon(0x2d3c70), t, 0, .21, 0);
    colle(P.buste, new RoundedBoxGeometry(.016, .43, .014, 3, .006), toon(0xf6d27a, { k: 3 }), t, 0, .2, .186);
    pose(P.buste, new RoundedBoxGeometry(.022, .045, .014, 3, .006), toon(0xf6d27a, { k: 3 }), .005, 0, .34, .196);
    col(P, .135, .045, 0xe8432a); pose(P.buste, anneau(-.19, .07, 0, 1.06), toon(0xb92f1c), .009, 0, .21, 0);
    for (const s of [-1, 1]) { const p = colle(P.buste, new RoundedBoxGeometry(.085, .014, .012, 3, .005), toon(0xb92f1c), t, s * .11, .09, .168); p.rotation.set(0, s * .55, s * .5); } } },
  /* NANA : gilet turquoise à gros boutons, jupe prune, casque bleu à bande, bouclettes argent, coudières */
  g: { e: .88, haut: 0x23958a, bas: 0x7b4a8e, poignet: 0xfff1d8, chaussure: 0xf28fb0, semelle: 0xffffff, cils: true, sh: 10, db: 14, costume(P) {
    const arg = chev(0xd3d0de), t = P.tronc;
    boucles(P, [[62, 6, 1.02], [80, -6, 1.03], [100, -16, 1.03], [124, -20, 1.03], [150, -22, 1.03], [180, -22, 1.03], [-62, 6, 1.02], [-80, -6, 1.03], [-100, -16, 1.03], [-124, -20, 1.03], [-150, -22, 1.03], [92, 8, 1.02], [-92, 8, 1.02], [120, 4, 1.02], [-120, 4, 1.02], [150, 2, 1.02], [-150, 2, 1.02], [180, 2, 1.02]], .088, arg);
    const C = pose(P.T.G, (() => { const g = new THREE.SphereGeometry(RAYON * 1.16, 80, 40, 0, PI * 2, 0, PI * .43); g.scale(1, .98, 1.04); return g; })(), toon(0x4aa8e8, { k: 3, side: THREE.DoubleSide }), .013, 0, .03, -.02); C.rotation.x = -.16;
    const b = pose(P.T.G, new THREE.TorusGeometry(RAYON * 1.135, .024, 16, 80), toon(0x2c6fb4, { k: 3 }), .009, 0, .13, -.02); b.rotation.x = PI / 2 - .16; b.scale.set(1, 1.04, 1);
    for (const x of [-.055, .055]) { const s = colle(P.T.G, new THREE.TorusGeometry(RAYON * 1.163, .012, 10, 60, PI * .86), toon(0xffffff), C, x, .03, -.02); s.rotation.set(0, PI / 2, 0); s.rotation.order = 'YXZ'; s.rotateZ(.1); s.scale.set(1.04, .98, 1); }
    for (const s of [-1, 1]) { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(.4 * s, .12, .1), V(.4 * s, -.1, .12), V(.27 * s, -.31, .14), V(0, -.415, .12)]), 30, .015, 10); pose(P.T.G, g, toon(0x2a4f86), .006); }
    pose(P.buste, anneau(-.02, .34, 0, 1.0), toon(0xfff1d8), 0, 0, .21, 0).visible = false;
    colle(P.buste, new RoundedBoxGeometry(.03, .42, .012, 3, .005), toon(0x177469), t, 0, .2, .186);
    for (const y of [.09, .2, .31]) bouton(P, .0, y, .2, .03, 0xfff1d8);
    for (const s of [-1, 1]) { const q = pose(P.buste, new THREE.SphereGeometry(.1, 30, 20), toon(0xfff1d8), .009, s * .08, .485, .1); q.scale.set(1, .32, .8); q.rotation.set(.7, 0, -s * .3); }
    const j = pose(P.buste, (() => { const pts = [[.19, .05], [.215, -.02], [.25, -.12], [.275, -.22], [.27, -.235]].map(p => new THREE.Vector2(...p)); return new THREE.LatheGeometry(pts, 60); })(), toon(0x7b4a8e, { side: THREE.DoubleSide }), .012, 0, 0, 0); P.jupe = j;
    for (const b of P.bras) { b.pad = pose(P.corps, bille(.085, 32, 24), toon(0xff8b3d, { k: 3 }), .009); b.pad.scale.set(1, 1, 1); } } },
  /* OLLIE : salopette bleu pétrole, tee-shirt rayé, coupe au bol châtain */
  o: { e: .66, haut: 0xffa53a, bas: 0x2f7590, poignet: 0xffffff, chaussure: 0xd94f70, semelle: 0xffffff, costume(P) {
    const t = P.tronc, bl = toon(0xffffff); for (const y of [.13, .05]) colle(P.buste, anneau(y, .034, 0, 1.008), bl, t, 0, .21, 0);
    const sal = pose(P.buste, anneau(-.13, .2, 0, 1.05), toon(0x2f7590), .012, 0, .21, 0);
    const bav = pose(P.buste, new RoundedBoxGeometry(.235, .2, .05, 5, .022), toon(0x2f7590), .011, 0, .25, .163); bav.rotation.x = -.05;
    const po = pose(P.buste, new RoundedBoxGeometry(.13, .085, .03, 5, .012), toon(0x3a8bab), .007, 0, .235, .185); po.rotation.x = -.05;
    for (const s of [-1, 1]) { pose(P.buste, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(.095 * s, .33, .18), V(.12 * s, .44, .13), V(.125 * s, .485, .02), V(.11 * s, .42, -.14), V(.09 * s, .2, -.19)]), 30, .023, 12), toon(0x2f7590), .009); bouton(P, .095 * s, .325, .197, .021, 0xffd23c); }
    const ch = chev(0x8a4b25), k = pose(P.T.G, calotte(1.075, PI * .43, -.22), ch, .013), a = pose(P.T.G, (() => { const g = new THREE.SphereGeometry(RAYON * 1.085, 64, 40, PI * .02, PI * .96, PI * .28, PI * .36); g.rotateY(PI); return g; })(), ch, .013), M = [k, a];
    for (const [az, w] of [[-50, .085], [-30, .09], [-10, .092], [10, .092], [30, .09], [50, .085], [70, .08], [-70, .08]]) { const p = surT(az, 37 - abs(az) * .16, 1.02), m = pose(P.T.G, bille(w, 32, 24), ch, .011, p.x, p.y, p.z); m.scale.set(.95, 1.05, .5); m.lookAt(P.T.G.localToWorld(p.clone().multiplyScalar(2)).sub(P.T.G.getWorldPosition(V()))); M.push(m); }
    fusion(M, M.map((_, i) => i < 2 ? 0 : i)); const ep = pose(P.T.G, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(.02, .41, -.05), V(.05, .5, -.06), V(.12, .52, -.05)]), 16, .02, 10), ch, .007); } },
  /* JUNE : ciré menthe à brandebourgs, carré noir, serre-tête orange, bottes blanches */
  j: { e: .92, larme: 1, haut: 0x7ed0bb, bas: 0x4b4f6b, poignet: 0x55b09a, chaussure: 0xffffff, semelle: 0xff8b3d, cils: true, costume(P) {
    const t = P.tronc; pose(P.buste, anneau(-.14, .2, 0, 1.1), toon(0x7ed0bb), .012, 0, .21, 0);
    colle(P.buste, new RoundedBoxGeometry(.018, .3, .012, 3, .005), toon(0x3f8f7c), t, 0, .3, .182);
    for (const y of [.2, .33]) { const b = pose(P.buste, caps(.017, .05, 8, 16), toon(0x8a5a2e, { k: 3 }), .006, 0, y, .21); b.rotation.z = PI / 2; for (const s of [-1, 1]) { const q = colle(P.buste, new RoundedBoxGeometry(.06, .012, .01, 2, .004), toon(0xfff3dc), t, s * .06, y, .188); q.rotation.y = s * .3; } }
    for (const s of [-1, 1]) { const p = pose(P.buste, new RoundedBoxGeometry(.1, .05, .025, 4, .01), toon(0x55b09a), .007, s * .115, .1, .195); p.rotation.y = s * .5; }
    const cap = pose(P.buste, new THREE.TorusGeometry(.15, .06, 18, 50), toon(0x7ed0bb), .011, 0, .46, -.05); cap.rotation.x = PI / 2 + .35; cap.scale.set(1.05, .95, 1);
    const ch = chev(0x231b3a), k = pose(P.T.G, calotte(1.08, PI * .42, -.3), ch, .013);
    const arr = pose(P.T.G, (() => { const g = new THREE.SphereGeometry(RAYON * 1.13, 72, 44, PI * -.06, PI * 1.12, PI * .2, PI * .52); g.rotateY(PI); return g; })(), ch, .013); const M = [k, arr];
    for (const s of [-1, 1]) { const p = pose(P.T.G, caps(.075, .24, 12, 28), ch, .011, s * .385, -.06, .09); p.scale.z = .8; p.rotation.z = s * .06; M.push(p); }
    const f = [-28, -9, 10, 29]; for (const a of f) { const p = surT(a, 44, 1.03), m = pose(P.T.G, bille(.09, 32, 24), ch, .01, p.x, p.y, p.z); m.scale.set(1, .8, .55); m.rotation.set(-.75, a * PI / 180, 0); M.push(m); } fusion(M, M.map((_, i) => i < 2 ? 0 : i));
    const st = pose(P.T.G, new THREE.TorusGeometry(RAYON * 1.1, .026, 14, 70, PI), toon(0xff8b3d, { k: 3 }), .009, 0, .0, -.02); st.rotation.x = -.18; } },
  /* BROCK : maillot orange numéro 1, bandeau bleu, brosse blonde, short */
  b: { e: 1.03, haut: 0xff9426, bas: 0x2456a8, poignet: 0x2456a8, manche: 0xf6eef2, court: true, short: true, large: 1.1, chaussure: 0x2456a8, semelle: 0xffffff, costume(P) {
    const t = P.tronc; for (const b of P.bras) { b.b1.material = blanc(); fusion([b.b1, b.b2]); }
    colle(P.buste, anneau(-.15, .03, 0, 1.012, { l: 1.1 }), toon(0xffffff), t, 0, .21, 0); col(P, .15, .025, 0xffffff, .33);
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.font = '800 230px Baloo'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 26; x.strokeStyle = '#2456a8'; x.lineJoin = 'round'; x.strokeText('1', 128, 138); x.fillStyle = '#fff'; x.fillText('1', 128, 138);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; const g = new THREE.CylinderGeometry(.236, .236, .2, 30, 1, true, -.45, .9); g.scale(1, 1, .88); colle(P.buste, g, new THREE.MeshToonMaterial({ map: tx, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -8 }), t, 0, .23, 0);
    const ch = chev(0xf4c95a), M = [pose(P.T.G, calotte(1.06, PI * .36, -.22), ch, .013)]; for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) M.push(pose(P.T.G, new RoundedBoxGeometry(.12, .17, .15, 5, .045), ch, .011, i * .098, .42 - abs(i) * .022, j * .12 + .03)); fusion(M);
    const bd = pose(P.T.G, new THREE.TorusGeometry(RAYON * .985, .04, 16, 72), toon(0x2456a8), .011, 0, .155, 0); bd.rotation.x = PI / 2 - .1; bd.scale.set(.955, .955, 1.1); }, sh: 14, db: 10 },
  /* MR WHITLOCK : gilet moutarde sur chemise bleu pâle, nœud papillon, couronne grise, petite moustache */
  w: { e: 1.02, haut: 0xb98a2f, bas: 0x5b4a44, manche: 0xbfdcf2, poignet: 0xffffff, chaussure: 0x5a3324, semelle: 0x3a2018, basB: 40, costume(P) {
    const t = P.tronc, pl = colle(P.buste, (() => { const s = new THREE.Shape(); s.moveTo(-.09, .15); s.lineTo(.09, .15); s.lineTo(0, -.12); s.closePath(); const g = new THREE.ShapeGeometry(s, 8); const p = g.attributes.position; return g; })(), toon(0xbfdcf2), t, 0, .3, .189);
    for (const y of [.07, .14]) bouton(P, 0, y, .196, .018, 0x4a2f1c);
    for (const s of [-1, 1]) { const n = pose(P.buste, new THREE.ConeGeometry(.05, .09, 30), toon(0x7d2348), .007, s * .05, .43, .2); n.rotation.z = s * PI / 2; n.scale.z = .5; const q = pose(P.buste, new RoundedBoxGeometry(.1, .05, .02, 4, .008), toon(0xffffff), .007, s * .075, .455, .15); q.rotation.set(-.4, s * .4, -s * .35); }
    pose(P.buste, bille(.026, 20, 16), toon(0x7d2348), .006, 0, .43, .215);
    pose(P.buste, new RoundedBoxGeometry(.08, .012, .014, 2, .005), toon(0x8f6820), .005, .1, .24, .182).rotation.y = .5; const cr = pose(P.buste, new THREE.CylinderGeometry(.011, .011, .07, 14), toon(0xffffff), .005, .1, .26, .182);
    const g = chev(0xa7a3b0); for (const s of [-1, 1]) boucles(P, [[s * 72, 14, 1.0, .8], [s * 84, 2, 1.02], [s * 100, 8, 1.03], [s * 104, -8, 1.02], [s * 122, 4, 1.03], [s * 128, -12, 1.02], [s * 146, 0, 1.03], [s * 160, -10, 1.02]], .078, g);
    moustache(P, 0xa7a3b0, .7, .8); } },
  /* SAL : veste de pizzaïolo bleu nuit, foulard blanc, calot en papier, grosse moustache noire */
  s: { e: 1.0, haut: 0x33477f, bas: 0xe9e4da, poignet: 0xffffff, large: 1.16, chaussure: 0x2b2b38, semelle: 0x15151c, basB: 46, sh: 12, db: 8, costume(P) {
    const t = P.tronc; for (const s of [-1, 1]) for (const y of [.12, .22, .32]) bouton(P, s * .07, y, .214, .018, 0xffd23c);
    colle(P.buste, new RoundedBoxGeometry(.014, .36, .01, 2, .004), toon(0x22305c), t, .115, .21, .197);
    const f = pose(P.buste, new THREE.TorusGeometry(.16, .042, 16, 50), toon(0xffffff), .01, 0, .47, 0); f.rotation.x = PI / 2; f.scale.set(1.02, .98, 1); for (const s of [-1, 1]) { const n = pose(P.buste, caps(.028, .07, 10, 20), toon(0xffffff), .007, s * .035, .4, .225); n.rotation.z = s * .35; } pose(P.buste, bille(.036, 24, 18), toon(0xffffff), .007, 0, .455, .215);
    const c = pose(P.T.G, (() => { const g = new RoundedBoxGeometry(.5, .19, .3, 6, .05); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) * (1 - (y + .1) * .5)); p.setZ(i, p.getZ(i) * (1 - (y + .1) * 1.6)); } g.computeVertexNormals(); return g; })(), toon(0xffffff), .012, .02, .41, .0); c.rotation.z = -.1;
    const l = colle(P.T.G, new RoundedBoxGeometry(.49, .03, .305, 4, .012), toon(0xe06a3a), c, .012, .345, 0); l.rotation.z = -.1;
    const n = chev(0x2b1c22); for (const s of [-1, 1]) boucles(P, [[s * 74, 26, 1.0, .8], [s * 84, 12, 1.01], [s * 92, -4, 1.0, .9], [s * 108, 16, 1.02], [s * 112, 0, 1.02], [s * 132, 10, 1.02], [s * 136, -6, 1.02], [s * 160, 4, 1.02]], .08, n); moustache(P, 0x2b1c22, 1.05, 1.25); } }
};
/* ---------- figurants : même générateur, tenues et coiffures tirées d'une graine ---------- */
const TONS = [0x5aa9a4, 0xd98a5b, 0x8f7cc4, 0x6f9b57, 0xd7a93c, 0xc9708c, 0x5b83c0, 0xa8674a], CHV = [0x3b2a24, 0x8c5630, 0xc99a4e, 0x2a2338, 0x9a9aa6, 0x6b3a2a];
export function coiffure(P, n, c) {
  const ch = chev(c);
  if (n === 0) { const M = [pose(P.T.G, calotte(1.08, PI * .44, -.3), ch, .013)]; for (const a of [-40, -14, 14, 40]) { const p = surT(a, 40, 1.02), m = pose(P.T.G, bille(.095, 26, 20), ch, .01, p.x, p.y, p.z); m.scale.set(1, .9, .6); M.push(m); } fusion(M); }
  if (n === 1) { const L = []; for (let a = 0; a < 360; a += 36) for (const h of [28, 58]) if (!(h < 40 && (a < 50 || a > 310))) L.push([a, h, 1.02]); L.push([0, 90, 1.02]); boucles(P, L, .13, ch, .011); }
  if (n === 2) { const M = [pose(P.T.G, calotte(1.08, PI * .43, -.34), ch, .013)]; fusion(M); pose(P.T.G, bille(.13, 32, 24), ch, .012, .0, .47, -.1); }
  if (n === 3) { const k = pose(P.T.G, calotte(1.07, PI * .4, -.34), ch, .013); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) pose(P.T.G, bille(.062 - i * .005, 22, 16), ch, .008, s * (.4 + i * .012), -.02 - i * .1, .02); }
  if (n === 4) { const c2 = pose(P.T.G, calotte(1.1, PI * .42, -.2), toon(c), .013), v = pose(P.T.G, (() => { const g = new THREE.CylinderGeometry(.24, .24, .03, 40); g.scale(1, 1, .75); return g; })(), toon(c), .011, 0, .16, .4); v.rotation.x = .15; }
}
export function figurant(s) {
  const f = k => { const v = sin(s * 91.7 + k * 47.3) * 43758.5; return v - Math.floor(v); };
  const P = perso({ e: .84 + f(1) * .18, haut: TONS[f(2) * 8 | 0], bas: [0x4a5578, 0x6a5a4c, 0x3f6b66][f(3) * 3 | 0], poignet: 0xfff3dc, chaussure: [0xffffff, 0x54423a, 0x3a4a78][f(4) * 3 | 0], cils: f(5) > .5,
    costume(P) { const t = P.tronc, k = f(6) * 3 | 0; if (k === 0) for (const y of [-.1, 0, .1]) colle(P.buste, anneau(y, .04, 0, 1.008), toon(0xfff3dc), t, 0, .21, 0); if (k === 1) for (const y of [.1, .2, .3]) bouton(P, 0, y, .194, .02, 0xfff3dc); if (k === 2) { const p = pose(P.buste, new RoundedBoxGeometry(.1, .1, .02, 4, .008), toon(0xfff3dc), .007, .09, .28, .18); p.rotation.y = .4; } col(P, .14, .035, k ? 0xfff3dc : 0x54607c); coiffure(P, f(7) * 5 | 0, CHV[f(8) * 6 | 0]); } });
  return P;
}
export { larme, pose, colle, surT, V, caps, bille, membre, entre, chev };
