// vérifie que toutes les ancres d'un épisode existent : node tools/ancres.mjs sommeil
import fs from 'node:fs'; const ep = process.argv[2] || 'sommeil', T = JSON.parse(fs.readFileSync(`episodes/${ep}/temps.json`)), L = Object.fromEntries(T.lignes.map(l => [l.id, l])), n = s => s.toLowerCase().replace(/[^a-z0-9]/g, ''); let ko = 0, D = [];
for (const f of fs.readdirSync(`src/${ep}`)) { const s = fs.readFileSync(`src/${ep}/${f}`, 'utf8'); for (const m of s.matchAll(/['"](\d\d\.\d\d)(\^)?(?:@(\w[\w']*)(?:#(\d))?)?([+-][\d.]+)?['"]/g)) { const l = L[m[1]]; if (!l || (m[3] && (/'/.test(m[3]) || !l.w.filter(w => n(w[0]).startsWith(m[3]))[(m[4] || 1) - 1]))) { console.log(f, 'ancre introuvable', m[0], l?.txt); ko++; } } }
console.log(ko ? ko + ' erreurs' : 'ancres OK');
