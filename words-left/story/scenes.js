// WORDS LEFT, part 1. Cuts follow story/words.json.
import { town, Actor, THREE } from '../engine/world.js';
import { E, O, back, L, L2, cl, mix, cam, look, blink, walk } from '../engine/helpers.js';
import { REST, shake } from '../engine/props.js';
import { bedroom, book, bubble, pram } from './sets.js';
const { sin, cos, abs, floor, max } = Math;
const act = (s, n, h, res = 1, light = 0) => new Actor(s, n, { h, res, light });
const eyes = (q, o) => blink(q, o) ? 'closed' : 'open';
const chat = (q, o = 0) => ['open', 'flat', 'laugh', 'open', 'smile'][floor(q * 7.5 + o) % 5];
// a bubble leaves a mouth, floats up and fades
const say = (m, t, t0, x, y, z, k = .6, life = 1.2, dx = 0) => { const u = t - t0; m.visible = u > 0 && u < life; if (!m.visible) return; const z0 = back(u, 0, .22) * k; m.scale.set(z0, z0, 1); m.position.set(x + dx * O(u, 0, life), y + O(u, 0, life) * .5, z); m.rotation.z = sin(t * 3 + t0) * .06; m.material.opacity = 1 - E(u, life - .3, life); };

export const SCENES = [
// In this town,
{ a: 0, b: 1.22, make() {
  const s = town({ lit: .35 }), c = cam(48), P = [['baker', 1.95, -.62, .2, 14, '812'], ['pal', 1.25, .5, 1.1, 20, '2M'], ['elder', 1.95, 1.25, -1.2, 8, '41'], ['sailor', 2, -1.5, -2.6, 10, '346'], ['pal', 1.3, .2, -3.6, 20, '640K'], ['baker', 1.95, 1.4, -5, 14, '77K']].map((p, i) => [...p, act(s, p[0], p[1], i < 3 ? 1 : .6)]);
  return async (t, q) => { for (const [i, [n, h, x, z, v, txt, A]] of P.entries()) { const ph = q * 6.5 + i * 1.7; A.at(x, z + t * .55, abs(cos(ph)) * .035); await A.set({ ...walk(ph, 16), la: [sin(ph) * -16 + 8, 10], ra: [sin(ph) * -16 - 8, -10], value: v, text: txt, mouth: i % 2 ? 'smile' : 'laugh', eyes: eyes(q, i), head: sin(ph) * 3 }); }
    return [s, look(c, L(.25, -.05, E(t, 0, 1.3)), 1.55, 6.3 - O(t, 0, 1.3) * .8, 0, 1.0, 0)]; }; } },
// everyone is born with a number.
{ a: 1.22, b: 3.3, make() {
  const s = town({ side: true, lit: .3 }), c = cam(44), g = pram(s), Bb = act(s, 'baby', 1.05, 1.3, .5), M = act(s, 'baker', 1.95, .9);
  return async (t, q) => { const x = L(-.35, 0, O(t, 1.2, 2.3)), k = back(t, 2.3, 2.6); g.position.set(x, 0, .5); g.userData.wheels.forEach(w => w.rotation.z = -x * 4); Bb.at(x, .5, .8 + abs(sin(q * 7)) * .03); M.at(x - .98, .1);
    await M.set({ ...REST, value: 14, text: '812', mouth: 'smile', eyes: eyes(q, 1), turn: 14, look: [9, 6], head: 7, la: [52, 78], brow: -5 });
    await Bb.set({ ...REST, value: L(3, 22, E(t, 2.05, 2.6)), text: t < 2.05 ? '' : t < 2.5 ? String(floor(L(1, 5, E(t, 2.05, 2.5)))) + 'M' : '5M', mouth: t > 2.2 ? 'laugh' : 'smile', brow: -1, eyes: t > 2.1 && t < 2.45 ? 'wide' : eyes(q, .4), look: [0, t > 2.1 ? 8 : 0], head: sin(q * 5) * 6, la: L2([50, 90], [120, 150], k), ra: L2([-50, -90], [-120, -150], k) });
    return [s, look(c, .1, 1.45, 4.2 - E(t, 1.8, 2.7) * 1.05, L(-.25, 0, E(t, 1.2, 2.4)), 1.08, 0)]; }; } },
// It's how many words you have left.
{ a: 3.3, b: 5.75, make() {
  const s = town({ side: true, lit: .3 }), c = cam(46), K = act(s, 'baker', 1.95, 1.2, .3), S = act(s, 'sailor', 2, 1.2, .3), T = [3.5, 3.95, 4.4, 4.85, 5.25], b = T.map((_, i) => bubble(s, ['lines', 'dots', 'lines', 'star', 'lines'][i], i % 2 ? -1 : 1));
  return async (t, q) => { const spent = (who, n) => n - T.reduce((a, u, i) => a + (i % 2 === who ? floor(7 * cl((q - u) / .3)) : 0), 0), talk = floor(cl((t - 3.5) / .45, 0, 4)) % 2, bob = abs(sin(q * 9)) * .02;
    K.at(-.56, .3, talk ? 0 : bob); S.at(.58, .3, talk ? bob : 0);
    await K.set({ ...REST, value: L(14, 12.5, E(t, 3.5, 5.5)), text: String(spent(0, 812)), turn: 13, look: [9, 0], mouth: talk ? 'smile' : chat(q), brow: talk ? 0 : -6, head: talk ? 4 : sin(q * 9) * 4, la: talk ? [20, 30] : [40 + sin(q * 8) * 12, 112], eyes: eyes(q, .2) });
    await S.set({ ...REST, value: L(10, 9, E(t, 3.5, 5.5)), text: String(spent(1, 346)), turn: -13, look: [-9, 0], mouth: talk ? chat(q, 2) : 'smile', brow: talk ? -6 : 0, head: talk ? sin(q * 9) * 4 : -4, ra: talk ? [-40 - sin(q * 8) * 12, -112] : [-20, -30], eyes: eyes(q, 1.5) });
    T.forEach((u, i) => say(b[i], t, u, i % 2 ? .3 : -.28, 1.8, .7 + i * .02, .56, .85, i % 2 ? -.1 : .1));
    return [s, look(c, L(-.15, .15, E(t, 3.3, 5.8)), 1.4, 4.15 - E(t, 3.3, 5.75) * .35, 0, 1.12, 0)]; }; } },
// At zero, you go silent forever.
{ a: 5.75, b: 8.5, make() {
  const s = town({ side: true, lit: .15 }), c = cam(46), A = act(s, 'elder', 1.95, 1.3, .5), W = act(s, 'sailor', 2, .8), W2 = act(s, 'pal', 1.25, .8), b = bubble(s, 'dots', 1), sun = s.children.find(o => o.isDirectionalLight), h0 = s.userData.hemi.intensity, i0 = sun.intensity;
  return async (t, q) => { const d = E(t, 6.45, 7.3), f = E(t, 6.6, 7.95), dead = t > 6.55; s.userData.hemi.intensity = h0 * (1 - .32 * d); sun.intensity = i0 * (1 - .55 * d);
    A.at(-.16, .4).tint(d > .5 ? '#c9c6da' : '#fff'); await A.set({ ...REST, value: dead ? 0 : 1, text: dead ? '0' : '1', eyes: dead ? (t > 7.75 ? 'closed' : t < 7 ? 'wide' : 'half') : 'open', brow: -10 * d - 2, head: L(0, 9, E(t, 7.2, 8)), look: [t > 7 ? 5 : 0, t > 7 ? 9 : 0], turn: 4 * d, ra: L2([-14, -8], [-38, 118], E(t, 6.55, 6.9)), armsFront: false, la: [L(26, 8, d), L(60, 4, d)] });
    b.visible = t > 6.05; const k = back(t, 6.05, 6.25) * .42; b.scale.set(k * (1 - .15 * f), k, 1); b.material.color.set('#c4c0cc').lerp(new THREE.Color('#8a8896'), E(t, 6.55, 6.9)); b.position.set(.36 + sin(f * 9) * .12, L(1.62, .3, f * f), 1); b.rotation.z = f * 1.1 + sin(f * 9) * .3;
    const w = (t - 7) * 1.15, ph = q * 6.5; W.at(1.9 - w, -.75, abs(cos(ph)) * .04).tint('#9c98b8'); W2.at(2.5 - w, -.6, abs(sin(ph)) * .04).tint('#9c98b8'); const p = walk(ph, 20); await W.set({ ...p, ll: p.ll.map(v => -v), rl: p.rl.map(v => -v), feet: -1, badge: false, turn: -16, mouth: 'smile' }); await W2.set({ ...p, ll: p.rl.map(v => -v), rl: p.ll.map(v => -v), feet: -1, badge: false, turn: -16, mouth: 'smile' });
    return [s, look(c, .05, 1.45, L(3.15, 4.1, E(t, 6.6, 8.5)), .05, .9, 0)]; }; } },
// Noah is ten, and he has three.
{ a: 8.5, b: 11.2, make() {
  const s = town({ side: true, lit: .3 }), c = cam(44), N = act(s, 'noah', 1.5, 1.5, .5), P = [act(s, 'pal', 1.25, .8), act(s, 'baby', 1.1, .8)], b = [bubble(s, 'lines'), bubble(s, 'star')];
  return async (t, q) => { const hit = back(t, 10.42, 10.68), push = E(t, 9.9, 10.5);
    for (const [i, A] of P.entries()) { const x = -1.7 + (t - 8.55 - i * .32) * 2, ph = q * 11 + i; A.at(x, -.7, abs(cos(ph)) * .05, -.05); await A.set({ ...walk(ph, 34, 1), value: 22, text: ['2M', '4M'][i], mouth: 'laugh', turn: 14, brow: -4 }); say(b[i], t, 8.95 + i * .4, x + .1, 1.32, -.4, .4, .7); }
    const seen = t > 8.95 && t < 9.9; N.at(0, .5, 0, 0); await N.set({ ...REST, value: 3, mouth: t > 9.8 ? 'worry' : 'flat', brow: -4 - 8 * push, eyes: t > 10.45 && t < 10.9 ? 'wide' : eyes(q, .9), turn: seen ? L(-10, 12, E(t, 8.95, 9.7)) : 0, look: seen ? [L(-9, 9, E(t, 8.95, 9.7)), 0] : [0, push * 8], head: 5 * push, ra: L2([-14, -8], [-30, -6], push) });
    const [sx, sy] = shake(t, .012 * (t > 10.45 ? 1 - E(t, 10.45, 10.8) : 0));
    return [s, look(c, sx, 1.05 + sy, L(3.0 - (t - 8.5) * .12, 2.25, push) - hit * .22, sx, L(.8, .77, push), .5)]; }; } },
// He spent the rest reading bedtime stories
{ a: 11.2, b: 13.63, make() { return bed(false); } },
// to his little sister, Mia.
{ a: 13.63, b: 15.5, make() { return bed(true); } },
];

function bed(close) {
  const s = bedroom(), c = cam(46), N = act(s, 'noah', 1.5, 1.3, .35), M = act(s, 'mia', 1.25, 1.3, .35), bk = book(s), T = [11.55, 12.15, 12.75, 13.3, 13.85, 14.4], b = T.map((_, i) => bubble(s, ['moon', 'crown', 'ship', 'star', 'moon', 'crown'][i]));
  return async (t, q) => { const u = cl((q - 11.6) / 3.4), n = t > 15 ? 3 : 3 + floor(947 * (1 - u) ** 2.2), rd = t < 14.95;
    N.at(-.36, .1, .32); M.at(.42, .14, .4 + abs(sin(q * 5)) * .015, .06); bk.position.set(-.34, .76, .66); bk.rotation.x = -.35 + sin(t * 2) * .03;
    await N.set({ ...REST, value: L(20, 3, u ** .8), text: String(n), mouth: rd ? chat(q) : 'smile', turn: rd ? 8 : 12, look: rd ? [6 + sin(q * 3) * 3, 7] : [10, 0], eyes: eyes(q, .5), brow: -4 - 2 * sin(q * 4), head: 4 + sin(q * 4) * 3, la: [24, -28], ra: [-24, 28], armsFront: true });
    await M.set({ ...REST, value: 22, text: '3M', mouth: close ? 'laugh' : 'smile', turn: close ? -8 : -14, look: close ? [-7, -9] : [-9, -4], head: -7 + sin(q * 3) * 3, eyes: floor(q * 1.1) % 2 ? 'wide' : eyes(q, 1.3), brow: -2, ra: close ? L2([-14, -8], [-40, -140], E(t, 14, 14.4)) : [-14, -8] });
    T.forEach((k, i) => say(b[i], t, k, -.1, close ? 1.58 : 1.66, .75 + i * .02, close ? .38 : .46, close ? .95 : 1.15, [-.32, .42, .05][i % 3]));
    return [s, close ? look(c, .25, 1.45, 3.35 - E(t, 13.6, 15.5) * .3, L(.02, .1, E(t, 13.6, 14.8)), 1.1, 0) : look(c, L(-.2, 0, E(t, 11.2, 13.6)), 1.7, 4.4 - E(t, 11.2, 13.6) * .45, 0, 1.12, 0)]; };
}
