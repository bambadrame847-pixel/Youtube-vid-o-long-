// « THE 3:07 THIEF » (Love meter, mystère, narration à la 3e personne) — format vertical 9:16.
// Un plan par ligne : s("phrase dite", "décor lumière cadre:cibles options", (t, d) => { mise en scène }, caméra, réglages)
export default function (s0, K) {
const { p, C, P, conc, beast, glow, door, sheet, clock, feu, lerp, seg, eio, eout, sin, PI, kids, loin, cls, torche, tenir } = K;
const { emma, leo, mere, maman2, petite, facteur, voisin, agent } = C;
// chaque plan repart sans jauge visible
const s = (txt, tags, fn, cam, o) => s0(txt, tags, (t, d) => { K.coeurOff(); K.lampeE?.(0); K.brule?.(0); fn(t, d); }, cam, o);
const cr = (c, v, o = {}) => K.coeur(c, v, c === "chat" ? o : { y: 1.8, s: 0.78, ...o });
const baisse = (c, t, a, v0, v1) => { const u = eout(seg(t, a, 0.45)); const f = Math.max(0, 1 - Math.abs(t - a - 0.2) / 0.45); cr(c, lerp(v0, v1, u), { f }); };
const monte = (c, t, a, v0, v1) => { const u = eio(seg(t, a, 1.0)); cr(c, lerp(v0, v1, u), { k: 0.4 + 0.6 * u }); };
const LIT = [-4.4, -3.6]; // lit d'Emma (assise dessus : y 1.9)
const lit = (face = "ok", r = 0.4) => p(emma, LIT[0], LIT[1], r, "sitg", face, { y: 1.9 });
const nuit = () => glow(-4.4, 6.2, -5.4, 10, "#6f8cff"); // clair de lune par la fenêtre
const CL = [-1.2, 2.4, -5.8]; // réveil sur la table de nuit
const camCL = [0.4, 3.9, -0.8, -1.2, 2.9, -5.8, 40];
const STOVE = [-0.92, -7.6];
const chat = (x, z, r, t) => beast("chat", x, z, r, t);

// ---------- 1. le vol de 3 h 07 ----------
s("At three oh seven in the morning, someone stole from Emma again.", "chambreE noir ms:emma yaw=0.15 fx=tick,heart@0.9", (t) => { lit(t < 0.9 ? "dort" : "choc"); nuit(); baisse(emma, t, 0.9, 62, 52); });
s("Not her bike. Not her phone.", "chambreE noir ms:emma yaw=-0.25", (t) => { lit(t < 0.8 ? "peur" : "pense", lerp(0.1, 0.7, eio(seg(t, 0.2, 1.4)))); nuit(); cr(emma, 52); });
s("Her love.", "chambreE noir mcu:emma yaw=0.1 fx=heart", (t) => { lit("larme"); nuit(); cr(emma, 52, { f: 0.5 + 0.5 * sin(t * 6) ** 2 }); });

// ---------- 2. la règle du monde ----------
s("In Maple Grove, everyone has a heart meter floating above their head.", "street day ws:maman2,petite,facteur,voisin fx=whoosh", (t) => { p(maman2, -3.0, 2.6, 0.3, "walk", "ok"); cr(maman2, 94); p(petite, -1.4, 2.8, 0.2, "wave", "grin", { s: 0.8 }); cr(petite, 99); p(facteur, 1.2, 1.8, -0.1, "idle", "blase"); cr(facteur, 63); p(voisin, 3.6, 2.2, -0.4, "talk", "smirk"); cr(voisin, 31); });
s("It shows exactly how loved you are.", "street day ms:maman2,petite yaw=0.2", (t) => { p(maman2, -0.6, 2.4, 0.4, "hold", "doux"); p(petite, 0.9, 2.8, -0.5, "up", "rire", { s: 0.8 }); monte(petite, t, 0.3, 92, 100); cr(maman2, 96); });
s("Emma's had always been full. One hundred percent.", "house day ms:mere,emma old fx=memoire", (t) => { p(mere, 8.6, 1.0, 0.5, "talk", "doux"); p(emma, 10.4, 1.6, -0.6, "wave", "rire", { s: 0.78 }); cr(emma, 100, { k: 0.8 }); cr(mere, 97); });
s("Then, three weeks ago, it started dropping.", "chambreE jour ms:emma yaw=0.3", (t) => { p(emma, 0.8, 1.2, 0.2, "idle", "pense"); baisse(emma, t, 1.2, 100, 90); });
s("Ninety. Eighty. Seventy.", "chambreE jour x fx=tick,tick@0.55,tick@1.1", (t) => { p(emma, 0.8, 1.2, 0.2, "idle", t < 1.1 ? "triste" : "larme"); const v = t < 0.55 ? 90 : t < 1.1 ? 80 : 70; cr(emma, v, { f: Math.max(0, 1 - ((t % 0.55) / 0.35)) }); }, [2.2, 5.4, 7.4, 0.8, 4.9, 1.2, 34]);
s("Always at night. Always at exactly three oh seven.", "chambreE noir x fx=tick", (t) => { clock("3:07", ...CL); nuit(); }, camCL);
s("And every time, just before it dropped, Emma heard the stairs creak.", "chambreE noir mcu:emma yaw=-0.3 fx=creak@0.8", (t) => { lit(t < 0.8 ? "pense" : "peur", lerp(0.4, 1.1, eio(seg(t, 0.9, 0.8)))); nuit(); cr(emma, 70); });

// ---------- 3. le dossier ----------
s("So Emma did what any eleven year old detective would do.", "chambreE couloir x", (t) => { K.lampeE(2.5); p(emma, 3.0, -2.6, 0.5, "hips", "decide"); cr(emma, 70); glow(5.9, 4.8, -5, 3, "#ffcf80"); }, [1.0, 5.0, 4.8, 3.2, 4.4, -3.4, 44]);
s("She opened a case file.", "bed night dessin:dossier fx=paper", (t) => {});
s("Three suspects. Three weeks. One thief.", "bed night dessin:suspects fx=clac,clac@0.6,clac@1.3", (t) => {});

// ---------- 4. suspect n° 1 : le chat ----------
s("Suspect number one. Mister Whiskers.", "house day x", (t) => { chat(9.4, -1.4, 0.5, t); cr("chat", 0); p(emma, 11.8, -0.4, -1.0, "kneel", "smirk"); cr(emma, 70); }, [10.4, 4.6, 7.6, 10.4, 2.4, -1.0, 46]);
s("He'd been acting very suspicious lately.", "house day x", (t) => { const x = lerp(10.6, 6.6, eio(seg(t, 0.1, 1.8))); chat(x, -1.6, -PI / 2, t * 3); }, [9.8, 5.4, 8.6, 9.6, 2.2, -1.4, 48]);
s("But Mister Whiskers doesn't love anybody. He couldn't steal love if he tried.", "house day x", (t) => { chat(9.4, -1.4, 0, t); cr("chat", 0); }, [9.4, 4.0, 4.8, 9.4, 3.1, -0.6, 46]);
s("Cleared.", "bed night dessin:suspectsC fx=clac", (t) => {});

// ---------- 5. suspect n° 2 : maman ----------
s("Suspect number two. Mom.", "house day ms:mere yaw=0.3", (t) => { P.tasse.visible = true; p(mere, 1.1, -3.4, 0, "idle", "blase"); cr(mere, 91); });
s("She'd been working double shifts. Tired. Distracted.", "house day mcu:mere yaw=-0.3", (t) => { P.tasse.visible = true; p(mere, 1.1, -3.4, 0, "call", t < 1.4 ? "blase" : "dort"); cr(mere, 91); });
s("But every morning, she still hid a note in Emma's lunchbox.", "bed night dessin:note fx=paper", (t) => {});
s("Cleared.", "bed night dessin:suspectsM fx=clac", (t) => {});

// ---------- 6. suspect n° 3 : Léo ----------
s("Suspect number three. Leo.", "house day fs:leo yaw=0.25", (t) => { P.carton.visible = true; p(leo, 9.6, 3.6, -0.3, "idle", "triste", { nx: 0.25 }); cr(leo, 12); });
s("Her new stepbrother. He moved in three weeks ago.", "house day ws:leo,mere yaw=-0.2", (t) => { P.carton.visible = true; p(leo, 9.6, 3.6, -0.3, "idle", "triste"); cr(leo, 12); p(mere, 11.8, 2.6, -0.8, "talk", "doux"); cr(mere, 91); });
s("The exact same week her meter started dropping.", "chambreE couloir mcu:emma yaw=0.3 fx=ding", (t) => { K.lampeE(2.5); p(emma, 2.0, -1.2, 0.3, "idle", "decide"); cr(emma, 70); glow(5.9, 4.8, -4, 3, "#ffcf80"); });
s("Leo barely spoke. His own meter was almost empty. Twelve percent.", "house day ms:leo yaw=0.35", (t) => { p(leo, 9.4, 1.2, -0.4, "sitg", "triste", { nx: 0.3 }); cr(leo, 12); });
s("And people with empty meters, Emma figured, get hungry.", "chambreE couloir x", (t) => { K.lampeE(2.5); p(emma, 2.6, -4.0, 0.3, "point", "smirk"); cr(emma, 70); glow(3, 5.4, -1, 3, "#ffcf80"); }, [1.8, 5.0, 3.4, 3.1, 5.0, -5.0, 46]);

// ---------- 7. le piège ----------
s("That night, she set a trap.", "house night x fx=souffle", (t) => { P.farine.visible = true; p(emma, 10.6, 5.0, 0.9, "kneel", "decide"); cr(emma, 61); glow(12, 4, 6, 8, "#6f8cff"); }, [13.0, 7.4, 1.0, 11.2, 0.6, 5.6, 46]);
s("Flour on the floor. Lights off. Eyes wide open.", "chambreE noir mcu:emma yaw=-0.1", (t) => { lit("decide", 0.2); nuit(); cr(emma, 61); });
s("Three oh five.", "chambreE noir x fx=tick", (t) => { clock("3:05", ...CL); nuit(); }, camCL);
s("Three oh six.", "chambreE noir x fx=tick,creak@0.3", (t) => { clock("3:06", ...CL); nuit(); }, camCL);
s("Three oh seven.", "chambreE noir mcu:emma yaw=0.2 fx=tick,heart@0.3", (t) => { lit("peur", 0.2); nuit(); baisse(emma, t, 0.4, 61, 55); });
s("Emma followed the white footprints downstairs, all the way to the kitchen.", "house night x", (t) => { P.farine.visible = true; const u = eio(seg(t, 0.1, 3.2)); p(emma, lerp(11.4, 5.2, u), lerp(5.6, -1.4, u), -2.45, "walk", "decide"); cr(emma, 55); glow(-0.9, 6, -7, 10, "#ffb060"); }, [13.4, 8.6, 10.8, 7.6, 0.8, 0.8, 50]);
s("And there they were. Leo. And Mom.", "house night x fx=creak", (t) => { P.poele.visible = true; p(leo, STOVE[0], STOVE[1], PI * 0.9, "idle", "o"); cr(leo, 12); p(mere, 1.6, -7.2, -2.6, "idle", "doux"); cr(mere, 91); glow(-0.9, 6, -7, 12, "#ffb060"); }, [6.4, 5.4, 0.6, 0.6, 3.8, -7.6, 44]);
s("« Caught you, » Emma said.", "house night mcu:emma yaw=0.3 fx=ding", (t) => { p(emma, 4.2, -2.2, -2.4, "point", "smirk"); cr(emma, 55); glow(-0.9, 6, -6, 10, "#ffb060"); });
s("But nobody was stealing anything.", "house night ms:leo,mere yaw=0.35", (t) => { P.poele.visible = true; p(leo, STOVE[0], STOVE[1], lerp(PI * 0.9, 0.5, eio(seg(t, 0.1, 0.6))), "idle", "choc"); cr(leo, 12); p(mere, 1.6, -7.2, lerp(-2.6, -0.3, eio(seg(t, 0.2, 0.6))), "idle", "o"); cr(mere, 91); glow(-0.9, 6, -6, 12, "#ffb060"); });
s("Leo was making pancakes. Mom was helping.", "house night x", (t) => { P.poele.visible = true; p(leo, STOVE[0], STOVE[1], PI, "hold", "doux"); glow(-0.9, 6, -8, 10, "#ffb060"); }, [1.0, 6.6, -5.6, -0.9, 4.0, -9.7, 38]);
s("« He has bad dreams, » Mom whispered. « Every night at three. Pancakes help. »", "house night mcu:mere yaw=-0.25", (t) => { P.poele.visible = true; p(mere, 1.6, -7.2, -0.3, "talk", "doux"); cr(mere, 91); glow(-0.9, 6, -6, 10, "#ffb060"); });

// ---------- 8. la vérité ----------
s("Emma opened her case file again. Something didn't add up.", "house night mcu:emma yaw=-0.2", (t) => { p(emma, 4.2, -2.2, -2.4, "idle", "pense"); cr(emma, 55); glow(-0.9, 6, -6, 10, "#ffb060"); });
s("The creak on the stairs, every night? It was Mom, going down to Leo.", "house night ms:mere yaw=0.3 old fx=creak", (t) => { const u = eio(seg(t, 0.2, 2.4)); p(mere, lerp(9.0, 3.4, u), lerp(4.0, -4.6, u), -2.5, "walk", "doux"); cr(mere, 91); glow(-0.9, 6, -7, 10, "#ffb060"); });
s("Her meter never dropped when Mom was with Leo.", "house night ms:leo,mere yaw=-0.6", (t) => { P.poele.visible = true; p(leo, STOVE[0], STOVE[1], 0.5, "idle", "doux"); monte(leo, t, 0.5, 12, 14); p(mere, 0.6, -7.0, -0.9, "hug", "doux"); cr(mere, 91); glow(-0.9, 6, -6, 12, "#ffb060"); }, undefined, { touch: 1 });
s("It dropped when Emma was alone in bed, in the dark, thinking...", "chambreE noir ms:emma yaw=0.2 old", (t) => { lit("triste", 0.3); nuit(); baisse(emma, t, 1.6, 62, 58); });
s("« She loves him more. »", "chambreE noir mcu:emma yaw=0.1 old fx=heart", (t) => { lit("larme", 0.3); nuit(); baisse(emma, t, 0.5, 58, 52); });
s("The meter doesn't measure how much love they give you.", "house night mcu:emma yaw=0.3", (t) => { p(emma, 4.2, -2.2, -2.4, "idle", "choc"); cr(emma, 55, { k: 0.3 }); glow(-0.9, 6, -6, 10, "#ffb060"); });
s("It measures how much love you let in.", "house night mcu:emma yaw=-0.25 fx=choeur", (t) => { p(emma, 4.2, -2.2, -2.4, "idle", "larme"); cr(emma, 55, { k: 0.4 + 0.4 * sin(t * 3) ** 2 }); glow(-0.9, 6, -6, 10, "#ffb060"); });
s("The thief wasn't the cat. Wasn't Mom. Wasn't Leo.", "bed night dessin:suspectsX fx=clac,clac@0.9,clac@1.7", (t) => {});
s("It was Emma.", "bed night dessin:voleur fx=boom", (t) => {});
s("Case closed.", "bed night dessin:ferme fx=clac", (t) => {});

// ---------- 9. la nuit suivante ----------
s("The next night, at three oh seven, Emma went downstairs too.", "house night x", (t) => { P.poele.visible = true; const u = eio(seg(t, 0.2, 2.6)); p(emma, lerp(8.6, 3.0, u), lerp(2.0, -6.4, u), -2.5, "walk", "doux"); cr(emma, 52); p(leo, STOVE[0], STOVE[1], PI * 0.9, "idle", "o"); cr(leo, 14); glow(-0.9, 6, -7, 12, "#ffb060"); }, [9.4, 5.8, 6.0, 1.6, 3.4, -6.8, 50]);
s("She burned the very first pancake.", "house night x fx=souffle", (t) => { P.poele.visible = true; K.brule(eio(seg(t, 0.2, 1.0))); glow(-0.9, 4.6, -8.6, 6 + 10 * seg(t, 0.2, 1.0), "#ff7a20"); feu(-0.9, 4.3, -9.7, t); }, [1.0, 6.6, -5.6, -0.9, 4.0, -9.7, 38]);
s("Leo laughed. For the first time.", "house night mcu:leo yaw=0.3 fx=rire", (t) => { P.poele.visible = true; K.brule(1); p(leo, STOVE[0], STOVE[1], 0.6, "idle", "rire"); monte(leo, t, 0.4, 14, 22); glow(-0.9, 6, -6, 12, "#ffb060"); });
s("And two meters went up at once.", "house night ms:emma,leo yaw=0.15 fx=ding,ding@0.4", (t) => { P.poele.visible = true; K.brule(1); p(emma, 1.4, -6.6, -0.5, "idle", "rire"); monte(emma, t, 0.2, 52, 74); p(leo, STOVE[0], STOVE[1], 0.6, "idle", "rire"); monte(leo, t, 0.35, 22, 39); glow(0.4, 6, -4, 14, "#ffb060"); });
s("Well. Almost everyone's.", "house night ws:emma,leo yaw=-0.3", (t) => { p(emma, 1.4, -6.6, -0.5, "idle", "grin"); cr(emma, 74); p(leo, STOVE[0], STOVE[1], 0.6, "idle", "grin"); cr(leo, 39); chat(5.0, -5.6, -0.6, t); cr("chat", 0); glow(0.4, 6, -4, 12, "#ffb060"); });
s("Mister Whiskers is still at zero.", "house night x fx=pop", (t) => { chat(5.0, -5.6, 0.5, t); cr("chat", 0, { f: 0.6 }); glow(5.6, 4, -3, 8, "#ffb060"); }, [9.4, 4.2, -1.2, 5.0, 2.7, -5.6, 42]);
s("Case reopened.", "bed night dessin:rouvert fx=clac", (t) => {});
}
