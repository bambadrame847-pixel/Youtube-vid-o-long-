// STYLE TEST: the cast and the key moments. The real shots come after the look is approved.
import { town, Actor } from '../engine/world.js';
import { L, cam, look } from '../engine/helpers.js';
import { REST } from '../engine/props.js';
import { handAt } from '../engine/characters.js';
import { cliff, kite, bedroom, book } from './sets.js';

export const SCENES = [
{ a: 0, b: 8.5, make() {
  const s = town({ side: true, lit: .3 }), c = cam(46), a = (n, h, res = 1, light = 0) => new Actor(s, n, { h, res, light });
  const N = a('noah', 1.5, 1.2, .4), M = a('mia', 1.2, 1.2, .4), E = a('elder', 1.95), K = a('baker', 1.95), S = a('sailor', 2);
  return async t => { E.at(-1.02, -.7); K.at(.02, -1.1); S.at(1.04, -.7); N.at(-.45, .6); M.at(.47, .6);
    await E.set({ ...REST, value: 4, text: '41', brow: -5 }); await K.set({ ...REST, value: 14, text: '80K', mouth: 'smile', la: [30, 60] }); await S.set({ ...REST, value: 10, text: '9K', mouth: 'smug' });
    await N.set({ ...REST, value: 3, mouth: 'flat', brow: -7, turn: 5, look: [5, 0] }); await M.set({ ...REST, value: 22, text: '3M', mouth: 'laugh', brow: -4, la: [135, 160], turn: -5, look: [-4, 0] });
    return [s, look(c, 0, 1.5, 5.2, 0, .8, 0)]; }; } },
{ a: 8.5, b: 25, make() {
  const s = bedroom(), c = cam(46), N = new Actor(s, 'noah', { h: 1.5, res: 1.3, light: .4 }), M = new Actor(s, 'mia', { h: 1.25, res: 1.3, light: .4 }), b = book(s);
  return async t => { N.at(-.36, .1, .32); M.at(.42, .14, .4, .06); b.position.set(-.34, .76, .66); b.rotation.x = -.35;
    await N.set({ ...REST, value: 9, text: '214', mouth: 'open', turn: 8, look: [6, 6], head: 4, la: [24, -28], ra: [-24, 28], armsFront: true }); await M.set({ ...REST, value: 22, text: '3M', mouth: 'smile', turn: -14, look: [-9, 5], head: -8, eyes: 'wide' });
    return [s, look(c, 0, 1.7, 4.1, 0, 1.08, 0)]; }; } },
{ a: 25, b: 64, make() {
  const s = cliff(), c = cam(46), N = new Actor(s, 'noah', { h: 1.5, res: 1.2, light: .5 }), M = new Actor(s, 'mia', { h: 1.2, res: 1.2, light: .4 }), k = kite(s);
  return async t => { s.userData.move(t); const mp = { ...REST, value: 22, text: '3M', mouth: 'laugh', turn: 16, look: [7, -10], head: 9, brow: -5, la: [140, 150], ra: [-40, -70], ll: [48, 30], rl: [-3, -3], feet: 1 };
    N.at(-1.2, .55, 0, -.1); await N.set({ ...REST, value: 1, mouth: 'open', eyes: 'wide', brow: -13, turn: 16, look: [9, 0], la: [98, 92], ra: [-60, -20], ll: [38, 12], rl: [-30, -55], feet: 1 });
    M.at(.0, .55, 0, -.06); await M.set(mp); const h = handAt(mp, 'la', 1.2); k([h[0] + .06, h[1], .6], [.5, 2.45, .3], t);
    return [s, look(c, -.1, .75, 5.7, -.42, .5, 0)]; }; } },
{ a: 64, b: 85, make() {
  const s = cliff({ clear: 1 }), c = cam(46), N = new Actor(s, 'noah', { h: 1.5, res: 1.3, light: .6 }), M = new Actor(s, 'mia', { h: 1.2, res: 1.3, light: .6 });
  return async t => { s.userData.move(t); const o = { ...REST, eyes: 'closed', mouth: 'smile', brow: -6 };
    N.at(-1.05, .4, 0, -.03); await N.set({ ...o, value: 22, text: '1K', head: 8, turn: 6, la: [52, 84] }); M.at(-.42, .52, 0, .06); await M.set({ ...o, value: 22, text: '3M', head: -9, turn: -6, ra: [-100, -96], la: [12, -20] });
    return [s, look(c, -.5, .95, 4.4, -.68, .55, 0)]; }; } },
];
