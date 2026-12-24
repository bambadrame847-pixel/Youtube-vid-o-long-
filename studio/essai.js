/* ESSAI DU MOTEUR : une forme neutre dans une pièce vide. À remplacer par ton main.js.
   Attendu : traits violets pleins autour de chaque pièce, fond un peu flou, aucun pointillé. */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { trait, fusion, motif } from './trait.js';
import { toon } from './matiere.js';
import { chaineImage } from './image.js';
import { maille, oeuf, cone, fond } from './volume.js';
import { membre, entre, vue, avance, vie, empile } from './mouvement.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), cam = new THREE.PerspectiveCamera(32, 16 / 9, .05, 40);
const h = +(new URLSearchParams(location.search).get('h') ?? 1440), I = chaineImage(cam, h);
const out = document.getElementById('image'); out.width = I.w; out.height = I.h;
const x2 = out.getContext('2d'), S = new THREE.Scene(); S.background = new THREE.Color(0xf0e6d0);
S.environment = new THREE.PMREMGenerator(I.R).fromScene(new RoomEnvironment(), .04).texture;
S.environmentIntensity = .34; S.add(new THREE.HemisphereLight(0xfff0dc, 0xb98a70, 1.15));
const soleil = new THREE.DirectionalLight(0xffe9c8, 1.9); soleil.position.set(2.6, 4.6, 4.2);
soleil.castShadow = true; soleil.shadow.mapSize.set(4096, 4096); soleil.shadow.radius = 5;
soleil.shadow.bias = -.0005; soleil.shadow.normalBias = .018; S.add(soleil);
const pose = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true; S.add(o); return o; };
const mur = c => new THREE.MeshStandardMaterial({ color: c, roughness: .8 });
pose(new THREE.BoxGeometry(8, .1, 8), mur(0xc48a52), 0, -.05, 0);
pose(new THREE.BoxGeometry(8, 4, .1), mur(0x8fb9b0), 0, 2, -2);
for (let i = 0; i < 9; i++) pose(new THREE.BoxGeometry(.05, 4, .05), mur(0xf6efe0), i - 4, 2, -1.92);
 const bleu = toon(0x3f7fd0), peau = toon(0xf6eef2, { k: 2 });
 const corps = trait(pose(new THREE.CapsuleGeometry(.22, .3, 20, 48), bleu, 0, .95, 0));
 const tete = trait(pose(new THREE.SphereGeometry(.36, 64, 48), peau, 0, 1.62, 0), .017);
 const bande = new THREE.Mesh(new THREE.CylinderGeometry(.223, .223, .05, 48, 1, true), toon(0xffd23c));
 corps.add(motif(bande, corps));
 const cap = (r, l, m) => trait(pose(new THREE.CapsuleGeometry(r, l, 12, 32), m, 0, 0, 0));
 const bras = [-1, 1].map(s => { const b = [cap(.07, .26, bleu), cap(.065, .24, bleu)]; fusion(b);
   return { s, b, main: trait(pose(new THREE.SphereGeometry(.08, 40, 30), peau, 0, 0, 0), .009) }; });
 const bete = new THREE.Mesh(maille((x, y, z) => fond(fond(oeuf(x, y, z, [0, .15, 0], [.12, .13, .18]),
   oeuf(x, y, z, [0, .32, .15], [.09, .08, .09]), .06), cone(x, y, z, [0, .2, -.15], [0, .4, -.3], .03, .015), .03),
   [-.2, -.02, -.4], [.2, .5, .3], .008, c => c.set(0x9a7bd0)), toon(0xffffff, { vertexColors: true, k: 4 }));
 bete.position.set(.75, 0, .1); bete.castShadow = true; S.add(trait(bete));
 const murs = [-3, 3, -1.8, 3.5], P = [{ t0: 0, v: [.4, .62, .1] }, { t0: .5, v: [.4, 1.5, .3] }, { t0: 1.4, v: [.18, 1.1, .4] }];
 function dessine(t) {
   const [bx, by, bz] = empile(P, t), i = t < 2 ? 0 : 1, u = avance((t - 2 * i) / 2);
   tete.position.x = vie(t, 1) * .01;
   for (const { s, b, main } of bras) {
     const e = V(s * .24, 1.16, 0), { coude, bout } = membre(e, V(s * bx, by, bz), .28, V(s * .9, -.55, -.35));
     entre(b[0], e, coude); entre(b[1], coude, bout);
     main.position.copy(bout).add(bout.clone().sub(coude).normalize().multiplyScalar(.07));
   }
   const cible = V(0, i ? 1.62 : 1.15, 0), v = vue(cible, 0, i ? 1.1 : 2.2, { az: 12, mv: i ? 'push' : 'orbit' }, u, murs);
   cam.position.copy(v.pos); cam.fov = v.fov; cam.updateProjectionMatrix(); cam.lookAt(cible);
   cam.updateMatrixWorld(); I.dessine(S, v.pos.distanceTo(cible));
   x2.filter = 'saturate(1.1) contrast(1.05)'; x2.drawImage(I.R.domElement, 0, 0); x2.filter = 'none';
 }
 window.grab = (t, q = .97) => { dessine(t); return out.toDataURL('image/jpeg', q); };
 window.encreBrute = t => { dessine(t); const { w, h } = I, B = new Uint16Array(w * h * 4);
   I.R.readRenderTargetPixels(I.encre.a, 0, 0, w, h, B); const m = new Uint8Array(w * h);
   for (let p = 0; p < m.length; p++) m[p] = B[p * 4 + 2] > 0 ? 1 : 0; return { w, m }; };
 window.DUR = 4; window.SHOTS = [[0, 2], [2, 4]]; window.READY = true;
