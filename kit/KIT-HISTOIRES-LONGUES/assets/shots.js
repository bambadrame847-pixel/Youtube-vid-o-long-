// « What if you could give your memories to Grandma? » — un plan par ligne.
export default function (s, K) {
const { p, C, P, beast, glow, door, lerp, seg, eio, eout, sin, PI, feu, clock, cls, torche, tenir } = K; const cos = Math.cos;
const { heros, maman, mamie, soeur, papa, facteur, maitresse } = C;
const nu = (t, d, a = 0) => eio(seg(t, a, d));
// papa : grand et large ; PaA : papa assis (y = hauteur de l'assise)
const Pa = (x, z, ry, act = "idle", face = "ok", o = {}) => { const c = p(papa, x, z, ry, act, face, o), q = o.s ?? 1.15; c.root.scale.set(q * 1.22, q * 1.08, q * 1.18); c.scale = q * 1.1; return c; };
const PaA = (x, z, ry, face = "ok", y = 2.3, act = "idle") => { const c = Pa(x, z, ry, act, face); c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = y - 1.9; return c; };
const assis = (c, x, z, ry, face = "ok", y = 2.3, act = "idle") => { p(c, x, z, ry, act, face); const q = c.scale; c.legs[0].rotation.x = c.legs[1].rotation.x = -PI / 2; c.root.position.y = y + 0.47 * q - 2 * q; return c; };
const Dg = (x, z, ry, t, o = {}) => K.dog(x, z, ry, t, o);
const MT = 4.32, SO = 1.9;
// la chambre de Bambs, la nuit : assis au bord du lit, le bocal dans les mains
const lit = (t, f = "ok", v = 0.6, act = "hold") => { assis(heros, -1.9, -0.5, PI / 2, f, MT, act); if (act.includes("hold")) K.bocalH(v); };
const LIT = [4.2, 7.2, 2.6, -1.9, 6.3, -0.5, 40], LIT2 = [5.5, 7.6, 2.2, -2.8, 5.6, -0.2, 46], LIT3 = [3.2, 7.2, -2.8, -1.9, 6.3, -0.4, 34];
// le canapé : Nana assise (z 4.6), Bambs à côté (z 2.2)
const NA = (f = "ok", act = "idle") => assis(mamie, 6.2, 4.6, PI / 2, f, SO, act);
const BA = (f = "ok", act = "idle") => assis(heros, 6.2, 2.2, PI / 2, f, SO, act);
const CAN = [12.4, 4.9, 6.4, 6.6, 3.9, 3.6, 42], CAN2 = [11.6, 4.6, 1.0, 6.4, 4.2, 4.4, 38], CAN3 = [11.2, 4.4, 7.6, 6.4, 4.0, 2.6, 38];
// le petit-déjeuner : Bambs face caméra, Nana derrière la table
const DEJ = [0, 6.4, 9.5, 0, 4.0, -3, 44];
const pk = 0.72; const KIT = [3.8, 6.2, -2.8, 1.4, 4.6, -7.6, 40]; // Bambs petit, dans les souvenirs
// ---------- 0:00 OUVERTURE ----------
s("Every night, I give my grandma one of my memories.", "bed night x fx=magie1", (t) => { lit(t, "triste", 0.8); glow(-1, 6.5, 0.5, 18, "#ffd98a"); }, LIT2);
s("I put it in this little jar. And in the morning, she remembers it.", "bed night x fx=souffle", (t) => { lit(t, "doux", 0.6 + sin(t * 2) * 0.1); glow(-0.6, 6, -0.4, 16, "#ffd98a"); }, LIT);
s("But every memory I give her, I lose. Forever.", "bed night mcu:heros yaw=-0.3 fx=heart", (t) => { lit(t, "larme", 0.4); glow(-0.6, 6, -0.4, 12, "#ffd98a"); });
s("Tonight, I only have one memory of her left.", "bed night x", (t) => { lit(t, "larme", 0.25); glow(-0.6, 6, -0.4, 10, "#ffd98a"); }, LIT3);
s("And if I give it away, I won't remember her at all.", "house night x fx=tick", (t) => { NA("dort"); glow(9, 6, 5, 10, "#8fb4ff"); }, CAN);
s("So, quick question. If you could give one memory to someone you love, which one would it be?", "bed night ms:heros yaw=0.3", (t) => { lit(t, "pense", 0.3, "talk"); });
s("Hold on to your answer. Because this is how it all started.", "bed night x fx=rewind", (t) => { lit(t, "triste", 0.2); }, [6.5, 9, 5.5, -2.8, 5.0, -0.5, 52]);
// ---------- 0:25 NANA ----------
s("This is my Nana. The best grandma in the whole world.", "house day x fx=oiseaux", (t) => { p(mamie, 1.5, -7.6, 0, "wave", "rire"); }, KIT);
s("She makes pancakes shaped like dinosaurs. With chocolate chip eyes.", "house day x fx=pop", (t) => { K.crepes(0, K.TT, -1.6, 0.3); assis(heros, 0, -3.7, 0, "etoile"); }, [0.4, 6.6, 1.8, 0, 4.6, -2.8, 40]);
s("She builds blanket forts that are bigger than our living room.", "house day x fx=rires", (t) => { K.fort(-6, 5, 0.3); p(mamie, -2.6, 4.2, -0.5, "open", "rire"); p(heros, -6.2, 5.6, 0.3, "sitg", "grin"); }, [-0.8, 6.0, 10.8, -4.6, 2.8, 4.6, 46]);
s("And every night, she sings me the same silly song.", "bed night x fx=souffle", (t) => { p(heros, 0, 0, 0, "lie", "doux"); assis(mamie, -1.9, -3.0, PI / 2 - 0.4, "doux", MT, "talk"); glow(-3, 6, 3, 14, "#8fb4ff"); }, [3.0, 7.0, 3.0, -2.6, 5.0, -3.6, 46]);
s("Little moon, little moon, wherever you go, I'll find you soon.", "bed night mcu:mamie yaw=0.5 fx=choeur", (t) => { p(heros, 0, 0, 0, "lie", "dort"); assis(mamie, -1.9, -3.0, PI / 2 - 0.4, "doux", MT, "talk"); glow(-3, 6, 3, 14, "#8fb4ff"); });
s("Mom says Nana sang it to her too. And to Lulu. But I'm her favorite.", "house day x fx=rires", (t) => { p(mamie, 1.4, 5.6, -0.3, "hug", "rire"); p(heros, 0.2, 6.2, 0.5, "hug", "grin"); }, [1.0, 4.8, 10.6, 0.8, 4.0, 5.8, 40], { touch: 1 });
s("Don't tell Lulu.", "house day mcu:soeur yaw=0.2", (t) => { p(soeur, -3, 6, 0.4, "hips", "colere"); });
s("Lulu knows.", "house day mcu:soeur yaw=-0.3 fx=pop", (t) => { p(soeur, -3, 6, 0.4, "hips+talk", "smirk"); });
s("Nana cheats at every board game. And she always says she didn't.", "house night x fx=rires", (t) => { assis(mamie, -5.6, 0, PI / 2, "smirk", 2.3, "talk"); assis(heros, 0, -3.7, 0, "colere"); }, [0, 7.2, 10, -1.6, 3.6, -1.2, 48]);
s("She taught me how to whistle, how to tie my shoes, and how to make Lulu laugh so hard that milk came out of her nose.", "house day x fx=rires2", (t) => { p(soeur, -1.4, 5.6, 0.4, "mouth", "rire"); p(heros, 0.6, 6.0, -0.3, "talk", "grin"); p(mamie, 2.4, 5.4, -0.4, "point", "rire"); }, [0.6, 4.6, 10.6, 0.6, 3.8, 5.6, 40]);
// ---------- 0:50 L'OUBLI ----------
s("Then, a few months ago, Nana started forgetting things.", "house day x fx=vent", (t) => { NA("pense"); }, CAN);
s("Little things at first. She looked everywhere for her glasses. They were on her nose.", "house day mcu:mamie yaw=0.3", (t) => { p(mamie, 2, 6, 0.2, "reach", "pense"); });
s("The TV remote was in the fridge.", "house day mcu:mamie yaw=-0.2 fx=tiroir", (t) => { p(mamie, 2.4, -7.8, 0, "show", "o"); K.remote(); });
s("And one morning, the pancakes weren't dinosaurs anymore. They were just burned.", "house day x fx=feu", (t) => { p(mamie, 1.5, -7.6, 0, "hold", "choc"); glow(1.5, 4.5, -7, 18, "#ff7a30"); }, KIT);
s("Nana stood there, looking at the pan, like she'd never seen it before.", "house day mcu:mamie yaw=0.4", (t) => { p(mamie, 1.5, -7.6, 0, "hold", "pense", { nx: 0.35 }); });
s("Then she looked at me and said, good morning, Marcus.", "house day ms:mamie yaw=-0.3", (t) => { p(mamie, 1.5, -7.6, -0.4, "talk", "doux"); });
s("Marcus is my dad's name.", "house day x fx=heart", (t) => { assis(heros, 0, -3.7, 0, "o"); }, [0.6, 5.6, 1.2, 0, 4.8, -3.7, 32]);
s("Dad laughed, and said, Mom, that's Bambs. But nobody else was laughing.", "house day x", (t) => { PaA(5.6, 0, -PI / 2, "rire", 2.3, "talk"); assis(maman, -5.6, 0, PI / 2, "triste"); assis(heros, 0, -3.7, 0, "triste"); }, [0, 7.2, 10, 0, 3.6, -1.2, 48]);
s("Then one night, Nana went for a walk. And she didn't come back.", "street night x fx=vent", (t) => { p(mamie, lerp(6, 14, nu(t, 3.5)), 2.2, PI / 2, "walk", "pense"); glow(10, 7, 4, 16, "#8fb4ff"); }, [2, 4.6, 12, 9, 3.6, 2, 44]);
s("We looked everywhere. Mom was crying. Dad was calling her name down the street.", "street night x fx=vent", (t) => { Pa(-1.5, 2.4, PI / 2 - 0.4, "call", "peur"); p(maman, -4.2, 1.8, 0.3, "mouth", "pleure"); p(heros, 1.6, 2.8, 0.2, "idle", "peur"); glow(0, 7, 5, 18, "#8fb4ff"); }, [0, 4.8, 15, -1, 4.0, 2, 46]);
s("Mr. Park, the mailman, found her two streets away. In her slippers.", "street night x fx=marche", (t) => { p(facteur, lerp(20, 13, nu(t, 3)), 2.4, -PI / 2 + 0.3, "walk", "doux"); p(mamie, lerp(21.6, 14.6, nu(t, 3)), 2.0, -PI / 2 + 0.3, "walk", "pense"); glow(16, 7, 5, 18, "#8fb4ff"); }, [11, 4.6, 13, 16, 3.8, 2, 44], { touch: 1 });
s("She said she was going home. To a house she lived in fifty years ago.", "street night mcu:mamie yaw=0.4 fx=heart", (t) => { p(mamie, 13, 2.0, -0.5, "talk", "triste"); glow(13, 7, 6, 14, "#8fb4ff"); });
s("The next day, the doctor talked to my parents for a long time.", "house day x fx=tick", (t) => { PaA(5.6, 0, -PI / 2, "triste"); assis(maman, -5.6, 0, PI / 2, "larme"); }, [0, 6.8, 9, 0, 3.8, 0, 46]);
s("Mom said Nana's memories were fading. Like old photos left in the sun.", "house day mcu:maman yaw=0.3", (t) => { assis(maman, -5.6, 0, PI / 2, "pleure", 2.3, "talk"); });
s("And one day, she might not remember any of us.", "house day x fx=heart", (t) => { NA("pense"); }, CAN2);
s("One afternoon, I found Nana alone, looking at old photos. And she was crying.", "house day x fx=paper", (t) => { NA("pleure", "hold"); }, CAN);
s("She said, Bambs, I'm scared. Every day, a little piece of me goes away. And I don't even know which piece.", "house day mcu:mamie yaw=0.3 fx=heart", (t) => { NA("pleure", "talk"); });
s("I didn't know what to say. So I just held her hand.", "house day x fx=souffle", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "larme", SO, "reach"); BA("larme", "reach"); }, CAN2, { touch: 1 });
s("I went to my room, and I cried until I fell asleep.", "bed night x", (t) => { p(heros, 0, 0, 0, "lie", "pleure"); glow(-3, 6, 3, 10, "#8fb4ff"); }, [1.5, 9.5, -2.0, -3.6, 4.6, -5.6, 44]);
// ---------- 2:00 APPEL N° 1 ----------
s("Hey. Before we go on. If you have a grandma or a grandpa you love, hit that like button.", "bed day ms:heros yaw=0.2", (t) => { p(heros, 2, 2, -0.3, "point", "doux"); });
s("And write their name in the comments. I'll read every single one.", "bed day mcu:heros yaw=-0.2", (t) => { p(heros, 2, 2, -0.3, "talk", "grin"); });
// ---------- 2:10 LE BOCAL ----------
s("That weekend, Nana called me over to her armchair.", "house day x fx=marche", (t) => { NA("doux", "wave"); p(heros, lerp(1, 8.2, nu(t, 2.5)), 1.6, PI / 2, "walk", "ok"); }, CAN);
s("It was one of her good days. She knew exactly who I was.", "house day mcu:mamie yaw=0.3", (t) => { NA("grin", "talk"); });
s("She gave me an old wooden box. And inside, there was a little glass jar.", "house day x fx=tiroir,magie2@1.5", (t) => { NA("doux"); BA("o"); K.boite(7.2, 2.75, 3.4, PI / 2); K.bocal(7.2, 2.6 + nu(t, 1.2, 1.2) * 0.9, 3.4, 0, 0.8); }, [10.4, 4.8, 3.2, 7.0, 3.4, 3.4, 30]);
s("My grandma gave me this when I was your age, she said. It's a memory jar.", "house day ms:mamie yaw=0.4", (t) => { NA("doux", "talk"); });
s("There was an old paper tag tied around it.", "house day x fx=paper", (t) => { BA("pense", "hold"); K.bocalH(0); }, CAN3);
s("It said, one memory a night. Give it with love. What you give away, you keep no more.", "bed day dessin:etiquette fx=magie3", () => {});
s("Nana laughed. It's just an old story, sweetie. I never tried it.", "house day mcu:mamie yaw=-0.2 fx=rires", (t) => { NA("rire", "talk"); });
s("But I had an idea. A crazy idea.", "house day mcu:heros yaw=0.3", (t) => { BA("decide", "hold"); K.bocalH(0); });
s("If Nana was losing her memories, maybe I could give her some of mine.", "house day x fx=heart", (t) => { NA("doux"); BA("decide", "hold"); K.bocalH(0); }, CAN);
s("I made a list of all my best memories of Nana. Forty-seven of them.", "bed day ms:heros yaw=0.3 fx=paper", (t) => { p(heros, 3, 2, -0.3, "hold", "decide"); });
s("I figured, if I gave her one every night, she would never run out.", "bed day mcu:heros yaw=0.3", (t) => { p(heros, 3, 2, -0.3, "talk", "decide"); });
// ---------- 2:55 LE PREMIER SOUVENIR ----------
s("That night, I held the jar, and I thought really hard about dinosaur pancakes.", "bed night x fx=magie1", (t) => { lit(t, "dort", 0); glow(-0.6, 6, -0.4, 10, "#ffd98a"); }, LIT);
s("The smell. The chocolate chip eyes. Nana laughing, with flour on her nose.", "house day old x fx=rires", (t) => { p(mamie, -6, -7.6, 0.2, "talk", "rire"); p(heros, -2.2, -6.6, -0.7, "show", "rire", { s: pk }); }, [-7.0, 6.0, -1.6, -4.8, 4.0, -7.4, 44]);
s("I was five. She let me crack the eggs. Most of them landed on the floor.", "house day old mcu:heros yaw=0.3 fx=splash", (t) => { p(heros, -2.2, -6.6, -0.7, "show", "choc", { s: pk }); });
s("Then the jar started to glow.", "bed night x fx=magie2", (t) => { lit(t, "dort", nu(t, 1.5)); glow(-0.6, 6, -0.4, 10 + nu(t, 1.5) * 20, "#ffd98a"); }, LIT3);
s("A tiny light floated out of my head, and into the jar.", "bed night x fx=magie5", (t) => { lit(t, "o", 0.3 + nu(t, 2.2, 0.4) * 0.7); K.vol(nu(t, 2.0, 0.2), K.tete(heros), P.bocalH, 0.8, 0.8); glow(-0.6, 6.2, -0.4, 24, "#ffd98a"); }, LIT);
s("I tiptoed downstairs. Nana always fell asleep in her armchair.", "house night x fx=creak", (t) => { NA("dort"); p(heros, lerp(11, 8.6, nu(t, 2.5)), lerp(-2, 1.4, nu(t, 2.5)), -PI / 2 - 0.3, "walk+hold", "ok"); K.bocalH(1); glow(9, 5, 2, 12, "#ffd98a"); }, CAN);
s("I opened the jar next to her. And the light flew out, and disappeared into her hair.", "house night x fx=magie3", (t) => { NA("dort"); p(heros, 8.4, 2.4, -PI / 2 - 0.4, "hold", "o"); K.bocalH(1 - nu(t, 1.0, 0.3)); K.vol(nu(t, 2.2, 0.4), P.bocalH, K.tete(mamie), 0.8, 0.6); glow(8, 5.5, 3.4, 22, "#ffd98a"); }, CAN3);
s("The next morning, I smelled something.", "bed day x fx=oiseaux", (t) => { p(heros, 0, 0, 0, "lie", "o"); }, [1.5, 9.5, -2.0, -3.6, 4.6, -5.6, 44]);
s("Dinosaur pancakes. With chocolate chip eyes.", "house day x fx=pop", (t) => { K.crepes(0, K.TT, -1.6, 0.3); }, [0.6, 5.6, 1.2, 0, 3.4, -1.6, 26]);
s("Nana turned around and said, good morning, Bambs! I remembered your favorite!", "house day ms:mamie yaw=0.2 fx=rires", (t) => { p(mamie, 3.2, -6.2, -0.2, "open", "rire"); });
s("Mom dropped her coffee. Dad stared at his plate. And Lulu just said, finally.", "house day x fx=clic", (t) => { K.crepes(0, K.TT, -1.6, 0.3); assis(heros, 0, -3.7, 0, "grin"); assis(maman, -5.6, 0, PI / 2, "choc"); PaA(5.6, 0, -PI / 2, "o"); p(soeur, -3.4, -6.4, 0.3, "hips", "blase"); p(mamie, 3.2, -6.2, -0.2, "idle", "grin"); }, DEJ);
s("It worked. The jar really worked.", "house day mcu:heros yaw=-0.2 fx=magie1", (t) => { assis(heros, 0, -3.7, 0, "etoile"); });
s("Lulu narrowed her eyes, and whispered, what did you do? I said, nothing. She said, liar.", "house day mcu:soeur yaw=0.3 fx=pop", (t) => { p(soeur, -3.4, -6.4, 0.3, "hips+talk", "pense"); });
s("But when I took a bite, I couldn't remember why dinosaur pancakes were my favorite.", "house day mcu:heros yaw=0.3 fx=heart", (t) => { assis(heros, 0, -3.7, 0, "pense"); });
s("The eggs on the floor. The flour on her nose. It was gone. Like it never happened.", "house day old x fx=echo", (t) => { p(mamie, -6, -7.6, 0.2, "talk", "rire", { fade: 0.5 + 0.4 * nu(t, 3) }); p(heros, -2.2, -6.6, -0.7, "show", "rire", { s: pk, fade: 0.5 + 0.4 * nu(t, 3) }); }, [-7.0, 6.0, -1.6, -4.8, 4.0, -7.4, 44]);
s("It's only a little memory, I told myself. Nana needs it more than me.", "house day x", (t) => { K.crepes(0, K.TT, -1.6, 0.3); assis(heros, 0, -3.7, 0, "doux"); p(mamie, 3.2, -6.2, -0.2, "talk", "rire"); }, [-3.4, 6.0, 4.2, 1.0, 4.4, -4.6, 42]);
// ---------- 3:50 LA CABANE ET LA CHANSON ----------
s("So the next night, I gave her the blanket fort.", "bed night x fx=magie2", (t) => { lit(t, "dort", 0.3 + nu(t, 2) * 0.7); K.vol(nu(t, 1.8, 0.3), K.tete(heros), P.bocalH, 0.8, 0.8); glow(-0.6, 6.2, -0.4, 22, "#ffd98a"); }, LIT);
s("The big thunderstorm. Nana and me, under all the blankets, with a flashlight, telling scary stories.", "house night old x fx=tonn", (t) => { K.fort(-6, 5, 0.3); p(heros, -6.2, 5.4, 0.3, "sitg", "peur", { s: pk }); torche("heros"); p(mamie, -3.2, 4.4, -0.7, "sitg+talk", "smirk"); glow(-5.6, 3, 6, 16, "#ffd98a"); }, [-7.6, 4.6, 10.4, -5.0, 2.4, 4.8, 42]);
s("The next day, Nana built the biggest fort ever. And told everyone about the storm.", "house day x fx=rires", (t) => { K.fort(-6, 5, 0.3); p(mamie, -2.4, 4.0, -0.4, "open+talk", "rire"); p(maman, 0.8, 3.0, -0.5, "idle", "rire"); }, [-0.8, 6.0, 10.8, -4.6, 2.8, 4.6, 46]);
s("Everyone laughed. Except me. I didn't remember any storm.", "house day mcu:heros yaw=0.3 fx=heart", (t) => { p(heros, 2.4, 6.4, -0.6, "idle", "pense"); });
s("Every night, I gave her another one. The day we got lost at the zoo. The day she taught me to whistle.", "bed night x fx=magie5", (t) => { lit(t, "dort", 0.4 + nu(t, 2.5) * 0.6); K.vol(nu(t, 2.0, 0.3), K.tete(heros), P.bocalH, 0.8, 0.8); glow(-0.6, 6.2, -0.4, 22, "#ffd98a"); }, LIT2);
s("And every morning, a little more of the old Nana came back. She laughed more. She called me Bambs.", "house day x fx=rires", (t) => { p(mamie, 1.4, 5.6, -0.3, "open", "rire"); p(heros, 0.2, 6.2, 0.5, "idle", "grin"); }, [1.0, 4.8, 10.6, 0.8, 4.0, 5.8, 40]);
s("But every morning, my list got shorter. And so did I.", "bed day ms:heros yaw=-0.3 fx=paper", (t) => { p(heros, 3, 2, -0.3, "hold", "triste"); });
s("At school, my teacher asked us to write about our favorite memory.", "class day x fx=tick", (t) => { cls(["kid1", "kid2", "kid3", "heros", "rival"], "ok"); p(maitresse, 0, -7, 0, "talk", "doux"); }, [0, 7, 10, 0, 3.6, -4, 50]);
s("I sat there for a whole hour. And my paper stayed empty.", "class day mcu:heros yaw=0.3 fx=heart", (t) => { cls(["kid1", "kid2", "kid3", "heros", "rival"], "ok"); });
s("I knew I had loved Nana my whole life. I just couldn't remember why.", "class day mcu:heros yaw=-0.3 fx=souffle", (t) => { cls(["kid1", "kid2", "kid3", "heros", "rival"], "ok"); });
// ---------- 4:10 APPEL N° 2 ----------
s("Quick question. What memory would you give to someone you love? Write it in the comments.", "bed night ms:heros yaw=-0.3", (t) => { lit(t, "doux", 0.4, "talk"); });
s("And if this story is touching your heart, a like really helps.", "bed night mcu:heros yaw=0.2", (t) => { lit(t, "grin", 0.4, "point"); });
s("The night after that, I gave her the moon song.", "bed night x fx=magie3", (t) => { lit(t, "dort", 0.3 + nu(t, 2) * 0.7); K.vol(nu(t, 1.8, 0.3), K.tete(heros), P.bocalH, 0.8, 0.8); glow(-0.6, 6.2, -0.4, 22, "#8fb4ff"); }, LIT3);
s("And in the morning, she was singing it in the kitchen. Little moon, little moon.", "house day x fx=choeur", (t) => { p(mamie, 1.5, -7.6, 0.2, "open", "rire"); p(soeur, -1.6, -6.6, 0.4, "up", "rire"); }, [3.8, 6.2, -2.8, 0.4, 4.4, -7, 42]);
s("Lulu sang along. Mom sang along.", "house day x fx=rires", (t) => { p(mamie, 1.5, -7.6, 0.2, "open", "rire"); p(soeur, -1.6, -6.6, 0.4, "up", "rire"); p(maman, -4, -7, 0.4, "open", "rire"); }, [3.8, 6.4, -2.6, -1.2, 4.2, -7, 48]);
s("I just stood there. Because I didn't know the words anymore.", "house day mcu:heros yaw=-0.3 fx=heart", (t) => { p(heros, 0, 6.4, 0, "idle", "triste"); });
s("Lulu looked at me weird. You know this song, she said. You sing it every day.", "house day ms:soeur yaw=0.3", (t) => { p(soeur, -3.0, 6.0, 0.3, "hips+talk", "pense"); });
s("I said, I forgot. And I ran outside before she could see me cry.", "street day x fx=court", (t) => { p(heros, lerp(0, 9, nu(t, 2.6, 0.8)), 2.2, PI / 2, t > 0.8 ? "run" : "idle", "pleure"); }, [6, 4.4, 13, 3, 3.6, 2.2, 44]);
// ---------- 4:45 MAMAN SAIT ----------
s("That night, Mom found me in my room. The jar was glowing in my hands.", "bed night x fx=door", (t) => { door(1.3); lit(t, "o", 0.7); p(maman, -6.6, 4.0, PI / 2 - 0.3, "idle", "o"); glow(-0.6, 6.2, -0.4, 18, "#ffd98a"); }, [4.6, 7.0, 6.2, -3.8, 4.8, 1.2, 50]);
s("I told her everything. The jar. The pancakes. The fort. The song.", "bed night x", (t) => { lit(t, "larme", 0.5, "talk"); p(maman, -4.4, 3.4, PI / 2 + 0.6, "idle", "triste"); }, [3.8, 6.4, 5.0, -2.4, 5.4, 0.8, 44]);
s("Mom sat down next to me. She didn't say I was crazy.", "bed night x fx=creak", (t) => { lit(t, "larme", 0.4); assis(maman, -1.9, 1.9, PI / 2 + 0.3, "triste", MT); }, [3.6, 6.4, 2.6, -1.9, 5.8, 0.6, 40]);
s("She said, sweetie, you can't give away all of you.", "bed night mcu:maman yaw=0.4", (t) => { lit(t, "larme", 0.4); assis(maman, -1.9, 1.9, PI / 2 + 0.3, "larme", MT, "talk"); });
s("I said, she's forgetting us, Mom. I'd rather forget, than have Nana forget.", "bed night mcu:heros yaw=0.3 fx=heart", (t) => { lit(t, "pleure", 0.4, "talk"); });
s("Mom hugged me for a really long time. She was crying too.", "bed night x fx=heart", (t) => { assis(heros, -1.9, -0.2, PI / 2 + 0.5, "pleure", MT, "hug"); assis(maman, -1.9, 1.3, PI / 2 - 0.6, "pleure", MT, "hug"); }, [3.4, 6.4, 1.4, -1.9, 5.8, 0.5, 38], { touch: 1 });
s("Then Dad came in, and sat on the floor next to the bed.", "bed night x fx=creak", (t) => { lit(t, "larme", 0.3); p(papa, 1.4, 0.8, -PI / 2 + 0.6, "sitg", "triste"); papa.root.scale.set(1.4, 1.24, 1.36); }, [-1.0, 6.0, 6.2, 0.4, 4.0, 0.2, 50]);
s("He said, buddy, Nana would never want you to forget her. Not for anything in the world.", "bed night mcu:papa yaw=0.3", (t) => { p(papa, 1.4, 0.8, -PI / 2 + 0.6, "sitg+talk", "larme"); papa.root.scale.set(1.4, 1.24, 1.36); });
// ---------- 5:15 LA MAUVAISE NUIT ----------
s("A few weeks later, Nana had a really bad night.", "house night x fx=tonn", (t) => { p(mamie, -2, 7, 0.3, "idle", "peur"); glow(0, 7, 8, 14, "#8fb4ff"); }, [-6, 5.2, 10.6, -2, 4.2, 7, 40]);
s("She didn't know where she was. She didn't know Mom. She didn't know Dad.", "house night x fx=echo", (t) => { p(mamie, -2, 7, 0.3, "idle", "peur"); p(maman, -5.2, 5.8, 0.6, "reach", "pleure"); Pa(1.4, 5.6, -0.6, "open", "triste"); glow(0, 7, 8, 14, "#8fb4ff"); }, [-1.6, 6, 10.8, -2, 3.8, 5.0, 56]);
s("She looked at me, scared, and said, who are you?", "house night mcu:mamie yaw=-0.3 fx=heart", (t) => { p(mamie, -2, 7, -0.3, "shield", "peur"); });
s("Mom called the doctor. Dad held her hands. And Nana kept saying, I want to go home. I want to go home.", "house night mcu:mamie yaw=0.5 fx=tonn", (t) => { p(mamie, -2, 7, PI / 2 - 0.3, "idle", "pleure"); glow(0, 7, 8, 14, "#8fb4ff"); }, undefined, { touch: 1 });
s("She kept looking at the front door, like she was waiting for someone who would never come.", "house night mcu:mamie yaw=0.5 fx=vent", (t) => { p(mamie, -2, 7, -1.0, "idle", "triste"); });
s("That's when I knew what I had to do.", "house night mcu:heros yaw=0.3", (t) => { p(heros, -3.0, 5.0, 0.3, "idle", "decide"); });
s("I only had one memory of Nana left. My very first one.", "bed night x fx=souffle", (t) => { lit(t, "triste", 0.15); glow(-0.6, 6, -0.4, 8, "#ffd98a"); }, LIT);
s("My first day of school. I was so scared, I held on to her leg, and I wouldn't let go.", "class day old x fx=foule", (t) => { p(mamie, 2, 4.4, -0.4, "idle", "doux"); p(heros, 0.9, 5.2, 0.6, "hug", "pleure", { s: pk }); }, [1.6, 4.6, 10.8, 1.4, 3.4, 4.6, 40], { touch: 1 });
s("Nana knelt down and said, wherever you go, I'll always find you.", "class day old x fx=heart", (t) => { p(mamie, 2, 4.4, -0.6, "kneel+hug", "doux"); p(heros, 0.7, 5.4, 0.9, "hug", "larme", { s: pk }); }, [0.2, 3.6, 10.5, 1.4, 2.8, 4.8, 36], { touch: 1 });
s("If I gave her that one, I wouldn't remember Nana at all.", "bed night mcu:heros yaw=-0.3 fx=heart", (t) => { lit(t, "pleure", 0.15); });
s("I went downstairs, held the jar, and I started to think about it.", "house night x fx=magie1", (t) => { NA("triste"); BA("dort", "hold"); K.bocalH(nu(t, 3) * 0.6); glow(8, 5, 2.4, 10 + nu(t, 3) * 10, "#ffd98a"); }, CAN);
s("Then a hand touched mine. Nana's hand.", "house night x fx=heart", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "doux", SO, "reach"); BA("o", "hold"); K.bocalH(0.4); }, CAN2, { touch: 1 });
// ---------- 6:00 LE SECRET DE NANA ----------
s("Bambs, stop, she said. Her eyes were clear again. She knew me.", "house night mcu:mamie yaw=0.3 fx=magie2", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "doux", SO, "talk"); });
s("I know what you've been doing, sweetheart. I'm old. I'm not silly.", "house night ms:mamie yaw=-0.2 fx=rires", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "smirk", SO, "talk"); });
s("I never told you the end of the story, she said. The part my grandma told me.", "house night x", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "doux", SO, "talk"); BA("larme", "hold"); K.bocalH(0.3); }, CAN, { touch: 1 });
s("A memory you give with love never really leaves. It waits for someone to tell it back to you.", "house night mcu:mamie yaw=0.4 fx=magie3", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "doux", SO, "talk"); glow(7, 6, 4, 12, "#ffd98a"); });
s("When I was your age, I gave my grandma my memories too, she said. Every single one.", "house night mcu:mamie yaw=-0.3", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "doux", SO, "talk"); });
s("And then, she told them all back to me. That's why I still remember her so well.", "house night ms:mamie yaw=0.2 fx=magie1", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "pleureR", SO, "talk"); });
s("Then she held my hands. And she told me a story.", "house night x fx=heart", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "doux", SO, "reach"); BA("larme", "reach"); }, CAN3, { touch: 1 });
s("Once upon a time, a little boy cracked the eggs. And most of them landed on the floor.", "house day old x fx=splash", (t) => { p(mamie, -6, -7.6, 0.2, "talk", "rire"); p(heros, -2.2, -6.6, -0.7, "show", "rire", { s: pk }); }, [-7.0, 6.0, -1.6, -4.8, 4.0, -7.4, 44]);
s("And suddenly, I could see it. The eggs. The flour on her nose. It came back.", "house night x fx=magie5", (t) => { NA("rire", "talk"); BA("pleureR"); K.vol(nu(t, 2.4, 0.3), K.tete(mamie), K.tete(heros), 0.8, 0.7); glow(7, 6, 3.4, 20, "#ffd98a"); }, CAN2);
s("She told me about the storm, and the fort, and the flashlight. And it came back.", "house night old x fx=tonn,magie1@1.5", (t) => { K.fort(-6, 5, 0.3); p(heros, -6.2, 5.4, 0.3, "sitg", "rire", { s: pk }); torche("heros"); p(mamie, -3.2, 4.4, -0.7, "sitg+talk", "rire"); glow(-5.6, 3, 6, 16, "#ffd98a"); }, [-7.6, 4.6, 10.4, -5.0, 2.4, 4.8, 42]);
s("Then she sang. Little moon, little moon, wherever you go, I'll find you soon.", "house night mcu:mamie yaw=-0.3 fx=choeur", (t) => { NA("doux", "talk"); });
s("And this time, I sang with her. I knew every single word.", "house night x fx=heart", (t) => { NA("rire", "talk"); BA("pleureR", "talk"); glow(8, 6, 3.4, 14, "#ffd98a"); }, CAN);
s("Now we both have them, she said. Memories aren't for keeping in a jar. They're for sharing.", "house night ms:mamie yaw=0.3 fx=magie2", (t) => { NA("doux", "talk"); });
s("Mom and Dad were standing in the doorway. Mom was crying. Dad was smiling.", "house night x fx=heart", (t) => { p(maman, 1.6, 6.6, PI / 2, "mouth", "pleureR"); Pa(1.0, 3.4, PI / 2, "idle", "doux"); p(soeur, 2.6, 5.0, PI / 2, "idle", "o"); }, [9.0, 5.2, 9.6, 1.6, 4.2, 5.0, 44]);
s("Lulu said, what's going on? And Nana said, come here, all of you. Let me tell you a story.", "house night x fx=rires", (t) => { NA("rire", "open"); BA("pleureR"); p(maman, 8.6, 6.6, -PI / 2 - 0.4, "hug", "pleureR"); Pa(9.8, -0.2, -PI / 2 + 0.6, "idle", "doux"); p(soeur, 9.0, 8.6, -PI / 2 - 0.6, "idle", "grin"); }, [13.2, 5.6, 5.0, 6.8, 4.0, 3.8, 50], { touch: 1 });
s("Then she said something I'll never forget.", "house night mcu:heros yaw=0.3", (t) => { BA("larme"); });
s("One day, I will forget again, she said. Maybe I'll even forget your name.", "house night mcu:mamie yaw=0.4 fx=heart", (t) => { NA("larme", "talk"); });
s("When that day comes, you tell me our stories. And I'll get to hear them for the first time. Lucky me.", "house night x fx=heart", (t) => { assis(mamie, 6.2, 3.6, PI / 2 + 0.5, "pleureR", SO, "hug"); assis(heros, 6.2, 2.4, PI / 2 - 0.5, "pleure", SO, "hug"); }, CAN3, { touch: 1 });
// ---------- 7:00 APPEL N° 3 ----------
s("If your eyes are a little wet right now, mine too. Call your grandma or grandpa today.", "bed day ms:heros yaw=0.3", (t) => { p(heros, 2, 2, -0.3, "talk", "larme"); });
s("Or give them a really big hug. And smash that like button.", "bed day mcu:heros yaw=-0.2", (t) => { p(heros, 2, 2, -0.3, "point", "doux"); });
// ---------- 7:10 UN AN PLUS TARD ----------
s("That was a year ago.", "street morning x fx=oiseaux", (t) => {}, [0, 6, 18, 0, 5, 0, 50]);
s("Nana forgets a lot more now. Some days, she doesn't know my name.", "house day x", (t) => { NA("pense"); }, CAN2);
s("So I made her a book. I call it, our stories.", "bed day dessin:livre fx=paper", () => {});
s("Every night, I read her one. The dinosaur pancakes. The blanket fort. The thunderstorm.", "house night x fx=paper", (t) => { NA("doux"); BA("ok", "hold"); tenir("livre"); glow(8, 6, 3, 14, "#ffd98a"); }, CAN3);
s("And every time, she laughs, like it's the first time she's hearing it.", "house night mcu:mamie yaw=0.3 fx=rires", (t) => { NA("rire"); });
s("Lucky her.", "house night mcu:heros yaw=-0.2", (t) => { BA("doux"); });
s("On Saturdays, we make dinosaur pancakes together. I crack the eggs now. Most of them land in the bowl.", "house day x fx=rires", (t) => { p(mamie, -6, -7.6, 0.2, "talk", "rire"); p(heros, -2.2, -6.8, -0.7, "show", "grin"); }, [-7.0, 6.0, -1.6, -4.8, 4.0, -7.4, 46]);
s("And Biscuit still eats the ones that land on the floor.", "house day x fx=bark", (t) => { Dg(-3.6, -5.6, 0.8, t, { mood: "joie" }); p(heros, -4.0, -7.4, -0.3, "idle", "rire"); }, [-7.6, 3.8, -2.8, -3.6, 2.4, -5.8, 40]);
s("Lulu draws all the pictures in our book. She's actually pretty good. Don't tell her I said that.", "house day x fx=rires", (t) => { assis(soeur, 0, -3.7, 0, "grin"); }, [0.6, 5.6, 1.2, 0, 4.6, -3.7, 32]);
s("And Mr. Park still brings Nana flowers every Tuesday.", "street day x fx=sonnette", (t) => { p(facteur, 2, 2.6, -0.3, "show", "doux"); p(mamie, -0.4, 2.2, 0.4, "open", "rire"); }, [0.8, 4.6, 12, 0.8, 4.0, 2.4, 40]);
s("Some days are hard. Some days, she gets scared, and she doesn't want to eat.", "house night x", (t) => { NA("triste"); }, CAN2);
s("On those days, I sit next to her, and I tell her about the day I was born. She told me that one. Now I tell it back.", "house night x fx=heart", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "doux", SO, "reach"); BA("doux", "talk+reach"); glow(8, 6, 3, 12, "#ffd98a"); }, CAN, { touch: 1 });
s("Yesterday, Nana looked at me for a long time. Then she said, I don't know who you are.", "house day mcu:mamie yaw=0.3 fx=heart", (t) => { NA("pense", "talk"); });
s("But I know that I love you.", "house day mcu:mamie yaw=-0.2 fx=magie1", (t) => { NA("pleureR", "talk"); });
s("I held her hand, and I sang. Little moon, little moon.", "house day x fx=choeur", (t) => { assis(mamie, 6.2, 4.0, PI / 2 + 0.5, "doux", SO, "reach"); BA("larme", "reach"); }, CAN2, { touch: 1 });
s("And she sang with me. Every single word.", "house day x fx=heart", (t) => { NA("rire", "talk"); BA("pleureR", "talk"); Dg(9.4, 4.4, -PI / 2 - 0.3, t, { pose: "couche", mood: "dort" }); }, CAN);
s("Because now I know. You don't keep the people you love in a jar. You keep them by telling their stories.", "bed day x fx=magie1", (t) => { p(heros, 4.6, 3.6, 0.4, "idle", "doux"); K.bocal(6.8, 3.0, 2.0, 0); }, [6.6, 5.6, 6.8, 5.6, 4.4, 2.4, 46]);
s("The jar is on my shelf now. It's empty. But there's a new tag on it, in Nana's handwriting.", "bed day x fx=oiseaux", (t) => { K.bocal(6.8, 3.0, 2.0, 0); }, [6.8, 5.4, 6.0, 6.8, 3.6, 2.0, 28]);
s("It says, memories are for sharing.", "bed day dessin:note fx=magie3", () => {});
s("So, if you could give one memory to someone you love, which one would it be? Tell me in the comments. And subscribe, so you don't miss the next story.", "street morning x fx=oiseaux", (t) => { p(heros, 0, 2.6, 0, "wave", "grin"); p(mamie, 2.2, 2.2, -0.3, "wave", "rire"); p(maman, -2.6, 1.8, 0.3, "wave", "rire"); Pa(-5, 1.6, 0.4, "wave", "grin"); p(soeur, 4.4, 2.6, -0.3, "wave", "rire"); Dg(1.2, 4.4, 0, t, { mood: "joie", pose: "assis" }); }, [0, 4.8, 16, 0, 3.6, 2, 46]);
}
