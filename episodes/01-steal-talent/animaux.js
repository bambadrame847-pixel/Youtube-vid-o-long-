/* LE PIGEON, sculpté d'un seul volume (studio/volume.js) : poitrail bombé, cou irisé, queue plate */
import * as THREE from 'three';
import { maille, oeuf, cone, fond } from '../../studio/volume.js';
import { trait, fusion, motif } from '../../studio/trait.js';
import { toon } from '../../studio/matiere.js';
const { sin, cos, PI, max, min, abs, floor } = Math;
export function pigeon() {
  const G = new THREE.Group(), corps = new THREE.Group(), cou = new THREE.Group(); G.add(corps); corps.add(cou);
  const f = (x, y, z) => { let d = oeuf(x, y, z, [0, .135, .02], [.068, .068, .1]); d = fond(d, oeuf(x, y, z, [0, .15, .075], [.056, .06, .055]), .05); d = fond(d, oeuf(x, y, z, [0, .125, -.09], [.045, .032, .08]), .05); d = fond(d, oeuf(x, y, z, [0, .115, -.19], [.036, .013, .075]), .04);
    for (const s of [-1, 1]) { d = fond(d, oeuf(x, y, z, [.058 * s, .145, -.02], [.02, .045, .1]), .012); d = fond(d, oeuf(x, y, z, [.03 * s, .085, .03], [.026, .032, .032]), .03); } return fond(d, cone(x, y, z, [0, .17, .085], [0, .225, .1], .045, .034), .03); };
  const m = new THREE.Mesh(maille(f, [-.1, .03, -.29], [.1, .28, .16], .0045, (c, x, y, z) => { c.set(0x8f98b5); if (y < .1) c.set(0xb4bbd0); if (z > .05 && y > .15) c.set(y > .19 ? 0x4f9a86 : 0x8a63a8); if (abs(x) > .05 && z < .02 && (abs(z + .05) < .009 || abs(z + .085) < .009)) c.set(0x454a68); if (z < -.225) c.set(0x454a68); }), toon(0xffffff, { vertexColors: true, k: 4 })); m.castShadow = true; corps.add(trait(m, .007));
  const t = new THREE.Mesh(maille((x, y, z) => fond(fond(oeuf(x, y, z, [0, .045, .012], [.037, .037, .042]), cone(x, y, z, [0, -.01, 0], [0, .03, .01], .035, .03), .03), oeuf(x, y, z, [0, .04, .05], [.014, .011, .016]), .012), [-.06, -.06, -.06], [.06, .1, .08], .0032, (c, x, y) => c.set(y < .012 ? 0x4f9a86 : 0x7c86a6)), toon(0xffffff, { vertexColors: true, k: 4 })); t.castShadow = true; cou.position.set(0, .225, .1); cou.add(trait(t, .007)); fusion([m, t]);
  const bec = new THREE.Mesh(new THREE.ConeGeometry(.0105, .036, 18), toon(0x3e3a52)); bec.rotation.x = PI / 2 + .25; bec.position.set(0, .034, .077); cou.add(trait(bec, .005)); const cire = new THREE.Mesh(new THREE.SphereGeometry(.0095, 16, 12), toon(0xfff3ee)); cire.position.set(0, .044, .063); cou.add(motif(cire, bec));
  const paup = []; for (const s of [-1, 1]) { const o = new THREE.Group(); o.position.set(s * .031, .052, .027); o.rotation.y = s * 1.1; cou.add(o); const a = new THREE.Mesh(new THREE.SphereGeometry(.0125, 24, 18), toon(0xff8a2b)); a.scale.z = .5; o.add(trait(a, .005)); const b = new THREE.Mesh(new THREE.SphereGeometry(.0068, 18, 14), toon(0x1c1030)); b.position.z = .0045; b.scale.z = .5; o.add(motif(b, a)); const r = new THREE.Mesh(new THREE.SphereGeometry(.0021, 10, 8), toon(0xffffff)); r.position.set(.002, .003, .0083); o.add(motif(r, a)); paup.push(o); }
  const pattes = [-1, 1].map(s => { const p = new THREE.Group(); p.position.set(s * .03, .07, .03); corps.add(p); const L = [], r = toon(0xe8667a), k = new THREE.Mesh(new THREE.CapsuleGeometry(.0065, .05, 6, 12), r); k.position.y = -.035; p.add(trait(k, .005)); L.push(k); for (const a of [-.55, 0, .55, PI]) { const d = new THREE.Mesh(new THREE.CapsuleGeometry(.0052, .028, 6, 12), r); d.rotation.set(PI / 2, 0, -a); d.position.set(sin(a) * .018, -.064, cos(a) * .018); p.add(trait(d, .005)); L.push(d); } fusion(L); return p; });
  /* vie : regard par à-coups, longs arrêts, tête qui avance, respiration */
  const anime = t => { const n = floor(t / 1.15), h = k => { const v = sin(k * 12.9 + 4) * 4375.5; return v - floor(v); }, u = min(1, (t / 1.15 - n) / .09), q = u * u * (3 - 2 * u), a = h(n - 1), b = h(n);
    cou.rotation.y = ((a + (b - a) * q) - .5) * 1.5; cou.rotation.z = ((h(n + 40) - .5) * q + (h(n + 39) - .5) * (1 - q)) * .5; cou.position.z = .1 + .006 * sin(t * 1.7); corps.scale.set(1 + .012 * sin(t * 3.4), 1 + .008 * sin(t * 3.4), 1); corps.rotation.x = .02 * sin(t * .9);
    const c = (t % 3.7) < .16 ? .12 : 1; for (const o of paup) o.scale.y = c; };
  G.scale.setScalar(1.45); return { G, anime };
}
