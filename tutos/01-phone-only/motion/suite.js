import * as o from './lib.js';
import c1 from './c1.js'; import c2 from './c2.js'; import c3 from './c3.js';
const { fonds, ambiances, clip, $, majActeurs, majTextes, majVideos, majFonds, suivis, plan } = o;
ambiances.push([0, t => clip('lb', 73.5 + (t * .5) % 7)]); c1(); c2(); c3(); fonds.sort((a, b) => a[0] - b[0]); ambiances.sort((a, b) => a[0] - b[0]);
const noir = $('#noir'); window.seek = async t => { majActeurs(t); majTextes(t); for (const f of suivis) f(t); await Promise.all([majVideos(t), majFonds(t)]); const x = o.X('film'); noir.style.opacity = Math.max(1 - o.cl((t - 20.4) / .5), o.cl(1 - Math.abs(t - x.t + .1) / .3), o.cl(1 - Math.abs(t - x.t - x.d) / .3), o.cl((t - plan.fin + .5) / .5)); };
window.reperes = { fonds, plan, bruits: o.bruits }; window.duree = plan.fin; await window.seek(21); window.ready = true;
