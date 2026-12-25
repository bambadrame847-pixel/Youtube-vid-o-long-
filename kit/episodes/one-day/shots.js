// « ONE DAY » — format vertical 9:16. Un plan par ligne : s("phrase dite", "décor lumière cadre:cibles options", (t, d) => { mise en scène }, caméra, réglages)
export default function (s, K) {
const { p, C, P, conc, beast, glow, door, sheet, clock, feu, lerp, seg, eio, eout, sin, PI, kids, loin, cls, torche } = K;
const { heros, maman, mamie, facteur, maitresse, agent, maman2, kid1, kid2, kid3, soeur, papa, voisin, pyj1, pyj2, pyj3 } = C;
const T = (c, v, k, o) => K.tag(c, v, k, o), N = (v) => K.num(v);
const VAL = { mamie: "2,030", facteur: "9,140", maman: "14,260", papa: "13,870", kid1: "21,550", kid2: "24,310", voisin: "6,420", maman2: "15,900", agent: "11,300", pyj1: "8,750", pyj2: "19,020", pyj3: "12,640", maitresse: "10,480" };
const tg = (...l) => l.forEach((k) => T(k, VAL[k], "d"));
const moi = (o) => T(heros, "60,000", "d", o), un = (c = soeur, o) => T(c, "1", "r", o);
const roll = (u, a, b) => a * Math.pow(b / a, u);
const flick = (t) => N(Math.floor(Math.abs(sin(t * 91.7) * 1e5) % 99999));
const pulse = (t) => 1 + 0.6 * Math.abs(sin(t * 5));
// caméras : TC = visage + compteur, TT = compteur en grand au-dessus du visage
const TC = (x, z, kid = 0, g = 0, d, yaw = 0, f = 40) => { const yl = g + (kid ? 4.2 : 5.3), dd = d ?? (kid ? 5.8 : 6.6); return [x + Math.sin(yaw) * dd, yl + 0.35, z + Math.cos(yaw) * dd, x, yl, z, f]; };
const TT = (x, z, kid = 0, g = 0, d, yaw = 0, f = 42) => { const yt = g + (kid ? 5.23 : 6.54), dd = d ?? (kid ? 5.0 : 5.6); return [x + Math.sin(yaw) * dd, yt - 0.2, z + Math.cos(yaw) * dd, x, yt - 0.75, z, f]; };
const HZ = -3.6; // derrière la table de la cuisine
const LIT = [-1.6, 9.4, 1.2, -4, 4.6, -5.6, 50]; // vue plongeante sur le lit
const nuit = (k = 1) => glow(0.6, 5, -5, 18 * k, "#ffd9a0");
const noir = () => glow(-3, 6, 0, 5, "#6f86ff");

// ---------- 1. le monde des compteurs ----------
s("In this world, everyone has a number floating above their head.", "street day x fx=whoosh", (t) => { p(maman2, -2.6 + t * 0.7, 2.6, PI / 2 - 0.4, "walk", "ok"); p(facteur, 2.4 - t * 0.6, 1.4, -PI / 2 + 0.4, "walk", "grin"); p(kid1, 0.2, 3.6, 0.1, "idle", "rire"); p(agent, 4.2, 0.6, -0.4, "idle", "ok"); p(mamie, -4.4, 0.8, 0.5, "idle", "doux"); tg("maman2", "facteur", "kid1", "agent", "mamie"); }, [0, 5.6, 13.0, 0, 5.0, 1.6, 50]);
s("It counts the days you have left.", "street day x fx=tick", (t) => { p(agent, 2, 1.6, 0, "idle", "o", { nx: -0.2 }); tg("agent"); }, TC(2, 1.6, 0, 0.3));
s("Grandma's says two thousand and thirty.", "street day x", (t) => { p(mamie, -4, 1.4, 0.15, "idle", "doux"); tg("mamie"); }, TC(-4, 1.4, 0, 0.3, 6.6, 0.15));
s("The mailman's says nine thousand.", "street day x fx=pop", (t) => { p(facteur, 6, 1.8, -0.15, "wave", "grin"); tg("facteur"); }, TC(6, 1.8, 0, 0.3, 6.6, -0.15));
s("Mine says sixty thousand. At least, that's what my friends tell me.", "street day x", (t) => { p(heros, 0, 2.0, 0, "idle", "grin"); moi(); p(kid1, -2.4, 3.0, 0.9, "point", "rire"); p(kid2, 2.4, 3.0, -0.9, "point", "grin"); tg("kid1", "kid2"); }, [0, 5.0, 10.5, 0, 4.4, 2.0, 48]);
s("Because nobody can see their own number.", "street day x", (t) => { p(heros, 0, 2.0, 0, "idle", "pense", { nx: -0.35 }); moi(); }, TT(0, 2.0, 1, 0.3));
s("Only everyone else's.", "street day x fx=whoosh", (t) => { p(heros, 0, 1.0, PI, "idle", "o"); moi(); for (const [c, x, z, r] of [[maman2, -4, 7.5, 0.3], [voisin, -1.2, 9, 0.1], [pyj1, 2.2, 7.8, -0.2], [pyj2, 5, 9.6, -0.3], [agent, -6.4, 10.4, 0.4]]) p(c, x, z, r, "idle", "ok"); tg("maman2", "voisin", "pyj1", "pyj2", "agent"); }, [1.4, 5.2, -2.4, 0, 4.6, 9, 52]);
s("And nobody ever talks about it.", "street day x", (t) => { p(voisin, -3 + t * 1.2, 2.0, PI / 2, "walk", "blase", { nx: 0.3 }); p(maman2, 3 - t * 1.2, 1.4, -PI / 2, "walk", "blase", { nx: 0.3 }); tg("voisin", "maman2"); }, [0, 5.0, 11, 0, 4.6, 1.6, 48]);
s("Because once you know your number, you can't stop counting.", "street day x fx=tick", (t) => { p(pyj3, 0, 1.6, 0.1, "idle", "triste", { nx: -0.3 }); tg("pyj3"); }, TC(0, 1.6, 0, 0.3, 6.6, 0.1));

// ---------- 2. le matin ----------
s("Until this morning.", "house morning x fx=tick", (t) => { p(maman, -1.6, -7.4, PI + 0.3, "idle", "ok"); tg("maman"); p(papa, 3.2, -2.6, -0.6, "idle", "ok"); tg("papa"); }, [0, 6.2, 7.5, 0.4, 4.2, -4.0, 50]);
s("My little sister Lily came down for breakfast...", "house morning ms:soeur yaw=-0.5", (t) => { p(soeur, 12 - t * 1.4, -0.4, -PI / 2 + 0.3, "walk", "grin"); });
s("and my mom dropped her coffee.", "house morning x shake fx=crash", (t) => { p(maman, -3.2, -2.6, 0.6, "open", "choc"); tg("maman"); }, TC(-3.2, -2.6, 0, 0, 6.4, 0.6));
s("Lily's number said one.", "house morning x fx=boom", (t) => { p(soeur, 0, HZ, 0, "idle", "grin"); un(soeur, { k: pulse(t) }); }, TC(0, HZ, 1, 0, 5.8));
s("One day.", "house morning x fx=heart", (t) => { p(soeur, 0, HZ, 0, "idle", "grin"); un(soeur, { k: pulse(t), s: 1.1 }); }, TT(0, HZ, 1, 0));
s("She's seven years old.", "house morning x", (t) => { p(soeur, 0, HZ, 0, "wave", "rire"); un(); }, [0, 4.6, 3.4, 0, 4.0, HZ, 46]);
s("«Why is everybody staring at me?» she giggled.", "house morning x fx=rire", (t) => { p(soeur, 0, HZ, 0, "idle", "rire"); un(); p(maman, -1.9, -2.0, 0.5, "idle", "choc"); p(papa, 1.9, -2.0, -0.5, "idle", "choc"); tg("maman", "papa"); }, [0, 6.6, 7.8, 0, 4.2, -2.8, 52]);
s("Mom ran to the bathroom so Lily wouldn't see her cry.", "house morning ms:maman yaw=0.5", (t) => { p(maman, 12 - t * 1.6, 0.4, -PI / 2 + 0.3, "run", "pleure"); tg("maman"); });
s("Dad checked the whole house. The stove. The windows. The locks.", "house morning ms:papa yaw=0.6", (t) => { p(papa, 8 + t * 0.8, 0.0, PI / 2, "walk", "decide"); tg("papa"); });
s("Everything was fine.", "house morning x fx=souffle", (t) => { p(papa, 1.6, -6.6, 0.3, "hips", "blase"); tg("papa"); }, TC(1.6, -6.6, 0, 0, 6.6, 0.3));
s("No fever. No danger. Nothing.", "house morning x", (t) => { p(papa, 1.6, -6.6, -0.2, "idle", "pense"); tg("papa"); p(soeur, -1.2, -4.6, 0.4, "idle", "grin"); T(soeur, "1", "r"); }, [0.4, 5.0, 3.6, 0.2, 4.2, -5.6, 50]);
s("So I made a promise.", "house morning x", (t) => { p(heros, 10.6, 0.8, -0.3, "idle", "decide"); moi(); }, TC(10.6, 0.8, 1, 0, 5.8, -0.3));
s("Whatever was coming for her today, it would have to get through me first.", "house morning x fx=whoosh", (t) => { p(heros, 10.4, 1.2, 0, "shield", "decide"); moi(); p(soeur, 11.4, -1.2, -0.2, "idle", "o"); un(); }, [10.8, 4.8, 9.0, 10.8, 4.0, 0, 48]);

// ---------- 3. le garde du corps ----------
s("I didn't let her anywhere near the road.", "street day x fx=whoosh", (t) => { p(soeur, 0.6, 3.6, 0.2, "reach", "o"); un(); p(heros, -0.8, 2.6, 0.5, "reach", "peur"); moi(); }, [0, 4.6, 11.5, 0, 4.0, 3.0, 46], { touch: 1 });
s("I cut her pancakes into tiny pieces.", "house day x", (t) => { K.pancakes(0, -0.4); p(soeur, 0, -2.6, 0, "idle", "grin"); un(); }, [0, 5.8, 2.6, 0, 2.9, -1.2, 44]);
s("I held her hand everywhere we went.", "street day x", (t) => { p(heros, -2.4 + t * 1.1, 2.0, PI / 2 - 0.3, "walk", "decide"); moi(); p(soeur, -1.1 + t * 1.1, 2.6, PI / 2 - 0.3, "walk", "grin"); un(); }, [0.6, 4.6, 10.5, 0.2, 4.0, 2.2, 48], { touch: 1 });
s("She thought it was a game.", "street day x", (t) => { p(soeur, 0, 2.2, 0.1, "wave", "rire"); un(); }, TC(0, 2.2, 1, 0.3, 5.8, 0.1));
s("«You're the best bodyguard ever,» she laughed.", "street day x fx=rire", (t) => { p(soeur, 0.8, 2.2, -0.5, "hug", "rire"); un(); p(heros, -0.8, 2.0, 0.5, "idle", "grin"); moi(); }, [0, 4.8, 9.4, 0, 4.2, 2.0, 46], { touch: 1 });
s("Every hour, I checked her number.", "house day x fx=tick", (t) => { p(soeur, 6.2, 3.8, 0.4, "sitg", "grin"); un(); p(heros, 8.6, 6.4, -2.39, "idle", "pense"); moi(); }, [10.6, 6.2, 9.6, 6.6, 3.4, 3.2, 48]);
s("Noon. Still one. Six o'clock. Still one.", "house day x fx=heart", (t) => { p(soeur, 6.2, 3.8, 0.4, "sitg", "grin"); T(soeur, "1", "r", { k: 1 + 0.6 * Math.abs(sin(t * 5)) }); }, [6.9, 4.4, 8.3, 6.2, 3.9, 3.8, 42]);

// ---------- 4. la nuit ----------
s("At nine, she fell asleep.", "bed night x", (t) => { nuit(); p(soeur, 0, 0, 0, "lie", "dort"); un(soeur, { lie: 1 }); }, LIT);
s("I sat next to her bed with every light on.", "bed night x", (t) => { nuit(1.6); p(soeur, 0, 0, 0, "lie", "dort"); un(soeur, { lie: 1 }); p(heros, 0.4, -2.4, -PI / 2, "sitg", "decide"); moi(); }, [5.0, 6.2, 4.5, -2.2, 3.0, -3.4, 50]);
s("Eleven fifty-eight.", "bed night x fx=tick", () => { nuit(); clock("23:58", 0.2, 3.02, -6.1); }, [1.4, 4.4, -1.4, 0.2, 3.4, -6.1, 42]);
s("Eleven fifty-nine.", "bed night x fx=tick", () => { nuit(); clock("23:59", 0.2, 3.02, -6.1); }, [1.4, 4.4, -1.4, 0.2, 3.4, -6.1, 42]);
s("Then the lights went out.", "bed dark x fx=off", (t) => { if (t < 0.3) nuit(1.6); else noir(); p(soeur, 0, 0, 0, "lie", "dort"); un(soeur, { lie: 1 }); p(heros, 0.4, -2.4, -PI / 2, "sitg", t < 0.3 ? "decide" : "choc"); }, [5.0, 6.2, 4.5, -2.2, 3.0, -3.4, 50]);
s("Something creaked in the hallway.", "bed dark x fx=creak", (t) => { noir(); glow(-8, 3, 4.6, 6, "#ffcf8a"); }, [0.5, 4.6, 6.0, -8.9, 3.6, 4.6, 46]);
s("I jumped in front of her bed.", "bed dark x fx=whoosh", (t) => { noir(); p(heros, -5.4, lerp(6.6, 4.4, eio(seg(t, 0, 0.5))), -PI / 2, "shield", "peur"); p(soeur, 0, 0, 0, "lie", "dort"); un(soeur, { lie: 1 }); }, [1.5, 5.2, 7.6, -5.0, 3.6, 3.2, 50]);
s("The door slowly opened...", "bed dark x fx=creak", (t) => { noir(); door(eio(seg(t, 0.2, 1.6)) * 1.2); glow(-8.6, 4, 4.6, 10 * seg(t, 0.4, 1), "#ffe2a8"); }, [0.5, 4.6, 6.0, -8.9, 3.6, 4.6, 46]);
s("It was Mom. With a flashlight.", "bed dark x fx=souffle", (t) => { noir(); door(1.2); p(maman, -7.2, 4.6, PI / 2 + 0.2, "idle", "o"); torche("maman"); tg("maman"); }, TC(-7.2, 4.6, 0, 0, 6.2, PI / 2 + 0.2));
s("«Power's out, sweetie.»", "bed dark x", (t) => { noir(); door(1.2); p(maman, -7.2, 4.6, PI / 2 + 0.2, "talk", "doux"); torche("maman"); tg("maman"); }, TC(-7.2, 4.6, 0, 0, 5.6, PI / 2 + 0.2));
s("Midnight.", "bed dark x fx=bell", () => { noir(); glow(0.2, 4, -4, 10, "#ff4030"); clock("00:00", 0.2, 3.02, -6.1); }, [1.4, 4.4, -1.4, 0.2, 3.4, -6.1, 42]);
s("I turned around and looked at Lily's number.", "bed dark x", (t) => { noir(); p(heros, -4, 4.4, lerp(-PI / 2, PI, eio(seg(t, 0.1, 0.8))), "idle", "o"); p(soeur, 0, 0, 0, "lie", "dort"); un(soeur, { lie: 1 }); }, LIT);
s("It was spinning.", "bed dark x fx=rewind", (t) => { noir(); p(soeur, 0, 0, 0, "lie", "dort"); T(soeur, flick(t), "v", { lie: 1, rot: sin(t * 30) * 0.06 }); }, [-3.0, 8.4, -1.2, -4, 5.4, -5.8, 44]);
s("Thirty thousand days.", "bed dark x fx=choeur", (t) => { noir(); glow(-4, 6, -4, 20, "#30ff7a"); p(soeur, 0, 0, 0, "lie", "dort"); T(soeur, "30,000", "v", { lie: 1, k: 1.4 }); }, [-3.0, 8.4, -1.2, -4, 5.4, -5.8, 44]);
s("I almost cried.", "bed dark x", (t) => { noir(); glow(-4, 6, 2, 14, "#30ff7a"); p(heros, -4, 4.4, 0, "idle", "larme"); }, [-3.6, 4.4, 8.0, -4, 4.0, 4.4, 44]);
s("She was going to grow up. Go to school. Have a whole life.", "bed dark x", (t) => { noir(); glow(-4, 6, -4, 16, "#30ff7a"); p(soeur, 0, 0, 0, "lie", "dort"); T(soeur, "30,000", "v", { lie: 1 }); }, LIT);
s("Then Lily woke up and looked at me.", "bed dark x", (t) => { noir(); p(soeur, 0, 0, 0, "lie", t < 0.6 ? "dort" : "ok"); T(soeur, "30,000", "v", { lie: 1 }); }, [-3.0, 7.8, -1.6, -4, 4.6, -5.8, 40]);
s("And her smile disappeared.", "bed dark x", (t) => { noir(); p(soeur, 0, 0, 0, "lie", t < 0.5 ? "grin" : "choc"); T(soeur, "30,000", "v", { lie: 1 }); }, [-3.0, 7.8, -1.6, -4, 4.6, -5.8, 40]);
s("«Why does yours say one?»", "bed dark x shake fx=boom", (t) => { noir(); glow(-4, 6, 2, 30, "#ff2a20"); p(heros, -4, 4.4, 0, "idle", "choc"); un(heros, { k: pulse(t), s: 1.1 }); }, TT(-4, 4.4, 1, 0, 3.6, 0));
s("Mom dropped the flashlight.", "bed dark x fx=crash", (t) => { noir(); door(1.2); p(maman, -7.2, 4.6, PI / 2 + 0.2, "open", "choc"); tg("maman"); glow(-6, 1, 4, 10, "#ffe2a8"); }, TC(-7.2, 4.6, 0, 0, 6.2, PI / 2 + 0.2));
s("Grandma came in, slowly.", "bed dark x fx=creak", (t) => { noir(); door(1.2); p(mamie, -8.6 + t * 1.0, 4.6, PI / 2, "walk", "triste"); tg("mamie"); glow(-6, 5, 4, 12, "#ffe2a8"); }, [-2.0, 4.8, 6.2, -6.8, 4.2, 4.4, 48]);
s("«I've only seen this once before,» she whispered.", "bed dark x", (t) => { noir(); p(mamie, -6.4, 4.4, PI / 2 + 0.3, "talk", "triste"); tg("mamie"); glow(-5, 5, 4, 12, "#ffe2a8"); }, TC(-6.4, 4.4, 0, 0, 6.2, PI / 2 + 0.3));
s("«When your grandpa stood in front of my last day.»", "street day x old fx=memoire", (t) => { p(voisin, 0, 2.4, 0, "shield", "decide"); tg("voisin"); p(mamie, 0.4, 0.2, 0.2, "idle", "peur"); un(mamie); }, [0.2, 5.4, 11.5, 0.2, 4.8, 1.4, 48]);
s("«If you love someone enough... their last day becomes yours.»", "street day x old", (t) => { p(voisin, 0, 2.4, 0, "idle", "doux"); un(voisin, { k: pulse(t) }); p(mamie, 0.4, 0.2, 0.2, "idle", "pleure"); T(mamie, "18,000", "v"); }, [0.2, 5.4, 11.5, 0.2, 4.8, 1.4, 48]);
s("I had one day left.", "bed dark x fx=heart", (t) => { noir(); glow(-4, 6, 2, 24, "#ff2a20"); p(heros, -4, 4.4, 0, "idle", "larme", { nx: 0.15 }); un(heros, { k: pulse(t) }); }, TT(-4, 4.4, 1, 0, 3.6, 0));
s("One day to say everything I never said.", "bed dark x", (t) => { noir(); glow(-4, 6, 2, 20, "#ff2a20"); p(heros, -4, 4.4, 0, "idle", "pleure", { nx: 0.25 }); }, [-3.6, 4.4, 8.0, -4, 4.0, 4.4, 44]);

// ---------- 5. la moitié ----------
s("Lily didn't say a word.", "bed dark x", (t) => { noir(); p(soeur, 3.4, 2.4, -PI / 2 + 0.3, "idle", "triste"); T(soeur, "30,000", "v", { s: 0.8 }); p(heros, 1.2, 2.4, PI / 2 - 0.3, "idle", "larme"); un(heros, { s: 0.8 }); }, [7.2, 5.6, 6.6, 2.3, 4.7, 2.4, 46]);
s("She just climbed out of bed and hugged me.", "bed dark x fx=souffle", (t) => { noir(); p(soeur, 3.0, 2.4, -PI / 2, "hug", "pleure"); T(soeur, "30,000", "v", { s: 0.8 }); p(heros, 1.6, 2.4, PI / 2, "hug", "larme"); un(heros, { s: 0.8 }); }, [7.2, 5.6, 6.6, 2.3, 4.7, 2.4, 46], { touch: 1 });
s("And held on.", "bed dark x", (t) => { noir(); p(soeur, 3.0, 2.4, -PI / 2, "hug", "pleure"); T(soeur, "30,000", "v", { s: 0.8 }); p(heros, 1.6, 2.4, PI / 2, "hug", "pleure"); un(heros, { s: 0.8 }); }, [6.0, 5.2, 5.4, 2.0, 4.6, 2.4, 44], { touch: 1 });
s("Then my number started moving.", "bed dark x fx=rewind", (t) => { noir(); glow(2.3, 6, 3, 20, "#30ff7a"); p(heros, 1.6, 2.4, PI / 2 - 0.5, "hug", "o"); T(heros, t < 0.5 ? "1" : flick(t), t < 0.5 ? "r" : "v", { rot: sin(t * 30) * 0.05 }); }, [5.0, 6.8, 5.6, 1.6, 4.8, 2.4, 42]);
s("Two. Ten. A thousand.", "bed dark x fx=tick", (t, d) => { noir(); glow(2.3, 6, 3, 20, "#30ff7a"); p(heros, 1.6, 2.4, PI / 2 - 0.5, "hug", "o"); T(heros, N(roll(seg(t, 0, d), 2, 1000)), "v"); }, [5.0, 6.8, 5.6, 1.6, 4.8, 2.4, 42]);
s("Fifteen thousand.", "bed dark x fx=choeur", (t) => { noir(); glow(2.3, 6, 3, 30, "#30ff7a"); p(heros, 1.6, 2.4, PI / 2 - 0.5, "hug", "pleureR"); T(heros, "15,000", "v", { k: 1.4 }); }, [5.0, 6.8, 5.6, 1.6, 4.8, 2.4, 42]);
s("And hers dropped to fifteen thousand too.", "bed dark x", (t, d) => { noir(); glow(2.3, 6, 3, 20, "#30ff7a"); p(soeur, 3.0, 2.4, -0.7, "hug", "pleureR"); T(soeur, N(roll(seg(t, 0.2, d - 0.6), 30000, 15000)), "v"); }, [0.4, 6.8, 6.0, 3.0, 4.8, 2.4, 42]);
s("She had given me half.", "bed dark x", (t) => { noir(); glow(2.3, 6, 3, 24, "#30ff7a"); p(soeur, 3.0, 2.4, -PI / 2, "hug", "pleureR"); T(soeur, "15,000", "v", { s: 0.8 }); p(heros, 1.6, 2.4, PI / 2, "hug", "pleureR"); T(heros, "15,000", "v", { s: 0.8 }); }, [7.2, 5.6, 6.6, 2.3, 4.7, 2.4, 46], { touch: 1 });
s("«Now we're even,» she whispered.", "bed dark x", (t) => { noir(); glow(2.3, 6, 3, 20, "#30ff7a"); p(soeur, 3.0, 2.4, -0.7, "hug", "pleureR"); T(soeur, "15,000", "v"); }, TC(3.0, 2.4, 1, 0, 4.0, -0.7));
s("Mom and Grandma were crying in the doorway.", "bed dark x", (t) => { noir(); door(1.2); p(maman, -7.0, 4.2, PI / 2 + 0.4, "cheek", "pleureR"); tg("maman"); p(mamie, -7.4, 6.2, PI / 2 + 0.2, "idle", "pleureR"); tg("mamie"); glow(-5, 5, 5, 14, "#ffe2a8"); }, [-1.2, 4.8, 3.2, -7.2, 4.2, 5.2, 50]);
s("Fifteen thousand days. Together.", "bed night x fx=choeur", (t) => { nuit(1.4); glow(-3, 6, 4, 16, "#30ff7a"); p(soeur, 3.0, 2.4, -PI / 2, "hug", "pleureR"); T(soeur, "15,000", "v", { s: 0.8 }); p(heros, 1.6, 2.4, PI / 2, "hug", "pleureR"); T(heros, "15,000", "v", { s: 0.8 }); }, [6.4, 5.4, 5.8, 2.3, 4.7, 2.4, 44], { touch: 1 });
}
