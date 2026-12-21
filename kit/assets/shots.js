// « PRICELESS » — format vertical 9:16. Un plan par ligne : s("phrase dite", "décor lumière cadre:cibles options", (t, d) => { mise en scène }, caméra, réglages)
export default function (s, K) {
const { p, C, P, conc, beast, glow, door, sheet, clock, feu, lerp, seg, eio, eout, sin, PI, kids, loin, cls, torche } = K;
const { heros, maman, mamie, facteur, maitresse, agent, maman2, kid1, kid2, kid3, ob1, ob2, ob3, rival, maire, papa, voisin, pyj1, pyj2, pyj3 } = C;
const T = (c, v, k, o) => K.tag(c, v, k, o), $ = (v) => K.money(v);
const VAL = { maman: "$80,000", maman2: "$62,000", facteur: "$45,000", maitresse: "$70,000", agent: "$95,000", voisin: "$38,000", pyj1: "$51,000", pyj2: "$66,000", pyj3: "$47,000", kid1: "$9,000", kid2: "$12,500", kid3: "$8,200", ob1: "$7,400", ob2: "$6,900", ob3: "$11,000", rival: "$500,000", mamie: "$33,000" };
const tg = (...l) => l.forEach((k) => T(k, VAL[k], "w"));
const zero = (o) => T(heros, "$0", "z", o), vingt = (o) => T(papa, "$20", "z", o), mil = (c = heros, o) => T(c, "$1,000,000", "g", o), mairT = (o) => T(maire, "$40,000,000", "g", o);
// valeur qui grimpe (ou descend) de façon exponentielle entre a et b
const roll = (u, a, b) => a <= 0 ? b * Math.pow(u, 4) : a * Math.pow(b / a, u);
const flick = (t) => "$" + Math.floor(Math.abs(sin(t * 91.7) * 1e6) % 999999).toLocaleString("en-US");
// caméras : TC = visage + étiquette, TT = étiquette en grand au-dessus du visage (x, z du perso, enfant ?, hauteur du sol)
const TC = (x, z, kid = 0, g = 0, d, yaw = 0, f = 40) => { const yl = g + (kid ? 4.2 : 5.3), dd = d ?? (kid ? 5.8 : 6.6); return [x + Math.sin(yaw) * dd, yl + 0.35, z + Math.cos(yaw) * dd, x, yl, z, f]; };
const TT = (x, z, kid = 0, g = 0, d, yaw = 0, f = 42) => { const yt = g + (kid ? 5.23 : 6.54), dd = d ?? (kid ? 5.0 : 5.6); return [x + Math.sin(yaw) * dd, yt - 0.2, z + Math.cos(yaw) * dd, x, yt - 0.75, z, f]; };
// élèves assis : kid1 (-8, 3.1), kid2 (0, 3.1), kid3 (8, 3.1), heros (-8, 9.1), rival (0, 9.1), tous tournés vers le tableau (z = -12)
const CLASSE = [-4, 8.2, -4.5, -4, 3.4, 7.5, 54];
const foule = (t, f = "smirk", a = "fige") => { p(voisin, -6.6, 7.6, PI + 0.2, a, f); p(pyj1, -4.2, 9.0, PI + 0.1, a, f); p(facteur, -1.2, 8.4, PI, a, f); p(pyj2, 1.8, 9.4, PI - 0.1, a, f); p(agent, 4.4, 8.0, PI - 0.2, a, f); p(maitresse, 6.8, 9.6, PI - 0.25, a, f); p(rival, -2.8, 6.4, PI + 0.05, a, f); tg("voisin", "pyj1", "facteur", "pyj2", "agent", "maitresse", "rival"); };
const table = () => { P.gateau.visible = true; };
const HZ = -3.6; // le héros derrière la table d'anniversaire

// ---------- 1. le monde des étiquettes ----------
s("In this world, everyone is born with a price tag above their head.", "street day x fx=whoosh", (t) => { p(maman2, -2.6 + t * 0.7, 2.6, PI / 2 - 0.4, "walk", "ok"); p(facteur, 2.4 - t * 0.6, 1.4, -PI / 2 + 0.4, "walk", "grin"); p(kid1, 0.2, 3.6, 0.1, "idle", "rire"); p(agent, 4.2, 0.6, -0.4, "idle", "ok"); p(mamie, -4.4, 0.8, 0.5, "idle", "doux"); tg("maman2", "facteur", "kid1", "agent", "mamie"); }, [0, 5.6, 13.0, 0, 5.0, 1.6, 50]);
s("It shows exactly how much you're worth.", "street day x fx=pop", (t) => { p(facteur, 2, 1.6, 0, "idle", "o", { nx: -0.2 }); tg("facteur"); }, TC(2, 1.6, 0, 0.3));
s("My mom's says eighty thousand dollars.", "house day x", (t) => { p(maman, 10.6, -2.6, 0, "hips", "doux"); tg("maman"); }, TC(10.6, -2.6, 0, 0));
s("The mayor's says forty million.", "street day x fx=ding", (t) => { p(maire, 0, 1.8, 0, "show", "smirk"); P.cash.visible = true; mairT(); }, [0, 4.6, 10.2, 0, 5.4, 1.8, 44]);
s("People with big numbers get everything.", "street day x fx=bravo", (t) => { p(maire, 0, 0.6, 0, "wave", "grin"); P.cash.visible = true; mairT(); p(maman2, -2.4, 3.6, PI - 0.9, "wave", "grin"); p(voisin, 2.5, 3.8, PI + 0.9, "wave", "grin"); p(pyj2, -3.6, 1.0, PI / 2 + 0.2, "wave", "rire"); p(agent, 3.2, 1.2, -PI / 2 - 0.2, "idle", "grin"); tg("maman2", "voisin", "pyj2", "agent"); }, [0, 5.2, 13.5, 0, 4.8, 1.4, 50]);
s("And mine?", "street day x fx=pop@0.35", (t) => { p(heros, -8, 1.8, 0, "idle", "o", { nx: -0.2 }); if (t > 0.35) zero({ s: eout(seg(t, 0.35, 0.2)) }); }, TC(-8, 1.8, 1, 0.3));
s("Mine has always said zero.", "street day x fx=souffle", (t) => { p(heros, -8, 1.8, 0, "idle", "triste", { nx: -0.15 }); zero(); }, TT(-8, 1.8, 1, 0.3));
s("At school, they called me Free Milo.", "class day x fx=rire", (t) => { cls(["heros"], "triste"); zero(); p(rival, -5.4, 7.6, PI + 0.7, "point", "rire"); p(kid1, -10.6, 7.4, PI - 0.7, "point", "rire"); p(kid2, -9.6, 5.0, PI - 0.3, "idle", "rire"); tg("rival", "kid1", "kid2"); }, [-3.0, 7.6, -1.5, -6.5, 3.8, 7.5, 52]);
s("«Nobody would pay a cent for you,» Jake laughed.", "class day x fx=rire", (t) => { p(rival, -5.4, 7.6, PI + 0.7, "point", "rire"); tg("rival"); }, TC(-5.4, 7.6, 1, 0, 5.4, PI + 0.4));
s("Even my teacher never picked me.", "class day x", (t) => { cls(["kid1", "kid2", "kid3", "rival"], "ok"); cls(["heros"], "triste"); p(maitresse, -3.2, -5.4, 0.7, "point", "grin"); tg("kid1", "kid2", "kid3", "rival", "maitresse"); zero(); }, [-0.6, 5.2, 0.6, -3.2, 4.8, -5.4, 48]);

// ---------- 2. papa : 20 dollars ----------
s("But my dad's tag was even worse.", "house day x", (t) => { p(papa, 8.6, -2.6, 0.2, "idle", "doux"); p(heros, 11.4, -1.2, -0.5, "idle", "ok"); vingt(); zero(); }, [9.8, 5.2, 8.2, 9.8, 4.8, -2.0, 50]);
s("Twenty dollars.", "house day x fx=pop", (t) => { p(papa, 8.6, -2.6, 0, "idle", "doux", { nx: -0.15 }); vingt(); }, TT(8.6, -2.6, 0, 0));
s("The lowest number in town.", "street day x fx=rire", (t) => { p(papa, 0, 0.4 + t * 0.8, 0, "walk", "triste", { nx: 0.25 }); vingt(); p(kid2, -2.4, 3.4, PI / 2 + 0.5, "point", "rire"); p(voisin, 2.6, 2.0, -PI / 2 - 0.3, "idle", "rire"); p(pyj1, 2.2, 4.6, -PI / 2 - 0.7, "point", "rire"); tg("kid2", "voisin", "pyj1"); }, [0, 5.4, 12.5, 0, 4.6, 1.8, 50]);
s("And every year, on my birthday, he'd disappear all day.", "street morning x", (t) => { p(papa, 0.6 + t * 0.55, 2.4, PI / 2 + 0.5, "walk", "triste"); vingt(); p(heros, -2.6, -3.4, 0.4, "idle", "triste"); zero(); }, [-1.0, 5.0, 11.5, -0.4, 4.4, -0.6, 50]);
s("He'd come back tired... and somehow cheaper.", "street night x fx=tick@1.2", (t) => { p(papa, -1.0, 1.8, 0.3, "idle", "triste", { nx: 0.3 }); T(papa, t < 1.2 ? "$25" : "$20", "z"); }, TC(-1.0, 1.8, 0, 0.3, 6.8));
s("Mom always said numbers don't matter. But some nights, I heard her crying.", "house night x", (t) => { p(maman, 10.6, -2.6, 0.3, "cheek", "pleure", { nx: 0.3 }); tg("maman"); p(heros, 12.6, 2.6, PI - 0.45, "idle", "triste"); zero(); glow(10.6, 6, 0, 14, "#8aa0ff"); }, [13.4, 5.2, 6.4, 10.8, 4.4, -2.4, 50]);

// ---------- 3. l'anniversaire ----------
s("Then came my twelfth birthday.", "house night x fx=pop", (t) => { table(); P.bougies.visible = true; p(heros, 0, HZ, 0, "idle", "grin"); p(maman, -3.2, -2.6, 0.6, "idle", "grin"); p(papa, 3.2, -2.6, -0.6, "idle", "doux"); zero(); tg("maman"); vingt(); glow(0, 4, 0.5, 20, "#ffb03a"); }, [0, 8.8, 6.6, 0, 3.6, -2.6, 50]);
s("I blew out the candles...", "house night x fx=souffle@0.3", (t) => { table(); P.bougies.visible = t < 0.7; p(heros, 0, HZ, 0, "idle", t < 0.7 ? "o" : "grin", { nx: 0.2 }); zero(); glow(0, 4, 0.5, t < 0.7 ? 20 : 6, "#ffb03a"); }, [0, 6.0, 3.0, 0, 4.3, HZ, 44]);
s("and my mom screamed.", "house night x shake fx=cri", (t) => { table(); p(maman, -3.2, -2.6, 0.6, "mouth", "cri"); tg("maman"); }, TC(-3.2, -2.6, 0, 0, 6.4, 0.6));
s("My tag was spinning.", "house night x fx=rewind", (t) => { table(); p(heros, 0, HZ, 0, "idle", "choc", { nx: -0.2 }); T(heros, flick(t), "w", { rot: sin(t * 30) * 0.06 }); }, [0, 6.2, 1.4, 0, 4.9, HZ, 42]);
s("A hundred. Ten thousand. Half a million.", "house night x fx=tick", (t, d) => { table(); p(heros, 0, HZ, 0, "idle", "choc", { nx: -0.2 }); T(heros, $(roll(seg(t, 0, d), 100, 500000)), "w"); }, [0, 6.2, 1.4, 0, 4.9, HZ, 42]);
s("One million dollars.", "house night x shake fx=boom", (t) => { table(); p(heros, 0, HZ, 0, "idle", "choc", { nx: -0.2 }); mil(heros, { k: 1 + 0.4 * sin(t * 8) }); glow(0, 5.5, -1.5, 30, "#ffc830"); }, [0, 6.6, 2.4, 0, 4.7, HZ, 46]);
s("Dad went pale. «It's too early,» he whispered.", "house night x", (t) => { table(); p(papa, 3.2, -2.6, -0.6, "idle", "choc"); vingt(); }, TC(3.2, -2.6, 0, 0, 6.4, -0.6));

// ---------- 4. le garçon à un million ----------
s("By morning, the whole town knew.", "street morning x fx=foule", (t) => { p(heros, -2.6 + t * 1.0, 2.0, PI / 2 - 0.3, "walk", "o"); mil(); p(voisin, -3.6, -3.6, 0.4, "fige", "o"); p(mamie, 2.4, -3.6, -0.3, "fige", "choc"); p(pyj3, 3.2, 4.2, -1.4, "fige", "o"); p(kid3, -3.0, 4.4, 1.8, "fige", "choc"); tg("voisin", "mamie", "pyj3", "kid3"); }, [0, 5.6, 13.5, 0, 4.4, 0.6, 50]);
s("Kids who ignored me for years suddenly wanted to sit with me.", "class day x", (t) => { cls(["heros"], "grin"); mil(); p(kid1, -10.6, 7.4, PI - 0.7, "wave", "grin"); p(kid2, -5.4, 7.6, PI + 0.7, "idle", "grin"); p(kid3, -9.8, 5.0, PI - 0.3, "idle", "rire"); tg("kid1", "kid2", "kid3"); }, [-3.0, 7.6, -1.5, -6.5, 3.8, 7.5, 52]);
s("Jake even gave me his skateboard.", "street day ms:rival,heros yaw=0.3", (t) => { p(rival, 0.4, 1.6, 0.7, "hold", "grin"); P.skateH.visible = true; p(heros, 3.4, 2.2, -0.9, "idle", "grin"); tg("rival"); mil(); });
s("For one day, I felt rich.", "street day x fx=ding", (t) => { p(heros, -2 + t * 1.2, 2.2, PI / 2 - 0.3, "walk", "etoile"); mil(); }, [1.0, 1.8, 8.6, -0.8, 4.6, 2.2, 54]);
s("Then I saw the posters.", "street day x fx=paper", (t) => { P.affiches.visible = true; p(heros, 4.2, 4.0, PI * 0.82, "idle", "o"); mil(); }, [2.2, 4.4, 9.6, 5.6, 4.0, 2.2, 50]);
s("Reward. One million dollars. Bring us the million-dollar kid.", "street day x fx=heart", (t) => { P.affiches.visible = true; }, [6.5, 4.1, 7.6, 6.5, 4.0, 2.3, 42]);
s("Signed by the mayor.", "street day x fx=rire", (t) => { p(maire, 12, 2.0, 0, "show", "smirk"); P.cash.visible = true; mairT(); }, TC(12, 2.0, 0, 0.3, 7.0));
s("Nobody was being nice to me. They were hunting me.", "street day x fx=heart", (t) => { p(heros, 0, 2.2, PI, "idle", "peur"); mil(); foule(t, "smirk"); }, [1.4, 5.8, -2.4, 0, 4.4, 9, 54]);

// ---------- 5. la course ----------
s("I ran.", "street day x fx=whoosh", (t) => { p(heros, -3 + t * 4, 12, PI / 2, "run", "peur"); mil(); }, [4.0, 4.0, 21.5, -0.5, 4.0, 12, 54]);
s("Jake grabbed my hoodie.", "street day x fx=coup@0.4", (t) => { p(heros, -2 + t * 3, 12, PI / 2, "run", "cri"); mil(); p(rival, -5 + t * 3, 12.4, PI / 2, "run+reach", "colere"); tg("rival"); }, [4.5, 4.4, 19.5, -2.0, 4.2, 12, 50]);
s("Then the mailman. Then my neighbors.", "street day x", (t) => { for (const [c, dx, dz] of [[facteur, 0, 0], [voisin, -2.6, 1.2], [pyj1, -4.4, -1.0], [pyj2, -6.4, 0.6]]) p(c, -2 + dx + t * 4, 12 + dz, PI / 2, "run", "colere"); tg("facteur", "voisin", "pyj1", "pyj2"); }, [7.5, 4.8, 18, -2, 4.4, 12, 52]);
s("Half the town was chasing me.", "street day x fx=foule", (t) => { const h = -4 + t * 5; p(heros, h, 12, PI / 2, "run", "cri"); mil(); [[rival, -3, 0.6], [facteur, -5, -1.2], [voisin, -6.5, 1.4], [pyj1, -8.4, -0.4], [pyj2, -10, 1.8], [agent, -11.6, -1.6], [maitresse, -13, 0.6], [pyj3, -14.6, 2.2]].forEach(([c, dx, dz]) => p(c, h + dx, 12 + dz, PI / 2, "run", "colere")); tg("rival", "facteur", "voisin", "pyj1", "pyj2", "agent", "maitresse", "pyj3"); }, [14, 5.2, 13.5, -6, 3.8, 12, 46]);
s("I made it home and slammed the door.", "street day x fx=slam@1.3", (t) => { if (t < 1.3) { p(heros, -2.6, lerp(3.0, -3.8, eio(seg(t, 0, 1.3))), PI, "run", "cri"); mil(); } }, [-2.6, 5.0, 12, -2.6, 4.2, -4.0, 46]);

// ---------- 6. la vérité ----------
s("Dad was already waiting.", "house night x", (t) => { p(papa, 8.6, -2.6, 0.3, "idle", "decide"); vingt(); }, [10.4, 5.0, 6.0, 8.8, 4.5, -2.6, 50]);
s("«I'm sorry, buddy. I couldn't hide it anymore.»", "house night x", (t) => { p(papa, 8.6, -2.6, 0.3, "talk", "triste"); vingt(); }, TC(8.6, -2.6, 0, 0, 6.4, 0.3));
s("Hide it?", "house night x", (t) => { p(heros, 10.8, 1.2, PI - 0.4, "idle", "o"); mil(); }, TC(10.8, 1.2, 1, 0, 5.8, PI - 0.4));
s("He showed me an old photo of the day I was born.", "house day x old fx=memoire", (t) => { p(papa, 8.6, -2.6, 0, "hold", "rire"); P.bebe.visible = true; mil(papa); p(maman, 11.6, -2.2, -0.4, "idle", "pleureR"); tg("maman"); }, [10.0, 5.2, 7.4, 10.0, 4.8, -2.4, 50]);
s("Back then, Dad's tag said one million dollars.", "house day x old", (t) => { p(papa, 8.6, -2.6, 0, "hold", "rire"); P.bebe.visible = true; mil(papa); }, TT(8.6, -2.6, 0, 0));
s("And so did mine.", "house day x old fx=ding", (t) => { p(papa, 8.6, -2.6, 0, "hold", "doux", { nx: 0.3 }); P.bebe.visible = true; }, [8.6, 4.7, 4.6, 8.6, 4.3, -1.2, 46]);
s("In this town, the mayor buys every kid with a big number.", "street day x old", (t) => { p(maire, 1.0, 1.8, -0.5, "point", "smirk"); P.cash.visible = true; mairT(); p(maman2, -2.6, 1.0, 0.7, "hug", "pleure"); p(kid2, -1.6, 2.2, 0.6, "idle", "peur"); T(kid2, "$750,000", "g"); }, [-0.6, 5.4, 12, -0.6, 4.6, 1.4, 50]);
s("So every year, Dad went to the Tag Office...", "street morning x old", (t) => { p(papa, -2 + t * 1.0, 1.8, PI / 2 - 0.3, "walk", "decide"); T(papa, "$900,000", "g"); }, [0, 5.4, 11.5, 0, 4.6, 1.8, 50]);
s("and gave away part of his own number to keep mine at zero.", "street morning x old fx=rewind", (t, d) => { p(papa, -1.2, 1.8, 0, "idle", "triste", { nx: -0.15 }); const v = roll(seg(t, 0.3, d - 0.8), 900000, 20); T(papa, $(v), v > 5000 ? "w" : "z"); }, TC(-1.2, 1.8, 0, 0.3, 6.6));
s("Twelve years. Until he had nothing left to give.", "house night x", (t) => { p(papa, 8.6, -2.6, 0.3, "idle", "triste", { nx: 0.35 }); vingt(); }, TC(8.6, -2.6, 0, 0, 6.8, 0.3));
s("That's why his tag said twenty dollars.", "house night x fx=pop", (t) => { p(papa, 8.6, -2.6, 0.3, "idle", "triste", { nx: 0.2 }); vingt(); }, TT(8.6, -2.6, 0, 0, 5.6, 0.3));

// ---------- 7. le maire à la porte ----------
s("Then someone banged on our front door.", "house night x shake fx=thud@0.2,thud@0.5,thud@0.8", (t) => { p(papa, 8.6, -2.6, 0.9, "idle", "choc"); vingt(); p(heros, 10.8, 1.2, 1.4, "idle", "peur"); mil(); }, [6.0, 5.4, 8.4, 9.6, 4.2, -0.6, 52]);
s("It was the mayor. And half the town behind him.", "street night x fx=foule", (t) => { p(maire, -2.6, 2.6, PI, "idle", "smirk"); P.cash.visible = true; mairT(); foule(t, "smirk"); glow(-2.6, 6, 4, 30, "#ffc070"); }, [-1.2, 5.6, -3.6, -2.4, 4.8, 6, 52]);
s("«Everybody has a price,» he smiled.", "street night x", (t) => { p(maire, -2.6, 2.6, PI, "show", "smirk"); P.cash.visible = true; mairT(); glow(-2.6, 6, 0, 26, "#ffc070"); }, TC(-2.6, 2.6, 0, 0.3, 6.0, PI));
s("Dad stepped in front of me.", "street night x fx=whoosh", (t) => { p(papa, -2.6, lerp(-3.4, -1.4, eio(seg(t, 0.1, 0.8))), 0, "walk", "decide"); vingt(); p(heros, -2.6, -4.4, 0, "idle", "peur"); mil(); glow(-2.6, 6, 0, 26, "#ffc070"); }, [0.4, 5.2, 5.6, -2.6, 4.6, -2.8, 50]);
s("«Not my son,» he said.", "street night x", (t) => { p(papa, -2.6, -1.4, 0, "shield", "decide"); vingt(); glow(-2.6, 6, 2, 26, "#ffc070"); }, TC(-2.6, -1.4, 0, 0, 6.4));
s("«He's not for sale.»", "street night x", (t) => { p(papa, -2.6, -1.4, 0, "shield", "colere"); vingt(); glow(-2.6, 6, 2, 26, "#ffc070"); }, TC(-2.6, -1.4, 0, 0, 5.6, 0.15));
s("And my tag started spinning again.", "street night x fx=rewind", (t) => { p(heros, -2.6, -4.4, 0, "idle", "o", { nx: -0.2 }); T(heros, flick(t), "g", { rot: sin(t * 30) * 0.06 }); glow(-2.6, 6, -1, 26, "#ffc830"); }, TT(-2.6, -4.4, 1, 0.85));
s("Ten million. A billion.", "street night x fx=tick", (t, d) => { p(heros, -2.6, -4.4, 0, "idle", "choc", { nx: -0.2 }); T(heros, $(roll(seg(t, 0, d), 1e7, 1e9)), "g", { k: 1.5 }); glow(-2.6, 6, -1, 34, "#ffc830"); }, TT(-2.6, -4.4, 1, 0.85));
s("Then the numbers broke.", "street night x shake fx=crash", (t) => { p(heros, -2.6, -4.4, 0, "idle", "choc", { nx: -0.2 }); T(heros, ["$#!?%", "$ERR0R", "$9?9?9", "$∞?!"][Math.floor(t * 12) % 4], "g", { rot: sin(t * 50) * 0.12, k: 2 }); glow(-2.6, 6, -1, 40, "#ffffff"); }, TT(-2.6, -4.4, 1, 0.85));
s("And one word lit up above my head.", "street night x fx=magie1", (t) => { p(heros, -2.6, -4.4, 0, "idle", "o", { nx: -0.3 }); T(heros, "PRICELESS", "p", { s: 1.1, k: eio(seg(t, 0.2, 1.0)) * 1.6 }); p(papa, -5.0, -2.2, 0.9, "idle", "o"); vingt(); glow(-2.6, 7, -2, 60, "#ffe08a"); }, [-2.6, 4.6, 5.0, -2.6, 5.0, -4.4, 52]);
s("Priceless.", "street night x fx=choeur", (t) => { p(heros, -2.6, -4.4, 0, "idle", "etoile", { nx: -0.2 }); T(heros, "PRICELESS", "p", { s: 1.1, k: 1.6 }); glow(-2.6, 7, -2, 60, "#ffe08a"); }, TT(-2.6, -4.4, 1, 0.85, 5.4));

// ---------- 8. la fin ----------
s("The mayor's smile disappeared.", "street night x", (t) => { p(maire, -2.6, 2.6, PI, "idle", t < 0.5 ? "smirk" : "choc"); mairT(); glow(-2.6, 6, 0, 30, "#ffe08a"); }, TC(-2.6, 2.6, 0, 0.3, 6.0, PI));
s("Nobody can buy something priceless.", "street night x fx=souffle", (t) => { for (const [c, x, z] of [[maire, -2.6, 3.4], [voisin, -6.6, 8.6], [pyj1, -4.2, 10.0], [facteur, -1.2, 9.4], [pyj2, 1.8, 10.4], [agent, 4.4, 9.0], [rival, -2.8, 7.4]]) p(c, x, z + t * 1.2, 0, "walk", "triste"); mairT(); tg("voisin", "pyj1", "facteur", "pyj2", "agent", "rival"); glow(-2.6, 7, -2, 40, "#ffe08a"); }, [-2.6, 7.2, -3.2, -2.4, 4.0, 9, 54]);
s("Dad's tag still says twenty dollars.", "street night x", (t) => { p(papa, -3.5, -3.6, PI / 2 - 0.25, "hug", "pleureR"); vingt(); p(heros, -1.7, -3.6, -PI / 2 + 0.25, "hug", "pleureR"); T(heros, "PRICELESS", "p", { k: 1.2 }); glow(-2.6, 7, -1, 40, "#ffe08a"); }, [-2.6, 5.6, 4.6, -2.6, 5.2, -3.6, 48], { touch: 1 });
s("But to me, he's worth more than this whole town.", "street night x fx=choeur", (t) => { p(papa, -3.5, -3.6, PI / 2 - 0.25, "hug", "pleureR"); vingt(); p(heros, -1.7, -3.6, -PI / 2 + 0.25, "hug", "pleureR"); T(heros, "PRICELESS", "p", { k: 1.2 }); glow(-2.6, 7, -1, 40, "#ffe08a"); }, [-2.6, 6.4, 11.5, -2.6, 5.0, -3.6, 46], { touch: 1 });
}
