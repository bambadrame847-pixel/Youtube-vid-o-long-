/* JEU DES PERSONNAGES : bras, jambes, marche, assise, regard, parole. Tout est fonction du temps t. */
import * as THREE from 'three';
import { poseBras } from './personnages.js';
import { EXPR } from '../../studio/visage.js';
import { clamp, lerp, ease, seg, ressort, vie, empile, membre, entre, pied, paupiere } from '../../studio/mouvement.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), { sin, cos, PI, abs, min, max, atan2, hypot, exp } = Math;
const graines = { h: 1, g: 2, o: 3, j: 4, b: 5, w: 6, s: 7, x1: 11, x2: 12, x3: 13, x4: 14, x5: 15 };
const m4 = new THREE.Matrix4(), X = V(0, 0, 0), Y = V(0, 0, 0), Z = V(0, 0, 0);

/* distance parcourue dans le plan : départ et arrêt doux, jamais plus de 1,35 m/s */
export function trajet(c, t) {
  const [x0, z0, a] = c.p; if (!c.to) return { x: x0, z: z0, a, s: 0, m: 0 };
  const dx = c.to[0] - x0, dz = c.to[1] - z0, D = hypot(dx, dz), v = min(1.35, D / max(.3, c.dur * .92)), u = t * v;
  const r = min(.22, D / 4), s = u < r * 2 ? u * u / (4 * r) : min(D, u - r), f = s > D - r ? D - r + r * (1 - exp(-(s - D + r) / r * 1.6)) / .798 : s, S = min(D, f);
  return { x: x0 + dx * S / D, z: z0 + dz * S / D, a, s: S, m: ease(t / .32) * (1 - seg(S, D - .32, D - .02)) };
}
const marche = [[.13, .2], [-.14, .4], [-.41, .6], [-.68, .8]];
const hautMarche = z => { let y = 0; for (const [b, h] of marche) y = lerp(y, h, seg(z, b + .1, b - .09)); return y; };

/* étape A : corps, bras, jambes. c = état du plan, t = temps absolu, tp = temps depuis le début du plan */
export function pose(P, id, c, t, tp, ctx) {
  const e = P.e, g = graines[id] ?? 20, q = trajet(c, tp), lie = !!c.lie, assis = c.sit > 0 && !lie, tr = c.tr ?? 0;
  const parle = ctx.voix(id, t), geste = ctx.geste(id, t);
  let yS = (c.h ?? 0); if (c.stairs) yS = lerp(hautMarche(q.z + .06), hautMarche(q.z - .1), .5);
  P.root.position.set(q.x, yS, q.z); P.root.rotation.set(0, q.a * PI / 180, 0);
  /* action du plan */
  let saut = 0, recul = 0, claque = 0; const A = c.act;
  if (A === 'jump') { const u = tp / .4; saut = u < 1 && u > 0 ? sin(PI * u) ** 2 * (assis ? .11 : .2) : 0; recul = -.16 * exp(-tp * 3) * seg(tp, 0, .16); }
  if (A === 'jerk') recul = .3 * seg(tp, 0, .2) * exp(-(max(0, tp - .1) ** 2) * 4);
  if (A === 'pull') recul = -.24 * seg(tp, 0, .22) * (.55 + .45 * exp(-tp * 1.6));
  if (A === 'shove') recul = .26 * seg(tp, .05, .25) * (.6 + .4 * exp(-tp));
  if (A === 'clap') claque = 1;
  const rit = c.f === 'rit' ? 1 : 0, tremble = tr * (sin(t * 41 + g) + .6 * sin(t * 57 + g * 2)), pas = q.m, ph = q.s / (.42 * e) * PI;
  const respire = sin(t * 1.9 + g * 1.7), bob = pas * sin(ph) ** 2 * .022 + rit * sin(t * 5.5 + g) ** 2 * .02;
  const K = P.corps; K.rotation.set(0, 0, 0); K.position.set(0, 0, 0);
  if (lie) { const inc = 15.5 * PI / 180, by = .2; K.rotation.x = -PI / 2 + inc; /* pivot à la hanche */ const s = sin(-PI / 2 + inc), k = cos(-PI / 2 + inc); K.position.set(0, by - P.HANCHE * k, -P.HANCHE * s); }
  else if (assis) K.position.y = (c.sit + .1 * e) / e - P.HANCHE + saut / e + .004 * respire * 0;
  else K.position.y = -.02 + bob + saut / e - .012 * tr;
  /* buste : respiration, poids, parole, action */
  const pen = lie ? 0 : recul + pas * .05 + geste * .05 + .012 * vie(t * .8, g) + (assis ? .03 : 0);
  P.buste.rotation.set(pen + rit * .05 * sin(t * 11), (ctx.lacet[id] ?? 0) * .25 + pas * .07 * sin(ph), .016 * vie(t * .7, g + 3) + tremble * .004 + pas * .025 * cos(ph));
  P.tronc.scale.set(1 + .008 * respire, 1 + .007 * respire, 1 + .012 * respire);
  P.buste.position.set(tremble * .0018, P.HANCHE + .003 * respire, 0);
  K.updateMatrix(); P.buste.updateMatrix(); P.root.updateMatrixWorld(true);
  /* bras */
  const yT = ((ctx.table ?? .75) - yS) / e - K.position.y + .058;
  P.bras.forEach((b, i) => {
    const s = b.c, ev = c.ev.a.map(k => ({ t0: k.t0 + (i ? .02 : .07), v: poseBras(k.v[i], yT, lie) }));
    const v = empile(ev, t, i ? 12.5 : 11, .7), nom = c.a[i];
    let [x, y, z, plie, ind, dx, dy, dz, fo, ro] = v;
    x += .008 * vie(t * .9, g + i * 4) + tremble * .0022; y += .009 * vie(t * .8, g + 9 + i * 3) + .004 * respire + tremble * .002; z += .008 * vie(t * .7, g + 5 + i);
    const libre = !['table', 'cheek', 'grip', 'carry', 'carry1', 'show2', 'mouth', 'behind', 'gripT', 'chest', 'head', 'lap', 'hip'].includes(nom);
    if (libre) { y += geste * .05; z += geste * .035 * sin(t * 5 + i); x += geste * .02; }
    if (nom === 'rest' && pas) { const w = sin(ph + (s > 0 ? 0 : PI)) * .17 * pas; z += w; y += w * w * 1.3; }
    if (nom === 'wave') { x += .07 * sin(t * 12); dx += .4 * sin(t * 12 - .5); }
    if (nom === 'write') { x += .02 * sin(t * 17); z += .012 * sin(t * 23); } if (nom === 'write_up') { x += .05 * sin(t * 13); y += .035 * sin(t * 8.3); }
    if (nom === 'spin') { x += .035 * cos(t * 9 + i * PI); z += .035 * sin(t * 9 + i * PI); }
    if (nom === 'clap' || claque) { const k = .5 + .5 * sin(t * 24 + g); x = .062 + .13 * k; }
    if (nom === 'finger' || nom === 'point') { y += geste * .04 * sin(t * 9); }
    if (nom === 'tug1') { x += .006 * sin(t * 47); y += .006 * sin(t * 53); }
    /* une main libre ne traverse pas la table */
    if (assis && ctx.bord && !nom.match(/lap|behind|sleeve|shoulder|grip$|show2/) ) y = lerp(y, max(y, yT), seg(z, .1, .25));
    const ep = V(s * .205 * (P.d.large ?? 1), P.EPAULE - P.HANCHE, 0).applyMatrix4(P.buste.matrix);
    const { coude, bout } = membre(ep, V(s * x, y, z), .28, V(s * .9, nom === 'behind' && lie ? .1 : -.55, -.35));
    entre(b.b1, ep, coude); entre(b.b2, coude, bout); const av = bout.clone().sub(coude).normalize();
    b.poignet.position.copy(bout).addScaledVector(av, -.035); b.poignet.quaternion.copy(b.b2.quaternion);
    if (b.pad) { b.pad.position.copy(coude); }
    /* main : +y le long des doigts, paume vers +z */
    Y.copy(av).multiplyScalar(1 - fo).addScaledVector(V(s * dx, dy, dz).normalize(), fo).normalize();
    X.set(1, 0, 0).addScaledVector(Y, -Y.x); if (X.lengthSq() < .16) X.lerp(V(0, s, 0), .8).addScaledVector(Y, -X.dot(Y)); X.normalize(); Z.crossVectors(X, Y);
    m4.makeBasis(X, Y, Z); b.m.G.quaternion.setFromRotationMatrix(m4); b.m.G.rotateY(-s * ro); b.m.G.position.copy(bout);
    b.m.plie(clamp(plie + .03 * vie(t, g + i), 0, 1), clamp(ind)); b.m.pouce.rotation.x = clamp(plie) * .5;
  });
  /* jambes */
  P.jambes.forEach((j, i) => {
    const s = j.c, h = V(s * .1, P.HANCHE - .03, 0); let a, an = 0, pole = V(s * .12, 0, 1), dehors = s * .16;
    if (lie) a = V(s * .125, .1, .0);
    else if (assis) { const sol = -yS / e * 0 - K.position.y + .055 , yy = max(sol, P.HANCHE - .36); a = V(s * .13, yy, .33 + (yy > sol + .02 ? .04 * sin(t * 2.6 + i * 2.4 + g) : 0)); an = yy > sol + .02 ? .25 : 0; }
    else if (c.to) { const p = pied(ph, i), k = pas, zp = lerp(s * .012, p.z, k); let y = .055 + p.y * k; if (c.stairs) y += (hautMarche(q.z - zp * e) - yS) / e; a = V(s * lerp(.115, .085, k), y - K.position.y, zp); an = p.angle * k; }
    else a = V(s * .115 + tremble * .002 * s, .055 - K.position.y + (A === 'jump' && saut ? saut / e * .6 : 0), s * .012);
    const { coude, bout } = membre(h, a, .262, pole); entre(j.j1, h, coude); entre(j.j2, coude, bout);
    j.pied.position.copy(bout); j.pied.rotation.set(lie ? -.25 : an, dehors, 0);
  });
  if (P.jupe) { P.jupe.scale.set(1, assis || lie ? .8 : 1, assis ? 1.18 : 1); P.jupe.rotation.x = assis ? -.42 : pas * .05 * sin(ph); P.jupe.position.z = assis ? .06 : 0; }
  P.larme = c.larme ? seg(tp, .1, .7) : 0; P.tl = t * .9; P.root.updateMatrixWorld(true);
}
/* étape B : tête, yeux, bouche. cible(l) renvoie un point du monde */
export function regard(P, id, c, t, tp, ctx, cible) {
  const g = graines[id] ?? 20, inv = P.corps.matrixWorld.clone().invert(), O = V(0, P.TETE, 0);
  const ang = l => { if (!l) return [0, 0, 0, 0]; const d = cible(l, id).clone().applyMatrix4(inv).sub(O), ya = atan2(d.x, d.z), pi = atan2(d.y, hypot(d.x, d.z)); const y = clamp(ya, -1.15, 1.15), p = clamp(pi, -.7, .6), k = l === 'cam' ? .8 : .74; return [y * k, p * k, clamp((ya - y * k) / .55, -1, 1), clamp((pi - p * k) / .5, -1, 1)]; };
  const r = empile(c.ev.l.map(k => ({ t0: k.t0 + .03, v: ang(k.v) })), t, 11.5, .8);
  /* le visage du sujet reste lisible : la tête ne se détourne jamais trop de la caméra, l'oeil fait le reste */
  if (ctx.cam && !c.lie) { const d = ctx.cam.clone().applyMatrix4(inv).sub(O), yc = atan2(d.x, d.z), q = r[0] - yc, M = .44; if (abs(yc) < 1.7 && abs(q) > M * .7) { const m = M * .7 + M * .3 * (1 - exp(-(abs(q) - M * .7) / (M * .3))), n = yc + Math.sign(q) * m; r[2] += clamp((r[0] - n) * 1.2, -.6, .6); r[0] = n; } }
  const parle = ctx.voix(id, t), geste = ctx.geste(id, t), tr = c.tr ?? 0, T = tr * sin(t * 43 + g) * .012;
  P.cou.rotation.set(-r[1] - geste * .07 * sin(t * 6.5 + g) + .02 * vie(t * .7, g + 1) + (c.f === 'rit' ? .06 * sin(t * 11 + 1) - .08 : 0), r[0] - P.buste.rotation.y + .03 * vie(t * .5, g + 2), .035 * vie(t * .6, g + 7) + geste * .05 * sin(t * 4.1) + T, 'YXZ');
  if (P.d.moue) P.cou.rotation.z += .04;
  const f = empile(c.ev.f.map(k => ({ t0: k.t0, v: EXPR[k.v] })), t, 17, .8); f[0] = max(.04, f[0]);
  const sac = Math.floor(t / 1.4 + g * .3), h = k => { const v = sin(k * 78.2 + g * 9) * 4375.5; return v - Math.floor(v) - .5; };
  P.T.dessine(f, clamp(r[2] + h(sac) * .14, -1, 1), clamp(r[3] + h(sac + 50) * .1, -1, 1), paupiere(t, g), parle);
  P.root.updateMatrixWorld(true);
}
export { graines };
