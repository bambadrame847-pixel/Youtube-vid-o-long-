// « THE ONLY LIE » — format vertical 9:16. Un plan par ligne : s("phrase dite", "décor lumière cadre:cibles options", (t, d) => { mise en scène }, caméra, réglages)
export default function (s0, K) {
const { p, C, P, conc, beast, glow, door, sheet, clock, feu, lerp, seg, eio, eout, sin, PI, kids, loin, cls, torche, tenir } = K;
const { heros, maman, mamie, facteur, maitresse, agent, maman2, kid1, kid2, kid3, soeur, papa, voisin, pyj1, pyj2 } = C;
// chaque plan repart avec tous les nez éteints
const s = (txt, tags, fn, cam, o) => s0(txt, tags, (t, d) => { K.nezOff(); fn(t, d); }, cam, o);
const nez = (c, k = 1) => K.nez(c, k);
const monte = (t, a = 0.15, b = 0.35) => eout(seg(t, a, b)); // le nez s'allume
const rouge = (c, t, a, k = 1) => { const u = monte(t, a); nez(c, u * k); return u; };
const LV = [10.6, 0.4]; // salon : papa debout
const H = [-1.6, -4.6]; // lit d'hôpital

// ---------- 1. le monde où le nez brille ----------
s("In this world, your nose glows red every time you lie.", "street day mcu:kid1 yaw=0.2 fx=whoosh", (t) => { p(kid1, -1.2, 2.2, 0.2, "talk+hips", "smirk"); const u = rouge(kid1, t, 0.9, 1.6); glow(-1.2, 4.8, 5, 5 * u, "#ff2010"); p(kid2, 1.4, 2.4, -0.6, "point", "rire"); });
s("My friend Jake said he did his homework.", "class day mcu:kid1 yaw=0.3", (t) => { cls(["kid1", "kid2", "kid3", "heros"], "ok"); p(kid1, -8, 3.1, PI, "talk", "smirk"); });
s("Glow.", "class day cu:kid1 yaw=0.3 fx=ding", (t) => { cls(["kid1", "kid2", "kid3", "heros"], "ok"); p(kid1, -8, 3.1, PI, "idle", "choc"); nez(kid1, 1.4); glow(-8, 4, 5, 16, "#ff2010"); });
s("My teacher said she loved my drawing.", "class day mcu:maitresse yaw=-0.2", (t) => { p(maitresse, 2, -7.6, 0, "show", "grin"); });
s("Glow.", "class day cu:maitresse yaw=-0.2 fx=ding", (t) => { p(maitresse, 2, -7.6, 0, "show", "grin"); nez(maitresse, 1.4); glow(2, 6, -4, 16, "#ff2010"); });
s("Even Grandma glows when she says her cake isn't burnt.", "house day ms:mamie yaw=0.2 fx=rire", (t) => { P.gateau.visible = true; p(mamie, 0, -3.6, 0, "show", "grin"); rouge(mamie, t, 0.9, 1.3); });
s("Everybody lies. Everybody glows.", "street day x fx=ding,ding@0.4,ding@0.8", (t) => { const L = [[maman2, -3.4, 2.6, 0.4], [facteur, -0.6, 1.6, 0.1], [agent, 2.2, 2.4, -0.3], [voisin, 4.6, 1.4, -0.5]]; L.forEach(([c, x, z, r], i) => { p(c, x, z, r, "talk", "smirk"); rouge(c, t, 0.2 + i * 0.25, 1.2); }); }, [0.6, 5.6, 14.5, 0.6, 4.6, 2, 54]);
s("Everybody except my dad.", "house day ms:papa yaw=0.25", (t) => { p(papa, LV[0], LV[1], 0, "hips", "grin"); nez(papa, 0); });
s("In my whole life, his nose has never glowed. Not once.", "house day cu:papa yaw=0.2", (t) => { p(papa, LV[0], LV[1], 0, "talk", "doux"); });
s("He's the only person in the world I trust completely.", "house day ms:papa,heros yaw=0.3 fx=souffle", (t) => { p(papa, LV[0] - 1.0, LV[1], 0.5, "hug", "doux"); p(heros, LV[0] + 0.6, LV[1] + 0.2, -0.6, "hug", "grin"); }, undefined, { touch: 1 });
s("When I broke Mom's favorite vase, he said it was okay.", "house day ms:papa,heros yaw=0.3 fx=crash", (t) => { p(papa, LV[0], LV[1], 0.5, "talk", "doux"); p(heros, LV[0] + 1.8, LV[1] + 1.2, -2.2, "idle", "triste"); });
s("Dark.", "house day cu:papa yaw=0.4 fx=heart", (t) => { p(papa, LV[0], LV[1], 0.5, "idle", "doux"); nez(papa, 0); });
s("When I asked if he was scared of spiders, he said yes.", "house day ms:papa,heros yaw=0.3 fx=rire", (t) => { p(papa, LV[0], LV[1], 0.5, "brace", "peur"); p(heros, LV[0] + 1.8, LV[1] + 1.2, -2.2, "point", "rire"); });
s("Dark.", "house day cu:papa yaw=0.4 fx=heart", (t) => { p(papa, LV[0], LV[1], 0.5, "idle", "grin"); nez(papa, 0); });

// ---------- 2. maman est partie ----------
s("Three years ago, my mom disappeared.", "street morning ws:maman yaw=-0.3 old fx=memoire", (t) => { p(maman, -2 + t * 1.4, 3.0, PI / 2 + 0.3, "walk", "triste"); });
s("One morning, her shoes were gone. Her coat was gone.", "house morning ms:heros yaw=0.4 old", (t) => { p(heros, 12, 2.6, PI / 2 + 0.4, "idle", "o", { s: 0.85 }); });
s("Dad knelt down and said: «Mom had to go away for a while.»", "house morning ms:papa,heros yaw=0.3 old", (t) => { p(papa, LV[0], LV[1], 0.6, "kneel+talk", "triste"); p(heros, LV[0] + 1.8, LV[1] + 1.6, -2.2, "idle", "triste", { s: 0.85 }); });
s("«But she loves you more than anything.»", "house morning cu:papa yaw=0.35 old", (t) => { p(papa, LV[0], LV[1], 0.6, "kneel+talk", "larme"); });
s("His nose stayed dark. So I believed him.", "house morning cu:papa yaw=0.35 old fx=heart", (t) => { p(papa, LV[0], LV[1], 0.6, "kneel", "doux"); nez(papa, 0); });
s("Every night, I asked him the same question.", "bed night x", (t) => { p(heros, 0, 0, 0, "lie", "triste"); p(papa, 0.4, -2.4, 0.5, "sitg", "doux"); }, [5.0, 6.2, 4.5, -2.2, 3.0, -3.4, 50]);
s("«Is Mom coming back?»", "bed night x", (t) => { p(heros, 0, 0, 0, "lie", "triste"); }, [-1.6, 9.4, 1.2, -4, 4.6, -5.6, 50]);
s("«I don't know, buddy.»", "bed night mcu:papa yaw=0", (t) => { p(papa, 0.4, -2.4, 0.5, "sitg", "triste"); });
s("Dark.", "bed night cu:papa yaw=0 fx=heart", (t) => { p(papa, 0.4, -2.4, 0.5, "sitg", "triste", { nx: 0.2 }); nez(papa, 0); });

// ---------- 3. le bracelet ----------
s("But last night, I found something in Dad's jacket.", "house night ms:heros yaw=0 fx=paper", (t) => { p(heros, 10.6, -1.0, 0.5, "reach", "pense"); });
s("A hospital bracelet. With my mom's name on it.", "bed night dessin:bracelet fx=boom", () => {});
s("It was dated yesterday.", "bed night dessin:braceletD fx=heart", () => {});
s("I ran to the kitchen and held it up.", "house night ms:heros yaw=-0.3 fx=whoosh", (t) => { p(heros, 12 - t * 2.4, -1.0, -PI / 2, "run", "choc"); });
s("«Dad... where is Mom?»", "house night mcu:heros yaw=0.3", (t) => { P.bracelet.visible = true; p(heros, 7.4, 1.6, 2.5, "show", "larme"); });
s("He froze.", "house night cu:papa yaw=-0.3 fx=slow", (t) => { p(papa, 9.6, -1.6, -0.6, "fige", "choc"); });
s("«She's... on a trip.»", "house night mcu:papa yaw=-0.3", (t) => { p(papa, 9.6, -1.6, -0.6, "talk", "pense"); });
s("And for the first time in my whole life...", "house night cu:papa yaw=-0.3 fx=souffle", (t, d) => { p(papa, 9.6, -1.6, -0.6, "idle", "o"); nez(papa, 0.25 * seg(t, 0.4, d)); });
s("Dad's nose glowed.", "house night cu:papa yaw=-0.3 fx=ding,boom@0.3", (t) => { p(papa, 9.6, -1.6, -0.6, "idle", "choc"); const u = rouge(papa, t, 0.1, 1.4); glow(8.8, 5.4, 1.4, 22 * u, "#ff2010"); });
s("Bright red.", "house night cu:papa yaw=-0.1 shake fx=heart", (t) => { p(papa, 9.6, -1.6, -0.6, "idle", "choc", { nx: -0.1 }); nez(papa, 1.8 + 0.3 * sin(t * 9)); glow(8.8, 5.4, 1.4, 30, "#ff2010"); });
s("He covered it with his hand. But it was too late.", "house night mcu:papa yaw=-0.3", (t) => { p(papa, 9.6, -1.6, -0.6, "mouth", "triste"); nez(papa, 1.4); glow(8.8, 5.4, 1.4, 18, "#ff2010"); });
s("«You lied to me.»", "house night mcu:heros yaw=0.3 fx=cri", (t) => { P.bracelet.visible = true; p(heros, 7.4, 1.6, 2.5, "show", "pleure"); });
s("My voice was shaking.", "house night cu:heros yaw=0.3", (t) => { p(heros, 7.4, 1.6, 2.5, "idle", "pleure", { nx: 0.15 }); });

// ---------- 4. la vérité ----------
s("Dad sat down on the floor. He looked so tired.", "house night ms:papa yaw=-0.4 fx=souffle", (t) => { p(papa, 9.6, -1.6, -0.6, "sitg", "triste", { nx: 0.3 }); nez(papa, Math.max(0, 1 - t)); });
s("«Your mom is sick, buddy. Really sick.»", "house night mcu:papa yaw=-0.4", (t) => { p(papa, 9.6, -1.6, -0.6, "sitg+talk", "larme"); });
s("Dark. That was the truth.", "house night cu:papa yaw=-0.4 fx=heart", (t) => { p(papa, 9.6, -1.6, -0.6, "sitg", "larme"); nez(papa, 0); });
s("«She didn't want you to see her like that. She made me promise.»", "house night ms:papa,heros yaw=-0.2", (t) => { p(papa, 9.6, -1.6, -0.6, "sitg+talk", "pleure"); p(heros, 7.6, 1.2, 2.6, "idle", "larme"); });
s("«It's the only lie I ever told you.»", "house night cu:papa yaw=-0.4", (t) => { p(papa, 9.6, -1.6, -0.6, "sitg+talk", "pleure"); });
s("Dark.", "house night x fx=souffle", (t) => { p(papa, 9.6, -1.6, -0.6, "sitg+hug", "pleure"); p(heros, 8.4, -1.0, PI / 2 + 0.3, "hug", "pleure"); }, [7.0, 4.2, 3.6, 9.0, 2.8, -1.4, 50], { touch: 1 });

// ---------- 5. l'hôpital ----------
s("The next morning, we drove to the hospital.", "street morning ws:papa,heros yaw=0.3", (t) => { p(papa, -3 + t * 1.3, 2.4, PI / 2 - 0.3, "walk", "decide"); p(heros, -1.6 + t * 1.3, 3.0, PI / 2 - 0.3, "walk", "peur"); });
s("Mom looked so small in that bed.", "hopital jour x fx=heart", (t) => { p(maman, H[0], H[1], 0, "sitg", "triste", { y: 1.9 }); p(heros, 3.4, 3.0, -2.5, "idle", "triste"); }, [5.6, 6.0, 8.6, 0, 3.6, -3.6, 50]);
s("There were tubes in her arms and a machine beeping next to her.", "hopital jour x fx=tick,tick@0.8,tick@1.6", (t) => { p(maman, H[0], H[1], 0, "sitg", "triste", { y: 1.9 }); }, [3.4, 5.4, 0.6, 1.2, 4.2, -5.8, 44]);
s("But when she saw me, she smiled.", "hopital jour mcu:maman yaw=0.2", (t) => { p(maman, H[0], H[1], 0, "sitg", t < 0.5 ? "triste" : "doux", { y: 1.9 }); });
s("«I missed you so much, sweetheart.»", "hopital jour mcu:maman yaw=0.3", (t) => { p(maman, H[0], H[1], 0, "sitg+reach", "pleureR", { y: 1.9 }); });
s("Dark.", "hopital jour cu:maman yaw=0.3 fx=heart", (t) => { p(maman, H[0], H[1], 0, "sitg", "pleureR", { y: 1.9 }); nez(maman, 0); });
s("Then I asked the question I was scared of.", "hopital jour mcu:heros yaw=-0.3", (t) => { p(heros, 1.4, -1.2, -2.6, "idle", "peur"); });
s("«Mom... are you going to be okay?»", "hopital jour mcu:heros yaw=-0.4", (t) => { p(heros, 1.4, -1.2, -2.6, "talk", "larme"); });
s("She took my hand.", "hopital jour ms:maman,heros yaw=0.3", (t) => { p(maman, H[0], H[1], 0.4, "sitg+reach", "doux", { y: 1.9 }); p(heros, 0.8, -1.8, -2.4, "reach", "larme"); }, undefined, { touch: 1 });
s("«The doctors say the worst is over. I'm coming home next week.»", "hopital jour mcu:maman yaw=0.3", (t) => { p(maman, H[0], H[1], 0.4, "sitg+talk", "doux", { y: 1.9 }); });
s("I stared at her nose.", "hopital jour mcu:heros yaw=-0.3 fx=tick", (t) => { p(heros, 0.8, -1.8, -2.4, "idle", "o", { nx: -0.1 }); });
s("Dark.", "hopital jour cu:maman yaw=0.1 fx=heart", (t) => { p(maman, H[0], H[1], 0.4, "sitg", "doux", { y: 1.9 }); nez(maman, 0); });
s("It stayed dark.", "hopital jour cu:maman yaw=0.4 fx=choeur", (t) => { p(maman, H[0], H[1], 0.4, "sitg", "pleureR", { y: 1.9 }); nez(maman, 0); });
s("I hugged her so hard the nurse told me to be careful.", "hopital jour x fx=rire", (t) => { p(maman, H[0], H[1], 0.5, "sitg+hug", "pleureR", { y: 1.9 }); p(heros, H[0] + 1.3, H[1] + 1.4, -2.4, "hug", "pleureR"); p(maman2, 4.6, 0.6, -0.9, "point+talk", "rire"); }, [5.8, 5.6, 7.6, 0.4, 3.8, -3.0, 52], { touch: 1 });
s("«Are you crying?» Dad asked.", "hopital jour mcu:papa yaw=0.2", (t) => { p(papa, 3.6, 1.6, -0.6, "talk+hips", "rire"); });
s("«No,» I said.", "hopital jour mcu:heros yaw=0.6", (t) => { p(heros, H[0] + 1.3, H[1] + 1.4, -2.4, "idle", "pleureR"); });
s("And my nose glowed so bright, the whole room laughed.", "hopital jour x fx=ding,rire@0.3", (t) => { p(maman, H[0], H[1], 0.5, "sitg", "rire", { y: 1.9 }); p(heros, H[0] + 1.6, H[1] + 2.0, -0.5, "idle", "pleureR"); const u = rouge(heros, t, 0.1, 2.0); glow(H[0] + 1.0, 4.6, H[1] + 4.6, 26 * u, "#ff2010"); p(papa, 3.6, 0.6, -0.9, "hips", "rire"); p(maman2, 4.6, -2.2, -1.2, "idle", "rire"); }, [-2.6, 5.0, 4.6, 0.4, 3.8, -2.8, 52]);
s("Some lies make you glow.", "hopital jour cu:heros yaw=0.2 fx=ding", (t) => { p(heros, H[0] + 1.3, H[1] + 1.4, -2.0, "idle", "rire"); nez(heros, 1.8); glow(H[0] + 1.3, 4.6, H[1] + 3.6, 22, "#ff2010"); });
s("But the truth brought my mom home.", "house day ws:papa,maman,heros yaw=0.2 fx=choeur", (t) => { p(maman, LV[0] - 1.6, LV[1], 0.4, "hug", "pleureR"); p(heros, LV[0], LV[1] + 0.6, 0, "hug", "rire"); p(papa, LV[0] + 1.6, LV[1], -0.4, "hug", "pleureR"); }, undefined, { touch: 1 });
}
