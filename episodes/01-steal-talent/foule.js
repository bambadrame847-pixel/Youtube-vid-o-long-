/* LE PUBLIC : dix silhouettes différentes, géométrie légère partagée, visages communs par silhouette */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { trait, fusion } from '../../studio/trait.js'; import { toon } from '../../studio/matiere.js';
import { tete, blanc, EXPR } from '../../studio/visage.js'; import { paupiere, vie, seg, clamp } from '../../studio/mouvement.js';
const { sin, cos, PI, floor, abs, max } = Math, T = THREE;
const R = (s, k) => { const v = sin(s * 91.7 + k * 47.3) * 43758.5; return v - floor(v); };
const teinte = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3), q = new T.Color(c); for (let i = 0; i < n; i++) a.set([q.r, q.g, q.b], i * 3); g.setAttribute('color', new T.BufferAttribute(a, 3)); return g.index ? g.toNonIndexed() : g; };
const cap = (a, b, r, c) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), g = new T.CapsuleGeometry(r, A.distanceTo(B), 5, 12); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), B.clone().sub(A).normalize())); g.translate(...A.add(B).multiplyScalar(.5).toArray()); return teinte(g, c); };
const boule = (r, x, y, z, c, sx = 1, sy = 1, sz = 1) => { const g = new T.SphereGeometry(r, 16, 12); g.scale(sx, sy, sz); g.translate(x, y, z); return teinte(g, c); };
const HAB = [0x5aa9a4, 0xd98a5b, 0x8f7cc4, 0x6f9b57, 0xd7a93c, 0xc9708c, 0x5b83c0, 0xa8674a, 0xe8e0c8, 0x4f7f6f], CHV = [0x3b2a24, 0x8c5630, 0xc99a4e, 0x2a2338, 0x9a9aa6, 0x6b3a2a, 0xd8d2cc, 0x54301f, 0xb5642c, 0x2f2a30];
export function foule(S, places) {
  const mat = toon(0xffffff, { vertexColors: true }), matC = toon(0xffffff, { vertexColors: true, k: 4, side: T.DoubleSide }), pe = blanc(), genres = [];
  for (let n = 0; n < 10; n++) {
    const h = HAB[n], b = [0x4a5578, 0x6a5a4c, 0x3f6b66][n % 3], W = 0xf6eef2, k = tete({ cils: n % 2 === 0 });
    const corps = mergeGeometries([cap([0, .02, 0], [0, .33, 0], .2, h), cap([-.1, 0, 0], [-.11, -.02, .3], .09, b), cap([.1, 0, 0], [.11, -.02, .3], .09, b), cap([-.11, -.05, .33], [-.11, -.38, .33], .075, b), cap([.11, -.05, .33], [.11, -.38, .33], .075, b), boule(.09, -.11, -.45, .38, 0x54423a, 1, .7, 1.4), boule(.09, .11, -.45, .38, 0x54423a, 1, .7, 1.4)]);
    const brasG = s => mergeGeometries([cap([0, 0, 0], [s * .08, -.2, .06], .066, h), cap([s * .08, -.2, .06], [-s * .04, -.24, .27], .06, h), boule(.066, -s * .06, -.24, .32, W)]), brasH = s => mergeGeometries([cap([0, 0, 0], [s * .1, -.06, .2], .066, h), cap([s * .1, -.06, .2], [-s * .12, .1, .36], .06, h), boule(.07, -s * .15, .15, .38, W)]);
    const c = CHV[(n * 3 + 1) % 10], L = []; const cal = (r, a, inc, sx = 1) => { const g = new T.SphereGeometry(.4 * r, 28, 14, 0, PI * 2, 0, a); g.rotateX(inc); return teinte(g, c); };
    const st = n % 5; if (st < 4) L.push(cal(1.08, PI * .43, -.3)); if (st === 0) for (const a of [-.7, -.23, .23, .7]) L.push(boule(.1, sin(a) * .3, .28, cos(a) * .3, c, 1, .9, .7)); if (st === 1) for (let i = 0; i < 14; i++) { const a = .9 + i * .345, y = i % 2 ? .12 : .3; L.push(boule(.12, sin(a) * .38 * (y > .2 ? .85 : 1), y, cos(a) * .38 * (y > .2 ? .85 : 1), c)); } if (st === 2) { L.push(boule(.13, 0, .47, -.1, c)); } if (st === 3) for (const s of [-1, 1]) L.push(cap([s * .39, .05, 0], [s * .4, -.22, .02], .075, c)); if (st === 4) { for (let i = 0; i < 9; i++) { const a = 1.3 + i * .456; L.push(boule(.09, sin(a) * .4, .03, cos(a) * .4, c)); } }
    const g = new T.SphereGeometry(.4016, 22, 16, .25, PI - .5, .25, PI - .5), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + p.getX(i) / .84, .5 + p.getY(i) / .84);
    const debout = mergeGeometries([cap([0, .02, 0], [0, .33, 0], .2, h), cap([-.1, 0, 0], [-.11, -.42, 0], .09, b), cap([.1, 0, 0], [.11, -.42, 0], .09, b), boule(.09, -.11, -.52, .05, 0x54423a, 1, .7, 1.4), boule(.09, .11, -.52, .05, 0x54423a, 1, .7, 1.4)]);
    genres.push({ k, corps, debout, bl: [brasG(-1), brasG(1)], bh: [brasH(-1), brasH(1)], chev: mergeGeometries(L), face: g, mf: k.G.children[1].material, bg: n });
  }
  const crane = new T.SphereGeometry(.4, 30, 22);
  const gens = places.map(([x, z, s], i) => {
    const G = genres[(s * 7 + floor(s / 13) * 3) % 10], r = new T.Group(), q = new T.Group(), H = new T.Group(); r.position.set(x, .47, z); r.rotation.y = PI; r.scale.setScalar(.82 + R(s, 1) * .16); r.add(q); S.add(r);
    const m = (P, g, M, w) => { const o = new T.Mesh(g, M); o.castShadow = o.receiveShadow = true; P.add(o); return w ? trait(o, w) : o; };
    const c = m(q, G.corps, mat, .012), c2 = m(q, G.debout, mat, .012), bas = [-1, 1].map((k, j) => { const o = m(q, G.bl[j], mat, .01); o.position.set(k * .2, .34, 0); return o; }), haut = [-1, 1].map((k, j) => { const o = m(q, G.bh[j], mat, .01); o.position.set(k * .2, .34, 0); return o; });
    H.position.y = .47; q.add(H); const t = m(H, crane, pe, .015), ch = m(H, G.chev, matC, .011), f = m(H, G.face, G.mf, 0); t.position.y = ch.position.y = f.position.y = .27; f.renderOrder = 3; f.castShadow = false; trait(f, .015, t.userData.encre.userData.id[0], 0);
    return { r, q, H, c, c2, bas, haut, s, x, z, y0: .47 };
  });
  const EX = [['blase', 'curieux', 'content', 'blase', 'curieux', 'vide', 'content', 'blase', 'curieux', 'blase'], ['curieux', 'curieux', 'triste', 'curieux', 'curieux', 'content', 'curieux', 'triste', 'curieux', 'content'], Array(10).fill('rit'), Array(10).fill('rit').map((v, i) => i % 3 ? 'ravi' : 'rit')];
  /* n = état, d = depuis combien de temps, avant = état d'avant, but = point regardé */
  return (t, n, avant, d, but) => {
    genres.forEach((G, i) => { const a = EXPR[EX[avant][i]], b = EXPR[EX[n][i]], k = seg(d, .03 * i, .25 + .03 * i); G.k.dessine(a.map((v, j) => v + (b[j] - v) * k), 0, .12, paupiere(t, i + 30), 0); });
    for (const p of gens) {
      const g = p.s, ret = R(g, 3) * .45, k3 = n === 3 ? seg(d, ret, ret + .4) : avant === 3 ? 1 - seg(d, ret, ret + .5) : 0, rit = n === 2 ? seg(d, ret * .5, ret * .5 + .2) : avant === 2 ? 1 - seg(d, ret, ret + .5) : 0;
      p.r.position.y = p.y0 + k3 * .11 * p.r.scale.x / .9 + rit * abs(sin(t * (9 + R(g, 5) * 3) + g)) * .025 + k3 * abs(sin(t * 5 + g)) * .03; p.r.position.z = p.z - k3 * .3; p.c.visible = k3 < .45; p.c2.visible = k3 >= .45; p.r.position.y += .12 * sin(PI * k3) * (k3 < 1 ? 1 : 0);
      p.q.rotation.set(rit * (.1 * sin(t * 8 + g) - .06) + .012 * vie(t, g), .03 * vie(t * .7, g + 1), .02 * vie(t * .6, g + 2));
      const dx = but.x - p.r.position.x, dz = but.z - p.r.position.z, dy = but.y - p.r.position.y - .8, y = clamp(Math.atan2(-dx, -dz), -1, 1); p.H.rotation.set(-clamp(Math.atan2(dy, Math.hypot(dx, dz)), -.3, .5) * .7 - rit * .1 + .03 * vie(t, g + 5), y * .85 + .05 * vie(t * .6, g + 6), .06 * vie(t * .5, g + 7), 'YXZ');
      const c = .5 + .5 * sin(t * (22 + R(g, 7) * 5) + g); p.haut.forEach((o, j) => { o.visible = k3 > .3; o.rotation.set(-.25 * k3, (j ? 1 : -1) * (.25 - .33 * (1 - c)), 0); }); p.bas.forEach((o, j) => { o.visible = k3 <= .3; o.rotation.x = -rit * .25 * abs(sin(t * 9 + g + j)); });
    }
  };
}
