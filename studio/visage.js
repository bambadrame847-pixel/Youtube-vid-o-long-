  /* LE STYLE DES PERSONNAGES, le même dans toutes les vidéos : tête blanche toute ronde, sans nez
     ni oreilles, grands yeux violets à paupière lourde, petite bouche. Visage redessiné à chaque
     image. Les cheveux, habits et accessoires se créent dans l'épisode, jamais ici. */
  import * as THREE from 'three';
  import { trait, motif } from './trait.js';
  import { toon } from './matiere.js';
  import { clamp, lerp } from './mouvement.js';
  const { PI, min, max } = Math;
  export const ENCRE = '#2a1470', RAYON = .4;
  /* la peau, pour la tête ET les mains */
  export const blanc = () => toon(0xf6eef2, { k: 2, emissive: 0xf0e4ee, emissiveIntensity: .16 });
  /* expressions : [ouverture de l'oeil, sourcil haut, inclinaison (+ fâché, - inquiet),
     courbe de la bouche, ouverture de la bouche, largeur, rose aux joues] */
  export const EXPR = {
    blase: [.52, 0, .05, 0, 0, .9, .3], content: [.72, .35, 0, .9, 0, 1.1, .6],
    malin: [.55, .3, .25, .7, 0, 1, .6], colere: [.62, -.45, 1, -.8, 0, 1, .3],
    choc: [1.12, 1, -.4, 0, .42, .55, .2], curieux: [.86, .65, .1, -.15, 0, .8, .3],
    crie: [1, .7, -.3, .5, .9, 1.2, .5], inquiet: [.9, .55, -.95, -.6, 0, .8, .2],
    gene: [.8, .5, -.8, .75, .22, 1.25, .8], ravi: [.95, .85, -.1, 1, .5, 1.2, .8],
    effort: [.12, -.3, .6, -.3, 0, .6, .9], vide: [.85, .15, -.25, 0, 0, .5, .1],
    triste: [.62, .45, -1.1, -.9, 0, .9, .2], rit: [.3, .5, 0, 1, .8, 1.3, .8],
    dort: [.05, .1, 0, .2, 0, .6, .3]
  };
  /* deux petits cheveux droits : la marque du héros */
  export function meches(tete) {
    return [[-.45, .1, .04], [.35, .13, -.025]].map(([z, l, x]) => {
      const g = new THREE.CapsuleGeometry(.02, l, 12, 24), m = new THREE.Mesh(g, toon(0x2a1470));
      m.position.set(x, RAYON + .05, 0); m.rotation.z = z; m.castShadow = true;
      tete.add(trait(m, .004)); return m; });
  }
  /* o.cils : cils ; o.bas : bouche plus basse, sous une moustache (46) ; o.sh, o.db : sourcils
     plus bas sous un chapeau (4 et 16) ; o.plus(x, mx, my) : dessin en plus (chocolat, larme...) */
  export function tete(o = {}) {
    const G = new THREE.Group(), boule = new THREE.Mesh(new THREE.SphereGeometry(RAYON, 128, 96), blanc());
    boule.castShadow = boule.receiveShadow = true; G.add(trait(boule, .017));
    const c = document.createElement('canvas'); c.width = c.height = 1024;
    const x = c.getContext('2d'), T = new THREE.CanvasTexture(c);
    T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 16;
    const g = new THREE.SphereGeometry(RAYON * 1.004, 96, 72, .25, PI - .5, .25, PI - .5);
    const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + p.getX(i) / .84, .5 + p.getY(i) / .84);
    const face = new THREE.Mesh(g, new THREE.MeshToonMaterial({ map: T, transparent: true,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -8 }));
    face.renderOrder = 3; G.add(motif(face, boule));   // même numéro de trait que la tête
    let cle = '';
    /* f : expression ; lx, ly : regard de -1 à 1 ; clin : 1 ouvert, 0 fermé ; voix : 0 à 1 */
    const dessine = (f, lx = 0, ly = 0, clin = 1, voix = 0) => {
      const k0 = [...f, lx, ly, clin, voix].map(v => v.toFixed(3)).join();
      if (k0 === cle && !o.plus) return; cle = k0;
      let [oeil, sh, si, mc, mo, ml, ro] = f; oeil *= clin;
      x.setTransform(2, 0, 0, 2, 0, 0); x.clearRect(0, 0, 512, 512); x.lineCap = x.lineJoin = 'round';
      for (const s of [-1, 1]) yeux(s, oeil, sh, si, ro, lx, ly);
      bouche(256 + lx * 26, 344 + (o.bas ?? 0) - ly * 14, clamp(max(mo, voix)), mc, ml);
      x.setTransform(1, 0, 0, 1, 0, 0); T.needsUpdate = true;
    };
    function yeux(s, oeil, sh, si, ro, lx, ly) {
      const cx = 256 + s * 90 + lx * 24, cy = 238 - ly * 20;
      const rx = 37 * (1 + max(0, oeil - 1) * .5), ry = 60 * max(1, oeil), jx = cx + s * 42;
      const j = x.createRadialGradient(jx, cy + 76, 3, jx, cy + 76, 36);
      j.addColorStop(0, 'rgba(255,127,159,' + (clamp(ro) * .55).toFixed(3) + ')');
      j.addColorStop(1, 'rgba(255,127,159,0)'); x.fillStyle = j; x.fillRect(cx - 80, cy + 30, 160, 95);
      const q = min(1, oeil), top = cy + ry - 2 * ry * q, k = si * 14, ferme = q <= .12;
      const rond = (a, b, r1, r2) => { x.beginPath(); x.ellipse(a, b, r1, r2, 0, 0, 7); x.fill(); };
      if (!ferme) {
        /* la paupière coupe l'oeil en biais, selon l'inclinaison */
        x.save(); x.beginPath(); x.moveTo(cx - s * 90, top + k * 2); x.lineTo(cx + s * 90, top - k * 2);
        x.lineTo(cx + s * 90, 512); x.lineTo(cx - s * 90, 512); x.clip();
        x.fillStyle = ENCRE; rond(cx, cy, rx, ry);
        x.fillStyle = '#6b52d8'; rond(cx, cy + ry * .5, rx * .62, ry * .3);
        x.fillStyle = '#fff'; rond(cx - 11 + lx * 10, max(cy - ry * .34, top + 22) - ly * 8, 11, 13);
        rond(cx + 13 + lx * 8, cy + ry * .4, 6, 6); x.restore();
      }
      x.strokeStyle = ENCRE; x.lineWidth = 15; x.beginPath();
      if (ferme) { x.moveTo(cx - 44, cy + 12); x.quadraticCurveTo(cx, cy + 26, cx + 44, cy + 12); }
      else if (q < .9) { x.moveTo(cx - s * 46, top + k); x.lineTo(cx + s * 46, top - k); }
      x.stroke();
      if (o.cils) {
        const y = ferme ? cy + 12 : max(top - k, cy - ry + 14); x.lineWidth = 9; x.beginPath();
        x.moveTo(cx + s * 40, y); x.lineTo(cx + s * 66, y - 16);
        x.moveTo(cx + s * 38, y + 10); x.lineTo(cx + s * 66, y + 6); x.stroke();
      }
      const by = min(cy - 92, top - 34) - sh * (o.sh ?? 22) + (o.db ?? 0);
      x.lineWidth = 15; x.beginPath(); x.moveTo(cx - s * 40, by + si * 22);
      x.quadraticCurveTo(cx, by - 9, cx + s * 40, by - si * 14); x.stroke();
    }
    function bouche(mx, my, ouv, mc, ml) {
      o.plus?.(x, mx, my); x.strokeStyle = x.fillStyle = ENCRE; x.lineWidth = 12;
      if (ouv < .07) {
        const w = 25 * ml; x.beginPath(); x.moveTo(mx - w, my - mc * 9);
        x.quadraticCurveTo(mx, my + mc * 21, mx + w, my - mc * 9); x.stroke(); return;
      }
      /* r = 0 : petit ovale qui parle ; r = 1 : grand sourire ouvert. Contour toujours fermé */
      const h = 11 + ouv * 32, r = clamp((ml - .9) * 2.4) * clamp(mc), P = new Path2D();
      const L = lerp(25 - ouv * 2, 40, r), hy = my + 4, a = hy - r * 14;
      const haut = hy - h * (1 - r) * 1.33 - r * 8, bas = hy + h * 1.33;
      P.moveTo(mx - L, a); P.bezierCurveTo(mx - L, haut, mx + L, haut, mx + L, a);
      P.bezierCurveTo(mx + L, bas, mx - L, bas, mx - L, a); P.closePath();
      x.save(); x.clip(P); x.fill(P); x.fillStyle = '#ff6f86'; x.beginPath();
      x.ellipse(mx, hy + h, 24, h * .55, 0, 0, 7); x.fill();
      if (r > .3) { x.fillStyle = '#fff'; x.fillRect(mx - 60, hy - 40, 120, 32 + min(8, h * .3)); }
      x.restore(); x.lineWidth = 9; x.stroke(P);
    }
    return { G, boule, dessine };
}
