// collide.js — "nothing goes through anything", solved every frame (pure function of the scene state, deterministic).
//  1. characters (vertical cylinders) are pushed out of solid boxes: houses, trees, poles, cars, statues, room walls…
//  2. characters are pushed apart from each other (except pairs a shot marks as touching, e.g. a hug)
//  3. moving props (a leaping lion, a landing pigeon) are pushed out of the characters' bodies
//  4. the camera is pulled forward, towards what it looks at, until it is outside every solid
import * as THREE from "three";

export function boxOf(o) { o.updateWorldMatrix(true, true); return new THREE.Box3().setFromObject(o); }

// minimal translation that moves box a out of box b (null if they don't overlap)
export function mtv(a, b, axes = "xyz") {
  if (!a.intersectsBox(b)) return null;
  const c = [];
  if (axes.includes("x")) c.push([b.max.x - a.min.x, 1, 0, 0], [-(a.max.x - b.min.x), 1, 0, 0]);
  if (axes.includes("y")) c.push([b.max.y - a.min.y, 0, 1, 0], [-(a.max.y - b.min.y), 0, 1, 0]);
  if (axes.includes("z")) c.push([b.max.z - a.min.z, 0, 0, 1], [-(a.max.z - b.min.z), 0, 0, 1]);
  let best = null; for (const k of c) if (!best || Math.abs(k[0]) < Math.abs(best[0])) best = k;
  return new THREE.Vector3(best[1] * best[0], best[2] * best[0], best[3] * best[0]);
}

const HEIGHT = 5.35; // R6 avatar height at scale 1
function cyl(ch) { const s = ch.scale || 1, p = ch.root.position; return { x: p.x, z: p.z, r: (ch.radius ?? 0.78) * s, y0: p.y + 0.15 * s, y1: p.y + HEIGHT * s }; }

/**
 * separate(chars, boxes, o)
 * chars: characters to solve. A character is skipped when lying down (root tilted) or listed in o.free.
 * o.fixed: characters that push others but never move (the giant). o.touch: [[a,b],…] pairs allowed to touch.
 */
export function separate(chars, boxes, o = {}) {
  const free = new Set(o.free || []), fixed = new Set(o.fixed || []);
  const touch = (a, b) => (o.touch || []).some(([p, q]) => (p === a && q === b) || (p === b && q === a));
  const upright = (c) => Math.abs(c.root.rotation.x) < 0.05 && Math.abs(c.root.rotation.z) < 0.05;
  const movers = chars.filter((c) => c.root.visible && upright(c) && !free.has(c) && !fixed.has(c));
  const others = chars.filter((c) => c.root.visible && upright(c));
  for (let it = 0; it < 6; it++) {
    let moved = false;
    for (const c of movers) {
      const k = cyl(c);
      // against solid boxes (XZ push, only if the heights overlap)
      for (const b of boxes) {
        if (b.max.y < k.y0 || b.min.y > k.y1) continue;
        const nx = Math.min(Math.max(k.x, b.min.x), b.max.x), nz = Math.min(Math.max(k.z, b.min.z), b.max.z);
        let dx = k.x - nx, dz = k.z - nz; const d = Math.hypot(dx, dz);
        if (d >= k.r) continue;
        if (d < 1e-4) { // centre inside the box: leave by the nearest side
          const opts = [[k.x - b.min.x + k.r, -1, 0], [b.max.x - k.x + k.r, 1, 0], [k.z - b.min.z + k.r, 0, -1], [b.max.z - k.z + k.r, 0, 1]].sort((p, q) => p[0] - q[0])[0];
          k.x += opts[1] * opts[0]; k.z += opts[2] * opts[0];
        } else { k.x += (dx / d) * (k.r - d); k.z += (dz / d) * (k.r - d); }
        moved = true;
      }
      c.root.position.x = k.x; c.root.position.z = k.z;
    }
    // character vs character
    for (let i = 0; i < others.length; i++) for (let j = i + 1; j < others.length; j++) {
      const a = others[i], b = others[j]; if (touch(a, b)) continue;
      const ma = movers.includes(a), mb = movers.includes(b); if (!ma && !mb) continue;
      const A = cyl(a), B = cyl(b); if (A.y1 < B.y0 || B.y1 < A.y0) continue;
      let dx = B.x - A.x, dz = B.z - A.z, d = Math.hypot(dx, dz); const min = (A.r + B.r) * 0.92;
      if (d >= min) continue;
      if (d < 1e-4) { dx = 1; dz = 0; d = 1e-4; }
      const push = min - d, nx = dx / d, nz = dz / d, wa = ma && mb ? 0.5 : ma ? 1 : 0, wb = ma && mb ? 0.5 : mb ? 1 : 0;
      a.root.position.x -= nx * push * wa; a.root.position.z -= nz * push * wa;
      b.root.position.x += nx * push * wb; b.root.position.z += nz * push * wb;
      moved = true;
    }
    if (!moved) break;
  }
}

// body boxes of the visible characters (torso + head), used to stop props going through bodies
export function bodyBoxes(chars) {
  const out = [];
  for (const c of chars) { if (!c.root.visible) continue; out.push(boxOf(c.torso)); out.push(boxOf(c.head.children[0])); for (const l of c.legs) out.push(boxOf(l)); }
  return out;
}

// push a moving prop out of the given boxes. move(v) applies a world-space translation to the prop.
export function pushOut(obj, boxes, move, iters = 6, axes = "xyz") {
  for (let it = 0; it < iters; it++) {
    const a = boxOf(obj); let best = null;
    for (const b of boxes) { const v = mtv(a, b, axes); if (v && (!best || v.lengthSq() > best.lengthSq())) best = v; }
    if (!best) return;
    move(best.multiplyScalar(1.02));
  }
}

// camera must not sit inside a solid: slide it towards its target until it is clear
export function clearCamera(pos, look, boxes, margin = 0.3) {
  const inside = (p) => boxes.some((b) => p.x > b.min.x - margin && p.x < b.max.x + margin && p.y > b.min.y - margin && p.y < b.max.y + margin && p.z > b.min.z - margin && p.z < b.max.z + margin);
  if (!inside(pos)) return pos;
  const dir = look.clone().sub(pos); const L = dir.length(); dir.normalize();
  const p = pos.clone();
  for (let s = 0; s < L * 0.85; s += 0.2) { p.copy(pos).addScaledVector(dir, s); if (!inside(p)) return p; }
  return pos;
}
