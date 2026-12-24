// Plays story/scenes.js on the voice timing of story/words.json. frame(n) returns one JPEG.
import { Stage } from './world.js';
import { back } from './helpers.js';
import { SCENES } from '../story/scenes.js';
import { CAPTION } from '../story/style.js';
const W = 1080, H = 1920, PLANS = SCENES;
const MOTS = await (await fetch('/story/words.json')).json().catch(() => []);   // [word, start, end, colour?]
const FORTS = Object.fromEntries(MOTS.map((m, i) => [i, m[3]]).filter(x => x[1]));
// Caption groups: 2-4 words, max 20 characters, never across a sentence.
const GROUPES = [];
for (let i = 0; i < MOTS.length;) { let j = i; while (j < MOTS.length - 1 && (!/[.,!?;:”"]$/.test(MOTS[j][0]) || /^(Mr|Mrs|Dr|Ms)\.$/.test(MOTS[j][0]))) j++;
  const ws = MOTS.slice(i, j + 1).map(m => m[0]), memo = {};
  const cut = a => { if (a === ws.length) return [0, []]; if (memo[a]) return memo[a]; let r = null; for (let b = a + 1; b <= Math.min(ws.length, a + 4); b++) { const l = ws.slice(a, b).join(' ').length; if (l > 20 && b > a + 1) break; const q = cut(b), c = q[0] + (20 - l) ** 2 / 20 + 3 + (b - a === 1 && ws.length > 1 ? 8 : 0) + (/^(a|the|his|her|at|in|of|Mr\.)$/.test(ws[b - 1]) ? 3 : 0); if (!r || c < r[0]) r = [c, [[a, b], ...q[1]]]; } return memo[a] = r; };
  GROUPES.push(...cut(0)[1].map(([a, b]) => [i + a, i + b])); i = j + 1; }

await document.fonts.load('900 100px M'); const stage = new Stage(W, H), out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d');
const vg = g.createRadialGradient(W / 2, H / 2, H * .34, W / 2, H / 2, H * .62); vg.addColorStop(0, '#0b061c00'); vg.addColorStop(1, '#0b061c99');
let cur, fn;
function sub(t) { const i = GROUPES.findIndex(([a, b], n) => t >= MOTS[a][1] - .04 && t < Math.min(MOTS[b - 1][2] + .35, n + 1 < GROUPES.length ? MOTS[GROUPES[n + 1][0]][1] - .04 : 99)); if (i < 0) return; const [a, b] = GROUPES[i];
  g.save(); g.font = '900 100px M'; g.lineJoin = 'round'; const ws = MOTS.slice(a, b).map(m => g.measureText(m[0]).width), gap = MOTS.slice(a, b).map((m, i) => i === b - a - 1 || m[0].endsWith('-') ? 0 : 28), tot = ws.reduce((p, q) => p + q, 0) + gap.reduce((p, q) => p + q, 0), k = Math.min(1, 960 / tot) * (.82 + .18 * back(t, MOTS[a][1] - .04, MOTS[a][1] + .12)); g.translate(W / 2, CAPTION.y); g.scale(k, k); for (const outline of [1, 0]) { let x = -tot / 2;
  for (let n = a; n < b; n++) { const said = t >= MOTS[n][1] - .03, act = said && t < (n + 1 < b ? MOTS[n + 1][1] : 99) - .03; g.save(); g.translate(x + ws[n - a] / 2, 0); const z = act ? 1.08 : 1; g.scale(z, z); g.textAlign = 'center'; g.lineWidth = 26; g.strokeStyle = '#140d24'; if (outline) g.strokeText(MOTS[n][0], 0, 0); g.fillStyle = said && FORTS[n] ? FORTS[n] : act ? CAPTION.active : '#fff'; if (!outline) g.fillText(MOTS[n][0], 0, 0); g.restore(); x += ws[n - a] + gap[n - a]; } } g.restore(); }
window.frame = async n => { const t = n / 30, q = Math.floor(n / 2) / 15, P = PLANS.find(p => t < p.b) || PLANS.at(-1); if (P !== cur) { cur = P; fn = P.make(); } const [s, c] = await fn(t, Math.max(q, P.a)); g.drawImage(stage.draw(s, c), 0, 0); g.fillStyle = vg; g.fillRect(0, 0, W, H); sub(t); return out.toDataURL('image/jpeg', .94).slice(23); };
window.duration = PLANS.at(-1).b;
window.ready = true;
