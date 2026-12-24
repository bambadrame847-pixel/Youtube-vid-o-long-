import { Stage } from './monde.js';
import { W, H, back } from './outils.js';
import { MOTS, GROUPES, FORTS } from './mots.js';
import { PLANS as P1 } from './plans1.js';
import { PLANS as P2 } from './plans2.js';
const PLANS = [...P1, ...P2];

await document.fonts.load('900 100px M'); const stage = new Stage(W, H), out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d');
const vg = g.createRadialGradient(W / 2, H / 2, H * .34, W / 2, H / 2, H * .62); vg.addColorStop(0, '#0b061c00'); vg.addColorStop(1, '#0b061c99');
let cur, fn;
function sub(t) { const i = GROUPES.findIndex(([a, b], n) => t >= MOTS[a][1] - .04 && t < Math.min(MOTS[b - 1][2] + .35, n + 1 < GROUPES.length ? MOTS[GROUPES[n + 1][0]][1] - .04 : 99)); if (i < 0) return; const [a, b] = GROUPES[i];
  g.save(); g.font = '900 100px M'; g.lineJoin = 'round'; const ws = MOTS.slice(a, b).map(m => g.measureText(m[0]).width), gap = MOTS.slice(a, b).map((m, i) => i === b - a - 1 || m[0].endsWith('-') ? 0 : 28), tot = ws.reduce((p, q) => p + q, 0) + gap.reduce((p, q) => p + q, 0), k = Math.min(1, 960 / tot) * (.82 + .18 * back(t, MOTS[a][1] - .04, MOTS[a][1] + .12)); g.translate(W / 2, 1420); g.scale(k, k); for (const trait of [1, 0]) { let x = -tot / 2;
  for (let n = a; n < b; n++) { const said = t >= MOTS[n][1] - .03, act = said && t < (n + 1 < b ? MOTS[n + 1][1] : 99) - .03; g.save(); g.translate(x + ws[n - a] / 2, 0); const z = act ? 1.08 : 1; g.scale(z, z); g.textAlign = 'center'; g.lineWidth = 26; g.strokeStyle = '#140d24'; if (trait) g.strokeText(MOTS[n][0], 0, 0); g.fillStyle = said && FORTS[n] ? FORTS[n] : act ? '#ffe27a' : '#fff'; if (!trait) g.fillText(MOTS[n][0], 0, 0); g.restore(); x += ws[n - a] + gap[n - a]; } } g.restore(); }
window.frame = async n => { const t = n / 30, q = Math.floor(n / 2) / 15, P = PLANS.find(p => t < p.b) || PLANS.at(-1); if (P !== cur) { cur = P; fn = P.make(); } const [s, c] = await fn(t, Math.max(q, P.a)); g.drawImage(stage.draw(s, c), 0, 0); g.fillStyle = vg; g.fillRect(0, 0, W, H); sub(t); return out.toDataURL('image/jpeg', .94).slice(23); };
window.ready = true;
