// « What if your dog could talk for one day? » — un plan par ligne.
export default function (s, K) {
const { p, C, P, beast, glow, door, lerp, seg, eio, eout, sin, PI, feu, clock, cls } = K; const cos = Math.cos;
const { heros, maman, mamie, soeur, papa, facteur, maitresse } = C;
const nu = (t, d) => eio(seg(t, 0, d));
// papa : grand et large ; PaA : papa assis (y = hauteur de l'assise)
const Pa = (x, z, ry, act = "idle", face = "ok", o = {}) => { const c = p(papa, x, z, ry, act, face, o), q = o.s ?? 1.15; c.root.scale.set(q * 1.22, q * 1.08, q * 1.18); c.scale = q * 1.1; return c; };
const PaA = (x, z, ry, face = "ok", y = 2.3, act = "idle") => { const c = Pa(x, z, ry, act, face); c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = y - 1.9; return c; };
const assis = (c, x, z, ry, face = "ok", y = 2.3, act = "idle") => { p(c, x, z, ry, act, face); const q = c.scale; c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = y + 0.47 * q - 2 * q; return c; };
// Biscuit
const MT = 4.32, BX = 96, BZ = -2.2;
const Dg = (x, z, ry, t, o = {}) => K.dog(x, z, ry, t, o);
const DH = (x, z, ry, o = {}) => { const b = o.b ?? 0; if (o.pose === "assis") return [x, 2.64 + b, z]; return [x + sin(ry) * 1.38, (o.pose === "couche" ? 1.47 : 2.25) + b, z + cos(ry) * 1.38]; };
// caméra sur la tête de Biscuit (nombres calculés au chargement)
const DC = (x, z, ry, o = {}) => { const [hx, hy, hz] = DH(x, z, ry, o); const a = ry + (o.yaw ?? 0.35), d = o.d ?? 5.5; return [hx + sin(a) * d, hy + (o.h ?? 0.5), hz + cos(a) * d, hx, hy + (o.dy ?? 0.1), hz, o.fov ?? 34]; };
// la chambre, la nuit : Bambs assis au pied du lit, Biscuit couché à côté
const lit = (t, fh = "ok", fd = "ok", talk = 0, ha = "idle") => { assis(heros, -1.9, -0.5, PI / 2, fh, MT, ha); Dg(-4.2, -3.4, PI / 2, t, { pose: "couche", y: MT, mood: fd, talk }); };
const LIT = DC(-4.2, -3.4, PI / 2, { pose: "couche", b: MT, yaw: 0.55, d: 4.2 });
const LIT2 = [5.5, 7.6, 2.2, -2.8, 5.6, -0.2, 46];
// le parc
const banc = (t, fd, fb, ad = "idle", ab = "idle") => { K.parc(); PaA(BX + 1.8, BZ, 0, fd, K.BANC, ad); if (fb) assis(heros, BX - 2.0, BZ, 0, fb, K.BANC, ab); };
// ---------- 0:00 OUVERTURE : onze heures cinquante-huit ----------
s("It's eleven fifty-eight at night. And my dog is talking to me.", "bed night x fx=tick", (t) => { lit(t, "o", "ok", 1); glow(-3, 6, 3, 16, "#8fb4ff"); }, LIT2);
s("Bambs, he says. I only have two minutes of words left.", "bed night x fx=souffle", (t) => { lit(t, "o", "triste", 1); }, LIT);
s("So listen carefully. This is the most important thing I'll ever tell you.", "bed night x fx=heart", (t) => { lit(t, "o", "larme", 1); }, DC(-4.2, -3.4, PI / 2, { pose: "couche", b: MT, yaw: -0.2, d: 4.4 }));
s("His name is Biscuit. He's eleven years old.", "bed night mcu:heros yaw=-0.3", (t) => { lit(t, "triste", "triste"); });
s("And until this morning, he had never said a single word.", "bed night x", (t) => { lit(t, "larme", "triste"); }, [4.0, 7.0, -3.2, -2.4, 6.0, -0.2, 44]);
s("So, quick question. If your pet could talk for just one day, what's the first thing you'd ask?", "bed night ms:heros yaw=0.3", (t) => { lit(t, "pense", "ok", 0, "talk"); });
s("Because I asked the wrong question first. And this is how it happened.", "bed night x fx=rewind", (t) => { lit(t, "triste", "dort"); clock("11:58", 6.8, 3.0, 2.0); }, [6.5, 9, 5.5, -2.8, 5.0, -0.5, 52]);
// ---------- 0:25 LE VŒU ----------
s("Last night was my birthday. Eleven candles. Same as Biscuit.", "house night x fx=rires", (t) => { assis(heros, 0, -3.7, 0, "grin"); P.gateau.visible = P.bougies.visible = true; assis(maman, -5.6, 0, PI / 2, "rire"); assis(mamie, 5.6, 0, -PI / 2, "doux"); Pa(-3, -6.4, 0.3, "idle", "grin"); p(soeur, 3, -6, -0.3, "up", "rire"); Dg(6.5, -7, 0.9, t, { mood: "joie" }); }, [0, 7.6, 10.5, 0, 3.4, -2.5, 46]);
s("Nana gave me a little card with my cake.", "house night mcu:mamie yaw=0.3 fx=paper", (t) => { assis(mamie, 5.6, 0, -PI / 2, "doux", 2.3, "show"); });
s("It said, one wish. One day. Until midnight.", "bed night dessin:voeu fx=magie1", () => {});
s("Everybody laughed. Nana always says stuff like that.", "house night mcu:mamie yaw=0.4 fx=rires", (t) => { assis(mamie, 5.6, 0, -PI / 2, "smirk"); });
s("I closed my eyes, and I wished. I wish Biscuit could talk to me. Just for one day.", "house night x fx=magie3", (t) => { assis(heros, 0, -3.7, 0, "dort"); P.gateau.visible = P.bougies.visible = true; glow(0, 4.5, -1, 22, "#ffb03a"); }, [0.6, 5.9, 2.2, 0, 4.8, -3.7, 36]);
s("I blew out the candles. And Biscuit sneezed.", "house night x fx=souffle,pop@1.4", (t) => { Dg(9, -6, -0.6, t, { mood: t > 1.4 ? "peur" : "ok" }); }, [6.4, 3.4, -2.6, 8.2, 2.4, -4.9, 36]);
s("That was it. Or so I thought.", "house night x", (t) => { assis(heros, 0, -3.7, 0, "grin"); P.gateau.visible = true; Dg(6.5, -7, 0.9, t); }, [5, 5.6, 6, 0.8, 3.4, -3.5, 44]);
// ---------- 0:45 LE MATIN OÙ BISCUIT PARLE ----------
s("The next morning, something licked my face.", "bed day x fx=pop", (t) => { p(heros, 0, 0, 0, "lie", "dort"); Dg(-6.0, -3.4, PI / 2 - 0.5, t, { mood: "joie", y: MT }); }, [1.5, 9.5, -2.0, -3.6, 4.6, -5.6, 44]);
s("Then a voice said, good morning! Finally! Do you know how long I've waited to say that?", "bed day x", (t) => { Dg(-3, -1.5, PI / 2 - 0.3, t, { mood: "ok", talk: 1, y: MT }); }, DC(-3, -1.5, PI / 2 - 0.3, { b: MT, yaw: 0.3, d: 4.5 }));
s("I screamed. Biscuit screamed. Then we both screamed again, just to be sure.", "bed day x fx=cri shake", (t) => { p(heros, 1.6, -1.6, -PI / 2 + 0.5, "shield", "cri"); Dg(-3, -1.5, PI / 2 - 0.3, t, { mood: "peur", y: MT }); }, [4.2, 6.4, 5.0, -0.8, 4.8, -1.5, 52]);
s("You can talk? I said.", "bed day mcu:heros yaw=0.2", (t) => { p(heros, 1.6, -1.6, -PI / 2 + 0.5, "idle", "choc"); });
s("And Biscuit said, apparently! And let me tell you, I have a lot to say.", "bed day x fx=rires", (t) => { Dg(-3, -1.5, PI / 2 - 0.3, t, { mood: "ok", talk: 1, y: MT }); }, DC(-3, -1.5, PI / 2 - 0.3, { b: MT, yaw: -0.3, d: 4.5 }));
s("First, he said. That vacuum cleaner is a monster. And nobody in this house takes it seriously.", "house day x", (t) => { Dg(-3.0, 6.0, 0.5, t, { mood: "peur", talk: 1 }); p(heros, 1.2, 6.6, -0.9, "idle", "rire"); }, [-0.8, 4.6, 10.6, -0.8, 3.0, 6.2, 50]);
s("Second. The mailman is not my enemy. When I bark at him, I'm just telling him about my day. Loudly.", "street morning x fx=bark", (t) => { p(facteur, -5, 2.4, 0.4, "hold", "peur"); Dg(-1.6, 2.6, -PI / 2, t, { mood: "joie" }); p(heros, 1.5, 2.2, -0.4, "idle", "rire"); }, [-1.5, 4.6, 12, -3, 2.8, 2.4, 44]);
s("Mr. Park waved. Biscuit barked. Mr. Park ran.", "street morning x fx=bark,court@0.9", (t) => { p(facteur, lerp(-5, -14, nu(t, 2)), 2.4, t > 0.9 ? -PI / 2 : 0.4, t > 0.9 ? "run" : "wave", t > 0.9 ? "cri" : "grin"); Dg(-1.6, 2.6, -PI / 2, t, { mood: "joie" }); }, [-3, 5, 14, -7, 3.2, 2.4, 50]);
s("Third. Your missing sock? I've been guarding it under your bed for three years. You're welcome.", "bed day x", (t) => { Dg(-0.4, 2.2, -0.4, t, { mood: "joie", talk: 1, pose: "assis" }); }, DC(-0.4, 2.2, -0.4, { pose: "assis", yaw: 0.2, d: 4.8 }));
s("And fourth. Who ate the last piece of my birthday cake? It was me. And also Lulu.", "house day x fx=rires", (t) => { Dg(-3.2, 6.5, PI / 2, t, { mood: "ok", talk: 1, pose: "assis" }); p(soeur, 1.0, 6.3, -PI / 2 + 0.4, "idle", "choc"); }, [-1.2, 4.4, 10.4, -1.2, 3.0, 6.5, 46]);
s("Lulu looked at Biscuit. Biscuit looked at Lulu. Lulu ran.", "house day x fx=court@1.6", (t) => { p(soeur, lerp(1.0, 10, nu(t, 2) * (t > 1.6)), 6.3, t > 1.6 ? PI / 2 : -PI / 2 + 0.4, t > 1.6 ? "run" : "idle", t > 1.6 ? "cri" : "o"); Dg(-3.2, 6.5, PI / 2, t, { mood: "pense", pose: "assis" }); }, [-1, 5, 10.6, 2, 3.6, 6, 56]);
s("Biscuit made me promise one thing. Don't tell the grown-ups. Grown-ups always ruin magic.", "house day x", (t) => { Dg(-0.4, 6.5, -PI / 2, t, { mood: "pense", talk: 1, pose: "assis" }); p(heros, -3.4, 6.5, PI / 2, "idle", "smirk"); }, [-1.6, 4.4, 10.4, -1.8, 3.0, 6.5, 44]);
s("So when Mom walked in, he just said, woof. Very convincing.", "house day x fx=bark,rires@1.4", (t) => { p(maman, lerp(-11, -7, nu(t, 1.2)), 6.5, t < 1.2 ? PI / 2 : 0.7, t < 1.2 ? "walk" : "idle", "ok"); Dg(-0.4, 6.5, -PI / 2, t, { mood: "joie", pose: "assis" }); p(heros, -3.4, 6.5, PI / 2 - 0.5, "idle", "smirk"); }, [-6.5, 4.8, 10.4, -4.0, 3.4, 6.2, 52]);
s("At breakfast, Biscuit sat under the table, and whispered, psst. Drop the bacon. Nobody will know.", "house day x fx=rires", (t) => { assis(heros, 0, -3.7, 0, "smirk"); assis(mamie, 5.6, 0, -PI / 2, "pense"); }, [0.8, 5.6, 1.5, 0, 4.4, -3.7, 40]);
s("Nana looked at me. Then at Biscuit. Then at me again. I think Nana knew.", "house day mcu:mamie yaw=-0.3 fx=tick", (t) => { assis(mamie, 5.6, 0, -PI / 2, "smirk"); });
s("It was the best morning of my whole life.", "street morning x fx=oiseaux", (t) => { p(heros, lerp(-8, 6, nu(t, 2.5)), 2.2, PI / 2, "run", "rire"); Dg(lerp(-5.5, 8.5, nu(t, 2.5)), 2.6, PI / 2, t, { mood: "joie" }); }, [0, 4.4, 13, 0, 2.8, 2.4, 50]);
s("A dog who could talk. And the whole day ahead of us.", "street morning ms:heros yaw=0.2", (t) => { p(heros, 1, 2.2, 0.1, "up", "rire"); Dg(3.2, 2.8, -0.4, t, { mood: "joie" }); });
// ---------- 1:20 PAPA ----------
s("Then Dad came downstairs. In his shirt and his tie.", "house day x fx=marche", (t) => { Pa(lerp(-10, -5, nu(t, 1.6)), -4, PI / 2 - 0.3, t < 1.6 ? "walk" : "idle", "grin"); K.cravate(); }, [-1, 6.2, 5, -6, 5, -4, 44]);
s("On a Saturday. On my birthday.", "house day mcu:heros yaw=0.3", (t) => { p(heros, -1, -1.6, -PI / 2 + 0.4, "idle", "triste"); });
s("Sorry, buddy, he said. Big meeting at work. I'll be back for dinner. I promise.", "house day ms:papa yaw=-0.3", (t) => { Pa(-5, -4, PI / 2 - 0.3, "talk", "grin"); K.cravate(); });
s("He grabbed his bag, and he was gone.", "house day x fx=slam@1.8", (t) => { Pa(lerp(-6, -13.5, nu(t, 2)), lerp(-3, 6, nu(t, 2)), -0.7, "walk", "ok"); K.cravate(); }, [2, 5.4, 4, -10, 4.4, 3, 44]);
s("That's the thing about my dad lately. He's always at work.", "house day ms:heros yaw=-0.3", (t) => { p(heros, -1, -1.6, -PI / 2 + 0.6, "idle", "blase"); Dg(1, -3.2, -1, t, { mood: "triste", pose: "assis" }); });
s("Last week, he missed my soccer game. He said he was stuck at work.", "street day x old fx=memoire", (t) => { K.doux(0.6); p(heros, 1, 2.2, 0, "idle", "triste"); K.ballon(1.9, 0.86, 3.2); }, [2, 4.2, 12, 1, 3.4, 2.2, 40]);
s("And every time I want to show him something, he says, not now, buddy.", "house day x old fx=memoire", (t) => { K.doux(0.6); Pa(1.6, -6.4, 0.6, "idle", "pense"); K.tel(); p(heros, 4.4, -5.0, -0.9, "show", "grin"); }, [2.8, 5.4, 0.2, 3.0, 4.2, -5.6, 46]);
s("I used to think my dad was my best friend. Now it feels like he doesn't even see me.", "house day mcu:heros yaw=-0.2 fx=heart", (t) => { assis(heros, 6.2, 5.0, PI / 2, "larme", 1.9); });
s("Biscuit put his head on my knee. And he said something weird.", "house day x", (t) => { assis(heros, 6.2, 5.0, PI / 2, "triste", 1.9); Dg(6.4, 1.9, 0.5, t, { pose: "couche", y: 1.9, mood: "triste" }); }, [11.5, 4.6, 2.0, 6.6, 3.6, 4.0, 44]);
s("Bambs, that's not true. I think it's time you knew something.", "house day x fx=heart", (t) => { Dg(6.4, 1.9, 0.5, t, { pose: "couche", y: 1.9, mood: "triste", talk: 1 }); }, [9.8, 4.2, 6.6, 7.0, 3.4, 3.2, 32]);
s("But first. Quick thing. If you'd want your pet to talk for a day, hit the like button.", "house day ms:heros yaw=0.2", (t) => { assis(heros, 6.2, 5.0, PI / 2 - 0.5, "ok", 1.9, "talk"); });
s("And tell me in the comments, what would your pet say first?", "house day ms:heros yaw=-0.3 fx=rires", (t) => { assis(heros, 6.2, 5.0, PI / 2 - 0.5, "grin", 1.9, "point"); });
// ---------- 2:10 LES TROIS QUESTIONS ----------
s("Biscuit said, I know where your dad goes every day. He takes me with him.", "house day x", (t) => { Dg(6.4, 1.9, 0.5, t, { pose: "couche", y: 1.9, mood: "pense", talk: 1 }); }, [9.4, 4.0, 6.9, 7.0, 3.4, 3.2, 30]);
s("Dad takes you to work? I said. And he said, not exactly.", "house day x", (t) => { assis(heros, 6.2, 5.0, PI / 2, "o", 1.9); Dg(6.4, 1.9, 0.5, t, { pose: "couche", y: 1.9, mood: "pense", talk: 1, tilt: 0.3 }); }, [11.5, 4.6, 2.0, 6.6, 3.6, 4.0, 44]);
s("Then he asked me three questions.", "house day ms:heros yaw=-0.4", (t) => { assis(heros, 6.2, 5.0, PI / 2, "pense", 1.9); });
s("Question one. Why are your dad's shoes covered in grass every day? There's no grass at an office.", "street day x old fx=marche", (t) => { K.doux(0.6); K.parc(); Pa(lerp(82, 88, nu(t, 4)), -4, PI / 2, "walk", "ok"); K.cravate(); }, [94, 1.0, 3.5, 87, 1.0, -4, 42]);
s("Question two. Why does he come home every day at five o'clock, with his lunch box still full?", "house day x old fx=door", (t) => { K.doux(0.6); Pa(-12, 6, PI / 2 - 0.3, "hold", "blase"); K.cravate(); }, [-4, 5.2, 9.5, -11, 4.4, 6.5, 44]);
s("And question three. Why does he sit alone in the kitchen every night, after everybody goes to bed?", "house night x fx=tick", (t) => { PaA(0, -3.7, 0, "triste"); K.lettre(0, K.TT + 0.03, -1.4, 0); glow(0, 7, 0, 18, "#ffd9a0"); }, [3.6, 6.2, 7, 0, 4.2, -2.4, 40]);
s("I didn't have answers. But Biscuit did.", "house day mcu:heros yaw=0.4", (t) => { assis(heros, 6.2, 5.0, PI / 2, "pense", 1.9); });
s("He jumped off the couch and said, follow me. And don't let him see you.", "house day x fx=court", (t) => { Dg(lerp(9, -11, nu(t, 3)), lerp(2, 6.5, nu(t, 3)), -PI / 2, t, { mood: "ok", talk: 1 }); }, [2, 4, 9.6, -2, 2.4, 5, 54]);
// ---------- 2:40 ON SUIT PAPA ----------
s("So we followed Dad down our street. Hiding behind cars.", "street day x fx=marche", (t) => { Pa(lerp(34, 44, nu(t, 4)), 2.2, PI / 2, "walk", "ok"); K.cravate(); p(heros, 23.5, 6.4, PI / 2, "kneel", "decide"); Dg(22.4, 4.9, PI / 2, t, { mood: "pense" }); }, [17, 4.2, 9, 30, 3.8, 4, 46]);
s("Hiding behind mailboxes.", "street day x fx=rires", (t) => { Pa(52, 2.2, PI / 2, "walk", "ok"); K.cravate(); p(heros, 48.2, 0.9, PI / 2 + 0.3, "idle", "decide"); Dg(47.3, 2.1, PI / 2, t); }, [44, 4.2, 7, 49, 3.2, 1.2, 46]);
s("Biscuit whispered, don't worry. I'm a professional spy. Then he sneezed.", "street day x fx=pop@2.2", (t) => { p(heros, 48.2, 0.9, PI / 2 + 0.3, "idle", t > 2.2 ? "choc" : "decide"); Dg(47.3, 2.1, PI / 2 - 0.4, t, { mood: t > 2.2 ? "peur" : "pense", talk: t < 2.2 ? 1 : 0 }); }, DC(47.3, 2.1, PI / 2 - 0.4, { b: 0.3, yaw: 0.5, d: 5.2 }));
s("Dad turned around. We froze. He shrugged, and kept walking.", "street day x fx=slow", (t) => { Pa(52, 2.2, -PI / 2 + 0.4, "idle", "pense"); K.cravate(); }, [46.5, 5, 9, 52, 4.8, 2.2, 40]);
s("Dad didn't go to the bus stop. He didn't go to his office.", "street day x", (t) => { Pa(lerp(62, 72, nu(t, 3)), 2.2, PI / 2, "walk", "blase"); K.cravate(); }, [66, 5.5, 14, 68, 4.2, 2, 44]);
s("He walked all the way to the end of our street. To Maple Park.", "street day x fx=oiseaux", (t) => { K.parc(); Pa(lerp(82, 90, nu(t, 3)), 1.8, PI / 2, "walk", "ok"); K.cravate(); }, [84, 5.6, 14, 92, 4.4, -2, 50]);
s("And he sat down on a bench. In his shirt and his tie. All by himself.", "street day x fx=vent", (t) => { banc(t, "blase"); K.cravate(); }, [BX + 1, 5.6, 9, BX + 1, 4.2, BZ, 44]);
s("We hid behind a tree, and we watched.", "street day x", (t) => { K.parc(); p(heros, 87.4, -6.2, PI / 2 + 0.2, "wall", "decide", { y: 0 }); Dg(87.0, -4.4, 0.9, t, { y: 0, mood: "pense", pose: "assis" }); PaA(BX + 1.6, BZ, 0, "blase", K.BANC); K.cravate(); }, [86.5, 5.4, -12, 91, 3.8, -4, 42]);
s("Dad took off his tie. He looked at his phone for a long time.", "street day ms:papa yaw=0.4 fx=vent", (t) => { banc(t, "pense", 0, "hold"); K.tel(); });
s("Then he took out his wallet, and he looked at a photo. For a long time.", "street day x", (t) => { banc(t, "doux", 0, "hold"); }, [BX + 5.5, 6.4, 4.5, BX + 1.6, 5.4, BZ, 36]);
s("It was a photo of me. On my first skateboard. The cheap one, that broke after two days.", "street day mcu:papa yaw=-0.4 fx=memoire", (t) => { banc(t, "larme", 0, "hold"); });
s("And on his phone, there was a list.", "street day x", (t) => { banc(t, "triste", 0, "hold"); K.tel(); }, [BX + 4.5, 6.2, 3.4, BX + 1.8, 5.0, BZ, 30]);
s("Not selected. Not selected. Not selected.", "bed night dessin:non fx=tick", () => {});
s("Then his phone rang.", "street day x fx=sonnette", (t) => { banc(t, "o", 0, "hold"); K.tel(); }, [BX + 4, 5.4, 6, BX + 1.6, 4.4, BZ, 36]);
s("He stood up. He fixed his tie, and he smiled. Hello? Yes. Yes, I understand.", "street day ms:papa yaw=-0.3", (t) => { K.parc(); Pa(BX + 1.6, BZ + 1.4, 0, "talk", "grin"); K.cravate(); K.tel(); papa.arms[1].rotation.x = -2.5; });
s("Then he sat back down. And he stopped smiling.", "street day mcu:papa yaw=0.3 fx=slow", (t) => { banc(t, "triste"); });
s("He put his face in his hands.", "street day x fx=heart", (t) => { banc(t, "pleure", 0, "mouth"); papa.neck.rotation.x = 0.35; }, [BX + 4.5, 4.8, 5.5, BX + 1.6, 4.4, BZ, 38]);
s("My dad. My big, strong, funny dad. Was crying on a bench, in the middle of the park.", "street day x fx=vent", (t) => { banc(t, "pleure", 0, "mouth"); papa.neck.rotation.x = 0.35; }, [BX - 8, 7, 16, BX, 3.6, BZ, 40]);
s("Real quick. Why do you think my dad was sitting in a park on a Saturday? Write your guess in the comments.", "street day x", (t) => { K.parc(); p(heros, 87.4, -6.2, PI / 2 + 0.2, "talk", "triste", { y: 0 }); }, [91.6, 4.4, -3.4, 87.4, 3.9, -6.2, 40]);
s("And if you're enjoying this story, a like really helps.", "street day x", (t) => { K.parc(); p(heros, 87.4, -6.2, PI / 2 + 0.2, "point", "doux", { y: 0 }); }, [90.8, 4.2, -3.0, 87.4, 3.9, -6.0, 46]);
// ---------- 3:45 BISCUIT RACONTE ----------
s("Biscuit sat down next to me. And he told me everything.", "street day x", (t) => { K.parc(); p(heros, 87.4, -6.2, PI / 2 + 0.2, "idle", "triste", { y: 0 }); Dg(87.0, -4.4, 0.5, t, { y: 0, pose: "assis", mood: "triste" }); }, [91, 4.2, -0.5, 87.4, 3.0, -5.4, 44]);
s("Five weeks ago, your dad lost his job.", "street day x fx=heart", (t) => { K.parc(); Dg(87.0, -4.4, 0.5, t, { y: 0, pose: "assis", mood: "triste", talk: 1 }); }, DC(87.0, -4.4, 0.5, { pose: "assis", yaw: 0.3, d: 4.4 }));
s("Every morning since, he puts on his tie, so nobody worries. And every day, he brings me here.", "street day x", (t) => { K.parc(); Dg(87.0, -4.4, 0.5, t, { y: 0, pose: "assis", mood: "triste", talk: 1 }); }, DC(87.0, -4.4, 0.5, { pose: "assis", yaw: -0.3, d: 4.8 }));
s("He talks to me. He tells me everything. Because he thinks I can't tell anyone.", "street day x old", (t) => { K.doux(0.6); K.parc(); PaA(BX + 1.6, BZ, 0, "triste", K.BANC, "talk"); Dg(BX - 1.4, BZ + 0.8, 0.6, t, { y: 0, pose: "assis", mood: "triste" }); }, [BX + 0.4, 5, 7.5, BX + 0.2, 3.6, BZ, 40]);
s("That letter on the kitchen table? It's the one that says his job is over.", "bed night dessin:lettre fx=paper", () => {});
s("Your soccer game? He wasn't stuck at work. He was at a job interview.", "class day x old fx=memoire", (t) => { K.doux(0.6); PaA(0, -2.5, PI, "peur", 2.3); K.cravate(); p(maitresse, 0, -8.6, 0, "talk", "blase"); }, [6.5, 6, -6, 0, 4.6, -5.0, 46]);
s("He sat in the parking lot afterwards, and listened to your game on the radio.", "street day x old fx=moteur", (t) => { K.doux(0.6); Pa(27, 4.8, PI - 0.2, "idle", "doux"); K.cravate(); }, [23.5, 5.6, -1.4, 27, 4.6, 5.5, 50]);
s("When you scored, he cheered so loud, he scared a pigeon.", "street day x old fx=rires", (t) => { K.doux(0.6); Pa(27, 4.8, PI - 0.2, "up", "rire"); K.cravate(); beast("pigeon", lerp(24, 20, nu(t, 1.5)), 3, -PI / 2, t); }, [23.5, 5.6, -1.4, 26.5, 4.8, 5, 54]);
s("I swallowed. And my birthday present? I said.", "street day x", (t) => { K.parc(); p(heros, 87.4, -6.2, PI / 2 + 0.2, "idle", "larme", { y: 0 }); }, [91.4, 4.4, -3.2, 87.4, 3.9, -6.2, 30]);
s("My brand new skateboard. The one I'd been asking for all year.", "house day x old fx=rires", (t) => { K.doux(0.5); p(heros, 9.4, -2, -0.4, "hold", "rire"); K.planche(9.8, 2.4, -0.8, -0.4, PI / 2 - 0.2); Pa(5.6, -3.4, 0.5, "idle", "rire"); }, [9.8, 5.2, 6.5, 7.6, 4, -2.4, 46]);
s("Biscuit looked at me with his old, tired eyes.", "street day x", (t) => { K.parc(); Dg(87.0, -4.4, 0.5, t, { y: 0, pose: "assis", mood: "triste" }); }, DC(87.0, -4.4, 0.5, { pose: "assis", yaw: 0.1, d: 3.8 }));
s("He sold his guitar, Bambs. To buy it.", "street day x fx=heart", (t) => { K.parc(); Dg(87.0, -4.4, 0.5, t, { y: 0, pose: "assis", mood: "larme", talk: 1 }); }, DC(87.0, -4.4, 0.5, { pose: "assis", yaw: 0.4, d: 4.2 }));
s("Dad's guitar. The one he'd had since before I was born.", "house day x old fx=memoire", (t) => { K.doux(0.6); assis(papa, 6.2, 4, PI / 2, "rire", 1.9, "hold"); K.guit(7.4, 3.5, 4.2, PI / 2, 1.1); p(heros, 9.4, 5.6, -PI / 2, "idle", "rire", { s: 0.5 }); }, [12, 4.6, 2.6, 6.8, 3.8, 4.8, 44]);
s("He used to play it for me every night, when I was little. I hadn't even noticed it was gone.", "bed night x old fx=memoire", (t) => { K.doux(0.6); PaA(-1.4, -3.4, PI / 2, "doux", MT, "hold"); K.guit(0.1, MT + 1.6, -3.4, PI / 2, 1.1); p(heros, 0, 0, 0, "lie", "dort", { s: 0.6 }); }, [5.0, 7.8, -0.4, -2.5, 6.0, -3.6, 48]);
s("Biscuit said, he's not scared of being poor.", "street day x", (t) => { K.parc(); Dg(87.0, -4.4, 0.5, t, { y: 0, pose: "assis", mood: "triste", talk: 1 }); }, DC(87.0, -4.4, 0.5, { pose: "assis", yaw: 1.1, d: 4.4 }));
s("He's scared that you'll think he's not a good dad. That's why he can't tell you.", "street day x fx=heart", (t) => { K.parc(); Dg(87.0, -4.4, 0.5, t, { y: 0, pose: "assis", mood: "larme", talk: 1 }); p(heros, 87.4, -6.2, PI / 2 + 0.2, "idle", "pleure", { y: 0 }); }, [91, 4.2, -0.5, 87.4, 3.2, -5.4, 44]);
s("I looked at my dad on that bench. And I wasn't mad anymore. Not even a little.", "street day x fx=vent", (t) => { K.parc(); p(heros, 87.4, -6.2, PI / 2 + 0.2, "idle", "larme", { y: 0 }); PaA(BX + 1.6, BZ, 0, "triste", K.BANC); }, [86.5, 5.4, -12, 91, 3.8, -4, 40]);
// ---------- 4:55 LE BANC ----------
s("I walked out from behind the tree.", "street day x fx=marche", (t) => { K.parc(); p(heros, lerp(88, 93, nu(t, 2)), lerp(-5.8, -0.4, nu(t, 2)), 0.8, "walk", "decide", { y: 0 }); PaA(BX + 1.6, BZ, 0, "triste", K.BANC); }, [BX - 3, 5, 10, BX - 2, 3.6, -2, 44]);
s("And I sat down next to him.", "street day x", (t) => { banc(t, "o", "triste"); }, [BX, 5.2, 8.5, BX, 4.4, BZ, 42]);
s("Dad wiped his face really fast, and put on his smile.", "street day mcu:papa yaw=0.2", (t) => { banc(t, "grin", "triste"); });
s("Hey, buddy! What are you doing here? Shouldn't you be at home?", "street day ms:papa yaw=-0.3", (t) => { banc(t, "grin", "triste", "talk"); });
s("I said, shouldn't you be at work?", "street day x", (t) => { banc(t, "o", "decide"); }, [BX - 4.8, 5.4, 2.6, BX - 2.0, 4.9, BZ, 30]);
s("Dad didn't say anything for a long time.", "street day x fx=vent", (t) => { banc(t, "triste", "triste"); }, [BX, 4.2, 9, BX, 4.4, BZ, 46]);
s("Then I said, Dad. I know.", "street day x fx=heart", (t) => { banc(t, "triste", "larme"); }, [BX - 4.8, 5.4, 2.6, BX - 2.0, 4.9, BZ, 30]);
s("And my big, strong dad started crying. Like a little kid.", "street day mcu:papa yaw=-0.2", (t) => { banc(t, "pleure", "larme"); });
s("Buddy, I'm so sorry, he said. I didn't want to ruin your birthday.", "street day ms:papa yaw=0.3", (t) => { banc(t, "pleure", "larme", "talk"); });
s("I didn't say anything. I just hugged him. As hard as I could.", "street day x fx=heart", (t) => { K.parc(); PaA(BX + 0.8, BZ, -0.9, "pleure", K.BANC, "hug"); assis(heros, BX - 0.6, BZ, 0.9, "pleure", K.BANC, "hug"); }, [BX + 0.1, 5.4, 6, BX + 0.1, 4.8, BZ, 40], { touch: 1 });
s("Then I opened my backpack, and I took out my piggy bank.", "street day x fx=tiroir", (t) => { banc(t, "o", "larme", "idle", "hold"); K.cochon(BX - 1.4, 3.6, BZ + 1.5, 0.2, 0.55); }, [BX - 1.8, 5.2, 4.6, BX - 1.2, 4.2, BZ + 0.6, 40]);
s("Here, I said. It's fourteen dollars. And a button.", "street day x fx=pop", (t) => { banc(t, "o", "larme", "idle", "show"); K.cochon(BX - 1.0, 3.8, BZ + 1.6, 0.6, 0.55); }, [BX - 2.6, 5.4, 4.4, BX - 0.6, 4.4, BZ + 0.4, 40]);
s("Dad laughed so hard, he cried even more.", "street day mcu:papa yaw=0.2 fx=rires", (t) => { banc(t, "pleureR", "larme"); });
s("Buddy, I don't need your money, he said. I just needed you to not be mad at me.", "street day ms:papa yaw=0.4", (t) => { banc(t, "pleureR", "larme", "talk"); });
s("I said, I was mad because I thought you didn't want to be with me.", "street day x", (t) => { banc(t, "triste", "pleure", "idle", "talk"); }, [BX - 5.0, 5.2, 3.4, BX - 1.8, 4.6, BZ, 38]);
s("Dad held my face in his hands.", "street day x", (t) => { K.parc(); PaA(BX + 0.9, BZ, -0.6, "larme", K.BANC, "show"); assis(heros, BX - 0.8, BZ, 0.7, "larme", K.BANC); }, [BX - 2.4, 5.2, 4.2, BX, 4.8, BZ, 42], { touch: 1 });
s("Not want to be with you? You're the reason I put on this silly tie every morning.", "street day mcu:papa yaw=0.4", (t) => { banc(t, "pleureR", "larme", "talk"); K.cravate(); });
s("You're the reason I keep trying.", "street day mcu:papa yaw=-0.1 fx=heart", (t) => { banc(t, "larme", "larme"); K.cravate(); });
s("Then Biscuit came out from behind the tree, and put his head on Dad's knee.", "street day x fx=marche", (t) => { banc(t, "doux", "larme"); Dg(lerp(90, BX + 1.6, nu(t, 2.5)), lerp(-4, 1.4, nu(t, 2.5)), t < 2.5 ? 0.8 : PI, t, { y: 0, mood: "triste" }); }, [BX + 6, 4.2, 7, BX + 1, 3, BZ + 1, 44]);
s("Dad scratched his ears. Look at him, he said. It's like he understands everything.", "street day x fx=rires", (t) => { banc(t, "rire", "doux", "talk"); Dg(BX + 1.6, 1.4, PI, t, { y: 0, mood: "joie" }); }, [BX + 5, 4.4, 6, BX + 1.2, 3.6, BZ + 1.4, 44]);
s("I smiled. Dad, you have no idea.", "street day x fx=rires", (t) => { banc(t, "doux", "smirk"); }, [BX - 4.8, 5.4, 2.6, BX - 2.0, 4.9, BZ, 30]);
s("If your eyes are a little wet right now, mine too. Smash that like button.", "street day x", (t) => { banc(t, "doux", "doux", "idle", "talk"); }, [BX - 5.0, 5.2, 3.6, BX - 1.8, 4.6, BZ, 40]);
s("And go hug your dad. Or whoever takes care of you.", "street day x fx=oiseaux", (t) => { banc(t, "rire", "rire", "idle", "point"); Dg(BX + 1.6, 1.4, PI - 0.4, t, { y: 0, mood: "joie" }); }, [BX, 5.2, 11, BX, 3.8, BZ, 50]);
// ---------- 6:05 À LA MAISON ----------
s("That night, Dad told everybody at dinner.", "house night x fx=plate", (t) => { assis(maman, -5.6, 0, PI / 2, "o"); assis(soeur, 5.6, 0, -PI / 2, "o"); assis(mamie, 0, 3.7, PI, "o"); PaA(0, -3.7, 0, "triste", 2.3, "talk"); }, [7, 7.5, 8, 0, 3.6, -2, 46]);
s("Mom didn't get mad. She just hugged him, and said, we'll figure it out. Together.", "house night x fx=heart", (t) => { p(maman, -1.2, -4.6, PI / 2 + 0.4, "hug", "larme"); Pa(1.2, -4.6, -PI / 2 - 0.4, "hug", "pleureR"); }, [0, 6, 3.6, 0, 5, -4.6, 42], { touch: 1 });
s("Nana said, we've been broke before. We've never been sad together.", "house night mcu:mamie yaw=0.3", (t) => { assis(mamie, 0, 3.7, PI, "doux", 2.3, "talk"); });
s("And Lulu gave him all her candy. Even the red ones.", "house night x fx=rires", (t) => { assis(soeur, 5.6, 0, -PI / 2, "grin", 2.3, "show"); PaA(0, -3.7, 0.6, "pleureR"); }, [4.5, 6, 8, 3, 4, -1.6, 46]);
s("I tried to give back the skateboard. Dad said, no way. But you're teaching me how to ride it.", "house night x fx=rires", (t) => { p(heros, 3.4, -6.2, -0.9, "show", "doux"); K.planche(2.6, 2.9, -5.6, -0.9, PI / 2 - 0.2); PaA(0, -3.7, 0.7, "rire"); }, [5.2, 6, 3.4, 1.6, 4.4, -4.8, 46]);
// ---------- 6:30 LES DERNIÈRES HEURES ----------
s("Then it was just me and Biscuit. Three hours left.", "bed night x fx=tick", (t) => { lit(t, "doux", "ok"); clock("9:00", 6.8, 3.0, 2.0); }, LIT2);
s("I asked him everything. Do you like your name? He said, it's a snack. Of course I like it.", "bed night x fx=rires", (t) => { lit(t, "rire", "joie", 1); }, LIT);
s("What do squirrels talk about? He said, you don't want to know. They're the worst.", "bed night x fx=rires", (t) => { lit(t, "rire", "pense", 1); }, DC(-4.2, -3.4, PI / 2, { pose: "couche", b: MT, yaw: 0.6, d: 4.6 }));
s("Do you dream? He said, every night. About running fast. Like when I was young.", "bed night x", (t) => { lit(t, "doux", "ok", 1); }, LIT);
s("He said, do you remember the day you got me? You were three. You tried to give me your pacifier.", "house day x old fx=rires", (t) => { K.doux(0.6); p(heros, 10, 0, -0.5, "show", "rire", { s: 0.55 }); Dg(11.6, 1.2, -1.6, t, { mood: "joie", s: 0.9 }); }, [10.5, 3.6, 6.5, 10.6, 2.2, 0.6, 40]);
s("I remember the day you learned to ride a bike. Your dad ran behind you the whole street. Twice.", "street day x old fx=court", (t) => { K.doux(0.6); p(heros, lerp(-10, 6, nu(t, 4)), 2.4, PI / 2, "balance", "rire", { s: 0.65 }); Pa(lerp(-13, 3, nu(t, 4)), 2.2, PI / 2, "run", "rire"); }, [-2, 5, 15, -2, 3.4, 2.4, 56]);
s("And the day you had the flu, he slept on the floor next to your bed. All night.", "bed night x old fx=memoire", (t) => { K.doux(0.6); p(heros, 0, 0, 0, "lie", "dort"); Pa(-0.3, -3.6, -PI / 2, "sitg", "dort"); }, [3.2, 9.5, 1.5, -2.2, 4.0, -4.0, 46]);
s("Biscuit said, he never stopped being your best friend, Bambs. He just got scared.", "bed night x fx=heart", (t) => { lit(t, "larme", "doux", 1); }, DC(-4.2, -3.4, PI / 2, { pose: "couche", b: MT, yaw: -0.3, d: 4.6 }));
s("And then his voice got very quiet.", "bed night mcu:heros yaw=0.3 fx=slow", (t) => { lit(t, "o", "triste"); });
s("Eleven fifty-eight. Two minutes left.", "bed night x fx=tick", (t) => { clock("11:58", 6.8, 3.0, 2.0); }, [6.8, 4.2, 6.2, 6.8, 3.5, 2.0, 26]);
s("Which brings us back to where we started.", "bed night x fx=rewind", (t) => { lit(t, "o", "triste"); glow(-3, 6, 3, 16, "#8fb4ff"); }, LIT2);
s("Bambs, he said. I'm getting old. My legs hurt on the stairs. I sleep a lot now.", "bed night x", (t) => { lit(t, "o", "triste", 1); }, DC(-4.2, -3.4, PI / 2, { pose: "couche", b: MT, yaw: 0.1, d: 4.2 }));
s("One day, I won't be here to walk your dad to that bench.", "bed night x fx=heart", (t) => { lit(t, "larme", "larme", 1); }, DC(-4.2, -3.4, PI / 2, { pose: "couche", b: MT, yaw: -0.25, d: 4.0 }));
s("When that day comes, you walk with him. Promise me.", "bed night x", (t) => { lit(t, "larme", "larme", 1); }, LIT);
s("I promised. I was crying so hard, I could barely say it.", "bed night mcu:heros yaw=-0.2 fx=heart", (t) => { lit(t, "pleure", "larme"); });
s("And one more thing, he said. When I bark at the mailman. At the door. At you.", "bed night x", (t) => { lit(t, "pleure", "triste", 1); }, DC(-4.2, -3.4, PI / 2, { pose: "couche", b: MT, yaw: 0.35, d: 4.0 }));
s("It always means the same thing.", "bed night x", (t) => { lit(t, "larme", "ok", 1); }, DC(-4.2, -3.4, PI / 2, { pose: "couche", b: MT, yaw: 0.1, d: 3.4 }));
s("It means, I love you.", "bed night x fx=heart", (t) => { lit(t, "larme", "larme", 1); glow(-4.6, 4, 2, 14, "#ffd9a0"); }, DC(-4.2, -3.4, PI / 2, { pose: "couche", b: MT, yaw: 0.0, d: 3.0 }));
s("Every bark. For eleven years.", "street morning x old fx=bark", (t) => { K.doux(0.6); p(facteur, -4, 2.4, 0.5, "wave", "grin"); Dg(-0.6, 2.6, -PI / 2, t, { mood: "joie" }); }, [-1.5, 4.6, 12, -2.4, 2.8, 2.4, 44]);
s("Every time Dad came home at five.", "house day x old fx=bark", (t) => { K.doux(0.6); Pa(-12, 6, PI / 2, "idle", "rire"); Dg(-8.6, 6, -PI / 2, t, { mood: "joie" }); }, [-5, 5, 10.5, -10.3, 3.4, 6, 50]);
s("Every morning, when I left for school.", "street morning x old fx=bark", (t) => { K.doux(0.6); p(heros, 1, 2.2, 0.3, "wave", "grin", { s: 0.65 }); Dg(3.2, 2.8, -0.6, t, { mood: "joie" }); }, [2.6, 3.6, 11, 2, 2.6, 2.4, 40]);
s("Then the clock turned to midnight.", "bed night x fx=tick", (t) => { clock("12:00", 6.8, 3.0, 2.0); }, [6.8, 4.2, 6.2, 6.8, 3.5, 2.0, 26]);
s("Biscuit opened his mouth. And all that came out was, woof.", "bed night x fx=bark@1.8", (t) => { lit(t, "larme", t > 1.8 ? "joie" : "ok", t < 1.8 ? 0.4 : 0); }, LIT);
s("I hugged him. I love you too, buddy. I love you too.", "bed night x fx=heart", (t) => { p(heros, 1.0, -2.5, PI / 2, "hug+kneel", "pleure"); Dg(2.8, -2.5, -PI / 2, t, { pose: "assis", mood: "joie" }); }, [4.6, 4.6, 1.4, 1.6, 3.4, -2.5, 42], { touch: 1 });
// ---------- 7:35 LE LENDEMAIN ----------
s("The next morning, Dad knocked on my door. In jeans. No tie.", "bed day x fx=door", (t) => { door(1.2); Pa(-7, 4.6, PI / 2, "idle", "doux"); }, [2, 5.2, 4, -7, 4.8, 4.6, 46]);
s("Want to come for a walk? he said. Me, you, and Biscuit.", "bed day ms:papa yaw=0.3", (t) => { door(1.2); Pa(-7, 4.6, PI / 2, "talk", "grin"); });
s("So we walked to Maple Park. All three of us.", "street morning x fx=oiseaux", (t) => { Pa(lerp(70, 80, nu(t, 3)), 2.2, PI / 2, "walk", "rire"); p(heros, lerp(68, 78, nu(t, 3)), 2.6, PI / 2, "walk", "rire"); Dg(lerp(72, 82, nu(t, 3)), 3.4, PI / 2, t, { mood: "joie" }); }, [80, 4.6, 14, 74, 3.6, 2.6, 50]);
s("We sat on the same bench. But this time, nobody was crying.", "street morning x fx=rires", (t) => { banc(t, "rire", "rire", "idle", "talk"); Dg(BX + 0.2, 0.6, 0, t, { y: 0, mood: "joie", pose: "assis" }); }, [BX, 5, 10, BX, 3.8, BZ, 46]);
s("I taught Dad how to ride my skateboard. He fell four times. Biscuit laughed every time.", "street morning x fx=thud,rires@0.4", (t) => { Pa(lerp(-3, 2, nu(t, 1.5)), 2.6, 0.6 + sin(t * 4) * 0.3, "balance", "peur", { y: 0.75 }); K.planche(lerp(-3, 2, nu(t, 1.5)), 0.3, 2.6, 0); p(heros, 5, 2.2, -PI / 2 + 0.4, "up", "rire"); Dg(6.5, 3.6, -PI / 2, t, { mood: "joie" }); }, [1, 4.6, 13, 1.5, 3.6, 2.4, 48]);
s("Two weeks later, Dad got a new job. A good one.", "house day x fx=bravo", (t) => { Pa(0, -6, 0, "up", "rire"); K.tel(); p(maman, -3.4, -5, 0.4, "up", "rire"); p(heros, 3, -4.6, -0.4, "up", "rire"); }, [0, 6, 6, 0, 4.4, -5.4, 46]);
s("But every Saturday, we still walk to that bench. Just Dad, me, and Biscuit.", "street day x fx=oiseaux", (t) => { banc(t, "doux", "doux", "idle", "idle"); Dg(BX + 0.2, 0.6, 0, t, { y: 0, mood: "joie", pose: "assis" }); }, [BX - 6, 6, 14, BX, 3.6, BZ, 44]);
s("Biscuit can't talk anymore. But he doesn't need to.", "street day x", (t) => { K.parc(); Dg(BX + 0.2, 0.6, 0, t, { y: 0, mood: "joie", pose: "assis" }); }, DC(BX + 0.2, 0.6, 0, { pose: "assis", yaw: 0.3, d: 4.6 }));
s("When Mr. Park walks by, Biscuit barks. And Mr. Park says, I love you too, Biscuit!", "street morning x fx=bark,rires@1.6", (t) => { p(facteur, -4, 2.4, 0.5, "wave", "rire"); Dg(-0.6, 2.6, -PI / 2, t, { mood: "joie" }); p(heros, 2, 2.2, -0.5, "idle", "rire"); }, [-1, 4.6, 12, -1.6, 3, 2.4, 46]);
s("Because I told him what it means.", "street morning mcu:heros yaw=0.3", (t) => { p(heros, 2, 2.2, -0.5, "idle", "smirk"); });
s("And Dad got a new guitar. Well, an old one. It's a little out of tune.", "house night x fx=rires", (t) => { assis(papa, 6.2, 4, PI / 2, "rire", 1.9, "hold"); K.guit(7.4, 3.5, 4.2, PI / 2, 1.1); assis(heros, 6.2, 6.5, PI / 2, "rire", 1.9); }, [12, 4.6, 2.6, 6.8, 3.8, 4.8, 44]);
s("But when he plays, Biscuit howls along. And I think that means, I love you too.", "house night x fx=heart", (t) => { assis(papa, 6.2, 4, PI / 2, "rire", 1.9, "hold"); K.guit(7.4, 3.5, 4.2, PI / 2, 1.1); Dg(9.4, 6.8, 0.5, t, { mood: "joie", nx: -0.6, pose: "assis" }); }, [12.6, 5.0, 10.4, 8.6, 3.0, 5.6, 46]);
s("So, if your pet could talk for one day, what would you ask them? Tell me in the comments. And subscribe, so you don't miss the next story.", "street morning x fx=oiseaux", (t) => { Pa(-1.4, 2, 0.3, "wave", "rire"); p(heros, 1, 2.6, 0, "wave", "grin"); p(maman, -4, 1.6, 0.4, "wave", "rire"); p(soeur, 3, 2.4, -0.3, "wave", "rire"); p(mamie, 5.2, 1.8, -0.4, "wave", "doux"); Dg(2, 4.2, 0, t, { mood: "joie", pose: "assis" }); }, [0.8, 4.8, 16, 0.8, 3.6, 2, 46]);
}
