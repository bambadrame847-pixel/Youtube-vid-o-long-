/* ÉPISODE 1 — WHAT IF YOU COULD STEAL ANYONE'S TALENT? Assemble histoire, voix, personnages, décors, caméra. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { chaineImage } from '../../studio/image.js'; import { trait } from '../../studio/trait.js'; import { toon } from '../../studio/matiere.js';
import { vue, avance, vie, ease, seg, clamp, lerp, ressort } from '../../studio/mouvement.js';
import { DEFS, perso, gant, figurant } from './personnages.js';
import { DECORS } from './decors.js'; import { OBJ } from './objets.js'; import { pigeon } from './animaux.js';
import { pose, regard, trajet } from './anime.js'; import { foule } from './foule.js'; import { schema, etiquette } from './schema.js';
const { sin, cos, PI, abs, min, max, hypot, atan2 } = Math, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), D2 = PI / 180;
const params = new URLSearchParams(location.search), hauteur = +(params.get('h') ?? 1440);
const mini = params.has('mini'), { PLANS } = await import(mini ? './miniature.js' : './episode.js'); /* ?mini=1 : scène posée exprès pour la miniature */
const police = new FontFace('Baloo', 'url(/node_modules/@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff2)', { weight: '800' }); document.fonts.add(await police.load());
const { DUR, TM, ENV } = mini ? { DUR: PLANS.length * 3, TM: PLANS.map((p, i) => i * 3), ENV: [0] } : await (await fetch(new URL('./times.json', import.meta.url))).json();
const SHOTS = TM.map((a, i) => [a, TM[i + 1] ?? DUR]);
const cam = new THREE.PerspectiveCamera(32, 16 / 9, .05, 60), I = chaineImage(cam, hauteur);
const out = document.getElementById('image'); out.width = I.w; out.height = I.h; const x2 = out.getContext('2d');
const envMap = new THREE.PMREMGenerator(I.R).fromScene(new RoomEnvironment(), .04).texture;

/* =========== ÉTAT DE CHAQUE PLAN, calculé une fois d'avance =========== */
const E = []; {
  const nouv = (c, t0) => ({ a: ['rest', 'rest'], f: 'blase', l: null, hold: null, tr: 0, ...c, ev: { a: [{ t0, v: c.a ?? ['rest', 'rest'] }], f: [{ t0, v: c.f ?? 'blase' }], l: [{ t0, v: c.l ?? null }] } });
  let S = null;
  PLANS.forEach((p, i) => {
    const t0 = SHOTS[i][0], dur = SHOTS[i][1] - t0;
    if (p.set) S = { set: p.set, amb: p.amb, debut: i, v: {}, vk: {}, cast: {}, obj: {}, fil: null, schema: 0 };
    else S = { ...S, v: { ...S.v }, vk: { ...S.vk }, cast: { ...S.cast }, obj: { ...S.obj } };
    for (const id in S.cast) { const c = S.cast[id] = { ...S.cast[id], ev: { ...S.cast[id].ev }, act: null }; if (c.to) { c.p = [c.to[0], c.to[1], c.p[2]]; c.to = null; } }
    if (p.v) for (const k in p.v) if (S.v[k] !== p.v[k]) { S.vk[k] = { t0: p.set ? -99 : t0, de: S.v[k] ?? 0 }; S.v[k] = p.v[k]; }
    if (p.set) for (const id in p.cast) S.cast[id] = nouv(p.cast[id], t0 - 3);
    else for (const id of [...Object.keys(DEFS), 'x1', 'x2', 'x3', 'x4', 'x5']) if (id in p) {
      const u = p[id]; if (u === null) { delete S.cast[id]; continue; } const c = S.cast[id]; if (!c) { S.cast[id] = nouv(u, t0 - 3); continue; }
      const coupe = u.p && hypot(u.p[0] - c.p[0], u.p[1] - c.p[1]) > .02; Object.assign(c, u); if (!('to' in u)) c.to = null;
      for (const k of ['a', 'f', 'l']) if (k in u) c.ev[k] = [...c.ev[k], { t0: t0 + (u.lie !== undefined ? -.35 : coupe ? -.12 : .02), v: u[k] }].slice(-4);
    }
    if (p.set && p.cast) for (const id in p.cast) S.cast[id].act = p.cast[id].act ?? null;
    if ('fil' in p) S.fil = p.fil ? { q: p.fil, t0, n: i } : null; else if (S.fil && S.fil.q[2] !== 0 && i > S.fil.n + 1) S.fil = null;
    if ('schema' in p) S.schema = p.schema;
    if (p.o_) for (const k in p.o_) { const o = p.o_[k]; S.obj[k] = { ...o, t0, dur, avant: S.obj[k] }; }
    for (const id in S.cast) { const c = S.cast[id]; c.dur = dur; if (c.g !== undefined && !c.g) delete c.g; }
    E.push({ ...S, i, t0, dur, p });
  });
}
const role = PLANS.map(p => p.txt.match(/^([A-Z]): /)?.[1].toLowerCase() ?? null);
let iCour = 0; const env = t => { const k = t * 100, a = Math.floor(k); return lerp(ENV[a] ?? 0, ENV[a + 1] ?? 0, k - a); };
const ctx = { lacet: {}, table: .75,
  voix: (id, t) => role[iCour] === id ? clamp((env(t - .01) * .35 + env(t + .015) * .4 + env(t + .04) * .25) * 1.05 - .06) : 0,
  geste: (id, t) => { if (role[iCour] !== id) return 0; let s = 0; for (let k = -6; k <= 6; k++) s += env(t + k * .04); return s / 13 * seg(t, SHOTS[iCour][0], SHOTS[iCour][0] + .25); } };

/* =========== SCÈNES, construites au premier besoin =========== */
const scenes = {}, gens = {}, choses = {};
function lieu(nom) {
  if (scenes[nom]) return scenes[nom];
  const D = DECORS[nom](), S = new THREE.Scene(); S.background = new THREE.Color(D.fond); S.environment = envMap; S.environmentIntensity = D.env ?? .34; S.add(D.G); if (mini && D.pigeon) (D.pigeon.G ?? D.pigeon).visible = false;
  const he = new THREE.HemisphereLight(...(D.hemi ?? [0xfff6ec, 0xb99080, 1.2])); S.add(he);
  const [p, c, k] = D.soleil, so = new THREE.DirectionalLight(c, k), r = D.dehors ? 7.5 : nom === 'theater' ? 6.5 : 4.4; so.position.set(...p); so.castShadow = true; so.shadow.mapSize.set(4096, 4096); so.shadow.radius = 5; so.shadow.intensity = nom === 'court' ? .8 : .5; so.shadow.bias = -.0005; so.shadow.normalBias = .018; const sc = so.shadow.camera; sc.left = sc.bottom = -r; sc.right = sc.top = r; sc.near = .1; sc.far = 26; so.position.multiplyScalar(1.8); if (!D.dehors) { /* plafond et mur avant ne bloquent pas le soleil */ D.G.traverse(o => { if (o.isMesh && o.geometry.type === 'PlaneGeometry') o.castShadow = false; }); } S.add(so);
  let la = null; if (D.lampe) { la = new THREE.PointLight(D.lampe[1], D.lampe[2], 9, 1.6); la.position.set(...D.lampe[0]); S.add(la); }
  let sp = null; if (D.spot) { sp = new THREE.SpotLight(0xfff2cc, 46, 14, .2, .45, 1.6); sp.position.set(-.6, 4.3, 2.0); sp.target.position.set(0, 1.3, -1.85); S.add(sp, sp.target); }
  const ap = new THREE.DirectionalLight(0xfff4ee, nom === 'street' ? .95 : D.dehors ? .55 : nom === 'theater' ? 1.15 : .9); S.add(ap, ap.target); /* lumière d'appoint, vient de la caméra */ D.G.traverse(o => { if (o.isMesh && !D.dehors && new THREE.Box3().setFromObject(o).min.y > 1.95) o.castShadow = false; });
  const L = { nom, D, S, he, so, ap, la, sp, base: [he.intensity, k, D.lampe?.[2]], meubles: [] }; D.G.updateMatrixWorld(true); D.G.traverse(o => { if (o.userData.meuble) { const b = new THREE.Box3().setFromObject(o); L.meubles.push({ o, b }); } });
  if (nom === 'kitchen' || nom === 'street') { L.pig = pigeon(); const q = D.pigeon ?? D.pigeon2; L.pig.G.position.set(q[0], q[1], q[2]); L.pig.G.rotation.y = q[3]; S.add(L.pig.G); }
  if (D.pub) L.foule = foule(S, D.pub);
  if (D.mic) { L.mic = OBJ.mic(); L.mic.position.set(...D.mic); L.mic.scale.setScalar(.84); S.add(L.mic); }
  return scenes[nom] = L;
}
function acteur(id, c, lieuNom) {
  const k = id === 'h' ? (c.g ? 'h1' : 'h0') : id[0] === 'x' ? id + lieuNom : id; if (!gens[k]) { const P = gens[k] = id[0] === 'x' ? figurant(+id[1] * 3 + lieuNom.length) : perso(DEFS[id]); if (k === 'h1') gant(P, 1); }
  return gens[k];
}
const chose = k => choses[k] ??= (() => { const n = k.replace(/\d$/, ''), o = OBJ[n](); o.userData.n = n; return o; })();

/* =========== LES FILS d'or et de calme =========== */
const NS = 14, mOr = toon(0xffc21f, { emissive: 0xffa800, emissiveIntensity: .75 }), mBl = toon(0x59bdf7, { emissive: 0x2a8fe8, emissiveIntensity: .7 });
const fils = Array.from({ length: 6 }, (_, i) => { const bleu = i % 2, m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(V(), V(0, 1, 0)), 28, .012, 10), bleu ? mBl : mOr); trait(m, .006); m.frustumCulled = false; m.userData.encre.frustumCulled = false; const P = Array.from({ length: 5 }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(.034, 20, 14), bleu ? mBl : mOr); trait(b, .006); return b; }); return { m, P, bleu }; });

/* halo des fils et onde de lumière : passe posée AVANT l'encre */
const halo = new ShaderPass({ uniforms: { tDiffuse: { value: null }, seg: { value: Array.from({ length: 6 * NS }, () => new THREE.Vector4()) }, co: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, asp: { value: 16 / 9 }, onde: { value: new THREE.Vector4(0, 0, 0, 0) }, teinte: { value: new THREE.Vector4(1, 1, 1, 0) } },
  vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform vec4 seg[${6 * NS}],co[6],onde,teinte;uniform float asp;
  void main(){vec4 c=texture2D(tDiffuse,u);vec2 p=vec2(u.x*asp,u.y);vec3 a=vec3(0.);
    for(int f=0;f<6;f++){if(co[f].w<=0.)continue;float m=9.;
      for(int i=0;i<${NS};i++){vec4 s=seg[f*${NS}+i];vec2 d=s.zw-s.xy,q=p-s.xy;float h=clamp(dot(q,d)/(dot(d,d)+1e-6),0.,1.);m=min(m,length(q-d*h));}
      a+=co[f].rgb*co[f].w*(exp(-m*m/.0011)*.5+exp(-m*m/.012)*.22);}
    float r=length(p-onde.xy),o=exp(-pow((r-onde.z)/.055,2.))*onde.w;a+=vec3(1.,.78,.25)*o*.5;
    vec3 k=c.rgb*mix(vec3(1.),teinte.rgb,teinte.a);gl_FragColor=vec4(1.-(1.-k)*(1.-min(a,vec3(.95))),c.a);}` });
I.comp.insertPass(halo, I.comp.passes.length - 1);
const ecran = v => { const q = v.clone().project(cam); return [(q.x * .5 + .5) * 16 / 9, q.y * .5 + .5, q.z]; };

/* =========== CAMÉRA =========== */
const TAILLE = { close: [1.27, 1.32], mid: [1.02, 1.85], full: [.84, 2.35], xc: [1.34, .98] };
const lireCam = p => { const m = p.cam.split(' '); if (m[0] === 'SCHEMA') return { k: 'S' }; if (m[0].startsWith('W:')) return { k: 'W', w: m[0].slice(2) }; if (m[0] === 'two') return { k: 'two', a: m[1], b: m[2], az: +(m[3] ?? 0), el: +(m[4] ?? 3), mv: m[5] ?? '' }; return { k: m[0], s: m[1], az: +(m[2] ?? 0), el: +(m[3] ?? 3), mv: m[4] ?? '' }; };
const centre = (P, k, z = 0) => { const y = TAILLE[k][0]; return V(0, y, z).applyMatrix4(P.corps.matrixWorld); };
/* point stable du sujet : sans les tremblements ni la respiration */
function sujet(id, c, P, k, tp) { const q = trajet(c, tp), y = TAILLE[k][0], e = P.e; if (c.lie) return centre(P, k); let yy = (c.h ?? 0) + y * e; if (c.sit > 0) yy = c.sit + .1 * e + (y - P.HANCHE) * e; if (c.stairs) yy = P.root.position.y + y * e; return V(q.x, yy, q.z); }

/* =========== UNE IMAGE =========== */
const cache = {};
function dessine(t, essai) {
  t = clamp(t, 0, DUR - .001); let i = 0, lo = 0, hi = SHOTS.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (TM[m] <= t) lo = m; else hi = m - 1; } i = iCour = lo;
  const s = E[i], tp = t - s.t0, u = clamp(tp / s.dur), K = lireCam(s.p);
  if (K.k === 'S') { schema(x2, I.w, I.h, s.schema, tp, s.schema - 1); return; }
  const L = lieu(s.set), D = L.D, S = L.S, act = {}; ctx.table = D.table; ctx.bord = s.set === 'kitchen' || s.set === 'class';
  /* scalaires du décor : fondus courts */
  const v = { flame: 0, glove: 0, pop: 0, leaf: 0, board: 0, spin: 0, closet: 0, day: 0, door: 0, leaves: 0, pig: 0, crowd: 0, spot: 0 }, dv = {}; for (const k in s.v) { const q = s.vk[k], d = t - q.t0; dv[k] = d; v[k] = ['flame', 'closet', 'door', 'pop'].includes(k) ? lerp(q.de, s.v[k], ressort(d - .05, k === 'pop' ? 22 : 9, .8)) : s.v[k]; } if (s.v.pop !== 1) delete dv.pop; if (dv.pop !== undefined && s.vk.pop.t0 < 0) dv.pop = t - SHOTS[s.debut][0] - .15;
  /* panier : temps depuis le passage dans l'anneau */
  let panier = 9; for (const k in s.obj) { const o = s.obj[k]; if (o.fly > 1) { const a = depart(o), f = duree(o); panier = min(panier, t - a - f > 0 ? t - a - f : 9); } }
  D.maj(v, t, dv, { panier });
  for (const k in gens) gens[k].root.visible = false; for (const k in choses) choses[k].visible = false;
  if (D.nuit) { const n = D.nuit(v); L.he.intensity = L.base[0] * (n ? .62 : 1); L.he.color.set(n ? 0xb9c4ff : 0xfff0dc); L.so.intensity = L.base[1] * (n ? .5 : 1); L.so.color.set(n ? 0xa9b8ff : 0xfff3e2); L.la.intensity = L.base[2] * (n ? 1.7 : .8); S.environmentIntensity = n ? .22 : .34; }
  /* acteurs : corps et bras */
  for (const id in s.cast) { const c = s.cast[id], P = act[id] = acteur(id, c, s.set); if (P.root.parent !== S) S.add(P.root); P.root.visible = true; const d = ctx.lacet[id] = 0; pose(P, id, c, t, tp, ctx); }
  const mainM = (id, k = 1, d = .1) => V(0, d, 0).applyMatrix4(act[id].bras[k].m.G.matrixWorld);
  const CI = D.cibles, objPos = {};
  /* caméra */
  let P0, v0, large = false;
  const camera = tt => {
    const uu = avance(clamp((tt - s.t0) / s.dur)), tq = tt - s.t0; if (K.k === 'W') { const w = D.W[K.w], l = V(...w.l), p = V(...w.p), dir = l.clone().sub(p), a = V().crossVectors(dir, V(0, 1, 0)).normalize(); large = true; p.addScaledVector(dir, (uu - .5) * .07).addScaledVector(a, (uu - .5) * .16 + .012 * vie(tt * .6, 3)); p.y += .01 * vie(tt * .5, 8); if (K.w === 'walk' && s.cast.h) { const q = trajet(s.cast.h, tq); const dx = q.x - (s.cast.h.p[0] + s.cast.h.to[0]) / 2; p.x += dx * .5; l.x += dx * .5; } return { pos: p, fov: w.f, P: l }; }
    if (K.k === 'two') { const A = sujet(K.a, s.cast[K.a], act[K.a], 'close', tq), B = sujet(K.b, s.cast[K.b], act[K.b], 'close', tq), m = A.clone().add(B).multiplyScalar(.5); m.y = min(A.y, B.y) * .5 + max(A.y, B.y) * .5 - .16; const h = hypot(A.x - B.x, A.z - B.z); let n = atan2(-(B.z - A.z), B.x - A.x); /* côté vers lequel les deux visages sont tournés */ const f = [K.a, K.b].reduce((q, id) => { const a = act[id].root.rotation.y; return q + sin(a) * sin(n) + cos(a) * cos(n); }, 0); if (f < -.05) n += PI; large = true; return { ...vue(m, n, max(1.5, h * .62 + .95, abs(A.y - B.y) + 1.35), K, uu, D.murs), P: m }; }
    if (act[K.s] && TAILLE[K.k]) { const c = s.cast[K.s], P = sujet(K.s, c, act[K.s], K.k, tq), a = c.p[2] * D2, h = TAILLE[K.k][1] * act[K.s].e; if (K.k === 'full') large = true; return { ...vue(P, a, h, K, uu, D.murs), P }; }
    let q; const h = s.cast.h; if (K.s === 'hand' || K.s === 'glovehand') { const m = mainM('h', 1, .06); q = [m.x, m.y - .02, m.z, K.s === 'hand' ? .78 : .66]; const a = act.h.root.rotation.y; return { ...vue(V(q[0], q[1], q[2]), a, q[3], K, uu, D.murs), P: V(q[0], q[1], q[2]) }; }
    q = K.s === 'tin' && s.obj.tin ? [1.35, 1.35, -1.7, 1.75] : CI[K.s]; const P = V(q[0], q[1], q[2]); return { ...vue(P, 0, q[3], K, uu, D.murs), P }; };
  /* le bras tremble, pas la caméra : la main visée est lue une fois au milieu du plan */
  if ((K.s === 'hand' || K.s === 'glovehand')) { if (!cache[i]) { const id = 'h', P = act.h; pose(P, id, s.cast.h, s.t0 + s.dur, s.dur, ctx); cache[i] = camera(s.t0).P; pose(P, id, s.cast.h, t, tp, ctx); } const P = cache[i]; v0 = { ...vue(P, act.h.root.rotation.y, K.s === 'hand' ? .8 : .66, K, avance(u), D.murs), P }; } else v0 = camera(t);
  cam.position.copy(v0.pos); cam.fov = v0.fov; cam.updateProjectionMatrix(); cam.up.set(0, 1, 0); cam.lookAt(v0.P); cam.updateMatrixWorld();
  const suj = new Set([K.s, K.a, K.b]);
  /* têtes : le regard peut viser un autre acteur, un objet, la caméra */
  const cible = (l, id) => { if (l === 'cam') return cam.position; if (act[l]) return V(0, act[l].TETE, 0).applyMatrix4(act[l].corps.matrixWorld); if (l === 'hand') return mainM(id, 1); if (l === 'pigeon' && L.pig) return V(...D.pigeon).add(V(0, .3, 0)); if (l === 'hoop' || CI[l]) return V(...CI[l].slice(0, 3)); return V(0, 1.4, 5); };
  for (const id in act) regard(act[id], id, s.cast[id], t, tp, { ...ctx, cam: suj.has(id) ? cam.position : null }, cible);
  /* rien ne se met entre la caméra et le sujet : caché pour TOUT le plan */
  masque(L, s, i, K, act, camera, suj);
  /* objets tenus */
  const tenir = (k, P, f) => { const o = chose(k); o.visible = true; if (o.parent !== S) S.add(o); f(o); };
  const monde = (P, x, y, z) => V(x, y, z).applyMatrix4(P.corps.matrixWorld);
  for (const id in act) { const c = s.cast[id], P = act[id]; if (!c.hold || !P.root.visible) continue; const mg = P.bras[1].m.G, k = c.hold;
    tenir(k, P, o => { o.scale.setScalar(o.userData.grand ?? 1); if (k === 'ball' || k === 'drawing') { const m = mainM(id, 0, .06).add(mainM(id, 1, .06)).multiplyScalar(.5); o.position.copy(m); o.quaternion.copy(P.corps.getWorldQuaternion(new THREE.Quaternion())); if (k === 'ball') { o.position.add(V(0, .02, .02)); o.rotateZ(.4); } else { o.position.copy(monde(P, 0, .88, .475)); o.rotateX(-.12); } return; }
      const [px, py, pz, rx, ry, rz] = { slice: [0, .08, .075, .2, 0, .2], toast: [0, .1, .07, .1, 0, 0], brush: [0, .07, .06, 0, 0, -1.2], tablet: [-.05, .1, -.09, 0, PI, 1.2] }[k]; mg.updateMatrixWorld(true); o.position.set(px, py, pz).applyMatrix4(mg.matrixWorld); o.quaternion.copy(mg.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)));
      if (k === 'tablet') { o.position.copy(monde(P, .02, .8, .37)); o.quaternion.copy(P.corps.getWorldQuaternion(new THREE.Quaternion())); o.rotateX(-.35); } }); }
  /* objets posés ou en vol */
  const tenu = new Set(Object.values(s.cast).map(c => c.hold));
  for (const k of new Set([...Object.keys(D.objets), ...Object.keys(s.obj)])) { if (tenu.has(k)) continue; const o = chose(k), b = D.objets[k] ?? [0, 0, 0], f = s.obj[k]; if (o.parent !== S) S.add(o); o.visible = true; o.rotation.set(0, .4, 0); o.position.set(...b); o.scale.setScalar(1);
    if (f) { const a = depart(f), d = duree(f), q = t - a, but = V(...f.p); if (f.fly > 1) but.z = -3.63; const de = f.from && act[f.from] ? monde(act[f.from], .0, 1.5, .25) : V(...b); if (f.from && !act[f.from]) de.copy(but);
      if (q < 0) { if (f.from && act[f.from]) { o.position.copy(mainM(f.from, 0, .08).add(mainM(f.from, 1, .08)).multiplyScalar(.5).add(V(0, .06, 0))); } }
      else if (q < d) { const w = q / d; o.position.lerpVectors(de, but, w); if (f.fly > 1) o.position.y += 4 * f.fly * w * (1 - w); else if (k === 'tin') { o.position.y = lerp(de.y, but.y, w * w); o.position.x = lerp(de.x, but.x, w); } o.rotation.set(-q * 7, .4, q * 2); if (f.r) o.rotation.set(f.r[0] * w, f.r[1] * w, f.r[2] * w * 1); }
      else { const z = q - d; if (f.then) { const w = min(1, z / .55), T = V(...f.then); T.z = min(T.z, -3.3); o.position.set(lerp(but.x, T.x, w), 0, lerp(but.z, T.z, w)); const g = z < .62 ? but.y - 6.4 * z * z : 0; const r = z >= .62 ? abs(sin((z - .62) * 7)) * .55 * Math.exp(-(z - .62) * 2.2) : 0; o.position.y = max(.13, g) + r; o.rotation.set(-q * 5, .4, 0); } else { o.position.copy(but); o.rotation.set(...f.r); const r = .05 * abs(sin(z * 16)) * Math.exp(-z * 7); o.position.y += r; } } }
    if (k === 'tin') o.userData.lid.position.set(...(f && t > depart(f) + duree(f) ? [.02, .1 + .12 * seg(t - depart(f) - duree(f), 0, .15), .02] : [0, .083, 0]));
  }
  if (v.glove) { const o = chose('glove'); if (o.parent !== S) S.add(o); o.visible = true; o.position.set(...CI.glove.slice(0, 3)); o.position.y = .985; o.rotation.set(0, 2.6, 0); }
  /* pâtes à pizza */
  if (v.spin) { const n = v.spin === 3 ? 2 : 1, qui = Object.keys(s.cast).find(id => s.cast[id].a.includes('spin')) ?? 's'; for (let k = 0; k < n; k++) { const o = chose('dough' + k); if (o.parent !== S) S.add(o); o.visible = true; const P = act[qui]; if (!P) break; const m = mainM(qui, 0, .13).add(mainM(qui, 1, .13)).multiplyScalar(.5); if (n === 2) m.x += k ? .32 : -.32; const h = v.spin === 2 ? 2 : .3, w = v.spin === 2 ? ((tp + .12) / 1.35) % 1 : ((t * 1.1 + k * .5) % 1); m.y += .05 + 4 * h * w * (1 - w); o.position.copy(m); o.rotation.set((v.spin === 2 ? .75 : .1) * (v.spin === 2 ? 1 : sin(t * 7 + k)), t * 9, .08 * cos(t * 7), 'XYZ'); const e = (v.spin === 2 ? 2 : 1) + .06 * sin(t * 9 + k); o.scale.set(e, 1.2, e);
      if (v.spin === 4 && act.x1) { const T = act.x1; o.position.copy(monde(T, 0, 1.36, 0)).add(V(0, .5, 0)); o.rotation.set(.12 * sin(t * 6), t * 9, .1 * cos(t * 6)); } } }
  /* feuille morte */
  if (v.leaf && act.h) { const o = chose('leaf'); if (o.parent !== S) S.add(o); o.visible = true; const T = monde(act.h, .06, 1.36, .1); if (v.leaf === 1) { const w = clamp(dv.leaf / s.dur); o.position.set(T.x + .35 * sin(w * 9), T.y + 1.3 - w * .95, T.z + .1 * cos(w * 7) + .1); o.rotation.set(1.2 * sin(w * 9), w * 5, .8 * cos(w * 8)); } else if (dv.leaf < s.dur + .01) { o.position.copy(T).add(V(.02, .47, .02)); o.rotation.set(-1.35, .3, .2 + .05 * sin(t * 9)); } else { const q = dv.leaf - s.dur; o.position.set(T.x + .5, max(.02, 1.2 - q), T.z + .4); o.rotation.set(-1.5, 0, q < 1.2 ? q * 3 : 3.6); } }
  if (L.pig) { L.pig.G.visible = s.set === 'kitchen' || !!v.pig; L.pig.anime(t); }
  if (L.foule) L.foule(t, s.v.crowd ?? 0, s.vk.crowd?.de ?? 0, t - (s.vk.crowd?.t0 ?? -99), s.cast.o ? cible('o') : s.p.cam === 'W:audience' && s.cast.h && !s.cast.h.sit ? cible('h') : V(0, 2, -1.7));
  if (L.mic) { const y = s.cast.j?.h ? 1 : .68; L.mic.children[1].scale.y = y; L.mic.children[1].position.y = y / 2; L.mic.userData.h.position.y = y; L.mic.visible = K.s !== 'glovehand'; }
  L.ap.position.copy(cam.position).add(V(0, .5, 0)); L.ap.target.position.copy(v0.P); L.ap.target.updateMatrixWorld();
  /* fils */
  for (const f of fils) { f.m.removeFromParent(); f.P.forEach(b => b.removeFromParent()); } const U = halo.uniforms; U.co.value.forEach(c => c.w = 0); U.onde.value.w = 0;
  if (s.fil && act[s.fil.q[0]]) { const [a, b, or, bl] = s.fil.q, d = t - s.fil.t0; (Array.isArray(b) ? b : [b]).forEach((id, n) => { if (id !== 'door' && !act[id]) return;
      const A = mainM(a, 1, .09), B = id === 'door' ? V(.62, 1.08, -1.03) : s.cast[id].a[1] === 'tug0' ? mainM(id, 1, .09) : monde(act[id], 0, .93, .17);
      /* l'un des deux est caché pour ce plan : le fil file hors du cadre, ou disparaît s'il vient droit sur la caméra */
      const loin = (de, vers) => { const u = vers.clone().sub(de), c = cam.position.clone().sub(de); if (u.angleTo(c) < .5) return false; vers.copy(de).addScaledVector(u, 3); return true; };
      if (!act[a].root.visible && !loin(B, A)) return; if (act[id] && !act[id].root.visible && !loin(A, B)) return;
      for (const c of [0, 1]) { const flux = c ? (bl || (or === 1 ? -.35 : 0)) : or, g = fils[n * 2 + c]; if (!g) continue; const force = c && !bl && or === 1 ? .55 : 1; const ap = ease(clamp(d / .22 - c * .5)); if (ap < .02) continue; if (c && or === 0 && bl === 0 && 0) continue;
        const p0 = A.clone().add(V(0, c ? -.035 : .02, 0)), p1 = B.clone().add(V(0, c ? -.12 : .03, 0)), m = p0.clone().add(p1).multiplyScalar(.5), len = p0.distanceTo(p1), ten = or || bl ? 1 : .3; m.y += (c ? -.13 : .1) * len * .5 * (or === 0 && bl === 0 ? .4 : 1) + .03 * sin(t * 23 + c * 2) * ten; m.z += .03 * sin(t * 19 + c); const cu = new THREE.QuadraticBezierCurve3(p1, m, p0);
        const cu2 = { getPointAt: q => cu.getPoint(q * ap) }; const pts = []; for (let k = 0; k <= NS; k++) pts.push(cu.getPoint(k / NS * ap)); const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, .0125 * force, 10); g.m.geometry.dispose(); g.m.geometry = geo; g.m.userData.encre.geometry = geo; S.add(g.m);
        const px = pts.map(ecran); for (let k = 0; k < NS; k++) U.seg.value[(n * 2 + c) * NS + k].set(px[k][0], px[k][1], px[k + 1][0], px[k + 1][1]); if (px.every(q => q[2] < 1)) U.co.value[n * 2 + c].set(c ? .25 : 1, c ? .65 : .74, c ? 1 : .2, ap * force * (flux ? 1 : .55) / (Array.isArray(b) ? 1.9 : 1));
        if (flux) g.P.forEach((o, k) => { let q = (k / 5 + t * 1.15) % 1; if (flux < 0) q = 1 - q; if (q > ap) return; o.position.copy(cu.getPoint(q)); const r = min(1, q * 9, (1 - q) * 9) * (c ? .85 : 1) * force; o.scale.setScalar(max(.05, r)); S.add(o); }); }
      if (n === 0 && (or || bl) && d < .7) { const q = ecran(or === 1 ? A : B); if (q[2] < 1) U.onde.value.set(q[0], q[1], d * 1.5, max(0, 1 - d / .7) * seg(d, 0, .06)); } }); }
  U.teinte.value.w = 0; if (s.set === 'street') U.teinte.value.set(1.02, .985, .97, 1);
  if (L.sp) L.sp.intensity = v.spot ? 13 : 0;
  if (essai === 2) return;
  I.dessine(S, max(.5, cam.position.distanceTo(v0.P)), { large, dehors: !!D.dehors });
  if (essai) return; x2.filter = 'saturate(1.1) contrast(1.05)'; x2.drawImage(I.R.domElement, 0, 0); x2.filter = 'none';
  if (s.p.tag) etiquette(x2, I.w, I.h, s.p.tag, tp); else { const q = E[i - 1]; if (q?.p.tag && t - q.t0 < 1.95 && q.dur < 1.2 && !PLANS[i].set) etiquette(x2, I.w, I.h, q.p.tag, t - q.t0); }
}
const depart = o => o.t0 + (o.dur < 1.5 && o.fly === 1.4 ? -.3 : o.from ? .16 : .1), duree = o => min(o.d, max(.35, (o.dur - .2) * .72));
/* masque : calculé une fois par plan, à trois instants, puis tenu */
const masques = {}; function masque(L, s, i, K, act, camera, suj) {
  let m = masques[i]; if (!m) { m = masques[i] = { g: new Set(s.p.cache ?? []), o: new Set() }; const J = [.02, .5, .98].map(f => { const c = K.s === 'hand' || K.s === 'glovehand' ? { pos: cam.position, P: cache[i] } : camera(s.t0 + s.dur * f); return [c.pos.clone(), c.P.clone()]; });
    for (const [C, P] of J) { const d = P.clone().sub(C), l = d.length(); d.normalize(); const loin = (q) => { const w = clamp(q.clone().sub(C).dot(d), 0, l); return [q.distanceTo(C.clone().addScaledVector(d, w)), w]; };
      for (const id in act) { if (suj.has(id)) continue; const T = V(0, 1.3, 0).applyMatrix4(act[id].corps.matrixWorld), B = V(0, .7, 0).applyMatrix4(act[id].corps.matrixWorld); if (min(T.distanceTo(C), B.distanceTo(C)) < (id[0] === 'x' ? 1.3 : .85)) m.g.add(id); if (K.k !== 'W') for (const q of [T, B]) { const [e, w] = loin(q); if (e < .4 && w < l - .45) m.g.add(id); else if (TAILLE[K.k] && act[K.s] && w < l - .1 && e < w * 1.78 * Math.tan(cam.fov * D2 / 2) + .42 && !(s.fil && [].concat(s.fil.q[1]).includes(id))) m.g.add(id); else if (K.k === 'two' && id[0] === 'x' && w < l && e < w * 1.1) m.g.add(id); } if (K.s === 'hand' || K.s === 'glovehand') { if (id !== 'h' && T.distanceTo(P) < 1.3) m.g.add(id); } }
      for (const q of L.meubles) { const c = q.b.clampPoint(C, V()); if (c.distanceTo(C) < .32) m.o.add(q.o); if (K.k !== 'W') for (let w = .1; w < l - .55; w += .12) if (q.b.distanceToPoint(C.clone().addScaledVector(d, w)) < .06) { m.o.add(q.o); break; } } } }
  for (const q of L.meubles) q.o.visible = !m.o.has(q.o); for (const id of m.g) if (id !== 'h' || !(K.s === 'hand' || K.s === 'glovehand')) act[id].root.visible = false;
}
window.grab = (t, q = .97) => { dessine(t); return out.toDataURL('image/jpeg', q); };
window.encreBrute = t => { dessine(t, 1); const { w, h } = I, B = new Uint16Array(w * h * 4); if (lireCam(E[iCour].p).k !== 'S') I.R.readRenderTargetPixels(I.encre.a, 0, 0, w, h, B); const m = new Uint8Array(w * h); for (let p = 0; p < m.length; p++) m[p] = B[p * 4 + 2] > 0 ? 1 : 0; return { w, m }; };
/* mesures : positions de chaque pièce à l'instant t, pour les à-coups et les collisions */
window.mesure = t => { dessine(t, 2); const o = {}, s = E[iCour]; if (lireCam(s.p).k === 'S') return { i: iCour, o }; for (const id in s.cast) { const P = acteur(id, s.cast[id], s.set), q = m => { const v = V().setFromMatrixPosition(m.matrixWorld); return [v.x, v.y, v.z]; }; o[id] = { r: .4 * P.e, tete: q(P.T.G), mg: q(P.bras[0].m.G), md: q(P.bras[1].m.G), cg: q(P.bras[0].b1), cd: q(P.bras[1].b1), pg: q(P.jambes[0].pied), pd: q(P.jambes[1].pied) }; } o.cam = { p: cam.position.toArray() }; return { i: iCour, o }; };
window.numeros = t => { dessine(t); const { w, h } = I, B = new Uint8Array(w * h * 4); I.R.readRenderTargetPixels(I.flou.id, 0, 0, w, h, B); return B; };
window.DUR = DUR; window.SHOTS = SHOTS; window.READY = true;
