 /* MOUVEMENT : tout est fonction du temps t (secondes), rien ne dépend de l'image d'avant */
 import * as THREE from 'three';
 const { sin, cos, exp, sqrt, abs, min, max, PI } = Math;
 export const clamp = (x, a = 0, b = 1) => min(b, max(a, x));
 export const lerp = (a, b, t) => a + (b - a) * t;
 export const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
 export const seg = (t, a, b) => ease((t - a) / (b - a));
 /* ressort : départ doux, élan, léger dépassement, repos. w = vitesse, z = amortissement */
 export const ressort = (t, w, z = .72) => {
   if (t <= 0) return 0;
   const d = w * sqrt(1 - z * z), e = exp(-z * w * t);
   return 1 - e * (cos(d * t) + z * w / d * sin(d * t));
 };
 /* petit bruit lent et lisse, entre -1 et 1 : vie au repos. s = graine du personnage */
 export const vie = (t, s) =>
   (sin(t * .73 + s * 5.1) + sin(t * 1.31 + s * 2.3) + .5 * sin(t * 2.17 + s * 3.7)) / 2.5;
 /* EMPILEMENT : poses = [{ t0, v: [nombres] }, ...] dans l'ordre, les 5 dernières suffisent.
    Chaque changement s'AJOUTE avec son propre ressort : aucun saut, même si une nouvelle
    pose arrive avant la fin de la précédente. */
 export function empile(poses, t, w = 11, z = .75) {
   const r = [...poses[0].v];
   for (let i = 1; i < poses.length; i++) {
     const k = ressort(t - poses[i].t0, w, z);
     for (let j = 0; j < r.length; j++) r[j] += (poses[i].v[j] - poses[i - 1].v[j]) * k;
   }
   return r;
 }
 /* bras ou jambe à deux os de même longueur L : renvoie le coude et le poignet.
   pole = direction où pousse le coude, vers l'EXTÉRIEUR : bras gauche (-.9,-.55,-.35) */
export function membre(attache, cible, L, pole) {
  const dir = cible.clone().sub(attache); let d = dir.length();
  if (d > 2 * L) { dir.multiplyScalar(2 * L / d); d = 2 * L; }
  const bout = attache.clone().add(dir), h = sqrt(max(0, L * L - d * d / 4)); dir.normalize();
  const p = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
  const coude = attache.clone().add(bout).multiplyScalar(.5).addScaledVector(p, h);
  return { coude, bout };
}
const HAUT = new THREE.Vector3(0, 1, 0);
/* place une capsule entre deux points */
export function entre(m, a, b) {
  m.position.copy(a).add(b).multiplyScalar(.5);
  m.quaternion.setFromUnitVectors(HAUT, b.clone().sub(a).normalize());
}
/* MARCHE : phase = distance parcourue / (0.42 * échelle) * PI, et non le temps : les pieds
   ne glissent pas. i = 0 ou 1 (jambe). Moitié du cycle à l'appui, moitié en l'air. */
export function pied(phase, i, A = .21) {
  const u = ((phase / (2 * PI) + (i ? .5 : 0)) % 1 + 1) % 1;
  if (u < .5) {
    const s = u * 2;
    return { z: A - 2 * A * s, y: .05 * seg(s, .78, 1),
      angle: -.32 * (1 - seg(s, 0, .16)) + .55 * seg(s, .72, 1) };
  }
  const s = (u - .5) * 2, s2 = s * s, s3 = s2 * s;
  return { z: A * (2 * (3 * s2 - 2 * s3) - 1 - 2 * (s - 2 * s2 + s3) - 2 * (s3 - s2)),
    y: .05 * (1 - seg(s, 0, .3)) + .1 * max(0, sin(PI * s)) ** 1.2,
    angle: .55 * (1 - seg(s, .05, .5)) - .32 * seg(s, .6, 1) };
}
/* clignement : 0,22 s, à intervalles irréguliers mais toujours les mêmes d'un rendu à l'autre */
export function paupiere(t, graine) {
  const T = t + graine * 1.7, n = Math.floor(T / 2.7);
  const h = ((sin(n * 12.99 + graine * 7) * 43758.5) % 1 + 1) % 1, b = T - n * 2.7 - h * 1.9;
  return b > 0 && b < .22 ? .5 + .5 * cos(b / .22 * PI * 2) : 1;
}

/* CAMÉRA : cadre par la hauteur visible h (mètres). P = point visé, a0 = angle du sujet,
   az / el = décalages en degrés, mv = '', 'push', 'pull' ou 'orbit', u = avancement 0..1,
   murs = [xmin, xmax, zmin, zmax] où la caméra a le droit d'être */
const tan2 = a => Math.tan(a * PI / 360), minDoux = (a, c, r = .5) => {
  const h = max(r - abs(a - c), 0) / r; return min(a, c) - h * h * r * .25; };
export function vue(P, a0, h, { az = 0, el = 3, mv = '', zoom = 1 }, u, murs, fov = 32) {
  const k = mv === 'push' ? lerp(1.12, .95, u) : mv === 'pull' ? lerp(.92, 1.14, u) : lerp(1.04, .99, u);
  const a = a0 + (az + (mv === 'orbit' ? lerp(-13, 13, u) : lerp(3.2, -3.2, u))) * PI / 180;
  const e = el * PI / 180, d = h * zoom * k / (2 * tan2(fov));
  const x = sin(a) * cos(e), y = sin(e), z = cos(a) * cos(e); let r = d;
  if (x) r = minDoux(r, max(.3, (murs[x > 0 ? 1 : 0] - P.x) / x));
  if (z) r = minDoux(r, max(.3, (murs[z > 0 ? 3 : 2] - P.z) / z));
  /* mur trop près : on se rapproche et on élargit l'angle, le cadrage reste le même */
  const f = r < d ? min(62, Math.atan2(tan2(fov) * d, r) * 360 / PI) : fov;
  return { pos: new THREE.Vector3(P.x + x * r, max(.25, P.y + y * r), P.z + z * r), fov: f };
}
/* avancement dans le plan : départ franc, arrivée douce */
export const avance = u => .35 * u + .65 * (1 - (1 - u) ** 3);
