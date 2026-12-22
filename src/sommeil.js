// ÉPISODE — « What If You Never Slept Again? » (15 min, anglais). Un module par chapitre, temps calés sur la voix.
import { ouvre, prepare, plans as LISTE, T } from './ep.js';
export const DUREE = 900;
await ouvre('sommeil');
const CH = (new URLSearchParams(location.search).get('ch') || '01,02,03,04,05,06,07,08,09,10,11').split(',');
for (const c of CH) await import(`./sommeil/ch${c}.js`);
export const plans = F => prepare(F);
