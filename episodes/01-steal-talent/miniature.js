/* Scène posée exprès pour la miniature 3 : le héros calme lève le gant, Nana bondit, le petit frère mange. Rien de tel n'existe dans la vidéo. */
const h = { p: [-.3, -.42, 8], sit: 0, a: ['open', 'show'], f: 'malin', l: 'cam', g: 1 }, g = { p: [.92, -.5, -30], sit: 0, a: ['up', 'reach'], f: 'crie', l: 'h', act: 'jump' }, o = { p: [-1.2, -.3, 40], sit: .62, a: ['table', 'eat'], hold: 'toast', f: 'blase', l: 'cam' };
const plan = cast => ({ txt: '', cam: 'W:mini', set: 'kitchen', v: { flame: 1 }, cast });
export const PLANS = [plan({ h, g, o }), plan({ h }), plan({}), plan({ g, o })];
