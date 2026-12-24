/* WHAT IF YOU COULD STEAL ANYONE'S TALENT? — une ligne, un plan.
   N narrateur, H Milo (héros), G Nana, O Ollie, J June, B Brock, W Mr. Whitlock, S Sal */
export const PLANS = [], BRUT = [];
const s = (txt, cam, ch = {}) => { const p = { txt, cam, ...ch }; PLANS.push(p); BRUT.push(p); };
/* réplique enregistrée puis coupée au montage */
const x = txt => BRUT.push({ txt, coupe: 1 });

/* ---------- 1. ACCROCHE : le terrain ---------- */
s("What if you could STEAL anyone's talent?", "W:hook", { set: 'court', v: {}, amb: 'city', sfx: 'tug',
  cast: { h: { p: [-1.05, .5, 48], a: ['open', 'tug0'], f: 'malin', l: 'b', g: 1 },
    b: { p: [1.05, .35, -48], a: ['open', 'open'], f: 'choc', l: 'h' } }, fil: ['h', 'b', 1, 0] });

/* ---------- 2. LA CUISINE DE NANA ---------- */
s("It's Monday morning. You are calm.", "close h 6 3 push", { set: 'kitchen', amb: 'kitchen', fil: null, v: { flame: 1 }, tag: 'MONDAY',
  cast: { h: { p: [0, -.62, 0], sit: .45, a: ['table', 'cheek'], f: 'blase', l: 'cam' },
    g: { p: [-1.2, -.12, 60], sit: .45, a: ['table', 'table'], f: 'inquiet', l: 'toaster' },
    o: { p: [1.2, -.12, -60], sit: .62, a: ['table', 'table'], f: 'content', l: 'h' } } });
s("You are always calm.", "close h -14 2", { h: { l: 'toaster' } });
s("Your toast is on fire.", "xc toaster 10 14 push", { sfx: 'sizzle' });
s("H: Toast's done.", "close h 10 3", { h: { f: 'blase', l: 'toaster' } });
s("G: FIRE!", "close g -8 2 push", { g: { f: 'crie', a: ['head', 'head'], act: 'jump' }, sfx: 'clatter' });
s("That's Nana.", "mid g 10 3", { v: { flame: 0 }, g: { f: 'inquiet', a: ['grip', 'grip'] } });
s("She wears a helmet to breakfast.", "close g -16 6 push", { g: { l: 'cam' } });
s("H: Nana, it's toast.", "close h 8 2", { h: { l: 'g' } });
s("G: That's what it WANTS you to think.", "xc g 6 2 push", { g: { f: 'inquiet', l: 'toaster', a: ['rest', 'finger'] } });
s("Nana is scared of toasters.", "W:table", { g: { l: 'toaster', a: ['grip', 'grip'] }, h: { l: 'g' } });
s("Also spoons.", "xc spoon 0 18", {});
s("Also pigeons.", "xc pigeon 0 2", { sfx: 'pigeon' });
s("G: He's back.", "close g -20 3", { g: { l: 'pigeon', f: 'choc' } });
s("H: He lives there, Nana.", "two h g 6 4", { h: { l: 'g', a: ['table', 'open'] } });
s("G: He's waiting.", "xc g 8 2 push", { g: { f: 'inquiet', l: 'cam' } });
s("That's your brother, Ollie. He's eight. He tells jokes.", "close o -8 3 push", { o: { f: 'ravi', l: 'cam', a: ['table', 'wave'] }, g: { l: 'o' } });
s("O: Why did the chicken cross the road?", "close o 14 2", { o: { l: 'h', a: ['open', 'open'] }, h: { l: 'o' } });
s("H: Why?", "close h -10 2", { h: { f: 'blase', a: ['table', 'table'] } });
s("O: I don't know. Nobody asked him.", "close o -12 3", { o: { f: 'content', a: ['shrug', 'shrug'] } });
s("The school talent show is on Friday.", "xc flyer 0 0 push", {});
s("O: I'm doing ten minutes.", "close o 10 2", { o: { f: 'ravi', a: ['table', 'up'] } });
s("H: You have one joke.", "close h 12 3", { h: { l: 'o' } });
s("O: I'll do it slowly.", "close o -14 4", { o: { f: 'malin', a: ['table', 'table'] } });
s("You don't have an act. You don't have a talent.", "mid h 8 5 push", { h: { l: 'cam', a: ['table', 'cheek'] } });
s("O: You're good at sitting.", "close o 8 2", { o: { f: 'content', l: 'h' } });
s("H: Thanks.", "close h -8 2", { h: { f: 'blase', l: 'o' } });
s("On the wall, there's an old photo. A woman on a motorbike.", "xc photo -8 0 push", {});
s("She's jumping over nine buses.", "xc photo 6 2", {});
s("H: Who is that, anyway?", "close h -20 3", { h: { l: 'photo', f: 'curieux', a: ['table', 'point'] } });
s("G: Nobody. Somebody brave. Eat.", "close g 10 2", { g: { f: 'gene', l: 'h', a: ['table', 'table'] } });
s("You need a plate. Top shelf.", "W:shelf", { cache: ['o'], h: { p: [1.45, -1.28, 172], sit: 0, a: ['rest', 'grab'], f: 'effort', l: 'tin' }, g: { l: 'h' }, o: { l: 'h' }, sfx: 'chair' });
s("G: Don't touch the TIN!", "close g -10 2 push", { g: { f: 'crie', a: ['reach', 'point'] } });
s("H: Why?", "close h 32 6", { h: { p: [1.45, -1.28, -45], l: 'g', f: 'blase', a: ['rest', 'open'] } });
s("G: It's a TIN.", "xc g 4 2", { g: { f: 'inquiet', a: ['head', 'head'] } });
s("She said the same thing about yogurt.", "two h g 10 6", { h: { l: 'cam' } });
s("So you touch the tin.", "xc tin 14 -4 push", { h: { a: ['rest', 'grab'], l: 'tin' } });
s("It falls.", "xc tin -34 10", { cache: ['o'], o_: { tin: { p: [1.15, .97, -1.72], r: [0, .5, 1.5], fly: .02, d: .45 } }, sfx: 'tin', h: { f: 'choc', a: ['open', 'open'] } });
s("Inside, there's one glove. Yellow. Exactly your size.", "xc glove 10 24 push", { v: { glove: 1 }, h: { f: 'curieux', l: 'glove' } });
s("H: Cool.", "close h 30 3", { h: { p: [1.45, -1.2, 40], f: 'malin', a: ['rest', 'show'], g: 1, l: 'hand' }, v: { glove: 0 }, sfx: 'cloth' });

/* ---------- 3. LE TERRAIN : premier vol ---------- */
s("J: Nice glove. Where's the other one?", "W:court", { set: 'court', amb: 'city', v: {},
  cast: { h: { p: [-1.5, 1.1, 20], a: ['rest', 'show'], f: 'blase', l: 'j', g: 1 },
    j: { p: [-2.6, .95, 40], a: ['hip', 'point'], f: 'curieux', l: 'h' },
    b: { p: [1.1, -1.1, 180], a: ['carry', 'carry'], hold: 'ball', f: 'malin', l: 'hoop' } } });
s("H: There's just the one.", "close h 8 2", {});
s("J: My sock is wet.", "close j -10 3", { j: { f: 'colere', l: 'cam', a: ['hip', 'hip'] } });
s("That's June. Something is always wrong with June.", "mid j 14 4 push", { j: { f: 'triste' }, h: { l: 'j' } });
s("And that's Brock. Brock has never missed a shot.", "W:tir", { h: { l: 'b' }, j: { l: 'b' }, b: { a: ['up', 'throw'], hold: null }, o_: { ball: { p: [0, 2.55, -3.45], from: 'b', fly: 1.1, d: 1.0, then: [0, .13, -3.2] } }, sfx: 'swish' });
s("B: BOOM! Count it!", "close b 8 2 push", { b: { p: [1.1, -1.1, 0], f: 'crie', a: ['up', 'up'], act: 'jump', l: 'cam' }, sfx: 'cheer1' });
s("J: He counts them himself. It's sad.", "two j h 4 3", { j: { f: 'blase', l: 'h', a: ['hip', 'hip'] }, h: { l: 'b' } });
s("You wave at him.", "mid h -12 3", { h: { p: [-1.5, 1.1, 60], a: ['rest', 'wave'], l: 'b', f: 'content' }, b: { p: [1.1, -.2, -60], l: 'h', a: ['hip', 'wave'], f: 'content' } });
s("You close your hand...", "xc hand 10 4 push", { h: { a: ['rest', 'tug0'], f: 'curieux' }, sfx: 'cloth' });
s("and something pulls back. Like a fish on a line.", "W:hook2", { h: { a: ['open', 'tug1'], f: 'choc', act: 'pull' }, b: { f: 'choc', a: ['open', 'open'], act: 'jerk' }, fil: ['h', 'b', 1, 0], sfx: 'tug' });
s("B: What was I doing?", "close b 10 2", { b: { f: 'vide', a: ['rest', 'rest'], l: 'cam' }, fil: null });
s("H: Winning.", "close h -10 2", { h: { f: 'curieux', a: ['rest', 'show'], l: 'b' } });
s("B: Huh. Nice clouds.", "W:clouds", { b: { p: [1.1, .3, 0], lie: 1, f: 'blase', a: ['behind', 'behind'], l: 'sky' }, h: { l: 'b' }, j: { l: 'b', f: 'choc' }, sfx: 'thud' });
s("You pick up the ball. You have never held a ball.", "mid h 12 4", { h: { p: [-.4, .2, 0], hold: 'ball', a: ['carry', 'carry'], l: 'hand', f: 'curieux' } });
s("You throw it.", "W:tir2", { h: { p: [-.4, .2, 180], a: ['up', 'throw'], hold: null, l: 'hoop' }, o_: { ball: { p: [0, 2.55, -3.45], from: 'h', fly: 1.2, d: .8, then: [0, .13, -3.2] } }, sfx: 'swish' });
s("You throw it backwards.", "W:hoopside", { h: { p: [-.4, .2, 0], a: ['throwB', 'throwB'], l: 'cam', f: 'blase' }, o_: { ball: { p: [0, 2.55, -3.45], from: 'h', fly: 1.5, d: .9, then: [0, .13, -3.2] } }, sfx: 'swish' });
s("You throw a sandwich.", "xc hoop 12 -4", { o_: { sandwich: { p: [0, 2.55, -3.45], from: 'h', fly: 1.4, d: .8, then: [.1, 1.4, -3.4] } }, sfx: 'swish' });
s("J: Since when can you do that?", "close j 10 2", { j: { p: [-1.5, .5, 50], f: 'choc', l: 'h', a: ['open', 'open'] }, h: { p: [-.4, .5, -40], l: 'j', a: ['rest', 'hip'] } });
s("H: Since now.", "close h 8 2", { h: { f: 'malin' } });
s("J: That was MY sandwich.", "xc j -10 2 push", { j: { f: 'colere', a: ['hip', 'hip'] } });
s("J: Hey. When you did the hand thing...", "two j h 6 4 push", { j: { f: 'curieux', a: ['rest', 'finger'] }, h: { f: 'blase' } });
s("J: There was a gold string.", "close j -8 2", { j: { a: ['rest', 'tug0'] } });
s("H: Cool, right?", "close h 14 3", { h: { f: 'malin', a: ['rest', 'show'] } });
s("J: There was a blue one, too. Going the OTHER way.", "xc j 6 2 push", { j: { f: 'inquiet', a: ['rest', 'point'] } });
s("H: It's probably nothing.", "close h -12 2", { h: { f: 'blase', a: ['shrug', 'shrug'], l: 'cam' } });
s("It was not nothing.", "W:clouds", { b: { l: 'cam', f: 'blase' }, h: { a: ['rest', 'rest'] } });

/* ---------- 4. LA CLASSE ---------- */
s("Tuesday. Math test.", "W:class", { set: 'class', amb: 'class', v: { board: 0 }, tag: 'TUESDAY',
  cast: { w: { p: [.2, -1.75, 0], a: ['behind', 'finger'], f: 'colere', l: 'cam' },
    h: { p: [-.7, .75, 180], sit: .45, a: ['table', 'cheek'], f: 'blase', l: 'w', g: 1 },
    j: { p: [.7, .75, 180], sit: .45, a: ['table', 'write'], f: 'inquiet', l: 'w' },
    x1: { p: [-2.1, .75, 180], sit: .45, a: ['table', 'write'], f: 'inquiet' }, x2: { p: [2.1, .75, 180], sit: .45, a: ['table', 'write'], f: 'effort' },
    x3: { p: [-1.4, 2.1, 180], sit: .45, a: ['table', 'write'], f: 'inquiet' }, x4: { p: [0, 2.1, 180], sit: .45, a: ['table', 'cheek'], f: 'dort' }, x5: { p: [1.4, 2.1, 180], sit: .45, a: ['table', 'write'], f: 'curieux' } } });
s("You didn't study. You didn't even know.", "close h 10 3 push", { h: { l: 'cam' } });
s("W: Forty problems! Forty minutes! No mercy!", "close w -8 0 push", { w: { f: 'crie', a: ['hip', 'finger'] } });
s("Mr. Whitlock does math the way other people breathe.", "mid w -125 3", { w: { p: [.2, -1.95, 165], a: ['rest', 'write_up'], l: 'board', f: 'effort' }, v: { board: 1 }, sfx: 'chalk' });
s("Loudly.", "xc w 24 2", { w: { p: [.2, -1.75, 0], f: 'effort', a: ['hip', 'hip'], l: 'cam' } });
s("So. One little tug.", "xc hand -8 6 push", { h: { a: ['table', 'tug0'], f: 'malin', l: 'w' }, sfx: 'cloth' });
s("W: Forty minutes, and I will be WATCHING, and...", "W:classhook", { w: { f: 'choc', a: ['open', 'open'], act: 'jerk', l: 'h' }, h: { a: ['table', 'tug1'] }, fil: ['h', 'w', 1, 0], sfx: 'tug' });
s("W: Forty. What a round word.", "close w 8 1", { fil: null, w: { f: 'blase', a: ['rest', 'cheek'], l: 'cam' } });
s("Suddenly, the numbers make sense. They're almost friendly.", "xc paper 180 36 push", { h: { a: ['table', 'write'], l: 'paper', f: 'curieux' }, sfx: 'pencil' });
s("H: Done.", "close h -8 2", { h: { f: 'blase', a: ['table', 'up'], l: 'w' } });
x("W: It's been one minute.");
x("H: I checked it twice.");
s("W: Question nine is impossible.", "close w -12 1", { w: { f: 'blase', a: ['rest', 'rest'] } });
s("H: It was just shy.", "xc h 6 2", { h: { f: 'malin' } });
x("J: What did you get for six?");
x("H: All of it.");
s("W: You know what? Everybody go outside.", "mid w 8 2 push", { w: { f: 'content', a: ['open', 'open'], l: 'cam' }, j: { l: 'w' } });
s("J: There's a TEST.", "close j 8 2", { j: { f: 'choc', a: ['table', 'point'] } });
s("W: There's a SKY.", "close w -6 1 push", { w: { f: 'ravi', a: ['rest', 'finger'] } });
s("He lies down on his desk. He looks... peaceful.", "W:desk", { w: { p: [.95, -1.5, 90], lie: 1, h: .76, f: 'dort', a: ['chest', 'chest'], l: 'sky' }, h: { p: [-.55, -.7, 120], sit: 0, a: ['rest', 'rest'], l: 'w' }, j: { p: [.35, -.5, 160], sit: 0, a: ['rest', 'rest'], l: 'w', f: 'inquiet' }, sfx: 'chair' });
s("J: Blue string again.", "close j -10 3 push", { j: { l: 'h', a: ['rest', 'finger'] } });
s("H: You worry too much.", "close h 10 2", { h: { l: 'j', a: ['shrug', 'shrug'] } });
x("J: My chair was wet.");

/* ---------- 5. LE CAMION DE SAL ---------- */
s("Wednesday. Sal's pizza truck.", "W:truck", { set: 'street', amb: 'evening', v: { spin: 1 }, tag: 'WEDNESDAY',
  cast: { s: { p: [0, -1.85, 0], h: .36, a: ['spin', 'spin'], f: 'effort', l: 'dough' },
    h: { p: [-.65, -.2, 135], a: ['rest', 'rest'], f: 'blase', l: 's', g: 1 }, j: { p: [.75, .1, 195], a: ['hip', 'rest'], f: 'curieux', l: 's' },
    x1: { p: [2.3, .3, -90], a: ['rest', 'eat'], f: 'content' }, x2: { p: [3.2, .5, -100], a: ['rest', 'rest'], f: 'content' } } });
s("Sal can spin a pizza higher than the truck.", "W:truckup", { v: { spin: 2 }, sfx: 'whoosh' });
s("S: Don't touch! Don't breathe! Don't look at the DOUGH!", "close s -8 -2 push", { v: { spin: 1 }, s: { f: 'colere', l: 'h' } });
s("H: One margherita, please.", "close h -50 2", { h: { a: ['rest', 'finger'] } });
s("S: You looked at the dough.", "xc s 6 0 push", { s: { f: 'colere', l: 'cam' } });
s("Tug.", "W:truckhook", { h: { a: ['open', 'tug1'], f: 'malin', act: 'pull' }, s: { f: 'choc', a: ['open', 'open'], act: 'jerk' }, v: { spin: 0 }, fil: ['h', 's', 1, 0], sfx: 'tug' });
s("S: You want to know something, kid? It's only bread.", "close s 10 -1 push", { fil: null, s: { f: 'blase', a: ['rest', 'chest'], l: 'h' } });
s("So you take over. You spin one.", "W:truck2", { v: { spin: 1 }, h: { p: [0, -1.85, 0], h: .36, a: ['spin', 'spin'], f: 'blase', l: 'cam' }, s: { p: [1.55, -.45, 0], h: 0, sit: .32, a: ['lap', 'lap'], f: 'blase', l: 'sky' }, j: { p: [-1.0, .1, 150], l: 'h', f: 'choc' } });
s("You spin two.", "mid h -10 -2", { v: { spin: 3 }, sfx: 'whoosh' });
s("You spin one on a man named Gary.", "W:gary", { v: { spin: 4 }, x1: { f: 'gene', l: 'cam', a: ['open', 'open'] }, h: { a: ['point', 'spin'], l: 'x1' }, sfx: 'cheer1' });
s("J: Did you steal the pizza man?", "close j 10 3", { v: { spin: 0 }, h: { p: [-.3, -.1, -60], h: 0, a: ['rest', 'eat'], l: 'j', f: 'blase', hold: 'slice' }, j: { p: [-1.1, .15, 60], f: 'colere', l: 'h', a: ['hip', 'point'] } });
s("H: Just the pizza part.", "close h -8 2", {});
s("S: I have a daughter. I'm going to call my daughter.", "close s 8 4 push", { s: { f: 'content', a: ['lap', 'phone'], l: 'sky' } });
x("Basketball. Math. Pizza.");
s("In three days, you're the best at everything.", "xc h -8 2 push", { h: { f: 'content', a: ['hip', 'hip'], l: 'cam', hold: null } });
s("J: Isn't that stealing?", "close j -12 2", { j: { f: 'inquiet', a: ['rest', 'rest'] } });
s("H: Look at them. They're happy.", "two h s 0 5", { h: { p: [.55, .1, 60], l: 's', a: ['rest', 'point'] } });
s("J: They're not happy. They look like YOU.", "xc j 8 2 push", { j: { p: [-.35, .4, 60], f: 'inquiet', l: 'h' } });
s("Quick question. Whose talent would YOU steal? Tell me in the comments.", "close h 6 2 push", { h: { p: [.55, .1, 0], l: 'cam', f: 'malin', a: ['rest', 'point_cam'] } });
s("And subscribe. I could just tug the button. I'm being polite.", "mid h -10 3", { h: { a: ['rest', 'tug0'], f: 'blase' } });
s("Because here's what you don't know yet.", "close h 12 2 push", { h: { a: ['rest', 'rest'], f: 'vide' } });
s("It isn't stealing. It's a TRADE.", "xc glovehand 0 6 push", { h: { a: ['rest', 'show'], l: 'hand' }, sfx: 'low' });

/* ---------- 6. CUISINE, JEUDI ---------- */
s("Thursday. The toast pops.", "xc toaster -10 12", { set: 'kitchen', amb: 'kitchen', v: { pop: 1 }, tag: 'THURSDAY', sfx: 'pop',
  cast: { h: { p: [0, -.62, 0], sit: .45, a: ['table', 'table'], f: 'blase', l: 'toaster', g: 1 },
    g: { p: [-1.2, -.12, 60], sit: .45, a: ['table', 'table'], f: 'inquiet', l: 'toaster' },
    o: { p: [1.2, -.12, -60], sit: .62, a: ['table', 'write'], f: 'content', l: 'h' } } });
s("H: AAAH!", "close h 6 2 push", { h: { f: 'crie', a: ['head', 'head'], act: 'jump' }, sfx: 'clatter' });
s("That was YOU.", "W:table", { h: { f: 'choc', a: ['mouth', 'table'] }, g: { l: 'h', f: 'choc' }, o: { l: 'h', f: 'choc' } });
s("G: Oh, no.", "close g -8 2 push", { g: { f: 'triste', a: ['table', 'mouth'] } });
s("H: I'm fine! It was loud!", "close h 10 2", { h: { f: 'gene', l: 'g', a: ['open', 'open'] } });
s("O: It's a toaster.", "close o 8 2", { o: { f: 'blase', a: ['table', 'table'] } });
s("H: It came out of NOWHERE, Ollie!", "xc h -10 2 push", { h: { f: 'crie', l: 'o' } });
s("O: It came out of the toaster.", "close o -12 3", { o: { f: 'curieux' } });
s("You look at your spoon.", "xc spoon 10 16 push", { h: { l: 'spoon', f: 'inquiet', a: ['table', 'table'] } });
s("H: Why is it CURVED?", "close h 12 4", { h: { f: 'choc' } });
s("G: Milo. How many?", "close g 8 2 push", { g: { f: 'inquiet', l: 'h', a: ['table', 'table'] } });
s("H: How many what?", "close h -14 2", { h: { f: 'gene', l: 'g', a: ['table', 'behind'] } });
s("G: Nothing. Eat your toast. CAREFULLY.", "xc g -6 2", { g: { f: 'triste', l: 'cam' } });

/* ---------- 7. LA RÈGLE ---------- */
s("J: I made a drawing.", "mid j 8 3", { set: 'court', amb: 'city', v: {}, 
  cast: { j: { p: [-.45, .9, 25], a: ['show2', 'show2'], hold: 'drawing', f: 'content', l: 'h' }, h: { p: [.55, .9, -35], a: ['rest', 'rest'], f: 'inquiet', l: 'j', g: 1 },
    b: { p: [1.9, -1.6, 0], lie: 1, a: ['behind', 'behind'], f: 'blase', l: 'sky' } } });
s("J: Gold goes in. That's their talent.", "SCHEMA", { schema: 1, sfx: 'ding' });
s("J: Blue goes out.", "SCHEMA", { schema: 2, sfx: 'low' });
s("H: What's the blue?", "close h 8 2", { schema: 0, h: { f: 'curieux' } });
s("J: What's the only thing you've ever been good at?", "close j -10 2", { j: { a: ['hip', 'hip'], hold: null, f: 'blase' } });
s("H: Sitting?", "close h -12 2", { h: { f: 'gene', a: ['rest', 'cheek'] } });
s("J: Being CALM, genius.", "xc j 8 2 push", { j: { f: 'colere', a: ['hip', 'point'] } });
s("Every talent you take, you pay for with a piece of calm.", "SCHEMA", { schema: 3 });
s("You had four pieces.", "SCHEMA", { schema: 4 });
s("One went to Brock.", "SCHEMA", { schema: 5, sfx: 'ding' });
s("One to Mr. Whitlock. One to Sal.", "SCHEMA", { schema: 6, sfx: 'ding' });
s("You have ONE left.", "SCHEMA", { schema: 7, sfx: 'low' });
s("H: One is plenty.", "close h 6 3 push", { schema: 0, h: { f: 'blase', a: ['hip', 'hip'], l: 'cam' }, v: { leaf: 1 } });
s("H: AAAH! What was THAT?", "mid h -10 3", { h: { f: 'crie', a: ['head', 'head'], act: 'jump' }, v: { leaf: 2 } });
s("J: A leaf.", "close j 8 2", { j: { f: 'blase', l: 'h', a: ['hip', 'hip'] } });
s("H: What did it WANT?", "xc h 8 2 push", { h: { f: 'inquiet', l: 'j', a: ['chest', 'chest'] } });

/* ---------- 8. RENDRE ---------- */
s("Easy. You'll just give it all back.", "mid h 12 4", { h: { p: [.4, .3, 60], f: 'content', a: ['rest', 'show'], l: 'b' }, v: { leaf: 0 },
  b: { p: [1.7, .3, -40], lie: 0, sit: .12, a: ['lap', 'lap'], f: 'blase', l: 'sky' }, j: { p: [-.5, .6, 60], l: 'h', a: ['rest', 'rest'] } });
s("H: Brock! Pull!", "two h b 0 5", { h: { a: ['open', 'tug0'], f: 'effort' }, fil: ['h', 'b', 0, 0] });
s("B: Pull what?", "close b 8 4", { b: { l: 'h', f: 'curieux' } });
s("H: The string! You get basketball! I get my calm!", "close h -8 2 push", { h: { f: 'crie' } });
s("B: Nah.", "close b -12 4", { b: { f: 'blase' } });
s("B: I saw a snail today. I watched the whole thing.", "xc b 8 3 push", { fil: null, b: { f: 'content', l: 'cam', a: ['lap', 'chest'] } });
s("Here's the rule. It takes TWO hands.", "SCHEMA", { schema: 8, sfx: 'ding' });
s("If they don't let go, nothing moves.", "SCHEMA", { schema: 9 });
s("W: Give it back? I've started painting.", "mid w 8 2 push", { schema: 0, set: 'class', amb: 'class', v: { board: 2 },
  cast: { w: { p: [.2, -1.7, 0], a: ['rest', 'show2'], hold: 'brush', f: 'content', l: 'cam' }, h: { p: [-.75, -.9, 140], a: ['open', 'open'], f: 'inquiet', l: 'w', g: 1 } } });
s("H: Is that a horse?", "close h 10 2", { h: { l: 'easel', f: 'curieux' } });
s("W: It's my mother.", "close w -10 1", { w: { f: 'blase', l: 'h' } });
s("W: Oh, and I was hosting the talent show. You do it.", "close w 12 1 push", { w: { f: 'content', a: ['rest', 'point'] } });
s("S: My daughter's coming on Sunday!", "mid s -8 2", { set: 'street', amb: 'evening', v: { spin: 0 },
  cast: { s: { p: [1.55, -.45, 0], sit: .32, a: ['chest', 'phone'], f: 'ravi', l: 'cam' }, h: { p: [.5, .1, 60], a: ['rest', 'rest'], f: 'triste', l: 's', g: 1 } } });
s("Nobody wants to trade. Your calm is too GOOD.", "two h s 6 5 push", { h: { a: ['head', 'head'], f: 'inquiet' } });
s("Fine. So you'll stop. One piece left, and you never tug again.", "close h -8 3 push", { h: { a: ['rest', 'finger'], l: 'cam', f: 'effort' } });
s("Simple.", "xc h 8 2", { h: { f: 'gene', a: ['rest', 'rest'] } });

/* ---------- 9. LA PROMESSE ---------- */
s("O: Milo? Are you asleep?", "W:beds", { set: 'room', amb: 'night', v: { closet: 0 }, tag: 'THURSDAY NIGHT',
  cast: { o: { p: [1.18, -.6, -72], sit: .5, a: ['lap', 'lap'], f: 'inquiet', l: 'h' }, h: { p: [-1.45, -.7, 0], lie: 1, h: .55, a: ['chest', 'chest'], f: 'dort', l: 'sky' } } });
s("H: Yes.", "xc h 0 50", { h: { f: 'blase' } });
s("O: What if I freeze?", "close o 8 2", { o: { f: 'inquiet' } });
s("H: Get a blanket.", "mid h 0 42", { h: { f: 'dort' } });
s("O: On STAGE.", "close o -10 2 push", { o: { f: 'triste', a: ['lap', 'chest'] } });
s("O: What if I look out, and it's just... faces?", "xc o 6 3 push", { o: { l: 'cam' } });
s("He's not joking.", "two h o 0 5", { h: { p: [1.29, -.2, 16], lie: 0, h: 0, sit: .5, a: ['lap', 'lap'], f: 'curieux', l: 'o' }, o: { p: [1.93, -.2, -18], l: 'h' } });
s("You can tell. He's holding your sleeve.", "xc sleeve 0 10 push", { o: { a: ['sleeve', 'lap'] } });
s("H: Then don't look at the faces. Look at me.", "close h 8 2 push", { h: { f: 'content' } });
s("H: Front row. Middle seat. I'll be doing this face.", "close h -8 2", { h: { f: 'blase', l: 'cam' } });
s("O: That's just your face.", "close o 10 2", { o: { f: 'curieux', a: ['lap', 'lap'] } });
s("H: Exactly.", "xc h 6 2", { h: { l: 'o' } });
s("O: You promise?", "close o -8 2 push", { o: { f: 'inquiet' } });
s("H: I promise.", "close h 8 2 push", { h: { f: 'content' } });
s("O: Even if there's a pigeon?", "close o 12 3", { o: { f: 'curieux' } });
s("H: Even if there's a pigeon.", "two h o 6 4 push", { h: { a: ['lap', 'shoulder'] }, o: { f: 'content' } });

/* ---------- 10. LA BÊTISE ---------- */
s("Friday. Four hours to the show.", "W:hall", { set: 'hall', amb: 'house', v: { door: 0 }, tag: 'FRIDAY',
  cast: { h: { p: [-1.25, -.35, 180], a: ['hip', 'rest'], f: 'inquiet', l: 'mirror', g: 1 } } });
s("You're the host. You need to be funny. You are not funny.", "mid h 28 4 push", { h: { p: [-1.25, -.2, 20], l: 'cam', f: 'gene', a: ['rest', 'rest'] } });
s("H: Good evening, ladies and... gentle... MEN.", "close h -10 2", { h: { a: ['open', 'open'], f: 'gene' } });
s("That was the best one.", "xc h 8 2", { h: { f: 'vide', a: ['rest', 'rest'] } });
x("You could write some jokes. You could practice.");
s("Or...", "xc glovehand 0 4 push", { h: { a: ['rest', 'show'], l: 'hand', f: 'malin' }, sfx: 'low' });
s("One tiny tug. The last one. After that, never again.", "close h 10 2 push", { h: { l: 'hand', f: 'malin' } });
s("Then you hear it. Down the hall. Somebody's TV.", "W:door", { h: { p: [-.55, .1, 95], a: ['rest', 'rest'], l: 'door', f: 'curieux' }, sfx: 'laughdoor' });
s("A comedian. And he is KILLING.", "xc door -6 0 push", { sfx: 'laughdoor' });
x("You don't even open the door.");
s("You reach.", "xc hand 10 4", { h: { a: ['open', 'tug0'] }, sfx: 'cloth' });
s("You tug.", "W:door", { h: { a: ['open', 'tug1'], act: 'pull', f: 'effort' }, fil: ['h', 'door', 1, 0], sfx: 'tug' });
s("And the laughing stops.", "xc door 4 2 push", { fil: null });
s("O: Hey.", "mid o 6 3", { v: { door: 1 }, sfx: 'door', o: { p: [.75, -.6, -20], a: ['rest', 'carry1'], hold: 'tablet', f: 'blase', l: 'h' }, h: { f: 'choc', l: 'o', a: ['rest', 'rest'] } });
s("H: Ollie? Where's the TV?", "close h 8 2", { h: { p: [-.35, .05, 100] } });
s("O: What TV?", "close o -8 2", {});
s("He was practicing. With a laughing app.", "xc tablet 0 12 push", {});
s("H: Ollie. Tell me a joke.", "close h -6 2 push", { h: { f: 'inquiet', a: ['open', 'open'] } });
s("O: A joke.", "close o 8 2 push", { o: { f: 'vide' } });
s("", "xc o 0 2", { dur: 1.1 });
s("O: No. I don't have any.", "close o -10 2", { o: { f: 'blase' } });
s("He's not sad. He's not scared. He's not anything.", "xc o 6 2 push", { o: { l: 'cam' } });
s("He's calm. He's wearing YOUR face.", "two h o 0 3 push", { h: { f: 'triste', a: ['rest', 'rest'] }, o: { l: 'h' } });
s("That was your last piece.", "xc h 0 2 push", { h: { f: 'vide', l: 'cam' }, sfx: 'low' });

/* ---------- 11. IL ESSAIE TOUT ---------- */
s("So you panic. It's your first time. You're very good at it.", "W:room", { set: 'room', amb: 'house', v: { closet: 0, day: 1 },
  cast: { h: { p: [-.35, .2, 40], a: ['head', 'head'], f: 'crie', l: 'cam', tr: 1, g: 1 }, o: { p: [1.18, -.4, -60], sit: .5, a: ['lap', 'lap'], f: 'blase', l: 'h' } } });
s("H: Pull the string, Ollie! PULL!", "mid h -8 3", { h: { p: [.2, -.1, 65], l: 'o', a: ['open', 'tug0'] }, fil: ['h', 'o', 0, 0] });
s("O: I'm okay, thanks.", "close o 8 2", {});
s("H: Knock, knock!", "close h 10 2", { fil: null, h: { f: 'gene', a: ['rest', 'finger'] } });
s("O: It's open.", "close o -8 2", {});
s("H: No, you say, who's there!", "close h -10 2 push", { h: { f: 'crie', a: ['open', 'open'] } });
s("O: I can SEE you.", "xc o 6 2", { o: { f: 'curieux' } });
s("By six o'clock, you live in the closet.", "W:closet", { v: { closet: 1 }, h: { p: [0, -2.3, 0], a: ['chest', 'chest'], f: 'inquiet', l: 'cam' }, o: null, tag: '6:00 PM', sfx: 'door' });
s("The closet is safe. The closet has a coat in it.", "close h 8 2 push", { h: { l: 'coat' } });
s("H: WHO'S THAT?", "xc h -8 2", { h: { f: 'crie', a: ['head', 'head'], act: 'jump' }, sfx: 'clatter' });
s("J: It's your coat.", "mid j 42 3", { j: { p: [.7, -.75, -120], a: ['hip', 'hip'], f: 'blase', l: 'h' }, h: { f: 'choc', a: ['chest', 'chest'], l: 'j' } });
s("J: The show starts in ten minutes. You're HOSTING.", "close j 30 2", { j: { a: ['hip', 'watch'], f: 'colere' } });
s("H: There'll be chairs, June. Rows of them. All facing the same way. WHY?", "xc h 6 2 push", { h: { f: 'crie' } });
x("J: My zipper's broken, and I'm still going.");
s("J: Ollie goes on last. He asked where you were.", "close j 44 2 push", { j: { f: 'inquiet', l: 'h', a: ['rest', 'rest'] } });
s("H: Was he scared?", "close h 8 2", { h: { f: 'inquiet', tr: .5 } });
s("J: No. He just said, he promised.", "xc j 34 2 push", { j: { f: 'triste' } });
s("", "xc h 0 2 push", { h: { f: 'vide', l: 'cam' }, dur: 1.2 });
s("Front row. Middle seat.", "xc h -5 2 push", { h: { f: 'triste' } });
s("So you come out of the closet.", "W:closet", { h: { p: [0, -2.3, 0], to: [0, -1.2], a: ['rest', 'rest'], f: 'effort', tr: .6 }, sfx: 'steps' });

/* ---------- 12. LE PIGEON ---------- */
s("Outside, there's wind. There are leaves.", "W:walk", { set: 'street', amb: 'evening', v: { spin: 0, leaves: 1, pig: 1 },
  cast: { h: { p: [-3.4, .5, 90], to: [-1.4, .5], a: ['chest', 'chest'], f: 'inquiet', l: 'pigeon2', tr: 1, g: 1 }, j: { p: [-4.1, .6, 90], to: [-2.2, .6], a: ['rest', 'rest'], f: 'inquiet', l: 'h' } } });
s("There's a pigeon.", "xc pigeon2 0 6 push", { h: { p: [-1.4, .5, 90], to: null }, j: { p: [-2.2, .6, 90], to: null }, sfx: 'pigeon' });
s("H: Good evening.", "close h -8 0", { h: { f: 'gene', a: ['chest', 'wave'] } });
s("You walk past the pigeon.", "W:pigeon", { h: { p: [-1.4, .75, 90], to: [.9, .75], a: ['chest', 'chest'], f: 'effort' }, j: { p: [-2.2, .9, 90], to: [0, .9] }, sfx: 'steps' });
s("It's the bravest thing you've ever done. So far.", "close h 10 2 push", { h: { p: [.9, .75, 90], to: [2.4, .75], f: 'effort', l: 'cam' }, j: { p: [0, .9, 90], to: [1.4, .9] } });

/* ---------- 13. LE THÉÂTRE ---------- */
s("Three hundred people.", "W:audience", { set: 'theater', amb: 'theater', v: { crowd: 0, spot: 1 }, tag: 'THE TALENT SHOW',
  cast: { h: { p: [0, 1.0, 180], sit: .45, a: ['grip', 'grip'], f: 'inquiet', l: 'mic', tr: 1, g: 1 }, g: { p: [.86, 1.0, 180], sit: .45, a: ['grip', 'grip'], f: 'inquiet', l: 'mic' },
    b: { p: [-.86, 1.0, 180], sit: .45, a: ['lap', 'lap'], f: 'blase', l: 'mic' }, w: { p: [1.72, 1.0, 180], sit: .45, a: ['lap', 'lap'], f: 'blase', l: 'mic' }, s: { p: [-1.72, 1.0, 180], sit: .45, a: ['lap', 'lap'], f: 'blase', l: 'mic' },
    j: { p: [-.25, -1.75, 0], h: .8, a: ['rest', 'mic'], f: 'gene', l: 'cam' } } });
s("J: Hi. This microphone smells like soup. Here's Ollie.", "close j 8 0 push", { sfx: 'feedback' });
s("He walks out. He finds the microphone.", "W:stage", { j: null, o: { p: [2.1, -1.9, -90], h: .8, to: [.0, -1.9], a: ['rest', 'rest'], f: 'blase', l: 'mic', cap: 0 }, sfx: 'steps' });
s("He finds the front row. He finds you.", "close o 6 0 push", { o: { p: [0, -1.9, 0], to: null, l: 'h' } });
s("You are not doing the face.", "close h 6 3 push", { h: { f: 'crie', l: 'o' } });
s("O: Hello.", "mid o -8 0", { o: { l: 'cam' } });
s("O: I had some jokes.", "close o 8 0 push", { o: { f: 'blase' } });
s("", "W:audience", { dur: 1.0, sfx: 'cough' });
s("O: They're gone.", "xc o 0 0 push", { o: { f: 'vide' } });
s("B: I like it.", "close b -6 3", { b: { f: 'content' } });
s("He isn't scared. You gave him that. He's just... empty.", "W:stageback", { o: { l: 'h' } });
s("And you have every joke he ever wrote.", "close h -8 3 push", { h: { f: 'triste', a: ['grip', 'chest'] } });
s("G: Milo.", "close g 8 3", { g: { l: 'h', f: 'inquiet' }, h: { l: 'g' } });
s("H: I can't, Nana. There's PEOPLE.", "close h 14 3", { h: { f: 'inquiet', a: ['grip', 'grip'] } });
s("G: I know. It's terrible.", "xc g -6 2 push", { g: { f: 'triste' } });
s("G: Go anyway.", "xc g 4 2 push", { g: { f: 'content' } });
s("You stand up. Your knees make a sound.", "W:stand", { h: { sit: 0, p: [0, .55, 180], a: ['rest', 'rest'], f: 'effort', l: 'o' }, sfx: 'chair' });
s("Three hundred heads turn.", "W:audience", { v: { crowd: 1 }, h: { p: [-1.4, .3, -90], to: [-2.3, .3] }, sfx: 'gasp' });
s("There are four stairs. You count them. Twice.", "W:stairs", { h: { p: [-2.55, .15, 180], to: [-2.55, -1.3], stairs: 1, a: ['chest', 'chest'], l: null, f: 'effort' }, sfx: 'steps' });
s("H: Hi.", "two h o 0 1", { h: { p: [-1.0, -1.75, 55], h: .8, to: null, stairs: 0, l: 'o', f: 'inquiet', a: ['rest', 'rest'] }, o: { p: [.1, -1.8, -55], l: 'h', f: 'blase' } });
s("O: Hi. You came.", "close o 8 1", {});
s("H: I'm so scared.", "close h -8 2 push", { h: { f: 'triste' } });
s("O: I know. You're squeaking.", "close o -8 1", { o: { f: 'curieux' } });
s("You find the gold thread. And for the first time, you don't pull.", "xc glovehand 4 6 push", { h: { a: ['rest', 'show'], l: 'hand', f: 'effort' }, sfx: 'low' });
s("You PUSH.", "W:push", { h: { a: ['open', 'tug0'], act: 'shove', l: 'o' }, o: { f: 'choc', a: ['open', 'open'], act: 'jerk' }, fil: ['h', 'o', -1, 1], sfx: 'tugrev' });
s("His jokes go home. And your calm comes back.", "two h o 0 2 push", { o: { f: 'content', a: ['chest', 'chest'] } });
s("You feel it. Warm. Quiet. Yours.", "close h 6 2 push", { h: { f: 'content', tr: 0, l: 'hand' } });
s("Your knees stop.", "full h 10 2", { h: { f: 'blase' } });
s("And then you see his face.", "xc h -6 2", { h: { l: 'o', f: 'curieux' } });
s("O: Milo? There's... there's so many faces.", "xc o 6 1 push", { o: { f: 'inquiet', tr: 1, l: 'cam', a: ['mouth', 'chest'] } });
s("If you keep it, you'll be fine. And he'll be alone up here.", "W:push", { h: { f: 'triste' }, o: { l: 'h' } });
s("", "xc h 0 2 push", { dur: 1.3, h: { f: 'triste', l: 'o' } });
s("It takes two hands. So you open yours.", "xc glovehand 0 6 push", { h: { a: ['rest', 'openhand'], l: 'hand', f: 'content' }, fil: ['h', 'o', 0, -1], sfx: 'tug' });
s("H: Keep it.", "close h 8 2 push", { h: { f: 'content', l: 'o', a: ['rest', 'give'] } });
s("O: But it's YOURS.", "close o -8 1", { o: { f: 'triste', l: 'h' } });
s("H: I'm hardly using it.", "xc h 6 2 push", { h: { f: 'gene' } });
s("The thread goes out. And your knees start again.", "full h -12 2", { fil: null, h: { tr: 1, f: 'inquiet', a: ['chest', 'chest'] }, o: { tr: 0, f: 'content' } });
s("Ollie breathes in. He looks at three hundred faces.", "W:stageback", { h: { p: [-1.38, -1.9, 30], l: 'o' }, o: { p: [0, -1.9, 0], l: 'cam', f: 'blase', a: ['rest', 'rest'] } });
s("O: Good evening. My brother came up here to tell you he's scared.", "close o 6 0 push", { o: { f: 'blase', a: ['rest', 'open'] } });
s("O: He's my opening act.", "close o -8 0", { o: { f: 'malin' } });
s("", "W:audience", { v: { crowd: 2 }, dur: 1.3, sfx: 'laugh', j: { p: [-2.8, .4, 150], a: ['rest', 'rest'], f: 'rit', l: 'o' }, g: { f: 'rit' }, b: { f: 'rit' }, w: { f: 'rit' }, s: { f: 'rit' } });
s("O: My Nana wears a helmet to breakfast.", "close o 10 0", { v: { crowd: 1 }, o: { f: 'blase', a: ['rest', 'point'], l: 'g' } });
s("O: I asked her why. She said, have you MET the toaster?", "mid o -8 0 push", { g: { f: 'gene', l: 'o' }, o: { a: ['shrug', 'shrug'] } });
s("", "W:front", { v: { crowd: 2 }, dur: 1.4, sfx: 'laugh', g: { f: 'rit', a: ['mouth', 'grip'] } });
s("O: Okay. Last one.", "close o 8 0", { v: { crowd: 1 }, o: { f: 'content', a: ['rest', 'finger'], l: 'cam' } });
s("O: Why did the chicken cross the road?", "xc o -5 0 push", { o: { f: 'blase', a: ['rest', 'rest'] } });
s("", "xc h 6 2", { dur: 1.0, h: { f: 'curieux', l: 'o', tr: .6 } });
s("O: He didn't want to. He was terrified.", "close o 6 0 push", { o: { f: 'curieux', l: 'cam' } });
s("O: But his brother was on the other side.", "xc o 0 0 push", { o: { f: 'content', l: 'h' } });
s("", "xc h -4 2 push", { dur: 1.4, h: { f: 'triste', l: 'o', tr: 0, larme: 1 } });
s("One second. Two.", "W:audience", { v: { crowd: 1 }, g: { f: 'triste', l: 'o', a: ['mouth', 'chest'] } });
s("Then the whole room EXPLODES.", "W:audience2", { v: { crowd: 3 }, sfx: 'applause', b: { sit: 0, p: [-.86, .7, 180], f: 'ravi', a: ['clap', 'clap'], act: 'clap' }, w: { sit: 0, p: [1.72, .7, 180], f: 'ravi', a: ['clap', 'clap'], act: 'clap' }, s: { sit: 0, p: [-1.72, .7, 180], f: 'ravi', a: ['clap', 'clap'], act: 'clap' }, g: { sit: 0, p: [.86, .7, 180], f: 'ravi', a: ['up', 'up'] } });
s("J: I'm not crying. I have something in my eye. Both eyes.", "close j 8 3", { j: { f: 'triste', larme: 1, a: ['rest', 'cheek'], l: 'cam' } });
s("And you're shaking. In front of three hundred people.", "two h o 0 2 push", { h: { p: [-.6, -1.8, 35], tr: 1, f: 'rit', larme: 1, a: ['rest', 'pat'], l: 'o' }, o: { p: [.05, -1.8, -25], l: 'h', f: 'ravi', a: ['rest', 'rest'] } });
s("And you don't even hide.", "xc h 4 2 push", { h: { f: 'ravi', l: 'cam' } });

/* ---------- 14. ÉPILOGUE ---------- */
s("By Monday, everybody wants their talent back.", "W:court", { set: 'court', amb: 'city', v: {}, tag: 'MONDAY',
  cast: { h: { p: [-.6, .7, 30], a: ['rest', 'rest'], f: 'inquiet', l: 'b', g: 1 }, b: { p: [.75, .5, -50], a: ['head', 'head'], f: 'crie', l: 'h' }, w: { p: [1.7, .1, -50], a: ['rest', 'show'], f: 'triste', l: 'h' }, s: { p: [2.6, .4, -60], a: ['hip', 'rest'], f: 'inquiet', l: 'h' }, j: { p: [-1.6, .6, 50], a: ['hip', 'hip'], f: 'blase', l: 'b' } } });
s("B: We lost sixty-one to NOTHING!", "close b 6 2 push", {});
s("W: My mother has seen the painting.", "close w -8 2", { w: { l: 'cam', a: ['rest', 'mouth'] } });
s("S: My daughter's here. She's HUNGRY.", "close s 8 2", { s: { a: ['open', 'open'] } });
s("Two hands. Three trades. Three pieces come home.", "W:three", { h: { a: ['open', 'tug0'], f: 'content' }, b: { a: ['rest', 'tug0'], f: 'content' }, w: { a: ['rest', 'tug0'], f: 'content' }, s: { a: ['rest', 'tug0'], f: 'content' }, fil: ['h', ['b', 'w', 's'], -1, 1], sfx: 'tugrev' });
s("Not the fourth one. The fourth one is Ollie's.", "close h 8 2 push", { fil: null, h: { f: 'content', l: 'cam', a: ['rest', 'rest'] } });
s("So now you're calm again.", "close h -8 3", { set: 'kitchen', amb: 'kitchen', v: { pop: 0, flame: 0 },
  cast: { h: { p: [0, -.62, 0], sit: .45, a: ['table', 'cheek'], f: 'blase', l: 'cam' }, g: { p: [-1.2, -.12, 60], sit: .45, a: ['table', 'table'], f: 'inquiet', l: 'pigeon' },
    o: { p: [1.2, -.12, -60], sit: .62, a: ['table', 'write'], f: 'blase', l: 'toaster' } } });
s("Mostly.", "xc pigeon 0 2 push", { sfx: 'pigeon' });
s("", "two h g 4 4", { dur: .8, h: { f: 'choc', l: 'pigeon', act: 'jump', a: ['chest', 'chest'] }, g: { f: 'choc', act: 'jump', a: ['chest', 'chest'] } });
s("G: You gave a piece away.", "close g 8 2 push", { g: { f: 'curieux', l: 'h', a: ['table', 'table'] }, h: { l: 'g', f: 'gene', a: ['table', 'table'] } });
s("H: How do you know?", "close h -8 2", { h: { f: 'curieux' } });
s("G: You were born on a Tuesday. You screamed for nine days.", "close g -8 2 push", { g: { f: 'content', l: 'h' } });
s("G: Doctors. Lullabies. Nothing worked.", "close g 10 3", { g: { f: 'triste', a: ['table', 'open'] } });
s("G: So I put on my old glove.", "xc g -4 2 push", { g: { f: 'content', a: ['table', 'show'], l: 'hand' } });
s("The woman on the motorbike.", "xc photo -6 0 push", {});
s("She's wearing one yellow glove.", "xc photoglove 0 0 push", { sfx: 'ding' });
s("H: That was YOU?", "close h 8 2 push", { h: { f: 'choc', l: 'g' } });
s("G: I wasn't scared of anything.", "close g -10 2", { g: { l: 'photo', f: 'content', a: ['table', 'chest'] } });
s("H: And you gave me...", "close h -6 2 push", { h: { f: 'triste' } });
s("G: All four pieces.", "xc g 6 2 push", { g: { l: 'h', f: 'content' } });
s("H: Do you want them back?", "xc h 4 2 push", { h: { f: 'triste', a: ['table', 'give'] } });
s("", "two h g 0 4 push", { dur: 1.2, g: { a: ['table', 'reachover'] } });
s("G: No. Look how well you sit.", "xc g -4 2 push", { g: { f: 'ravi' } });
s("", "xc h -4 2", { dur: 1.0, h: { f: 'content', larme: 1 } });
s("H: AAAH!", "W:table", { v: { pop: 1 }, sfx: 'pop', h: { f: 'crie', a: ['head', 'head'], act: 'jump', larme: 0 }, g: { f: 'crie', a: ['head', 'head'], act: 'jump' } });
s("G: AAAH!", "close g -8 2 push", { g: { l: 'toaster' } });
s("O: Toast's done.", "close o 6 2 push", { o: { f: 'blase', l: 'cam', a: ['table', 'eat'], hold: 'toast' } });
