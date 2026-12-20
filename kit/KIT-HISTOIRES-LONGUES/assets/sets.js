// sets.js — intérieurs (salon/cuisine, classe, chambre)
import { CFG } from "./config.js";
import * as THREE from "three";
import { scene, patch } from "./engine.js";
import { RoundedBoxGeometry } from "three/addons/RoundedBoxGeometry.js";
import { loadModels, model, seatOf, topAt, room, picture, cvTex, planks, tiles, paint } from "./world.js";
import { V } from "./sb.js";
export const SETS = {}, REF = {};
const sm = (col, o = {}) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.5, ...o });
const rbm = (w, h, d, m, r = 0.08) => { const x = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001)), m); x.castShadow = x.receiveShadow = true; return x; };
const PHOTO = (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#e9cf9c"); gr.addColorStop(1, "#b98a52"); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.save(); g.translate(w / 2, h * 0.46); g.scale(w / 256, w / 256); g.fillStyle = "#3a2213"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 72, 14, 20, 42, s * -0.35, 0, 7); g.fill(); } g.beginPath(); g.arc(0, -12, 56, 0, 7); g.fill(); g.fillStyle = "#8a5a38"; g.beginPath(); g.roundRect(-42, -40, 84, 86, 22); g.fill(); g.fillStyle = "#3a2213"; g.beginPath(); g.ellipse(0, -40, 47, 20, 0, 0, 7); g.fill(); g.fillStyle = "#b0442f"; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 56, -18, 11, 0, 7); g.fill(); } g.fillStyle = "#fff"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 18, 0, 10, 13, 0, 0, 7); g.fill(); } g.fillStyle = "#1a0f08"; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 18, 2, 6, 0, 7); g.fill(); } g.strokeStyle = "#1a0f08"; g.lineWidth = 4; g.beginPath(); g.arc(0, 16, 14, 0.3, 2.84); g.stroke(); g.fillStyle = "#c9992f"; g.beginPath(); g.roundRect(-52, 50, 104, 110, 14); g.fill(); g.fillStyle = "#8a5a38"; for (const s of [-1, 1]) g.fillRect(s * 66 - 12, 54, 24, 80); g.restore(); g.strokeStyle = "#f6ead0"; g.lineWidth = 16; g.strokeRect(8, 8, w - 16, h - 16); };
function addSet(name, x) { const g = new THREE.Group(); g.position.x = x; scene.add(g); g.updateMatrixWorld(true); g.userData.x = x; g.userData.solids = []; g.userData.lamps = []; SETS[name] = g; return g; }
function lamp(set, x, y, z, color, power, dist = 34, modes = ["night"]) { const l = new THREE.PointLight(color, 0, dist, 1.4); l.position.set(x, y, z); set.add(l); set.userData.lamps.push({ l, power, modes }); return l; }
function pendant(set, x, z, h) {
  const g = new THREE.Group(); g.position.set(x, 0, z); set.add(g);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.2, 8), sm("#222")); cord.position.y = h - 1.1; g.add(cord);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.4, 1.1, 32, 1, true), sm("#fff2cc", { side: THREE.DoubleSide, emissive: "#ffd28a", emissiveIntensity: 0.25 })); shade.position.y = h - 2.6; g.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), sm("#fff", { emissive: "#fff1c8", emissiveIntensity: 2 })); bulb.position.y = h - 2.9; g.add(bulb);
}
function ceilingLight(set, x, z, h) {
  const b = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.1, 0.3, 32), sm("#ffffff", { emissive: "#fff6e0", emissiveIntensity: 1.2 })); b.position.set(x, h - 0.15, z); set.add(b);
  const r = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.06, 8, 32), sm("#c9a86a", { metalness: 0.6, roughness: 0.3 })); r.rotation.x = Math.PI / 2; r.position.set(x, h - 0.3, z); set.add(r);
}

function walls(S, w, d, h = 12) { const x = S.userData.x, t = 0.6; for (const [cx, cz, sx, sz] of [[0, -d / 2 - t / 2, w + 2 * t, t], [0, d / 2 + t / 2, w + 2 * t, t], [-w / 2 - t / 2, 0, t, d], [w / 2 + t / 2, 0, t, d]]) S.userData.solids.push(new THREE.Box3(V(x + cx - sx / 2, 0, cz - sz / 2), V(x + cx + sx / 2, h, cz + sz / 2))); }
export async function buildSets() {
  await loadModels(["tableCloth", "chairCushion", "kitchenCabinet", "kitchenSink", "kitchenStove", "kitchenFridge", "kitchenCabinetUpper", "hoodModern", "kitchenMicrowave", "kitchenCoffeeMachine", "toaster",
    "loungeSofa", "cabinetTelevision", "televisionModern", "rugRectangle", "rugRound", "lampRoundFloor", "pottedPlant", "plantSmall1", "plantSmall2", "bookcaseOpen", "bookcaseClosedWide", "coatRackStanding", "books",
    "desk", "chairDesk", "chairModernCushion", "trashcan", "bedSingle", "sideTableDrawers", "lampSquareTable", "bear", "rugDoormat", "laptop", "kitchenBlender"]);
  // ================= HOUSE (kitchen + dining + living) =================
  {
    const S = addSet("house", 300);
    const floorM = new THREE.MeshStandardMaterial({ map: planks("#b0703a", "#8f5426", [5, 4]), roughness: 0.45 });
    const wallM = new THREE.MeshStandardMaterial({ map: paint("#c4503f", [1, 1], "stripes"), roughness: 0.85 });
    const lowM = new THREE.MeshStandardMaterial({ map: paint("#8a5430", [1, 1]), roughness: 0.7 });
    room(S, { cx: 0, cz: 0, w: 30, d: 24, h: 12, floor: floorM, wall: wallM, low: lowM, lowH: 3.4, trim: "#ffffff",
      openings: [{ wall: "N", at: -4.66, w: 5.2, h: 4.2, y0: 5.0, kind: "window" }, { wall: "S", at: -6, w: 5, h: 5, y0: 3.4, kind: "window", curtains: "#2f8f8a" }, { wall: "S", at: 7, w: 5, h: 5, y0: 3.4, kind: "window", curtains: "#2f8f8a" },
        { wall: "E", at: -5, w: 5, h: 5, y0: 3.4, kind: "window", curtains: "#2f8f8a" }, { wall: "W", at: 6, w: 3.8, h: 8, y0: 0, kind: "door", open: 0 }] });
    const kz = -12 + 1.96;
    model(S, "kitchenFridge", { s: 8.7, x: -12.2, z: -12 + 1.3, solid: true });
    model(S, "kitchenCabinet", { s: 8.7, x: -8.4, z: kz, solid: true });
    model(S, "kitchenSink", { s: 8.7, x: -4.66, z: kz, solid: true });
    model(S, "kitchenStove", { s: 8.7, x: -0.92, z: kz, solid: true });
    model(S, "kitchenCabinet", { s: 8.7, x: 2.82, z: kz, solid: true });
    model(S, "kitchenCabinetUpper", { s: 8.7, x: -8.4, y: 7.2, z: -12 + 0.96 });
    model(S, "kitchenCabinetUpper", { s: 8.7, x: 2.82, y: 7.2, z: -12 + 0.96 });
    model(S, "hoodModern", { s: 8.7, x: -0.92, y: 6.9, z: -12 + 1.25 });
    model(S, "kitchenMicrowave", { s: 8.7, x: -8.4, y: 3.92, z: kz - 0.2 });
    model(S, "kitchenCoffeeMachine", { s: 8.7, x: 3.3, y: 3.92, z: kz - 0.4 });
    model(S, "toaster", { s: 8.7, x: 1.4, y: 3.92, z: kz });
    model(S, "kitchenBlender", { s: 8.7, x: -6.4, y: 3.92, z: kz - 0.6 });
    const bs = new THREE.Mesh(new THREE.PlaneGeometry(18.6, 3.2), new THREE.MeshStandardMaterial({ map: tiles("#e7f1f4", null, 6, "#c3cfd5", [6, 1]), roughness: 0.3 })); bs.position.set(-4.7, 5.5, -11.98); S.add(bs);
    const table = model(S, "tableCloth", { w: 8.6, x: 0, z: 0, solid: true, colors: { carpet: "#2f7f9e" } });
    REF.tableTop = topAt(table, 300 - 0.3, 0.1);
    REF.chairA = model(S, "chairCushion", { h: 4.8, sx: 1.35, sz: 1.35, x: 0, z: -3.7, ry: 0 });
    REF.chairB = model(S, "chairCushion", { h: 4.8, sx: 1.35, sz: 1.35, x: 0, z: 3.7, ry: Math.PI });
    REF.chairC = model(S, "chairCushion", { h: 4.8, sx: 1.35, sz: 1.35, x: -5.6, z: 0, ry: Math.PI / 2 });
    model(S, "chairCushion", { h: 4.8, sx: 1.35, sz: 1.35, x: 5.6, z: 0, ry: -Math.PI / 2 });
    const plateM = sm("#ffffff", { roughness: 0.25 });
    for (const [x, z] of [[0, -1.3], [0, 1.3], [-1.9, 0]]) {
      const g = new THREE.Group(); g.position.set(x, REF.tableTop + 0.07, z); S.add(g);
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.65, 0.12, 32), plateM); p.castShadow = p.receiveShadow = true; g.add(p);
      const toast = rbm(0.6, 0.12, 0.6, sm("#d9a55a"), 0.08); toast.position.set(0.1, 0.12, 0); g.add(toast);
      const jam = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 16), sm("#c0304a", { roughness: 0.3 })); jam.position.set(0.1, 0.19, 0); g.add(jam);
    }
    for (const [x, z, col] of [[1.9, -1.0, "#7ec8e3"], [-1.9, 1.0, "#ff9fb8"], [-2.0, -0.9, "#ffe08a"]]) { const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.7, 24), sm(col, { roughness: 0.3 })); cup.position.set(x, REF.tableTop + 0.35, z); cup.castShadow = true; S.add(cup); }
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.38, 0.9, 20), sm("#e8eef7", { roughness: 0.2 })); vase.position.set(2.4, REF.tableTop + 0.45, 0.2); S.add(vase);
    for (let i = 0; i < 4; i++) { const fl = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), sm(["#ff6f91", "#ffd23f", "#ff8c42", "#c77dff"][i])); fl.position.set(2.4 + Math.sin(i * 1.6) * 0.3, REF.tableTop + 1.25 + (i % 2) * 0.2, 0.2 + Math.cos(i * 1.6) * 0.3); S.add(fl); }
    pendant(S, 0, 0, 12); lamp(S, 0, 8.6, 0, "#ffd9a0", 150, 34, ["night"]);
    ceilingLight(S, -8, -6, 12); ceilingLight(S, 9, 4, 12);
    model(S, "rugRectangle", { w: 10, x: 9.5, z: 4, ry: Math.PI / 2, colors: { carpet: "#2c6fa8", carpetDarker: "#f2c230" } });
    model(S, "loungeSofa", { w: 8.5, x: 6.2, z: 4, ry: Math.PI / 2, colors: { carpet: "#1f8f8a" } });
    model(S, "cabinetTelevision", { w: 7, x: 13.8, z: 4, ry: -Math.PI / 2 });
    model(S, "televisionModern", { w: 6.4, x: 13.9, y: 2.7, z: 4, ry: -Math.PI / 2 });
    model(S, "lampRoundFloor", { h: 8, x: 13.6, z: 9.8 });
    model(S, "pottedPlant", { h: 5.5, x: 13.3, z: -9.8 });
    model(S, "pottedPlant", { h: 5.5, x: -13.2, z: 10.5 });
    model(S, "bookcaseClosedWide", { h: 7.5, x: 0.5, z: 12 - 1.15, ry: Math.PI });
    model(S, "coatRackStanding", { h: 6.8, x: -13.6, z: 1.6 });
    model(S, "rugDoormat", { w: 4, x: -13.2, z: 6, ry: Math.PI / 2 });
    // family picture: maman and baby héros
    picture(S, 7.6, 7.1, -11.95, 0, 3.4, 4.4, PHOTO, "#c99a3a"); REF.photo = [7.6, 7.1, -11.7];
    picture(S, -14.95, 6.8, -4, Math.PI / 2, 3.6, 2.6, (g, w, h) => { g.fillStyle = "#ffb55a"; g.fillRect(0, 0, w, h); g.fillStyle = "#ff6a4a"; g.beginPath(); g.arc(w / 2, 90, 44, 0, 7); g.fill(); g.fillStyle = "#2f6f57"; g.beginPath(); g.moveTo(0, h); g.lineTo(80, 80); g.lineTo(160, h); g.lineTo(200, 100); g.lineTo(w, h); g.fill(); }, "#c99a3a");
  }
  // ================= CLASSROOM =================
  {
    const S = addSet("class", 100);
    const floorM = new THREE.MeshStandardMaterial({ map: tiles("#d9b27c", "#c4965a", 6, "#cfc6b3", [6, 5]), roughness: 0.5 });
    const wallM = new THREE.MeshStandardMaterial({ map: paint("#e8a83c", [1, 1]), roughness: 0.85 });
    const lowM = new THREE.MeshStandardMaterial({ map: paint("#2f8f7a", [1, 1]), roughness: 0.8 });
    room(S, { cx: 0, cz: 0, w: 28, d: 24, h: 12, floor: floorM, wall: wallM, low: lowM, lowH: 3.6, trim: "#ffffff",
      openings: [{ wall: "W", at: -6, w: 5, h: 4.6, y0: 4, kind: "window", outside: "school" }, { wall: "W", at: 1.5, w: 5, h: 4.6, y0: 4, kind: "window", outside: "school" }, { wall: "W", at: 9, w: 5, h: 4.6, y0: 4, kind: "window", outside: "school" },
        { wall: "E", at: 8, w: 3.8, h: 8, y0: 0, kind: "door", color: "#c8a46e" }] });
    const bt = cvTex(1400, 500, (g, w, h) => { g.fillStyle = "#2f5040"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(255,255,255,0.92)"; g.font = "bold 78px 'Comic Sans MS', cursive"; g.fillText(CFG.TXT.devoirs, 110, 140); g.font = "60px 'Comic Sans MS', cursive"; g.fillText("2 + 2 = 4      7 x 3 = 21", 140, 280); g.fillText(CFG.TXT.expose, 140, 400); g.fillStyle = "#ffe066"; g.beginPath(); g.arc(1220, 360, 50, 0, 7); g.fill(); });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), sm("#fff", { map: bt, roughness: 0.9 })); board.position.set(0, 6.6, -11.8); S.add(board);
    const bf = rbm(14.6, 5.6, 0.2, sm("#8a6a45"), 0.05); bf.position.set(0, 6.6, -11.97); S.add(bf);
    const tray = rbm(14, 0.2, 0.5, sm("#8a6a45"), 0.04); tray.position.set(0, 3.85, -11.75); S.add(tray);
    const tdesk = model(S, "desk", { w: 7, x: 0, z: -7, ry: Math.PI, solid: true }); REF.tdeskTop = topAt(tdesk, 100, -7);
    model(S, "chairDesk", { h: 5, x: 0, z: -9.6 });
    const apple = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), sm("#e53935", { roughness: 0.3 })); apple.position.set(2.2, REF.tdeskTop + 0.32, -6.8); S.add(apple);
    model(S, "books", { w: 1.5, x: -2.2, y: REF.tdeskTop, z: -7 });
    REF.studentChairs = [];
    for (const z of [0.5, 6.5]) for (const x of [-8, 0, 8]) {
      model(S, "desk", { h: 2.7, sx: 0.8, x, z, ry: Math.PI, solid: true });
      REF.studentChairs.push(model(S, "chairModernCushion", { h: 4.0, sx: 1.4, sz: 1.4, x, z: z + 2.6, ry: Math.PI, colors: { carpetBlue: "#3a6fd6" } }));
    }
    model(S, "bookcaseOpen", { h: 7.5, x: 13.6 - 1.1, z: -6, ry: -Math.PI / 2 });
    model(S, "bookcaseOpen", { h: 7.5, x: 13.6 - 1.1, z: -1.5, ry: -Math.PI / 2 });
    model(S, "pottedPlant", { h: 5, x: -12.8, z: -10.8 });
    model(S, "trashcan", { h: 2.6, x: 5.6, z: -10.8 });
    model(S, "rugRectangle", { w: 9, x: -8, z: -6.5, colors: { carpet: "#f2c14e", carpetDarker: "#e0a93a" } });
    ceilingLight(S, -7, -4, 12); ceilingLight(S, 7, -4, 12); ceilingLight(S, -7, 6, 12); ceilingLight(S, 7, 6, 12);
    for (const [x, col, t] of [[-11, "#ff8a80", CFG.TXT.lire], [11, "#82b1ff", CFG.TXT.maths]]) picture(S, x, 7.4, -11.95, 0, 3, 2.2, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.font = "bold 54px sans-serif"; g.textAlign = "center"; g.fillText(t, w / 2, h / 2 + 18); }, "#ffffff");
  }
  // ================= BEDROOM (héros) =================
  {
    const S = addSet("bed", 500);
    const floorM = new THREE.MeshStandardMaterial({ map: planks("#b87a44", "#9c6030", [4, 4]), roughness: 0.5 });
    const wallM = new THREE.MeshStandardMaterial({ map: paint("#2f66c4", [1, 1], "stars"), roughness: 0.85 });
    const lowM = new THREE.MeshStandardMaterial({ map: paint("#8a5430", [1, 1]), roughness: 0.7 });
    room(S, { cx: 0, cz: 0, w: 18, d: 16, h: 12, floor: floorM, wall: wallM, low: lowM, lowH: 3.4, trim: "#ffffff",
      openings: [{ wall: "N", at: 4.5, w: 4.4, h: 4.4, y0: 4, kind: "window", curtains: "#f2a22a" }, { wall: "S", at: 5, w: 3.8, h: 8, y0: 0, kind: "door", color: "#ffffff" }] });
    REF.bed = model(S, "bedSingle", { w: 5.8, sy: 1.7, x: -4, z: -8 + 4.8, ry: 0, colors: { carpet: "#3f7fe0", carpetWhite: "#ffffff" } });
    REF.mattress = topAt(REF.bed, 496, -3.2);
    { const bt = cvTex(256, 256, (g, w, h) => { g.fillStyle = "#3f7fe0"; g.fillRect(0, 0, w, h); g.fillStyle = "#6ea0ff"; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) g.fillRect(i * 32, j * 32, 32, 32); g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, 26); });
      REF.blanket = rbm(5.4, 0.9, 6.2, sm("#fff", { map: bt, roughness: 0.95 }), 0.3); REF.blanket.position.set(-4, REF.mattress + 0.42, -1.9); S.add(REF.blanket); }
    model(S, "sideTableDrawers", { h: 3, x: 0.6, z: -8 + 1.05 });
    REF.bedLamp = model(S, "lampSquareTable", { h: 2.6, x: 0.6, y: 3, z: -8 + 1.0 });
    lamp(S, 0.6, 5, -6.6, "#ffcf8a", 70, 20, ["night"]);
    model(S, "bookcaseOpen", { h: 7.2, x: 8.9 - 1.05, z: -4.5, ry: -Math.PI / 2 });
    model(S, "desk", { w: 5.4, x: 8.9 - 1.5, z: 2.4, ry: -Math.PI / 2 });
    model(S, "chairDesk", { h: 4.4, x: 5.2, z: 2.4, ry: Math.PI / 2 });
    model(S, "rugRound", { w: 6.5, x: 2.4, z: 2.2, colors: { carpet: "#ffd27a", carpetDarker: "#f0b850" } });
    model(S, "bear", { h: 1.9, x: -1.6, z: 4.6, ry: -0.5 });
    model(S, "laptop", { w: 1.6, x: 7.6, y: 3.0, z: 2.4, ry: -Math.PI / 2 });
    picture(S, -8.95, 6.6, 0.5, Math.PI / 2, 2.6, 3.2, (g, w, h) => { g.fillStyle = "#1d2c68"; g.fillRect(0, 0, w, h); g.fillStyle = "#ffe066"; g.beginPath(); g.arc(w / 2, 110, 60, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "bold 40px sans-serif"; g.textAlign = "center"; g.fillText(CFG.HEROS.toUpperCase(), w / 2, h - 50); }, "#ffffff");
    picture(S, -4, 8.4, -7.95, 0, 3, 1.4, (g, w, h) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.fillStyle = "#2f7de1"; g.font = "bold 70px 'Comic Sans MS', cursive"; g.textAlign = "center"; g.fillText(CFG.HEROS.toUpperCase(), w / 2, h / 2 + 24); }, "#f2a22a");
    ceilingLight(S, 0, 0, 12);
  }
  walls(SETS.house, 30, 24); walls(SETS.class, 28, 24); walls(SETS.bed, 18, 16);
  // relief sur toutes les matières
  for (const k in SETS) SETS[k].traverse((o) => { if (!o.isMesh) return; for (const m of Array.isArray(o.material) ? o.material : [o.material]) { if (!m.isMeshStandardMaterial || m.transparent) continue; const n = (m.name || "").toLowerCase(); patch(m, n.includes("wood") ? "wood" : n.includes("carpet") ? "wool" : n.includes("metal") ? "metal" : m.roughness > 0.8 ? "plaster" : "plastic"); } });
}
