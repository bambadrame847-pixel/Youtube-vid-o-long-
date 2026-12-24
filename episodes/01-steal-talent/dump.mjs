/* plans.json (rôle, texte) et textes à envoyer à la synthèse, découpés en morceaux */
import fs from 'node:fs'; import { PLANS } from './episode.js';
const N = { N: 0, H: 0, G: 1, O: 2, J: 3, B: 4, W: 5, S: 6 };
const coupe = ["J: Nice glove", "Tuesday. Math", "Wednesday. Sal", "Thursday. The toast", "O: Milo? Are you asleep", "So you panic", "Three hundred people.", "By Monday"];
const parts = [[]]; const plans = [];
for (const p of PLANS) { if (!p.txt) continue; const m = p.txt.match(/^([A-Z]): (.*)$/), r = m ? m[1] : 'N', x = m ? m[2] : p.txt;
  if (coupe.some(c => p.txt.startsWith(c))) parts.push([]); plans.push([r, x]);
  parts.at(-1).push([r, x.replace(/\b[A-Z]{2,}\b/g, w => w === 'TV' || w === 'PM' ? w : w === 'AAAH' ? 'Aaaah' : w.toLowerCase())
    .replace(/^[a-z]/, c => c.toUpperCase())]); }
fs.writeFileSync('vo/plans.json', JSON.stringify(plans));
parts.forEach((P, i) => { let o = '', last = null; for (const [r, x] of P) { if (r !== last) o += `<|speaker:${N[r]}|>`; else o += ' '; o += x; last = r; } console.log(`\n== p${i + 1} ${Buffer.byteLength(o)}\n` + o); });
