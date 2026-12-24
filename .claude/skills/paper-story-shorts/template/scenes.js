// DEMO: replace it with your own story. One entry per shot: a..b in seconds, taken from story/words.json.
import { town, room, Actor, mat, THREE } from '../engine/world.js';
import { E, O, back, L, L2, mix, cam, look, blink, walk, label, pop } from '../engine/helpers.js';
import { REST, put, B, shake } from '../engine/props.js';

export const SCENES = [
{ a: 0, b: 3, make() {                                    // make() builds the set once
  const s = town({ side: true, lit: .4 }), c = cam(46), H = new Actor(s, 'hero', { h: 2, res: 1.2, light: .5 }), cost = label(s, '-1', '#e2362c');
  return async (t, q) => {                                // t: smooth time (camera, props). q: time in 1/15 s steps (paper-puppet poses)
    const x = t * .8 - 1.2, ph = q * 6; H.at(x, .5, Math.abs(Math.cos(ph)) * .04);
    await H.set({ ...walk(ph, 22), value: t < 1.5 ? 12 : 11, mouth: t > 1.4 && t < 1.8 ? 'open' : 'smile', turn: 14, look: [8, 0], eyes: blink(q, .3) ? 'closed' : 'open' });
    pop(cost, t, 1.5, x + .1, 2.1, .7, .9); return [s, look(c, x, 1.2, 5 - t * .2, x, 1.2, 0)]; }; } },
{ a: 3, b: 6, make() {
  const s = room(), c = cam(44), H = new Actor(s, 'hero', { h: 2, res: 1.3, light: .6 }), F = new Actor(s, 'friend', { h: 1.85, res: 1.3, light: .4 });
  return async (t, q) => { const k = E(t, 3.4, 3.9), z = O(t, 4.4, 4.9);
    H.at(-.75, .4); await H.set({ ...REST, value: t < 4.4 ? 1 : 0, turn: 12, look: [9, 0], mouth: t > 4.4 ? 'worry' : 'open', brow: -8 * k, la: L2([14, 8], [60, 100], k) });
    F.at(.75, .4); await F.set({ ...REST, value: 17, turn: -12, look: [-9, 0], eyes: 'wide', mouth: 'flat', brow: -6 * k });
    return [s, look(c, 0, 1.3, 5 - z * 1.1, L(0, -.35, z), 1.2, 0)]; }; } },
];
