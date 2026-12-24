// Personnages en papier découpé : une pose -> un SVG (viewBox 600x1000, pieds à y=960)
const rad = d => d * Math.PI / 180;
export const batColor = p => p <= 0 ? '#77777d' : p < 15 ? '#ff3b30' : p < 55 ? '#ffa126' : '#4be36b';

export const CAST = {
  milo: { skin:'#c98a5b', skin2:'#b47546', hair:'#3a2320', top:'#f3e6cd', body:'#1f8f93', body2:'#17767b', leg:'#1f8f93', shoe:'#5a3527', scarf:'#d9423f', hairStyle:'curly', bib:true },
  girl: { skin:'#e9b48c', skin2:'#d99b70', hair:'#7b3b24', top:'#c86fc9', body:'#c86fc9', body2:'#a953ad', leg:'#f3e6cd', shoe:'#6d2f73', hairStyle:'buns', skirt:true },
  volt: { skin:'#e8bfa3', skin2:'#d2a283', hair:'#d9d6d0', top:'#4a3b78', body:'#4a3b78', body2:'#392c61', leg:'#392c61', shoe:'#1d1830', hairStyle:'old', tie:'#e0b13c' },
};
const V = (skin, skin2, hair, top, body2, leg, hairStyle, o = {}) => ({ skin, skin2, hair, top, body: top, body2, leg, shoe: '#22202e', hairStyle, ...o });
Object.assign(CAST, {
  a: V('#8a5a3c','#74482e','#1f1a1e','#d18b3c','#a8692a','#4a4468','short'),
  b: V('#f0c6a4','#dba67f','#b5532f','#5a86b5','#456a92','#33415f','bob'),
  c: V('#d5a076','#bd865c','#4d6b4f','#7a9a63','#38503a','#4d3b33','cap'),
  d: V('#6f4630','#5c3825','#17131a','#c2536a','#97394f','#e9d9ba','buns',{skirt:true}),
  e: V('#e9b893','#d39d77','#e0b45a','#8d6bb0','#6c4d8e','#3b3558','short'),
  f: V('#b97c52','#a26841','#2a1c1c','#3f9c98','#2b7a77','#e9d9ba','bob',{skirt:true}),
  bride: V('#c98a5b','#b47546','#fff7ea','#fff7ea','#e6d9c6','#f3e6cd','bob',{skirt:true}),
  groom: V('#f0c6a4','#dba67f','#4a2c22','#2f3350','#22253c','#22253c','short'),
  baby: V('#edbd98','#d9a27b','#6b4030','#f3e6cd','#d9c49d','#f3e6cd','tuft',{skirt:true}),
});
const POSE = { la:[14,8], ra:[-14,-8], ll:[5,0], rl:[-5,0], lean:0, head:0, eyes:'open', look:[0,0], mouth:'flat', brow:0, pct:100, feet:0, turn:0, leg:1, back:false };

export function perso(spec, pose = {}, emit = false, res = 1) {
  const s = typeof spec === 'string' ? CAST[spec] : spec, p = { ...POSE, ...pose };
  const c = k => emit ? '#000' : k;
  const G = (inner, tr = '') => `<g ${emit ? '' : 'filter="url(#lay)"'} ${tr}>${inner}</g>`;
  const limb = (x, y, [a, b], l1, l2, w, col, end) => {
    const x1 = x + Math.sin(rad(a)) * l1, y1 = y + Math.cos(rad(a)) * l1;
    const x2 = x1 + Math.sin(rad(b)) * l2, y2 = y1 + Math.cos(rad(b)) * l2;
    return G(`${end(x2, y2, b)}<path d="M${x} ${y}L${x1} ${y1}L${x2} ${y2}" stroke="${c(col)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`);
  };
  const hand = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${-a})"><path d="M-19 0Q-24 44 0 46Q24 44 19 0Z" fill="${c(s.skin)}"/><path d="M14 8Q34 16 26 32" stroke="${c(s.skin)}" stroke-width="13" stroke-linecap="round" fill="none"/></g>`;
  const shoe = dir => (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${-a})"><path d="M${-24 * dir} -6V34H${52 * dir}Q${50 * dir} 6 ${20 * dir} -6Z" fill="${c(s.shoe)}"/></g>`;
  const bc = batColor(p.pct), lv = Math.max(p.pct > 0 ? 9 : 0, 84 * p.pct / 100);
  const glow = p.pct > 0;
  const label = p.pct > 0 && p.pct < 1 ? (p.pct < .3 ? '0' : '½') : Math.round(p.pct);
  const battery = `<g transform="translate(300 492)">
    <rect x="-17" y="-66" width="34" height="16" rx="5" fill="${glow ? bc : c('#77777d')}"/>
    <rect x="-46" y="-53" width="92" height="106" rx="16" fill="${emit ? (glow ? bc : '#000') : (glow ? bc : '#77777d')}"/>
    <rect x="-37" y="-44" width="74" height="88" rx="9" fill="${c('#17131f')}"/>
    <rect x="-35" y="${42 - lv}" width="70" height="${lv}" rx="6" fill="${glow ? bc : 'none'}"/>
    <text y="18" font-family="Liberation Sans,Arial" font-weight="900" font-size="${label >= 100 ? 40 : 52}" text-anchor="middle" fill="${glow ? '#fff' : c('#8d8d94')}" stroke="${c('#17131f')}" stroke-width="7" paint-order="stroke">${label}</text></g>`;
  const torso = s.skirt
    ? `<path d="M232 392Q300 366 368 392L420 690Q300 726 180 690Z" fill="${c(s.body)}"/><path d="M180 690Q300 726 420 690L415 660Q300 694 185 660Z" fill="${c(s.body2)}"/><path d="M250 384Q300 420 350 384L340 372H260Z" fill="${c('#f3e6cd')}"/>`
    : `<path d="M208 404Q300 362 392 404L384 660Q300 684 216 660Z" fill="${c(s.top)}"/>` +
      (s.bib ? `<path d="M236 432H364L386 560V662Q300 686 214 662V560Z" fill="${c(s.body)}"/><path d="M246 436L232 388M354 436L368 388" stroke="${c(s.body)}" stroke-width="22"/><path d="M214 634Q300 658 386 634V662Q300 686 214 662Z" fill="${c(s.body2)}"/>`
        : `<path d="M262 384L300 470L338 384Z" fill="${c('#f3e6cd')}"/><path d="M262 384L236 440L300 520ZM338 384L364 440L300 520Z" fill="${c(s.body2)}"/>`);
  const neck = `<rect x="274" y="330" width="52" height="70" rx="18" fill="${c(s.skin2)}"/>`;
  const extra = s.scarf ? `<path d="M238 384Q300 440 362 384L352 366Q300 392 248 366Z" fill="${c(s.scarf)}"/><path d="M344 392L386 438L352 446L330 404Z" fill="${c(s.scarf)}"/>`
    : s.tie ? `<path d="M300 398L258 378V420ZM300 398L342 378V420Z" fill="${c(s.tie)}"/>` : '';
  // Tête
  const [lx, ly] = p.look;
  const eye = x => p.eyes === 'closed'
    ? `<path d="M${x - 22} 246Q${x} 264 ${x + 22} 246" stroke="${c('#2a1a1d')}" stroke-width="8" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="${x}" cy="244" rx="${p.eyes === 'wide' ? 26 : 22}" ry="${p.eyes === 'wide' ? 32 : 25}" fill="${c('#fffaf0')}"/><circle cx="${x + lx}" cy="${246 + ly}" r="${p.eyes === 'wide' ? 10 : 13}" fill="${c('#2a1a1d')}"/><circle cx="${x + lx + 4}" cy="${241 + ly}" r="4" fill="${c('#fff')}"/>` +
      (p.eyes === 'half' ? `<path d="M${x - 26} 246V212H${x + 26}V246Z" fill="${c(s.skin2)}"/>` : '');
  const brow = (x, d) => `<path d="M${x - 24} ${202 + d * p.brow}L${x + 24} ${202 - d * p.brow}" stroke="${c(s.hairStyle === 'old' ? '#c5c1b9' : s.hair)}" stroke-width="13" stroke-linecap="round"/>`;
  const M = { flat:'M276 322H324', smile:'M262 312Q300 350 338 312', worry:'M270 330Q300 306 330 330', smug:'M272 322Q306 336 332 310' }[p.mouth];
  const mouth = p.mouth === 'open' ? `<ellipse cx="300" cy="324" rx="20" ry="24" fill="${c('#5a1f27')}"/>` : p.mouth === 'laugh'
    ? `<path d="M256 306H344Q336 356 300 356Q264 356 256 306Z" fill="${c('#5a1f27')}"/><path d="M262 306H338L334 320H266Z" fill="${c('#fffaf0')}"/>`
    : `<path d="${M}" stroke="${c('#5a2a2a')}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  const curls = pts => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const back = { curly: `<g fill="${c(s.hair)}">${curls([[196,190,44],[404,190,44],[190,236,32],[410,236,32]])}</g>`,
    buns: `<g fill="${c(s.hair)}"><circle cx="190" cy="132" r="56"/><circle cx="410" cy="132" r="56"/><path d="M184 250Q176 116 300 112Q424 116 416 250L400 316H200Z"/></g>`, old: '' }[s.hairStyle] || '';
  const front = { curly: `<g fill="${c(s.hair)}">${curls([[216,156,46],[262,126,50],[318,118,52],[370,142,48],[396,176,32],[288,160,34],[340,164,30]])}</g>`,
    buns: `<path d="M194 214Q196 122 300 120Q404 122 406 214Q360 196 330 152Q290 204 194 214Z" fill="${c(s.hair)}"/>`,
    old: `<g fill="${c(s.hair)}">${curls([[190,232,30],[184,268,24],[410,232,30],[416,268,24]])}<path d="M300 296Q250 270 222 312Q206 330 190 322Q212 360 262 344Q288 336 300 318Q312 336 338 344Q388 360 410 322Q394 330 378 312Q350 270 300 296Z"/></g>`,
    cap: `<path d="M196 196Q206 104 300 104Q394 104 404 196Z" fill="${c(s.hair)}"/><path d="M190 190H440Q430 214 400 212H196Z" fill="${c(s.body2)}"/>`,
    tuft: `<path d="M262 132Q290 60 318 84Q296 92 304 108Q340 84 340 134Q300 116 262 132Z" fill="${c(s.hair)}"/>`,
    bob: `<path d="M186 330Q170 112 300 110Q430 112 414 330L384 324Q392 210 352 176Q290 210 224 196Q210 240 216 324Z" fill="${c(s.hair)}"/>`,
    short: `<path d="M194 216Q184 112 300 110Q416 112 406 216Q390 170 350 160Q280 176 222 160Q200 180 194 216Z" fill="${c(s.hair)}"/>` }[s.hairStyle] || '';
  const face = `<circle cx="196" cy="256" r="24" fill="${c(s.skin2)}"/><circle cx="404" cy="256" r="24" fill="${c(s.skin2)}"/>
    <path d="M200 210Q204 124 300 124Q396 124 400 210L394 296Q380 368 300 372Q220 368 206 296Z" fill="${c(s.skin)}"/>
    <g transform="translate(${p.turn} 0)"><g fill="${c('#e2574c')}" opacity=".28"><circle cx="230" cy="298" r="22"/><circle cx="370" cy="298" r="22"/></g>
    ${eye(256)}${eye(344)}${brow(256, -1)}${brow(344, 1)}<path d="M300 254L318 292H290Z" fill="${c(s.skin2)}"/>${s.hairStyle === 'old' ? '' : mouth}</g>`;
  const head = `<g transform="rotate(${p.head} 300 370)">${back ? G(back) : ''}${p.back ? G(`<path d="M196 214Q200 116 300 116Q400 116 404 214L398 300Q384 356 300 360Q216 356 202 300Z" fill="${c(s.hair)}"/>`) : G(face) + (front ? G(front) : '')}</g>`;
  const legY = s.skirt ? 670 : 640, L = (952 - 34 - legY) / 2 * p.leg;
  const legs = limb(334, legY, p.ll, L, L, s.skirt ? 40 : 62, s.leg, shoe(p.feet || 1)) + limb(266, legY, p.rl, L, L, s.skirt ? 40 : 62, s.leg, shoe(p.feet || -1));
  const armL = limb(380, 424, p.la, 100, 88, 46, s.top, hand), armR = limb(220, 424, p.ra, 100, 88, 46, s.top, hand);
  const top = `<g transform="rotate(${p.lean} 300 650)">${p.armsFront ? '' : armL + armR}${G(neck)}${G(torso)}${p.back ? '' : G(extra) + G(battery)}${p.armsFront ? armL + armR : ''}${head}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${900 * res}" height="${1200 * res}" viewBox="-75 0 750 1000"><defs>
    <filter id="lay" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="3" dy="6" stdDeviation="4" flood-color="#1a0f24" flood-opacity=".5"/></filter>
    <filter id="cut" x="-5%" y="-5%" width="110%" height="110%"><feMorphology in="SourceAlpha" operator="erode" radius="1.5" result="e"/><feComponentTransfer in="e" result="h"><feFuncA type="linear" slope="30" intercept="-22"/></feComponentTransfer><feMorphology in="h" operator="dilate" radius="9" result="d"/><feFlood flood-color="${emit ? '#000' : '#f6ead4'}"/><feComposite in2="d" operator="in" result="b"/>
      <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" result="n"/><feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 0 0 0 -.15" result="g"/><feMerge result="m"><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge><feComposite in="g" in2="m" operator="in" result="gg"/><feMerge><feMergeNode in="m"/>${emit ? '' : '<feMergeNode in="gg"/>'}</feMerge></filter></defs>
    <g filter="url(#cut)">${legs}${top}</g></svg>`;
}

// Position (repère du personnage, en mètres) du bout d'une main
export function handAt(pose, side, h) { const [a, b] = pose[side], X = (side === 'la' ? 380 : 220) + Math.sin(rad(a)) * 100 + Math.sin(rad(b)) * 118, Y = 424 + Math.cos(rad(a)) * 100 + Math.cos(rad(b)) * 118; return [(X - 300) * h / 1000, (960 - Y) * h / 1000]; }
