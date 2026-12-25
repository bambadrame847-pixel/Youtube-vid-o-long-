// « THE WORST BABYSITTER » (comédie, 1re personne, structure « liste de règles cassées une à une ») — format vertical 9:16.
// Un plan par ligne : s("phrase dite", "décor lumière cadre:cibles options", (t, d) => { mise en scène }, caméra, réglages)
export default function (s0, K) {
const { p, C, P, conc, beast, glow, door, sheet, clock, feu, lerp, seg, eio, eout, sin, PI, kids, loin, cls, torche, tenir } = K;
const { ado, mia, ben, bo, mrsp, mrp } = C;
const s = (txt, tags, fn, cam, o) => s0(txt, tags, (t, d) => { fn(t, d); }, cam, o);
const chien = (x, z, r, t) => beast("chien", x, z, r, t);
const K3 = { s: 0.76 }; // taille des enfants
const bazar = () => { P.pq.visible = true; P.degats.visible = true; K.chute(0); };
const CEIL = [-1.2, 4.4, 7.6, -5.0, 11.4, 3.0, 50]; // caméra qui regarde le gâteau au plafond
const phares = (t) => glow(lerp(2, 12, eio(seg(t, 0, 2.4))), 5, 11, 26, "#fff6d8");

// ---------- 1. la fin d'abord ----------
s("Nine fifty eight. The parents just pulled into the driveway.", "house night x fx=echo", (t) => { bazar(); p(ado, 9.0, 6.0, 0, "idle", t < 0.8 ? "o" : "peur"); phares(t); }, [9.0, 5.0, 10.8, 9.0, 3.8, 4.0, 50]);
s("And there is a birthday cake stuck to the ceiling.", "house night x fx=pop", (t) => { bazar(); }, CEIL);
s("Let me explain.", "house night mcu:ado yaw=-0.2 fx=rewind", (t) => { bazar(); p(ado, 7.0, 8.0, 0.2, "talk", "blase"); });

// ---------- 2. la liste ----------
s("Three hours earlier, Mrs. Parker handed me a list.", "house day ms:mrsp,ado yaw=0.2 fx=memoire", (t) => { p(mrsp, 9.8, 0.8, -0.9, "show", "grin"); p(ado, 7.6, 1.8, 0.8, "idle", "grin"); });
s("Four rules. Three kids. One dog. Easy money.", "house day x", (t) => { p(ado, 9.0, -0.6, 0, "hips", "smirk"); p(mia, 7.2, 1.8, 0.3, "wave", "grin", K3); p(ben, 8.8, 2.4, 0.1, "idle", "smirk", K3); p(bo, 10.4, 2.4, -0.1, "idle", "smirk", K3); chien(12.0, 2.0, -0.5, t); }, [9.2, 4.6, 12.0, 9.2, 2.8, 0.6, 50]);

// ---------- 3. règle n° 1 : pas de sucre ----------
s("Rule number one. No sugar after seven.", "bed night dessin:regles0 fx=paper", (t) => {});
s("At seven oh one, Mia found the candy drawer.", "house day ms:mia yaw=0.5", (t) => { P.bonbons.visible = true; p(mia, -2.8, -2.6, 2.4, "hold", "etoile", K3); });
s("She ate all of it. Including the wrappers.", "house day mcu:mia yaw=-0.3 fx=pop", (t) => { P.bonbons.visible = true; p(mia, -2.8, -2.6, 0.6, "hold", "etoile", K3); });
s("At seven oh two, she was running laps around the house. Screaming.", "house day x fx=cri", (t) => { const u = sin(t * 2.2); p(mia, 9.0 + 4.2 * u, 2.2, Math.cos(t * 2.2) > 0 ? PI / 2 : -PI / 2, "run", "cri", K3); p(ado, 9.0, -1.4, 0, "shield", "choc"); }, [9.0, 5.0, 10.6, 9.0, 2.4, 1.0, 54]);
s("Rule one. Broken.", "bed night dessin:regles1 fx=clac", (t) => {});

// ---------- 4. règle n° 2 : les jumeaux ----------
s("Rule number two. Ben goes to bed at eight. Bo can stay up.", "bed night dessin:regles1 fx=paper", (t) => {});
s("Small problem. Ben and Bo are identical twins.", "house day ms:ben,bo yaw=0.1", (t) => { p(ben, 8.6, 1.2, 0.15, "wave", "grin", K3); p(bo, 10.2, 1.2, -0.15, "wave", "grin", K3); });
s("I put Ben to bed.", "bed night x", (t) => { p(ben, -4, -2, 0, "lie", "dort", K3); p(ado, -0.2, -1.2, -PI / 2 - 0.3, "idle", "doux"); }, [3.0, 7.2, 4.4, -2.4, 2.4, -2.4, 58]);
s("Ben walked back in.", "bed night x fx=creak", (t) => { door(1.4); p(ben, -7.6, 4.6, PI / 2, "wave", "grin", K3); p(ado, -0.6, 0.6, lerp(-1.0, -2.2, eio(seg(t, 0.1, 0.5))), "idle", "choc"); }, [6.0, 5.0, 5.6, -7.0, 3.2, 4.4, 40]);
s("I put Ben to bed again.", "bed night x", (t) => { p(ben, -4, -2, 0, "lie", "dort", K3); p(ado, -0.2, -1.2, -PI / 2 - 0.3, "point", "colere"); }, [4.2, 8.4, 5.6, -2.6, 2.4, -2.6, 58]);
s("Ben walked back in. Again.", "bed night x fx=creak", (t) => { door(1.4); p(ben, -7.6, 4.6, PI / 2, "hips", "smirk", K3); }, [-4.2, 4.2, 6.0, -7.4, 3.0, 4.6, 44]);
s("Four times.", "bed night mcu:ado yaw=0.2", (t) => { p(ado, -0.6, 0.6, 0.2, "idle", "blase"); });
s("Turns out, I'd been putting Bo to bed.", "bed night x", (t) => { p(bo, -4, -2, 0, "lie", t < 1 ? "dort" : "smirk", K3); }, [-1.6, 9.4, 1.2, -4, 4.6, -5.6, 50]);
s("Ben was in the living room watching TV the whole time.", "house night x", (t) => { p(ben, 10.4, 0.2, PI / 2 - 0.3, "sitg", "rire", K3); glow(13, 4, 0.4, 16, "#6fb0ff"); }, [13.0, 3.6, 2.6, 10.6, 2.2, 0.2, 46]);
s("Rule two. Broken.", "bed night dessin:regles2 fx=clac", (t) => {});

// ---------- 5. règle n° 3 : le chien ----------
s("Rule number three. Do not let Biscuit inside.", "bed night dessin:regles2 fx=paper", (t) => {});
s("Biscuit is the dog.", "house day x fx=bark", (t) => { chien(9.4, 1.4, 0, t); }, [9.4, 2.8, 6.4, 9.4, 1.9, 1.4, 44]);
s("Biscuit let himself in.", "house night x fx=bark,crash@0.6", (t) => { chien(lerp(13.2, 6.4, eio(seg(t, 0.1, 1.2))), 1.2, -PI / 2, t * 3); p(ado, 11.4, -2.4, 0, "shield", "choc"); }, [8.6, 4.6, 9.6, 9.6, 2.0, 0.4, 50]);
s("Biscuit found the toilet paper.", "house night x", (t) => { P.pq.visible = true; chien(9.6, 1.0, lerp(-1, 1, sin(t * 4) * 0.5 + 0.5), t * 4); }, [9.6, 3.6, 7.4, 9.6, 2.0, 0.6, 46]);
s("All twelve rolls.", "house night x fx=bark", (t) => { P.pq.visible = true; chien(10.6, 2.4, 0.3, t); }, [7.0, 6.6, 9.4, 9.6, 1.6, 0.4, 50]);
s("Biscuit gave the whole living room a makeover.", "house night x fx=bravo", (t) => { P.pq.visible = true; chien(9.4, 2.4, 0.2, t); p(ado, 12.0, 4.0, -0.6, "idle", "blase"); }, [4.2, 7.8, 10.4, 9.4, 1.8, 0.0, 52]);
s("Rule three. Very broken.", "bed night dessin:regles3 fx=clac", (t) => {});

// ---------- 6. règle n° 4 : le gâteau ----------
s("Which left rule number four. Do not touch the birthday cake. It's for tomorrow.", "house night x", (t) => { P.gateauT.visible = true; P.pq.visible = true; p(ado, 2.8, 2.8, -0.7, "point", "decide"); }, [4.8, 5.2, 8.0, 1.4, 3.4, 1.2, 44]);
s("Mia had an idea.", "house night mcu:mia yaw=0.3 fx=ding", (t) => { P.gateauT.visible = true; p(mia, -2.6, 2.6, 0.5, "idle", "smirk", K3); });
s("The twins had a soda bottle.", "house night ms:ben,bo yaw=0.2", (t) => { P.gateauT.visible = true; P.soda.visible = true; p(ben, -3.6, 3.8, 0.3, "hold", "smirk", K3); p(bo, -1.8, 4.2, -0.2, "hips", "smirk", K3); });
s("And Biscuit had zero self control.", "house night x fx=bark", (t) => { P.gateauT.visible = true; chien(-6.6, 6.4, 0.2 + sin(t * 9) * 0.3, t * 6); }, [-6.6, 3.4, 11.0, -6.6, 2.0, 6.4, 42]);
s("I turned around for three seconds.", "house night ms:ado yaw=0.3 fx=tick,tick@0.9,tick@1.8", (t) => { P.gateauT.visible = true; p(ado, 6.0, 4.8, lerp(-0.8, 0.4, eio(seg(t, 0.1, 0.5))), "idle", "grin"); });
s("I heard a fizz. Then a bark. Then a very loud pop.", "house night mcu:ado yaw=-0.3 fx=souffle,bark@0.9,boom@2.0", (t) => { P.gateauT.visible = true; p(ado, 6.0, 4.8, 0.4, "idle", t < 0.9 ? "grin" : t < 2.0 ? "o" : "choc"); });
s("When I turned back, the cake was on the ceiling.", "house night x fx=splash", (t) => { bazar(); }, CEIL);
s("Don't ask me how. I still don't know.", "house night mcu:ado yaw=-0.25", (t) => { bazar(); p(ado, 6.0, 4.8, -0.4, "idle", t < 1 ? "choc" : "blase", { nx: -0.25 }); });

// ---------- 7. le grand ménage ----------
s("Nine thirty. One babysitter. Zero hope.", "house night x fx=tick", (t) => { bazar(); p(ado, 6.6, 3.2, 0.3, "sitg", "pleure"); chien(9.0, 4.0, -0.6, t); }, [5.6, 6.4, 10.6, 7.2, 1.8, 1.6, 52]);
s("And then, something weird happened.", "house night mcu:ado yaw=0.3", (t) => { bazar(); p(ado, 6.6, 3.2, 0.3, "sitg", "pense"); });
s("The kids started cleaning.", "house night ws:mia,ben,bo yaw=0.15 fx=choeur", (t) => { P.pq.visible = true; K.chute(0); p(mia, 8.0, 1.4, -0.4, "hold", "grin", K3); p(ben, 10.0, 2.2, 0.3, "hold", "grin", K3); p(bo, 11.6, 0.8, -0.3, "hold", "grin", K3); });
s("Mia did the dishes.", "house night x", (t) => { p(mia, -4.66, -7.4, PI - 0.4, "hold", "grin", K3); glow(-4, 6, -6, 10, "#ffd9a0"); }, [-1.2, 5.0, -3.2, -4.6, 3.4, -8.2, 46]);
s("The twins rolled the toilet paper back up.", "house night x", (t) => { P.pq.visible = true; p(ben, 10.9, 0.0, 0.4, "hold", "grin", K3); p(bo, 12.3, 0.2, -0.4, "hold", "grin", K3); }, [11.6, 4.6, 6.0, 11.6, 2.6, 0.0, 44]);
s("Biscuit licked the floor clean.", "house night x", (t) => { P.degats.visible = true; chien(-2.0, 6.0, -0.4, t); }, [-4.6, 3.4, 10.8, -2.0, 1.0, 6.0, 44]);
s("By nine fifty eight, the house was perfect.", "house night x fx=bell", (t) => { K.chute(0); p(ado, 9.0, 0.2, 0, "hips", "grin"); p(mia, 7.4, 2.0, 0.2, "idle", "doux", K3); p(ben, 9.0, 2.6, 0, "idle", "doux", K3); p(bo, 10.6, 2.0, -0.2, "idle", "doux", K3); chien(12.0, 2.2, -0.5, t); }, [9.2, 4.6, 12.0, 9.2, 2.8, 0.6, 50]);
s("Almost.", "house night x fx=pop", (t) => { K.chute(0); }, CEIL);

// ---------- 8. le retour des parents ----------
s("« How were they? » Mrs. Parker asked.", "house night x", (t) => { K.chute(0); p(mrsp, -3.0, 4.6, 0.4, "talk", "doux"); p(mrp, -5.0, 3.0, 0.5, "idle", "ok"); }, [-1.2, 5.4, 10.0, -3.4, 4.4, 4.0, 42]);
s("« Angels, » I said.", "house night mcu:ado yaw=0.25 fx=ding", (t) => { K.chute(0); p(ado, -0.4, 6.4, -1.1, "idle", "grin"); });
s("Mr. Parker smiled. « Really? Not even one problem? »", "house night mcu:mrp yaw=0.2", (t) => { K.chute(0); p(mrp, -5.0, 3.0, 0.5, "talk", "grin"); });
s("That's when the cake let go of the ceiling.", "house night x fx=slow", (t) => { K.chute(0.25 * eio(seg(t, 0.4, 1.6))); }, CEIL);
s("Right onto Mr. Parker's head.", "house night x fx=whoosh,splash@0.35", (t) => { const u = eio(seg(t, 0, 0.4)); K.chute(0.25 + 0.75 * u); p(mrp, -5.0, 3.0, 0.5, "idle", u < 1 ? "ok" : "choc"); p(mrsp, -3.0, 4.6, 0.4, "idle", u < 1 ? "doux" : "choc"); }, [-0.4, 6.4, 10.4, -4.0, 4.4, 3.4, 48]);
s("Silence.", "house night mcu:mrp yaw=0.3", (t) => { K.chute(1); p(mrp, -5.0, 3.0, 0.5, "idle", "blase"); });
s("Then Mr. Parker licked his face and said: « Strawberry. My favorite. »", "house night mcu:mrp yaw=-0.2", (t) => { K.chute(1); p(mrp, -5.0, 3.0, 0.5, "talk", t < 1.5 ? "o" : "grin"); });

// ---------- 9. la chute ----------
s("Turns out, they have cameras in every room.", "bed night dessin:camera fx=ding", (t) => {});
s("They watched the whole thing on their phones at dinner.", "house night x fx=rire", (t) => { K.chute(1); p(mrp, -5.0, 3.0, 0.5, "idle", "rire"); p(mrsp, -3.0, 4.6, 0.4, "cheek", "rire"); }, [-1.8, 5.4, 10.6, -4.0, 4.2, 3.6, 46]);
s("They paid me double. Best show they'd ever seen.", "house night mcu:ado yaw=-0.3 fx=ding", (t) => { p(ado, 6.4, 3.8, -0.4, "show", "etoile"); });
s("And next Saturday? The kids asked for me again.", "house night x", (t) => { p(ado, 9.0, 0.2, 0, "idle", t < 1.2 ? "grin" : "choc"); p(mia, 7.4, 2.0, 0.2, "wave", "rire", K3); p(ben, 9.0, 2.6, 0, "wave", "rire", K3); p(bo, 10.6, 2.0, -0.2, "wave", "rire", K3); chien(12.0, 2.2, -0.5, t); }, [9.2, 4.6, 12.0, 9.2, 2.8, 0.6, 50]);
s("I'm moving to another country.", "street day fs:ado yaw=0.3 fx=whoosh", (t) => { p(ado, lerp(-8, 14, seg(t, 0.1, 5.2)), 2.2, PI / 2, "run", "peur"); }, [-4.0, 3.6, 13.0, 3.0, 2.6, 2.2, 56]);
}
