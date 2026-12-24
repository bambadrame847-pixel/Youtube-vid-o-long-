/* VOLUMES FONDUS : pour les animaux, les liquides, la nourriture. On décrit le corps par une
   formule de distance (négative à l'intérieur), puis on en tire UN SEUL maillage lisse :
   une vraie anatomie, sans boules collées, avec un seul contour. */
import * as THREE from 'three';
const { hypot, min, max, abs } = Math;
/* ellipsoïde : centre c, rayons r */
export const oeuf = (x, y, z, c, r) => {
  const k = hypot((x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]);
  return (k - 1) * min(r[0], r[1], r[2]);
};
/* membre effilé : de a (rayon r1) à b (rayon r2) */
export const cone = (x, y, z, a, b, r1, r2) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], p = [x - a[0], y - a[1], z - a[2]];
  const n = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
  const t = min(1, max(0, (p[0] * d[0] + p[1] * d[1] + p[2] * d[2]) / n));
  return hypot(p[0] - d[0] * t, p[1] - d[1] * t, p[2] - d[2] * t) - (r1 + (r2 - r1) * t);
};
/* union fondue : k = largeur du raccord */
export const fond = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };

/* f(x,y,z) = distance ; lo, hi = boîte ; s = finesse ; couleur(c, x,y,z, nx,ny,nz) peint chaque point */
export function maille(f, lo, hi, s, couleur) {
  const [X, Y, Z] = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / s) + 1);
  const g = new Float32Array(X * Y * Z), id = (i, j, k) => i + X * (j + Y * k);
  for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++)
    g[id(i, j, k)] = f(lo[0] + i * s, lo[1] + j * s, lo[2] + k * s);
  const vi = new Int32Array(X * Y * Z).fill(-1), P = [], N = [], K = [], I = [];
  const A = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const c = new THREE.Color(), e = s * .6;
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    const v = []; let m = 0;
    for (let q = 0; q < 8; q++) {
      v[q] = g[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; if (v[q] < 0) m++;
    }
    if (!m || m === 8) continue; let x = 0, y = 0, z = 0, w = 0;
    for (const [a, b] of A) if (v[a] < 0 !== v[b] < 0) {
      const t = v[a] / (v[a] - v[b]); w++;
      x += (a & 1) + ((b & 1) - (a & 1)) * t; z += (a >> 2) + ((b >> 2) - (a >> 2)) * t;
      y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t;
    }
    x = lo[0] + (i + x / w) * s; y = lo[1] + (j + y / w) * s; z = lo[2] + (k + z / w) * s;
    let nx = f(x + e, y, z) - f(x - e, y, z), ny = f(x, y + e, z) - f(x, y - e, z);
    let nz = f(x, y, z + e) - f(x, y, z - e); const l = hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l; vi[id(i, j, k)] = P.length / 3;
    P.push(x, y, z); N.push(nx, ny, nz); couleur(c, x, y, z, nx, ny, nz); K.push(c.r, c.g, c.b);
  }
  const face = (a, b, c, d, inv) => { if (min(a, b, c, d) < 0) return;
    inv ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d); };
  const V = (i, j, k) => vi[id(i, j, k)];
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) {
    const a = g[id(i, j, k)] < 0;
    if (a !== g[id(i + 1, j, k)] < 0)
      face(V(i, j - 1, k - 1), V(i, j, k - 1), V(i, j, k), V(i, j - 1, k), !a);
    if (a !== g[id(i, j + 1, k)] < 0)
      face(V(i - 1, j, k - 1), V(i - 1, j, k), V(i, j, k), V(i, j, k - 1), !a);
    if (a !== g[id(i, j, k + 1)] < 0)
      face(V(i - 1, j - 1, k), V(i, j - 1, k), V(i, j, k), V(i - 1, j, k), !a);
  }
  const B = new THREE.BufferGeometry(), at = (n, a) =>
    B.setAttribute(n, new THREE.Float32BufferAttribute(a, 3));
  at('position', P); at('normal', N); at('color', K); B.setIndex(I); return B;
}
