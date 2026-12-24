# Writing scenes

Units are metres. Characters stand at y = 0, about 1.8-2 tall. The camera looks towards -z. Frame: 1080x1920, 30 fps.
See `story/scenes.js` for a working example.

```js
export const SCENES = [ { a: 0, b: 3.2, make() { /* build the set once */ return async (t, q) => { /* move things */ return [scene, camera]; }; } }, ... ];
```
Shots must touch: each `a` equals the previous `b`, the first is 0. `t` is film time in seconds (not shot time): use it for the camera and props. `q` is `t` in 1/15 s steps: use it for poses, it gives the paper-puppet feel. No `Math.random()` or clocks: every frame must depend on `t` only.

## Sets (`engine/world.js`)
- `town({ side, lit, dusk })`: a street seen in depth, or a facade when `side: true`. `lit` 0-1 = lit windows, `dusk: 0` = night. `lightUp(scene, k)` lights the town during a shot.
- `room()`: wall at z = -1.2, window right, picture left.
- Anything else: build it with `new THREE.Scene()`, lights, `mat(colour)` and `put(scene, geometry, material, x, y, z, rx, ry, rz)`. A new set per story keeps films different.

## Characters
`const H = new Actor(scene, 'hero', { h: 2, res: 1.2, light: .5 })`: `res` 1.2+ for close-ups, .5 for a crowd. `light` = glow of the badge, at most .6 close to the camera, 0 for extras.
`H.at(x, z, y, tilt, rot)` places it. `H.tint('#556')` darkens it. `await H.set(pose)` draws it.

| Pose key | Meaning |
|---|---|
| `la`, `ra`, `ll`, `rl` | arms and legs `[upper, lower]` in degrees. 0 = down. `la` positive = out to the right of the picture, `ra` negative = out to the left. 90 = level, 160 = up |
| `head`, `lean`, `turn` | head tilt, body lean, face turned (-20..20) |
| `eyes` | `open` `closed` `wide` `half` |
| `mouth` | `flat` `smile` `open` `laugh` `worry` `smug` |
| `brow` | negative = worried, positive = angry |
| `look` | pupils `[x, y]`, about -10..10 |
| `value`, `text` | badge level (0..max), optional other text |
| `badge: false`, `back: true`, `armsFront: true` | no badge, seen from behind, arms over the body |
| `leg` | leg length, 1 = standing. Sitting: `leg: .3` with `y = sitY(h, .3) + seat height` and z in front of the seat (`chair`: y + .5, z .5) |

Start from `{ ...REST, ... }`. Ready-made: `walk(phase, amplitude, run)` (18-25 walking, 40 with `run: 1` running), `dance(q, strength, i)`, `blink(q, offset)`, `hugPair(A, B, x, z, k, valueA, valueB)`. `mix(poseA, poseB, k)` blends two poses.

## Motion
`E(t, start, end)` smooth 0->1, `O` fast then soft, `back` with a bounce. `L(a, b, k)` and `L2` interpolate. `look(cam(46), x, y, z, tx, ty, tz)` sets the camera. A camera that always moves a little keeps a still scene alive. `shake(t, amount)` returns `[x, y]`.

## Props and effects (`engine/props.js`, `engine/helpers.js`)
`chair`, `clock(scene, x, y)`, `web`, `bike`, `bag`, `cart`, `pigeon`, `wheel(r)`, `confetti(scene, n)`, `hearts(scene, n)`, `fireworks`, `streaks` (speed lines), `label(scene, '-1', colour)` with `pop(label, t, t0, x, y, z, duration, size)`. Read the function before using it: some return the object, others an update function. Build new props the same way from boxes, cylinders and `THREE.Shape`.

## Framing
- Captions sit at 74% of the height: keep faces and badges in the upper 65%.
- With `cam(46)`, a 2 m character fills the shot at distance 3, is seen whole at 5, and two people side by side need 5.5.
- The vertical frame is narrow: at distance 5 only about 2.4 m are visible in width.

## Sound (`story/sound.json`)
`{ "duration": 74, "music": [{ "from": 0, "to": 12, "mood": "playful", "gain": 1 }], "fx": [{ "t": 3.2, "name": "pop", "gain": 1 }] }`. `t` can be a list. Leave gaps between music parts: silence before the big moment works best.
- moods: `playful` `happy` `party` `warm` `sad` `tense` `silence`
- fx: `whoosh` `chime` `sparkle` `pop` `beep` `sad` `alarm` `step` `tick` `thud` `heartbeat` `zap` `skid` `scratch` `powerdown` `rise` `rumble` `pass` `flap` `wind` `firework` `coin` `splash`

## If something breaks
- A blank or missing shot: read the page errors that `render.mjs` prints.
- No browser: `npm i playwright && npx playwright install chromium`. If the network refuses it, tell the person which host to allow.
- Too slow: lower `res` on extras, remove the `light` of extras.
