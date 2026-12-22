// Monteur 2D multiplan : décor Blender + personnages vectoriels + gel du temps + incrustations.
import { Cam, V, clamp, lerp, PI, sin, cos, rng } from './outils.js';
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export class Film {
  constructor(o, M, w) { this.M = M; this.out = o; this.w = o.width = w; this.h = o.height = Math.round(w * 9 / 16); this.x = o.getContext('2d', { alpha: false }); this.k = w / 1920; this.A = cv(this.w, this.h); this.B = cv(this.w, this.h); this.P = cv(this.w, this.h); this.Q = cv(this.w, this.h); this.img = {}; this.shots = null; }
  async charge() {
    this.vues = await (await fetch('/decors/vues.json')).json(); this.cams = {}; for (const n in this.vues) this.cams[n] = new Cam(this.vues[n]);
    await Promise.all((this.M.IMAGES || []).map(async n => { const i = new Image(); i.src = `/assets/decors/${n}.webp`; try { await i.decode(); this.img[n] = i; } catch { console.warn('décor manquant : ' + n); this.img[n] = cv(192, 108); } }));
    this.nuages = this.fabNuages(); this.lru = []; this.shots = this.M.plans(this);
    const v = this.vig = cv(this.w, this.h), c = v.getContext('2d'), g = c.createRadialGradient(this.w / 2, this.h * .48, this.h * .55, this.w / 2, this.h / 2, this.h * 1.1); g.addColorStop(0, 'rgba(20,8,50,0)'); g.addColorStop(1, 'rgba(20,8,50,.5)'); c.fillStyle = g; c.fillRect(0, 0, this.w, this.h);
  }
  fabNuages() { const c = cv(2600, 520), x = c.getContext('2d'), r = rng(6); for (let i = 0; i < 9; i++) { const X = 130 + i * 290, Y = 110 + r() * 260, k = .6 + r() * .9; for (const [f, dy] of [['#dbeafc', 10], ['#ffffff', 0]]) { x.fillStyle = f; for (let j = 0; j < 6; j++) { x.beginPath(); x.ellipse(X + (j - 2.5) * 44 * k, Y + dy - (2.4 - Math.abs(j - 2.5)) * 15 * k, 46 * k, 33 * k, 0, 0, 7); x.fill(); } x.fillRect(X - 125 * k, Y + dy, 250 * k, 26 * k); } } return c; }
  /** vue : décor de référence + recadrage {x,y : centre 0..1, z : zoom, r : rotation} */
  vue(n, c = {}) { this.vn = n; this.cam = this.cams[n]; this.c = { x: .5, y: .5, z: 1, r: 0, ...c }; }
  tf(x, par = 1) { const { k, c } = this; const z = lerp(1, c.z, par), px = lerp(.5, c.x, par), py = lerp(.5, c.y, par); x.setTransform(k, 0, 0, k, 0, 0); x.translate(960, 540); x.rotate(c.r); x.scale(z, z); x.translate(-px * 1920, -py * 1080); }
  ciel(x, a, b, t = 0, nu = 1) { this.tf(x); const g = x.createLinearGradient(0, -100, 0, 760); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(-960, -540, 3840, 2160); if (nu) { x.globalAlpha = nu; x.drawImage(this.nuages, -300 - t * 6, -60, 2600, 520); x.globalAlpha = 1; } }
  decor(x, n = this.vn, o = {}) { this.tf(x, o.par || 1); const f = (o.flou || 0) * this.k; if (f > .3) x.filter = `blur(${f}px)`; const m = o.flou ? 14 : 0; x.drawImage(this.im(n), -m + (o.dx || 0), -m, 1920 + 2 * m, 1080 + 2 * m); x.filter = 'none'; }
  /** couche soumise au gel du temps ; g : {r rayon px écran, cx, cy} ou true (tout gelé) */
  couche(fn, g) {
    const a = this.A.getContext('2d'); a.setTransform(1, 0, 0, 1, 0, 0); a.clearRect(0, 0, this.w, this.h); fn(a); a.setTransform(1, 0, 0, 1, 0, 0); const x = this.x; x.setTransform(1, 0, 0, 1, 0, 0);
    if (g !== true) x.drawImage(this.A, 0, 0); if (!g) return;
    const b = this.B.getContext('2d'); b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.clearRect(0, 0, this.w, this.h); b.filter = 'saturate(.2) contrast(1.16) brightness(.97)'; b.drawImage(this.A, 0, 0); b.filter = 'none'; b.globalCompositeOperation = 'source-atop'; b.fillStyle = 'rgba(64,112,232,.31)'; b.fillRect(0, 0, this.w, this.h); b.globalCompositeOperation = 'source-over';
    x.save(); if (g !== true) { x.beginPath(); x.arc(g.cx * this.k, g.cy * this.k, Math.max(0, g.r) * this.k, 0, 7); x.clip(); } x.drawImage(this.B, 0, 0); x.restore();
    if (g !== true && g.anneau !== 0) { x.save(); x.setTransform(this.k, 0, 0, this.k, 0, 0); const al = clamp(1 - g.r / 2600); for (const [w, c] of [[70, .16], [34, .3], [10, .9]]) { x.strokeStyle = `rgba(190,232,255,${c * al})`; x.lineWidth = w; x.beginPath(); x.arc(g.cx, g.cy, g.r, 0, 7); x.stroke(); } x.restore(); }
  }
  /** personnage + ombre au sol + teinte ambiante */
  perso(x, ch, pl, pose, o = {}) {
    const { P, k } = this, p = P.getContext('2d'); p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'source-over'; p.clearRect(0, 0, this.w, this.h); this.tf(p);
    if (ch.o.heros && pose.face && !['ferme', 'joie'].includes(pose.face.oeil)) { const b = (this.t + .9) % 2.3; if (b < .17) pose = { ...pose, face: { ...pose.face, pau: Math.max(pose.face.pau || 0, Math.sin(b / .17 * Math.PI)) } }; } // clignement
    ch.dessine(p, this.cam, pl, pose); p.setTransform(1, 0, 0, 1, 0, 0);
    p.globalCompositeOperation = 'source-atop'; const t = o.teinte; if (t) { p.fillStyle = t; p.fillRect(0, 0, this.w, this.h); } if (o.degrade) { const g = p.createLinearGradient(0, 0, this.w * .2, this.h); o.degrade.forEach((c, i) => g.addColorStop(i / (o.degrade.length - 1), c)); p.fillStyle = g; p.fillRect(0, 0, this.w, this.h); } p.globalCompositeOperation = 'source-over';
    if (o.soleil) { // ombre portée : silhouette rabattue sur le sol selon la direction du soleil
      const y0 = o.sol ?? pl.y ?? 0, b = V(pl.x, y0, pl.z), B = this.cam.proj(b), H = this.cam.proj(V(pl.x, y0 + 1, pl.z)), [sx, sy, sz] = o.soleil, S = this.cam.proj(V(pl.x - sx / sy, y0, pl.z - sz / sy)), dy = H.y - B.y, q = this.Q.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, this.w, this.h); q.drawImage(P, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#17123a'; q.fillRect(0, 0, this.w, this.h);
      x.save(); this.tf(x); const m = x.getTransform(), b2 = m.transformPoint({ x: B.x, y: B.y }), z = m.a; const kx = (S.x - B.x) / dy, ky = (S.y - B.y) / dy; x.setTransform(1, 0, kx, ky, -kx * b2.y, b2.y - ky * b2.y); x.globalAlpha = o.oa ?? .42; x.filter = `blur(${2.2 * k * z}px)`; x.drawImage(this.Q, 0, 0); x.restore(); x.filter = 'none'; x.globalAlpha = 1;
    } else if (o.contact) { this.tf(x); const B = this.cam.proj(V(pl.x, o.sol ?? pl.y ?? 0, pl.z)); x.save(); x.translate(B.x, B.y); x.scale(1, .26); const g = x.createRadialGradient(0, 0, 4, 0, 0, .42 * B.s); g.addColorStop(0, 'rgba(20,12,50,.55)'); g.addColorStop(1, 'rgba(20,12,50,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, .42 * B.s, 0, 7); x.fill(); x.restore(); }
    x.setTransform(1, 0, 0, 1, 0, 0); const f = (o.flou || 0) * k; if (f > .3) x.filter = `blur(${f}px)`; x.drawImage(P, 0, 0); x.filter = 'none';
  }
  draw(t) {
    const { shots, x } = this; let i = shots.length - 1; while (i > 0 && t < shots[i].t - 1e-4) i--; const s = shots[i], fin = shots[i + 1]?.t ?? this.M.DUREE, n = s.mb || 1;
    if (n > 1 && !this.ac) { this.ac = cv(this.w, this.h); }
    for (let k = 0; k < n; k++) { const T = t + k / n * (.55 / 24); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.fillStyle = '#0d0a24'; x.fillRect(0, 0, this.w, this.h); this.t = T; s.f(x, T, clamp((T - s.t) / (fin - s.t)), T - s.t); if (n > 1) { const a = this.ac.getContext('2d'); a.globalAlpha = 1 / (k + 1); x.setTransform(1, 0, 0, 1, 0, 0); a.drawImage(this.out, 0, 0); } }
    x.setTransform(1, 0, 0, 1, 0, 0); if (n > 1) x.drawImage(this.ac, 0, 0); if (!s.brut) x.drawImage(this.vig, 0, 0); x.setTransform(this.k, 0, 0, this.k, 0, 0); s.o?.(x, t, t - s.t); x.setTransform(1, 0, 0, 1, 0, 0);
  }
  im(n) { const i = this.img[n]; if (!i) throw { manque: n }; return i; }
  /** chargement à la demande des images du plan (épisodes longs) : 14 en mémoire au plus */
  async pret(t, plus) { const { shots } = this; let i = shots.length - 1; while (i > 0 && t < shots[i].t - 1e-4) i--; for (const n of plus || shots[i].im || []) { if (this.img[n]) { const j = this.lru.indexOf(n); if (j >= 0) { this.lru.splice(j, 1); this.lru.push(n); } continue; } const m = new Image(); m.src = `/assets/decors/${n}.webp`; try { await m.decode(); this.img[n] = m; } catch { console.warn('décor manquant : ' + n); this.img[n] = cv(192, 108); } this.lru.push(n); while (this.lru.length > 14) delete this.img[this.lru.shift()]; } }
  /** dessine en chargeant au besoin les décors manquants */
  async rend(t) { await this.pret(t); for (let i = 0; i < 8; i++) try { this.x.filter = 'none'; this.x.globalAlpha = 1; return this.draw(t); } catch (e) { if (!e.manque) throw e; await this.pret(t, [e.manque]); this.out.width = this.w; this.P.width = this.w; } }
  async jpeg(t) { await this.rend(t); return this.image(); }
  image() { return this.out.toDataURL('image/jpeg', .95).slice(23); }
}
