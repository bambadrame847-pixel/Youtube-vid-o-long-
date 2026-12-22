// Personnage 2D vectoriel. Le squelette est en 3D (donc tourne librement), mais tout est DESSINÉ en 2D encré.
import { V, Matrix4, Euler, clamp, lerp, smooth, INK, PI, sin, cos, part, P2, lisse, boudin, hull, trait, ik, rng } from './outils.js';
const D2R = PI / 180, SK = '#ffffff', SKS = '#d5d3e0';
/** le héros de la chaîne (fiche fournie) */
export const HEROS = { heros: true, haut: 'veste', col: '#c9202a', colS: '#8f141d', noir: '#31353f', noirS: '#1f222b', bas: '#363c48', basS: '#232833', lunettes: true };
const HR = .222;
const PROFIL = [ // h, demi-largeur, demi-profondeur
  [0, .160, .112], [.07, .168, .118], [.10, .188, .135], [.2, .184, .132], [.38, .172, .122], [.6, .178, .122], [.78, .187, .12], [.88, .172, .108], [.95, .135, .094], [1, .095, .082]];
const prof = h => { for (let i = 1; i < PROFIL.length; i++) if (h <= PROFIL[i][0]) { const a = PROFIL[i - 1], b = PROFIL[i], k = (h - a[0]) / (b[0] - a[0]); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; } return [.095, .082]; };
const TH = .425; // hauteur du torse
/* mains : +Y doigts, +Z paume, +X pouce */
const MAIN = {
  pouce: { f: [1.75, 1.75, 1.75], th: [.15, .062, .012] }, relax: { f: [.75, .85, .95], th: [.052, .066, .05] }, poing: { f: [1.75, 1.75, 1.75], th: [.028, .078, .078] }, ouvert: { f: [.05, 0, .05], th: [.108, .058, 0], sp: 1.55 }, joue: { f: [.15, .1, .15], th: [.07, .085, .01], sp: 1.05 },
  index: { f: [0, 1.85, 1.85], th: [.018, .075, .075] }, tient: { f: [1.15, 1.15, 1.15], th: [.048, .088, .085] }, clac1: { f: [.35, .85, 1.75], th: [.03, .128, .085] }, clac2: { f: [.1, 1.9, 1.75], th: [.07, .135, .02] }, plat: { f: [.1, .1, .1], th: [.085, .06, .0], sp: 1.1 },
};
const doigts = n => { const p = MAIN[n], r = [.036, 0, -.036].map((x, i) => { const c = p.f[i], L = i === 1 ? .088 : .08, sx = x * (p.sp || 1), m = [lerp(x, sx, .7), .08 + L * .55 * cos(c * .45), L * .75 * sin(c * .6)]; return [[x * .9, .066, 0], m, [sx * 1.25, m[1] + L * .55 * cos(c * 1.35), m[2] + L * .6 * sin(Math.min(c * 1.35, 2.4))]]; }); r.push([[.036, .018, .012], [.078, .046, p.th[2] * .5], p.th]); return r; };

export const NEUTRE = { oeil: 'n', ouv: 1, pau: 0, lx: 0, ly: 0, sour: 0, sour2: 0, inc: 0, cerne: 0, bouche: 'coin', bh: 1, sueur: 0, larme: 0, joue: 0, ride: 0, colS: null };

export class Perso {
  constructor(o = HEROS) { this.o = { haut: 'pull', col: '#5a8fe0', colS: '#3b68b0', bas: '#3d4470', basS: '#2a2f52', chau: '#ffffff', chauS: '#c9c9d8', cheveux: null, cc: '#4a2c1a', ccS: '#2e1a10', ech: 1, ...o }; }
  /** pl : {x,y,z,ry,rx,rz} ; p : pose ; retourne la boîte écran */
  dessine(x, cam, pl, p = {}) {
    const o = this.o, E = o.ech, M = new Matrix4().makeTranslation(pl.x || 0, pl.y || 0, pl.z || 0).multiply(new Matrix4().makeRotationFromEuler(new Euler(pl.rx || 0, pl.ry || 0, pl.rz || 0, 'YXZ'))).multiply(new Matrix4().makeScale(E, E, E));
    if (pl.piv) M.multiply(new Matrix4().makeTranslation(-pl.piv[0], -pl.piv[1], -pl.piv[2]));
    const W = v => v.clone().applyMatrix4(M), pj = v => cam.proj(W(v)), pr = (v, r) => { const q = pj(v); q.r = r * q.s * E; return q; };
    const hip = V(...(p.hip || [0, .785, 0])), TR = new Matrix4().makeRotationFromEuler(new Euler(p.pench || 0, p.vrille || 0, p.cote || 0, 'YXZ')), T = v => v.clone().applyMatrix4(TR).add(hip);
    const S0 = pj(T(V(0, TH * .6, 0))), s = S0.s * E, lw = this.lw = Math.max(1.3, s * .0088), li = lw * .8; // trait extérieur / intérieur
    const dirW = v => v.clone().transformDirection(M), cW = W(T(V(0, .25, 0))), toC = cam.p.clone().sub(cW).normalize();
    const L0 = [-.72, -.55]; // sens de la lumière à l'écran (l'ombre part à l'opposé)
    const of = r => [L0[0] * r, L0[1] * r];
    /* ===== jambes ===== */
    const jambe = k => {
      const l = k > 0 ? 'l' : 'r', f = p['f' + l] || [k * .112, 0, 0], tw = new Matrix4().makeRotationY((p.vrille || 0) * .8), h = V(k * .082, -.005, 0).applyMatrix4(tw).add(hip);
      const pit = p['p' + l] || 0, yaw = p['y' + l] ?? k * .5, FR = new Matrix4().makeRotationFromEuler(new Euler(pit, yaw, 0, 'YXZ')), FO = V(f[0], f[1], f[2]), F = v => v.clone().applyMatrix4(FR).add(FO);
      const an = F(V(0, .205, -.015)), g = ik(h, an, .295, .295, p['g' + l] ? V(...p['g' + l]) : V(k * .22, 0, 1)); const an2 = g.b, dl = an2.clone().sub(an); if (dl.length() > .001) FO.add(dl);
      const R = q => q < .5 ? lerp(.09, .078, q * 2) : q < .86 ? lerp(.078, .082, (q - .5) / .36) : lerp(.082, .06, (q - .86) / .14);
      const nue = o.bas2 === 'short' || o.haut === 'robe', rr = nue ? () => .047 : R, pts = [], N = 16; const A = h, B = g.m, C = g.b;
      for (let i = 0; i <= N; i++) { const q = i / N; const P = q < .5 ? A.clone().lerp(B, q * 2) : B.clone().lerp(C, q * 2 - 1); const kk = 1 - Math.abs(q - .5) / .14; if (kk > 0) { const m = A.clone().lerp(C, .5); P.lerp(m, .1 * kk * kk); } pts.push(pr(P, rr(q))); }
      const dep = (cam.proj(W(B)).z + cam.proj(W(C)).z) / 2;
      const draw = () => {
        this.pied(x, W, cam, F, k, s, lw, dirW, FR);
        if (nue) { part(x, boudin(pts), { fill: SK, shade: SKS, lw, off: of(.016 * s) }); if (o.bas2 === 'short') part(x, boudin(pts.slice(0, 8).map((q, i) => ({ ...q, r: q.r * lerp(1.75, 1.85, i / 7) }))), { fill: o.bas, shade: o.basS, lw, off: of(.025 * s) }); if (o.haut !== 'robe' || true) { const c = pts.slice(-3).map(q => ({ ...q, r: q.r * 1.1 })); part(x, boudin(c), { fill: '#fff', shade: SKS, lw: li, off: of(.012 * s) }); } return; }
        // bord-côte de cheville puis pantalon bouffant
        part(x, boudin([pts[N - 1], pts[N]].map(q => ({ ...q, r: .055 * s }))), { fill: o.basS, lw });
        const tp = pts.slice(0, N), path = boudin(tp), a = tp[4], b = tp[9], dx = b.x - a.x, dy = b.y - a.y, LL = Math.hypot(dx, dy) || 1, n = { x: -dy / LL, y: dx / LL };
        part(x, path, { fill: o.bas, shade: o.basS, lw, off: of(.034 * s), det: c => {
          // plis
          const kn = tp[8], ak = tp[N - 1];
          trait(c, [{ x: ak.x - .075 * s, y: ak.y - .07 * s }, { x: ak.x - .03 * s, y: ak.y - .02 * s }, { x: ak.x + .05 * s, y: ak.y - .035 * s }], li * .7, INK); trait(c, [{ x: kn.x - n.x * .075 * s, y: kn.y - n.y * .075 * s }, { x: kn.x - n.x * .03 * s, y: kn.y - n.y * .03 * s + .018 * s }], li * .7, INK); trait(c, [{ x: kn.x + n.x * .078 * s, y: kn.y + n.y * .078 * s + .02 * s }, { x: kn.x + n.x * .035 * s, y: kn.y + n.y * .035 * s + .028 * s }], li * .7, INK);
        } });
        if (o.heros) { // poche cargo sur le côté extérieur
          const ext = dirW(V(k, 0, 0).applyMatrix4(tw)), fc = ext.dot(toC), rgt = ext.dot(cam.r); if (fc > -.45) {
            const sg = Math.sign(n.x * rgt || 1), u0 = fc > .75 ? -.52 : lerp(1.0, .25, clamp(fc + .2)), u1 = fc > .75 ? .52 : 1.12, q = (i, u) => { const t = tp[i], v = u * sg * .083 * s; return { x: t.x + n.x * v, y: t.y + n.y * v }; }; const c1 = [q(5, u0), q(5, u1), q(9, u1), q(9, u0)];
            part(x, P2(c1), { fill: o.bas, shade: o.basS, lw: li, off: of(.012 * s) }); const m = i => ({ x: lerp(c1[0].x, c1[3].x, .3) + (i ? c1[1].x - c1[0].x : 0), y: lerp(c1[0].y, c1[3].y, .3) + (i ? c1[1].y - c1[0].y : 0) }); trait(x, [m(0), m(1)], li);
          }
        }
      };
      return { dep, draw };
    };
    /* ===== bras ===== */
    const bras = k => {
      const l = k > 0 ? 'l' : 'r', nom = p['main' + (k > 0 ? 'L' : 'R')] || 'relax', sh = T(V(k * .16, TH * .84, 0)), tg = V(...(p['h' + l] || [k * .235, .8, .05])), g = ik(sh, tg, .212, .195, p['e' + l] ? V(...p['e' + l]) : V(k * .8, -.5, -.65));
      const A = sh, B = g.m, C = g.b, N = 14, pts = [], court = o.haut === 'tee', R = q => court ? .046 : q < .15 ? lerp(.052, .064, q / .15) : q < .82 ? .066 : lerp(.066, .054, (q - .82) / .18);
      for (let i = 0; i <= N; i++) { const q = i / N, P = q < .5 ? A.clone().lerp(B, q * 2) : B.clone().lerp(C, q * 2 - 1), kk = 1 - Math.abs(q - .5) / .15; if (kk > 0) P.lerp(A.clone().lerp(C, .5), .09 * kk * kk); pts.push(pr(P, R(q))); }
      const dir = p['dir' + (k > 0 ? 'L' : 'R')] ? V(...p['dir' + (k > 0 ? 'L' : 'R')]).normalize() : C.clone().sub(B).normalize(); let pal = p['pau' + (k > 0 ? 'L' : 'R')] ? V(...p['pau' + (k > 0 ? 'L' : 'R')]) : V(-k, 0, .3); pal.addScaledVector(dir, -pal.dot(dir)).normalize();
      const px = dir.clone().cross(pal).multiplyScalar(k > 0 ? -1 : 1), HM = (a, b, c) => C.clone().addScaledVector(dir, .018 + b * .9).addScaledVector(px, a * .9).addScaledVector(pal, c * .9);
      const zE = cam.proj(W(B)).z, zC = cam.proj(W(HM(0, .06, 0))).z, zT = cam.proj(cW).z;
      const main = () => {
        const f = doigts(nom).map(F => { const q = []; for (let i = 0; i <= 6; i++) { const t = i / 6, w = [(1 - t) * (1 - t), 2 * t * (1 - t), t * t]; q.push(pr(HM(...[0, 1, 2].map(j => F[0][j] * w[0] + F[1][j] * w[1] + F[2][j] * w[2])), lerp(.0215, .019, t))); } return { path: boudin(q), z: (q[3].z + q[6].z) / 2 }; });
        const pm = { path: boudin([pr(HM(0, -.012, 0), .034), pr(HM(0, .036, 0), .052), pr(HM(0, .06, 0), .049)]), z: cam.proj(W(HM(0, .04, 0))).z, paume: 1 }; const all = [...f, pm].sort((a, b) => b.z - a.z);
        x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = lw * 2; for (const q of all) x.stroke(q.path); for (const q of all) part(x, q.path, { fill: SK, shade: SKS, lw: li * .55, off: of(q.paume ? .013 * s : .007 * s) });
        if (p['objet' + (k > 0 ? 'L' : 'R')]) p['objet' + (k > 0 ? 'L' : 'R')](x, pj(HM(0, .085, .035)), s, dir, cam);
      };
      const manchette = () => { if (court) return; const c = [pts[N - 1], pr(C.clone().addScaledVector(C.clone().sub(B).normalize(), .012), .047)].map(q => ({ ...q, r: .046 * s })); part(x, boudin(c), { fill: o.noir || o.colS, shade: o.noirS || o.colS, lw, off: of(.014 * s), det: d => { const a = c[0], b = c[1], ax = b.x - a.x, ay = b.y - a.y, LL = Math.hypot(ax, ay) || 1; if (LL > .02 * s) for (const u of [-.6, -.2, .2, .6]) trait(d, [{ x: a.x - ay / LL * u * a.r - ax * .5, y: a.y + ax / LL * u * a.r - ay * .5 }, { x: b.x - ay / LL * u * a.r + ax * .5, y: b.y + ax / LL * u * a.r + ay * .5 }], li * .4, 'rgba(10,8,20,.6)'); } }); };
      const manche = () => {
        if (court) { part(x, boudin(pts), { fill: SK, shade: SKS, lw, off: of(.016 * s) }); part(x, boudin(pts.slice(0, 6).map(q => ({ ...q, r: .068 * s }))), { fill: o.col, shade: o.colS, lw, off: of(.022 * s) }); return; }
        const tp = pts.slice(0, N), e = tp[7], a = tp[3], b = tp[11], pli = (() => { const mx = (a.x + b.x) / 2 - e.x, my = (a.y + b.y) / 2 - e.y, q = Math.hypot(mx, my); return { x: mx, y: my, q }; })();
        part(x, boudin(tp), { fill: o.col, shade: o.colS, lw, off: of(.028 * s), det: c => {
          if (pli.q > .012 * s) { const ux = pli.x / pli.q, uy = pli.y / pli.q, I = { x: e.x + ux * .062 * s, y: e.y + uy * .062 * s }; for (const [w, l2, d0] of [[-.35, .058, -.006], [.45, .046, .02]]) { const vx = -ux * cos(w) + uy * sin(w), vy = -uy * cos(w) - ux * sin(w), sx = I.x - uy * d0 * s, sy = I.y + ux * d0 * s; trait(c, [{ x: sx, y: sy }, { x: sx + vx * l2 * s * .5 - uy * .009 * s, y: sy + vy * l2 * s * .5 + ux * .009 * s }, { x: sx + vx * l2 * s, y: sy + vy * l2 * s }], li * .6, w > 0 ? o.colS : INK); } }
          if (o.heros) { const j = (u, h) => pj(T(V(k * u, TH * h, 0))), q = [j(.04, .97), j(.115, .875), j(.17, .79), j(.235, .765), j(.265, .92), j(.265, 1.3), j(.04, 1.3)], leve = B.clone().sub(A).normalize().y > .1; part(c, leve ? boudin(tp.slice(0, 3).map(q => ({ ...q, r: q.r * 1.12 }))) : P2(q), { fill: o.noir, shade: o.noirS, lw: li * .6, off: of(.012 * s) }); }
          const w = tp[N - 1]; trait(c, [{ x: w.x - .06 * s, y: w.y - .03 * s }, { x: w.x - .02 * s, y: w.y - .012 * s }, { x: w.x + .012 * s, y: w.y - .03 * s }], li * .55, o.colS);
        } });
        if (o.heros) { const ext = dirW(V(k, 0, 0).applyMatrix4(TR)), fc = ext.dot(toC); if (fc > -.3) { const u = tp[4], v = tp[6], dx = v.x - u.x, dy = v.y - u.y, LL = Math.hypot(dx, dy); if (LL > .02 * s) { const nx = -dy / LL, ny = dx / LL, sg = Math.sign(nx * ext.dot(cam.r) || 1), g0 = fc > .7 ? -.5 : .15, g1 = fc > .7 ? .5 : .92, q = (P, w) => ({ x: P.x + nx * sg * w * .064 * s, y: P.y + ny * sg * w * .064 * s }), r = [q(u, g0), q(u, g1), q(v, g1), q(v, g0)]; x.save(); x.clip(boudin(tp)); trait(x, [...r, r[0]], li * .6, INK, false); trait(x, [{ x: lerp(r[0].x, r[3].x, .33), y: lerp(r[0].y, r[3].y, .33) }, { x: lerp(r[1].x, r[2].x, .33), y: lerp(r[1].y, r[2].y, .33) }], li * .5); x.restore(); } } }
      };
      const poche = nom === 'poche'; const draw = () => { if (poche) { manchette(); manche(); return; } if (zC > zE + .03) { main(); manchette(); manche(); } else { manche(); manchette(); main(); } };
      return { devant: p['av' + l] ?? ((zE + zC) / 2 < zT + .055), draw, tete: p['tete' + l] };
    };
    /* ===== torse ===== */
    const ax = V(1, 0, 0).applyMatrix4(TR), az = V(0, 0, 1).applyMatrix4(TR), dx = dirW(ax).dot(toC), dz = dirW(az).dot(toC), psi = Math.atan2(dx, dz);
    const sf = (h, th, g = 1) => { const [a, b] = prof(h); return pj(T(V(a * g * sin(th), h * TH, b * g * cos(th)))); };
    const bord = (h, g = 1) => [sf(h, psi - PI / 2, g), sf(h, psi + PI / 2, g)];
    const torse = () => {
      const hs = [.07, .1, .15, .28, .42, .58, .72, .8, .87, .93, .985], G = [], D = []; for (const h of hs) { const [a, b] = bord(h); G.push(a); D.push(b); } const path = lisse([...G, ...D.reverse()]);
      const vis = th => cos(th - psi) > 0, of2 = of(.034 * s);
      if (o.haut === 'robe') { const c = []; for (const [h, g] of [[.12, .98], [-.2, 1.25], [-.62, 1.62]]) c.push(bord(Math.max(0, h), g).map((q, i) => { const w = T(V(0, h * TH, 0)), pp = pj(w), e = prof(0)[0] * g * s; return { x: pp.x + (i ? e : -e), y: pp.y }; })); part(x, lisse([c[0][0], c[1][0], c[2][0], { x: (c[2][0].x + c[2][1].x) / 2, y: c[2][0].y + .035 * s }, c[2][1], c[1][1], c[0][1]]), { fill: o.bas, shade: o.basS, lw, off: of(.04 * s), det: d => { for (const u of [.25, .5, .75]) trait(d, [{ x: lerp(c[1][0].x, c[1][1].x, u), y: c[1][0].y - .02 * s }, { x: lerp(c[2][0].x, c[2][1].x, u), y: c[2][0].y + .03 * s }], li * .6, o.basS); } }); }
      // capuche derrière
      if (o.haut === 'capuche') { const q = pr(T(V(0, TH * .93, -.075)), .135); part(x, boudin([q]), { fill: o.col, shade: o.colS, lw, off: of(.03 * s) }); }
      // bande du bas
      if (o.haut !== 'tee' && o.haut !== 'robe' && o.haut !== 'chemise') { const b = []; for (let i = 0; i <= 12; i++) b.push(sf(-.005, psi - PI / 2 + PI * i / 12)); for (let i = 12; i >= 0; i--) b.push(sf(.1, psi - PI / 2 + PI * i / 12)); part(x, P2(b), { fill: o.noir || o.col, shade: o.noirS || o.colS, lw, off: of(.02 * s), det: c => { if (o.heros && dz > -.3) { const w = 24 * D2R, q = [sf(-.02, -w), sf(-.02, 0), sf(-.02, w), sf(.12, w), sf(.12, -w)]; c.fillStyle = o.col; c.fill(P2(q)); } for (let i = -8; i <= 8; i++) { const th = i * 20 * D2R + psi; trait(c, [sf(0, th), sf(.09, th)], li * .4, 'rgba(10,8,20,.4)'); } } }); }
      part(x, path, { fill: o.col, shade: o.colS, lw, off: of2, det: c => {
        if (o.heros) { // empiècements noirs
          for (const k of [-1, 1]) for (const ar of [0, 1]) { const th = a => (ar ? PI - a : a) * k; if (!vis(th(70 * D2R)) && !vis(th(35 * D2R))) continue; const q = [sf(.99, th(30 * D2R)), sf(.885, th(44 * D2R), 1.0), sf(.775, th(66 * D2R)), sf(.76, th(90 * D2R)), sf(.88, th(90 * D2R), 1.12), sf(1, th(90 * D2R), 1.2)]; part(c, P2(q), { fill: o.noir, shade: o.noirS, lw: li * .55, off: of(.016 * s) }); }
          // poches inclinées
          for (const k of [-1, 1]) if (vis(k * 38 * D2R) && dz > .05) { const a = sf(.17, k * 47 * D2R), b = sf(.36, k * 33 * D2R), a2 = sf(.17, k * 55 * D2R), b2 = sf(.36, k * 40 * D2R); trait(c, [a, b, b2, a2], li * .6, INK, false); }
          // dos : couture
          if (dz < -.1) { trait(c, [sf(.78, PI - .9), sf(.745, PI), sf(.78, PI + .9)], li * .6); }
        }
        if (o.bande && dz > -.2) { const q = []; for (let i = -4; i <= 4; i++) q.push(sf(.62, psi + i * PI / 8)); for (let i = 4; i >= -4; i--) q.push(sf(.42, psi + i * PI / 8)); c.fillStyle = o.bande; c.fill(P2(q)); trait(c, q.slice(0, 9), li * .5); trait(c, q.slice(9), li * .5); }
        if (o.haut === 'capuche' && dz > .1) { const a = sf(.12, -32 * D2R), b = sf(.12, 32 * D2R), a2 = sf(.4, -20 * D2R), b2 = sf(.4, 20 * D2R); trait(c, [a, a2, b2, b], li * .7, INK, false); }
        if (o.haut === 'chemise' && dz > .1) { const q = [sf(.98, 0), sf(.9, 6 * D2R), sf(.35, 7 * D2R), sf(.28, 0), sf(.35, -7 * D2R), sf(.9, -6 * D2R)]; part(c, P2(q), { fill: o.cravate, lw: li * .7 }); }
        // plis du bas du blouson
        const [g, d] = bord(.14); for (const [u, l3] of [[.12, .07], [.3, .05], [.72, .055], [.9, .075]]) { const px2 = lerp(g.x, d.x, u), py = lerp(g.y, d.y, u); trait(c, [{ x: px2, y: py + .012 * s }, { x: px2 + (.5 - u) * .035 * s, y: py - l3 * s * .6 }, { x: px2 + (.5 - u) * .1 * s, y: py - l3 * s }], li * .55, o.colS); }
      } });
      if (o.heros && dz > -.02) { // fermeture éclair
        const z = []; for (let i = 0; i <= 10; i++) z.push(sf(lerp(0, .95, i / 10), 0, 1.01)); trait(x, z, .021 * s, INK); trait(x, z, .0125 * s, '#f1eff4'); const c = z[10], e = z[9]; part(x, boudin([{ ...c, r: .009 * s }, { x: lerp(c.x, e.x, .9), y: lerp(c.y, e.y, .9), r: .0105 * s }]), { fill: '#c9c8d2', lw: li * .5 });
      }
      if (o.haut === 'capuche' && dz > .1) for (const k of [-1, 1]) trait(x, [sf(.96, k * .42, 1.06), sf(.84, k * .4, 1.12), sf(.72, k * .36, 1.08)], .011 * s, o.cordon || '#fff');
    };
    const col = () => { // col montant
      const e = (up, th) => pj(T(V((up ? .122 : .1) * sin(th), TH * (up ? 1.0 : .95) + (up ? .075 : 0), (up ? .108 : .086) * cos(th) + (up ? .008 : 0))));
      const cou = [pr(T(V(0, TH * 1.08, 0)), .045), pr(T(V(0, TH * 1.2, .01)), .05)];
      if (o.haut === 'veste') {
        const inn = []; for (let i = 0; i < 20; i++) inn.push(e(1, i / 20 * PI * 2)); part(x, P2(inn), { fill: o.noirS, lw }); part(x, boudin(cou), { fill: '#e9e7ef', shade: '#b9b6c8', lw: li * .7, off: of(.03 * s) });
        const a = psi - PI / 2, b = psi + PI / 2, mur = (t0, t1, o0, o1) => { const q = []; for (let i = 0; i <= 10; i++) q.push(e(0, lerp(t0, t1, i / 10))); for (let i = 10; i >= 0; i--) q.push(e(1, lerp(t0 + o0, t1 + o1, i / 10))); part(x, P2(q), { fill: o.col, shade: o.colS, lw, off: of(.022 * s) }); };
        const w0 = 4 * D2R, w1 = 19 * D2R; if (a < -w0 && b > w0) { mur(a, -w0, 0, -w1); mur(w0, b, w1, 0); if (dz > 0) for (const k of [-1, 1]) trait(x, [e(0, k * w0), e(1, k * (w0 + w1))], .011 * s, '#f1eff4'); } else mur(a, b, 0, 0);
      } else { part(x, boudin(cou), { fill: '#f1f0f6', shade: '#c4c1d2', lw: li, off: of(.03 * s) }); const q = []; for (let i = 0; i <= 10; i++) q.push(pj(T(V(.098 * sin(psi - PI / 2 + i / 10 * PI), TH * .965, .086 * cos(psi - PI / 2 + i / 10 * PI))))); if (o.haut === 'chemise') { for (const k of [-1, 1]) if (dz > 0) part(x, P2([e(1, k * .3), e(0, k * .15), pj(T(V(k * .085, TH * .86, .115))), e(1, k * 1.2)]), { fill: '#fff', shade: SKS, lw: li, off: of(.01 * s) }); } else { trait(x, q, .034 * s, INK); trait(x, q, .034 * s - li * 1.6, o.col3 || o.colS); } }
    };
    /* ===== tête ===== */
    const HM = new Matrix4().makeRotationFromEuler(new Euler((p.tang || 0) + (p.pench || 0) * .35, (p.lacet || 0) + (p.vrille || 0) * .6, (p.roul || 0) + (p.cote || 0) * .5, 'YXZ'));
    const hc = T(V(0, TH, 0)).add(V(0, .056 + HR * .92 * (1 - (p.ecr || 0)), .012).applyMatrix4(new Matrix4().makeRotationFromEuler(new Euler((p.pench || 0) * .5 + (p.tang || 0) * .25, 0, (p.cote || 0) * .7 + (p.roul || 0) * .35)))); this.tetePos = W(hc);
    const tete = () => this.tete(x, { pj: v => pj(v.clone().multiplyScalar(HR).applyMatrix4(HM).add(hc)), dir: v => dirW(v.clone().applyMatrix4(HM)), toC: cam.p.clone().sub(W(hc)).normalize(), cam, c: pj(hc), s, lw, li, of, ecr: p.ecr || 0 }, { ...NEUTRE, ...p.face }, p);
    /* ===== ordre des calques ===== */
    if (p.seulBras) { bras(1).draw(); bras(-1).draw(); return; }
    const J = [jambe(1), jambe(-1)].sort((a, b) => b.dep - a.dep), Bs = [bras(1), bras(-1)]; if (this.cacheJambes || p.sansJambes) J.length = 0;
    if (o.sac) o.sac(x);
    const dosV = dz < -.15; if (dosV) { this.avantTete = 0; }
    Bs.filter(b => !b.devant).forEach(b => b.draw()); J.forEach(j => j.draw());
    if (J.length && !(o.haut === 'robe')) { const q = [pr(V(.05, .03, 0).add(hip), .088), pr(V(-.05, .03, 0).add(hip), .088)]; x.fillStyle = o.bas; x.fill(boudin(q)); if (dz > .1) trait(x, [pj(hip.clone().add(V(0, .02, .085))), pj(hip.clone().add(V(0, -.045, .08)))], li * .6); }
    if (dosV) { col(); torse(); } else { torse(); col(); }
    if (p.avantTete) p.avantTete(x); const Bd = Bs.filter(b => b.devant); Bd.filter(b => b.tete === 0).forEach(b => b.draw()); tete(); Bd.filter(b => b.tete !== 0).forEach(b => b.draw());
  }
  pied(x, W, cam, F, k, s, lw, dirW, FR) {
    const o = this.o, P = (a, b, c) => cam.proj(W(F(V(a, b, c)))), li = lw * .75, c1 = o.heros ? '#c9202a' : o.chau, c1S = o.heros ? '#8f141d' : o.chauS, bl = '#ffffff', blS = '#cfcedb';
    const sem = (y, g) => { const q = []; for (let i = 0; i < 26; i++) { const t = i / 26 * PI * 2, cz = cos(t), w = cz > 0 ? .052 : .045; q.push(P(sin(t) * w * g, y, (cz > 0 ? .115 + cz * .062 * g : -.045 + cz * .05 * g))); } return q; };
    const an = (y, z, r) => { const q = []; for (let i = 0; i < 14; i++) { const t = i / 14 * PI * 2; q.push(P(sin(t) * r, y, z + cos(t) * r * 1.12)); } return q; };
    const semelle = P2(hull([...sem(0, 1.04), ...sem(.03, 1.05)])), bas = P2(hull([...sem(.03, .97), ...sem(.055, .93), ...sem(.075, .62)])), tige = P2(hull([...an(.05, -.045, .046), ...an(.2, -.022, .05)])), cou = P2(hull([...an(.07, .04, .036), ...an(.13, .015, .034), ...an(.19, -.012, .036), ...an(.06, -.02, .04)]));
    x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = lw * 2; for (const p of [semelle, bas, cou, tige]) x.stroke(p);
    part(x, tige, { fill: c1, shade: c1S, off: [-.018 * s, -.01 * s] }); part(x, cou, { fill: c1, shade: c1S, off: [-.018 * s, -.01 * s] }); part(x, bas, { fill: c1, shade: c1S, off: [-.014 * s, -.012 * s] });
    const toC = cam.p.clone().sub(W(F(V(0, .1, .03)))).normalize(), face = (a, b, c) => dirW(V(a, b, c).applyMatrix4(FR)).dot(toC);
    if (o.heros) for (const q of [-1, 1]) if (face(q, .15, 0) > .12) part(x, P2([P(q * .05, .045, .082), P(q * .044, .085, .062), P(q * .042, .13, .022), P(q * .049, .14, -.02), P(q * .05, .075, -.055), P(q * .051, .045, -.03)]), { fill: bl, shade: blS, lw: li * .55, off: [-.012 * s, -.012 * s] });
    if (face(0, .75, .66) > .05) { // embout, languette, lacets
      const b = []; for (let i = 0; i < 16; i++) { const t = i / 16 * PI * 2; b.push(P(sin(t) * .034, .078 - .012 * Math.max(0, cos(t)), .118 + cos(t) * .036)); } if (o.heros) part(x, P2(b), { fill: bl, shade: blS, lw: li * .5, off: [-.01 * s, -.008 * s] });
      const l = u => [lerp(.088, .205, u), lerp(.082, .018, u)], [y1, z1] = l(1), [y0, z0] = l(0); part(x, P2([P(-.024, y0, z0), P(.024, y0, z0), P(.031, y1, z1), P(-.031, y1, z1)]), { fill: bl, shade: blS, lw: li * .5, off: [-.012 * s, 0] });
      if (s > 150) for (let i = 0; i < 5; i++) { const [y, z] = l(i / 5.6 + .04), [y2, z2] = l(i / 5.6 + .16); const a = P(-.03, y, z + .006), b2 = P(.03, y2, z2 + .006), c = P(.03, y, z + .006), d = P(-.03, y2, z2 + .006); for (const [m, n] of [[a, b2], [c, d]]) { trait(x, [m, n], .0105 * s, INK); trait(x, [m, n], .0065 * s, '#f4f3f8'); } }
    }
    part(x, semelle, { fill: bl, shade: blS, lw: li * .6, off: [-.01 * s, -.012 * s] });
    if (face(0, -1, 0) > .12) { // dessous de semelle : gomme sombre et crans
      const g = P2(sem(0, .8)); part(x, g, { fill: '#5a5c6b', shade: '#43444f', lw: li * .5, off: [-.008 * s, -.008 * s], det: d => { for (let i = -3; i <= 5; i++) { const z = .01 + i * .03; trait(d, [P(-.05, 0, z - .012), P(0, 0, z + .008), P(.05, 0, z - .012)], .008 * s, '#33343e'); } } });
    }
  }
  tete(x, c, f, p) {
    const o = this.o, { pj, dir, toC, s, lw, li, of } = c, R = HR * c.c.s * o.ech, C = c.c; x.save();
    if (c.ecr) { x.translate(C.x, C.y); x.scale(1 + c.ecr * .5, 1 - c.ecr); x.translate(-C.x, -C.y); }
    const sph = (a, b, g = 1) => { const r2 = a * a + b * b, z = Math.sqrt(Math.max(0, 1 - r2)), v = V(a, b, z); if (r2 > 1) v.normalize(); return pj(v.multiplyScalar(g)); };
    const vers = (a, b, z) => dir(V(a, b, z).normalize()).dot(toC); // >0 : face caméra
    const fz = vers(0, 0, 1), fx = vers(1, 0, 0), psi = Math.atan2(fx, fz);
    /* cheveux arrière */
    const az = (th, el, g = 1) => pj(V(sin(th) * cos(el) * g, sin(el) * g, cos(th) * cos(el) * g)); const H = o.cheveux, arc = (a0, a1, g, n, fn) => { const q = []; for (let i = 0; i <= n; i++) { const t = lerp(a0, a1, i / n), r = R * g * (fn ? fn(i, i / n) : 1); q.push({ x: C.x + cos(t) * r, y: C.y + sin(t) * r }); } return q; };
    const poil = (path, off = .05) => part(x, path, { fill: o.cc, shade: o.ccS, lw, off: [-off * R, -off * R] });
    if (H === 'long') { const b = pj(V(0, -1.55, -.45)), w = R * 1.12; poil(lisse([{ x: C.x - w, y: C.y - R * .2 }, { x: C.x - w * 1.02, y: b.y - R * .4 }, { x: b.x - w * .8, y: b.y }, { x: b.x, y: b.y + R * .1 }, { x: b.x + w * .8, y: b.y }, { x: C.x + w * 1.02, y: b.y - R * .4 }, { x: C.x + w, y: C.y - R * .2 }, { x: C.x, y: C.y - R * 1.1 }])); }
    if (H === 'chignon') { const b = pj(V(0, 1.12, -.35)); poil(boudin([{ ...b, r: R * .36 }])); }
    if (H === 'queue') { const b = pj(V(0, .25, -1.15)), e = pj(V(0, -.7, -1.5)); poil(boudin([{ ...b, r: R * .22 }, { x: (b.x + e.x) / 2, y: (b.y + e.y) / 2, r: R * .3 }, { ...e, r: R * .12 }])); }
    if (H === 'carre') poil(lisse([...arc(PI * 1.0, PI * 2, 1.12, 10), { x: C.x + R * 1.13, y: C.y + R * .55 }, { x: C.x + R * .75, y: C.y + R * .98 }, { x: C.x - R * .75, y: C.y + R * .98 }, { x: C.x - R * 1.13, y: C.y + R * .55 }]));
    /* crâne */
    const crane = new Path2D(); crane.arc(C.x, C.y, R, 0, PI * 2); part(x, crane, { fill: SK, shade: '#d9d7e4', lw, off: [-.055 * R, -.06 * R] });
    { const g = x.createRadialGradient(C.x - R * .3, C.y - R * .35, R * .2, C.x, C.y, R * 1.05); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.72, 'rgba(120,110,170,0)'); g.addColorStop(1, 'rgba(120,110,170,.16)'); x.fillStyle = g; x.fill(crane); }
    const gl = o.lunettes, pl = (a, b) => pj(V(a, b, .985 - .2 * a * a)); // plan des verres
    const m = gl ? pl : sph, ex = gl ? .445 : .4, ey = gl ? -.17 : -.1, voit = k => vers(k * ex, ey, .82) > (gl ? .13 : .2);
    const el = (map, cx, cy, rx, ry, n = 22, a0 = 0, a1 = PI * 2) => { const q = []; for (let i = 0; i <= n; i++) { const t = lerp(a0, a1, i / n); q.push(map(cx + cos(t) * rx, cy + sin(t) * ry)); } return q; };
    x.save(); if (!gl) x.clip(crane);
    if (f.joue) for (const k of [-1, 1]) if (vers(k * .62, -.42, .66) > .1) { x.fillStyle = `rgba(255,90,120,${.3 * f.joue})`; x.fill(P2(el(sph, k * .6, -.5, .15, .085))); }
    for (const k of [-1, 1]) if (voit(k)) {
      const cx = k * ex, cy = ey;
      if (gl) { const q = [], w = .325, h = .222, r = .1; for (const [a, b, t0] of [[w - r, h - r, 0], [-w + r, h - r, 1], [-w + r, -h + r, 2], [w - r, -h + r, 3]]) for (let i = 0; i <= 4; i++) { const t = (t0 + i / 4) * PI / 2; q.push(pl(cx + a + cos(t) * r, cy - .02 + b + sin(t) * r)); } this['v' + k] = P2(q); x.fillStyle = '#e6e0e6'; x.fill(this['v' + k]); x.save(); x.clip(this['v' + k]); }
      const ix = cx + f.lx * .11 - k * .03, iy = cy + f.ly * .08; // regard
      if (f.oeil === 'ferme') { trait(x, el(m, cx, cy + .06, .16, .12, 12, PI * 1.15, PI * 1.85), .05 * R); }
      else if (f.oeil === 'joie') { trait(x, el(m, cx, cy - .1, .17, .17, 12, PI * .12, PI * .88), .058 * R); }
      else {
        const wide = f.oeil === 'peur', rx = wide ? .2 : .225, ry = (wide ? .205 : .19) * f.ouv, haut = cy + ry - 2 * ry * f.pau * .9;
        const sc = el(m, cx, cy, rx, ry, 26); // sclère, paupière haute plate
        const bl = []; for (let i = 0; i <= 26; i++) { const t = i / 26 * PI * 2, yy = Math.min(cy + sin(t) * ry, haut + k * f.inc * .07 * cos(t)); bl.push(m(cx + cos(t) * rx, yy)); }
        x.fillStyle = '#fff'; x.fill(P2(bl)); if (gl || wide) trait(x, bl.concat(bl[0]), (wide ? .022 : .012) * R, wide ? INK : '#8d8798', false);
        x.save(); x.clip(P2(bl)); const irx = wide ? .068 : .112, iry = wide ? .09 : .172; x.fillStyle = '#0d0a14'; x.fill(P2(el(m, ix, iy, irx, iry))); x.fillStyle = '#fff'; x.fill(P2(el(m, ix + irx * .3, Math.min(iy + iry * .5, haut - .055), irx * .36, iry * .28))); if (!wide) { x.globalAlpha = .55; x.fill(P2(el(m, ix - irx * .3, iy - iry * .5, irx * .22, iry * .16))); x.globalAlpha = 1; } x.restore();
        const lid = []; for (let i = 0; i <= 8; i++) { const u = lerp(-1, 1, i / 8), cv = ry * Math.sqrt(Math.max(0, 1 - u * u * .92)); lid.push(m(cx + u * rx * 1.04, Math.min(cy + cv, haut + k * f.inc * .07 * u))); } if (!wide) trait(x, lid, .034 * R);
        if (o.cils) for (const j of [0, 1]) { const a = cx + k * rx * (.9 + j * .12), b = Math.min(cy + ry * .5, haut) - j * .05; trait(x, [m(a, b), m(a + k * .09, b + .075)], .03 * R); }
      }
      if (f.ride) trait(x, el(m, cx, cy - .12, .2, .14, 8, PI * 1.2, PI * 1.8), .016 * R, 'rgba(26,20,40,.5)');
      if (gl) { x.fillStyle = 'rgba(255,255,255,.22)'; x.fill(P2([pl(cx + .14, cy - .26), pl(cx + .2, cy - .26), pl(cx + .33, cy + .22), pl(cx + .27, cy + .22)])); x.restore(); }
      if (f.larme) { x.fillStyle = '#69c6ff'; const q = (f.larme % 1) * .25; for (const y of [-.36 - q, -.62 - q]) { const w = el(sph, k * .47, y, .045, .07); part(x, P2(w), { fill: '#7fd0ff', lw: li * .4, ink: '#2b7fc4' }); } }
      if (f.cerne) for (const j of [0, 1]) { x.save(); x.beginPath(); const q = el(m, cx, cy - .05 - j * .035, .19 - j * .02, .2, 14, PI * 1.12, PI * 1.88); x.globalAlpha = f.cerne * (j ? .5 : .8); trait(x, q, .05 * R, j ? '#a493c4' : '#7a66a8'); x.restore(); }
      // sourcils effilés
      const b = .285 + (f.sour + (k > 0 ? f.sour2 : 0)) * .13, inc = f.inc * .11, s1 = [], s2 = []; for (let i = 0; i <= 10; i++) { const u = i / 10, a = k * lerp(.17, .7, u), y = b - .1 * 0 + lerp(-inc, inc * .9, u) + .075 * sin(u * PI) * (1 - Math.min(.8, Math.abs(f.inc) * .5)), e = .047 * Math.sqrt(sin(clamp(u * .9 + .12) * PI)); s1.push(sph(a, y + e * .6)); s2.unshift(sph(a, y - e * .6)); } x.fillStyle = f.colS || o.sourc || INK; const sp = P2([...s1, ...s2]); x.fill(sp); x.lineWidth = .014 * R; x.strokeStyle = x.fillStyle; x.stroke(sp);
    }
    x.restore();
    /* bouche */
    if (vers(0, -.55, .8) > .02) { x.save(); x.clip(crane); const by = -.6, B = f.bouche, h = f.bh, dx = f.lx * .06, q = a => a.map(([u, v]) => sph(u + dx, by + v)), wl = .032 * R;
      if (B === 'coin') trait(x, q([[-.17, -.03], [.0, -.045], [.16, 0], [.25, .07]]), wl); else if (B === 'sourire') trait(x, q([[-.2, .05], [-.1, -.05 * h], [.1, -.05 * h], [.2, .05]]), wl); else if (B === 'plat') trait(x, q([[-.11, 0], [.11, .0]]), wl); else if (B === 'triste') trait(x, q([[-.18, -.08], [-.08, .03 * h], [.08, .03 * h], [.18, -.08]]), wl); else if (B === 'vague') trait(x, q([[-.22, 0], [-.15, .05], [-.07, -.05], [0, .05], [.07, -.05], [.15, .05], [.22, 0]]), wl);
      else { const F = { o: [.095, .13], cri: [.2, .25], rire: 0, pleure: 0 }[B]; let pa; if (F) pa = P2(el(sph, dx, by - .03, F[0] * (B === 'o' ? h : 1), F[1] * h)); else if (B === 'rire') { const a = []; for (let i = 0; i <= 14; i++) { const u = lerp(-1, 1, i / 14); a.push([u * .29, .06 - .035 * (1 - u * u)]); } for (let i = 14; i >= 0; i--) { const u = lerp(-1, 1, i / 14); a.push([u * .29, .06 - .3 * h * Math.pow(1 - u * u, .62)]); } pa = P2(q(a)); } else { const a = []; for (let i = 0; i <= 14; i++) { const u = lerp(-1, 1, i / 14); a.push([u * .27, -.16 + .26 * h * Math.pow(1 - u * u, .6)]); } for (let i = 14; i >= 0; i--) { const u = lerp(-1, 1, i / 14); a.push([u * .27, -.16 + .05 * (1 - u * u)]); } pa = P2(q(a)); }
        part(x, pa, { fill: '#6b1020', lw: li * .8, det: d => { d.fillStyle = '#e8566a'; d.fill(P2(el(sph, dx, by - (B === 'rire' ? .2 : B === 'pleure' ? .16 : .19 * h), .15, .1))); if (B === 'rire' || B === 'cri') { d.fillStyle = '#fff'; d.fill(P2(el(sph, dx, by + (B === 'rire' ? .08 : .2 * h), .26, B === 'rire' ? .07 : .06))); } } }); } x.restore(); }
    /* monture */
    if (gl) { const g = '#2b2833', w = .036 * R, vv = [-1, 1].filter(voit); for (const k of vv) { x.strokeStyle = g; x.lineWidth = w; x.lineJoin = 'round'; x.stroke(this['v' + k]); }
      if (fz > .05) trait(x, [pl(-.13, -.09), pl(-.05, -.07), pl(.05, -.07), pl(.13, -.09)], w * 1.15, g); for (const k of [-1, 1]) if (vers(k, -.05, .35) > -.02 && fz > -.35) { const a = pl(k * .77, -.1), b = pj(V(k * 1.0, -.1, .1)), e = pj(V(k * 1.0, -.2, -.02)); trait(x, vers(k, 0, 0) > .25 ? [a, b, e] : [a, b], w * 1.5, g, false); } }
    /* cheveux avant */
    if (H && H !== 'chauve') { const fr = { carre: [24, -38, 58], court: [30, -12, 62], herisse: [34, -8, 60], long: [28, -30, 56], afro: [30, -18, 58], chignon: [32, -5, 60], queue: [30, -8, 60] }[H], EL = th => { let a = Math.abs(((th + PI * 3) % (PI * 2)) - PI) / D2R, k = smooth((a - fr[2]) / 22); return lerp(fr[0] + 5 * cos(a * .09), fr[1], k) * D2R; }; const q = [], N = 40; for (let i = 0; i <= N; i++) { const th = lerp(psi - PI / 2, psi + PI / 2, i / N), dent = H === 'afro' ? .05 * Math.abs(sin(i * .9)) : H === 'herisse' ? .09 * (i % 4 < 2 ? 1 : 0) : 0; q.push(az(th, EL(th) + dent, 1.02)); }
      const a1 = Math.atan2(q[N].y - C.y, q[N].x - C.x), a0 = Math.atan2(q[0].y - C.y, q[0].x - C.x); let A = a1, Bb = a0; while (Bb > A) Bb -= PI * 2; if (A - Bb < PI * .5) Bb -= 0; const top = H === 'herisse' ? arc(A, Bb, 1.06, 26, (i) => i % 2 ? 1.2 : 1) : H === 'afro' ? arc(A, Bb, 1.22, 90, i => 1 + .045 * Math.abs(sin(i * .42))) : arc(A, Bb, 1.09, 20); const path = P2([...q, ...top]);
      poil(path, .06); x.save(); x.clip(path); const rr = rng(4); if (H === 'afro') { for (let i = 0; i < 26; i++) { const a = -rr() * PI, d = R * (.7 + rr() * .5), r = R * .07, u = C.x + cos(a) * d, v = C.y + sin(a) * d; x.strokeStyle = o.ccS; x.lineWidth = li * .8; x.beginPath(); x.arc(u, v, r, rr() * 6, rr() * 6 + 3); x.stroke(); } } else for (let i = 0; i < 7; i++) { const th = psi + lerp(-1.1, 1.1, i / 6); trait(x, [az(th, EL(th) + .05, 1.03), az(th * .8 + psi * .2, .95, 1.05)], li * .6, o.ccS); } x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = .06 * R; x.beginPath(); x.arc(C.x, C.y, R * .86, -PI * .72, -PI * .52); x.stroke(); x.restore(); }
    if (H === 'chauve') for (const k of [-1, 1]) { const b = pj(V(k * .97, -.02, -.12)); if (vers(k * .8, 0, .25) > -.35) poil(boudin([{ x: b.x, y: b.y - R * .12, r: R * .15 }, { x: b.x, y: b.y + R * .1, r: R * .17 }])); }
    if (o.moust && fz > .1) part(x, P2([sph(0, -.38), sph(.16, -.36), sph(.36, -.55), sph(.2, -.53), sph(0, -.5), sph(-.2, -.53), sph(-.36, -.55), sph(-.16, -.36)]), { fill: o.cc, shade: o.ccS, lw: li, off: [-.02 * R, -.03 * R] });
    if (o.noeud) { const b = az(.75, .75, 1.08); for (const k of [-1, 1]) part(x, P2([b, { x: b.x + k * R * .24, y: b.y - R * .16 }, { x: b.x + k * R * .24, y: b.y + R * .13 }]), { fill: o.noeud, lw: li }); part(x, boudin([{ ...b, r: R * .06 }]), { fill: o.noeud, lw: li }); }
    if (f.barbe > .02 && vers(0, -.45, .85) > .05) this.barbe(x, { sph, pj, R, li, lw, C, vers }, f.barbe);
    if (f.soleil && fz > 0) { for (const k of [-1, 1]) if (voit(k)) part(x, this['v' + k], { fill: '#1c1826', lw: li, det: d => { d.fillStyle = 'rgba(255,255,255,.3)'; d.fill(P2([pl(k * ex - .2, -.4), pl(k * ex - .08, -.4), pl(k * ex + .1, .05), pl(k * ex - .02, .05)])); } }); }
    if (f.sueur) { const g = (a, b, r, q) => { const c0 = pj(V(a, b, .35)), y = c0.y + ((f.sueur * .9 + q) % 1) * R * .22, w = new Path2D(); w.moveTo(c0.x, y - r * R * 1.6); w.quadraticCurveTo(c0.x + r * R * 1.25, y + r * R * .2, c0.x, y + r * R); w.quadraticCurveTo(c0.x - r * R * 1.25, y + r * R * .2, c0.x, y - r * R * 1.6); part(x, w, { fill: '#7fd0ff', lw: li * .6, ink: '#2b7fc4', det: d => { d.fillStyle = 'rgba(255,255,255,.7)'; d.beginPath(); d.arc(c0.x - r * R * .25, y + r * R * .2, r * R * .22, 0, 7); d.fill(); } }); }; g(.78, .5, .115, 0); if (f.sueur2) { g(-.82, .42, .09, .5); g(.6, .72, .07, .3); } }
    if (o.chapeau) o.chapeau(x, { C, R, lw, li, a: Math.atan2(pj(V(0, 1, 0)).x - C.x, C.y - pj(V(0, 1, 0)).y), fx, fz, pj, sph });
    x.restore();
  }
  barbe(x, c, k) {
    const { sph, R, li, lw } = c, L = clamp(k, 0, 2), q = [], n = 12; // contour : favoris → pointe → favoris
    const bas = u => -.72 - (1 - u * u) * .62 * L; const g = []; for (let i = 0; i <= n; i++) { const u = lerp(-1, 1, i / n); g.push([u * .8, -.42 - .1 * (1 - Math.abs(u))]); }
    const A = g.map(([a, b]) => sph(a, b)), cx = sph(0, -.8), D = []; for (let i = n; i >= 0; i--) { const u = lerp(-1, 1, i / n), e = c.pj(V(u * .74 * (1 - .22 * L * (1 - Math.abs(u))), bas(u) + (i % 2 ? .05 : -.04), .62)); D.push(e); }
    part(x, lisse([...A, ...D]), { fill: '#eef0f8', shade: '#bcc3da', lw, off: [-.07 * R, -.06 * R], det: d => { for (const u of [-.45, -.2, .08, .3, .5]) trait(d, [sph(u, -.66), c.pj(V(u * .85, -.85 - .2 * L, .66)), c.pj(V(u * .5, -.95 - .42 * L, .64))], li * .7, '#aab2cc'); } });
    part(x, P2([sph(0, -.4), sph(.15, -.36), sph(.34, -.46), sph(.46, -.66), sph(.26, -.58), sph(0, -.54), sph(-.26, -.58), sph(-.46, -.66), sph(-.34, -.46), sph(-.15, -.36)]), { fill: '#fafbff', shade: '#ccd2e4', lw: li, off: [-.03 * R, -.03 * R] });
  }
}
/* ---------- cycles d'animation ---------- */
const S = Math.sin, T2 = PI * 2;
export const repos = (t, o = {}) => { const b = S(t * 2.6); return { hip: [0, .783 + .003 * b, 0], tang: .012 * b, roul: .01 * S(t * 1.3), hl: [.238, .8 + .005 * b, .05], hr: [-.238, .8 + .005 * b, .05], ...o }; };
const pas = (ph, a, l) => { ph = ((ph % 1) + 1) % 1; if (ph < .5) return [lerp(a, -a, ph * 2), 0, ph < .1 ? -.35 * (1 - ph * 10) : ph > .38 ? .5 * (ph - .38) / .12 : 0]; const k = (ph - .5) * 2; return [lerp(-a, a, smooth(k)), S(k * PI) * l, lerp(.5, -.35, k)]; };
export function marche(ph, a = 1, o = {}) { const l = pas(ph, .2 * a, .09 * a), r = pas(ph + .5, .2 * a, .09 * a), w = S(ph * T2 + 1.2); return { hip: [0, .765 + .014 * cos(ph * T2 * 2 + .6), 0], vrille: -.09 * w * a, pench: .035, fl: [.075, l[1], l[0]], fr: [-.075, r[1], r[0]], pl: l[2], pr: r[2], yl: .15, yr: -.15, hl: [.215, .82, .05 - .2 * w * a], hr: [-.215, .82, .05 + .2 * w * a], roul: .03 * w, tang: .015 * S(ph * T2 * 2), ...o }; }
export function court(ph, o = {}) {
  const F = q => { q = ((q % 1) + 1) % 1; const kx = [[0, .34, .05, -.45], [.18, .05, 0, 0], [.36, -.3, .05, .7], [.52, -.52, .34, 1.5], [.7, -.12, .4, 1.2], [.86, .3, .27, .1], [1, .34, .05, -.45]]; for (let i = 1; i < kx.length; i++) if (q <= kx[i][0]) { const a = kx[i - 1], b = kx[i], k = (q - a[0]) / (b[0] - a[0]); return [1, 2, 3].map(j => lerp(a[j], b[j], k)); } };
  const l = F(ph), r = F(ph + .5), w = S(ph * T2 + .9), sa = Math.abs(S(ph * T2 + .75));
  return { hip: [0, .72 + .075 * sa, 0], vrille: -.3 * w, pench: .42, fl: [.06, l[1] + .04 * sa, l[0]], fr: [-.06, r[1] + .04 * sa, r[0]], pl: l[2], pr: r[2], yl: .08, yr: -.08, hl: [.2, 1.0 + .13 * -w, .2 - .3 * w], hr: [-.2, 1.0 + .13 * w, .2 + .3 * w], el: [.5, -.5, -1], er: [-.5, -.5, -1], mainL: 'poing', mainR: 'poing', tang: -.3, ecr: .035 * S(ph * T2 * 2), ...o };
}
export const assis = (o = {}) => ({ hip: [0, .52, 0], fl: [.1, 0, .33], fr: [-.1, 0, .33], hl: [.17, .8, .3], hr: [-.17, .8, .3], ...o });
export function claque(t, tc) { const u = t - tc, a = smooth(seg(u, -.5, -.14)), r = outq(seg(u, 0, .3)); return { hr: [lerp(-.24, -.335, a), lerp(.85, 1.27, a) + .07 * r * (1 - .6 * seg(u, .3, .8)), lerp(.08, .2, a)], mainR: u < 0 ? 'clac1' : 'clac2', dirR: [-.05, 1, .12], pauR: [.75, 0, .65], er: [-.8, -.9, -.1] }; }
const seg = (t, a, b) => clamp((t - a) / (b - a)), outq = k => 1 - Math.pow(1 - k, 3);
