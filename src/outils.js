// Maths, caméra (projection 3D → écran) et primitives de dessin 2D encré.
import { Vector3, Matrix4, Euler, MathUtils } from 'three';
export { Matrix4, Euler };
export const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
export const smooth = k => (k = clamp(k), k * k * (3 - 2 * k)), out = k => 1 - Math.pow(1 - clamp(k), 3), inn = k => Math.pow(clamp(k), 3);
export const back = k => { k = clamp(k) - 1; return 1 + 2.7 * k * k * k + 1.7 * k * k; };
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const INK = '#1a1428', PI = Math.PI, sin = Math.sin, cos = Math.cos;

/** caméra de référence : mêmes paramètres que decors/vues.json, écran 1920×1080 */
export class Cam {
  constructor(v) { this.p = V(...v.p); const f = V(...v.t).sub(this.p).normalize(), r = f.clone().cross(V(0, 1, 0)).normalize(); this.f = f; this.r = r; this.u = r.clone().cross(f); this.k = 540 / Math.tan(MathUtils.degToRad(v.fov) / 2); }
  proj(q) { const d = q.clone().sub(this.p), z = Math.max(.05, d.dot(this.f)), s = this.k / z; return { x: 960 + d.dot(this.r) * s, y: 540 - d.dot(this.u) * s, s, z }; }
}
/* ---- formes encrées : le trait est posé dessous, l'aplat dessus, l'ombre portée à l'intérieur ---- */
export function part(x, path, o) {
  const { fill, shade, lw, off = [0, 0], det } = o; x.lineJoin = x.lineCap = 'round';
  if (lw) { x.strokeStyle = o.ink || INK; x.lineWidth = lw * 2; x.stroke(path); }
  x.fillStyle = fill; x.fill(path);
  if (shade || det) { x.save(); x.clip(path); if (shade) { x.fillStyle = shade; x.fill(path); x.translate(off[0], off[1]); x.fillStyle = fill; x.fill(path); x.translate(-off[0], -off[1]); } det?.(x); x.restore(); }
}
export const P2 = (pts, close = true) => { const p = new Path2D(); pts.forEach((q, i) => i ? p.lineTo(q.x, q.y) : p.moveTo(q.x, q.y)); if (close) p.closePath(); return p; };
/** courbe lissée passant près des points */
export function lisse(pts, close = true) {
  const p = new Path2D(), n = pts.length, m = (a, b) => [(a.x + b.x) / 2, (a.y + b.y) / 2];
  if (close) { p.moveTo(...m(pts[n - 1], pts[0])); for (let i = 0; i < n; i++) p.quadraticCurveTo(pts[i].x, pts[i].y, ...m(pts[i], pts[(i + 1) % n])); p.closePath(); }
  else { p.moveTo(pts[0].x, pts[0].y); for (let i = 1; i < n - 1; i++) p.quadraticCurveTo(pts[i].x, pts[i].y, ...m(pts[i], pts[i + 1])); p.lineTo(pts[n - 1].x, pts[n - 1].y); }
  return p;
}
/** boudin : union de disques et de trapèzes, robuste même vu en raccourci. pts : {x,y,r} */
export function boudin(pts) {
  const p = new Path2D();
  pts.forEach((a, i) => {
    p.moveTo(a.x + a.r, a.y); p.arc(a.x, a.y, Math.max(.1, a.r), 0, PI * 2); const b = pts[i + 1]; if (!b) return;
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy); if (L < .5) return; const nx = -dy / L, ny = dx / L;
    p.moveTo(a.x - nx * a.r, a.y - ny * a.r); p.lineTo(b.x - nx * b.r, b.y - ny * b.r); p.lineTo(b.x + nx * b.r, b.y + ny * b.r); p.lineTo(a.x + nx * a.r, a.y + ny * a.r); p.closePath();
  }); return p;
}
export function hull(P) { // enveloppe convexe 2D
  P = P.slice().sort((a, b) => a.x - b.x || a.y - b.y); const c = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x), h = [];
  for (const q of P) { while (h.length > 1 && c(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } const n = h.length + 1;
  for (let i = P.length - 2; i >= 0; i--) { while (h.length >= n && c(h[h.length - 2], h[h.length - 1], P[i]) <= 0) h.pop(); h.push(P[i]); } h.pop(); return h;
}
export const trait = (x, pts, w, col = INK, liss = true) => { x.strokeStyle = col; x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.stroke(liss && pts.length > 2 ? lisse(pts, false) : P2(pts, false)); };
/** articulation à deux os dans l'espace */
export function ik(a, b, l1, l2, pole) {
  const d = b.clone().sub(a); let L = d.length(); const M = (l1 + l2) * .998; if (L > M) { b = a.clone().addScaledVector(d, M / L); L = M; } L = Math.max(L, .06); d.normalize();
  const q = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - q * q)), p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
  return { m: a.clone().addScaledVector(d, q).addScaledVector(p, h), b };
}
