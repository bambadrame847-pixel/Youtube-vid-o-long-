// The look of the film. Change ALL of it: these are placeholders, not a house style.
export const BADGE = { icon: 'coin', max: 20, colors: ['#ff4d3d', '#e8842a', '#d99a1c'] };   // battery | heart | coin | drop | none. colours: low, middle, high
export const CAPTION = { y: 1420, active: '#9ff0e0' };
export const WORLD = {
  duskSky: [[0, '#0f3b57'], [.4, '#2f7f8f'], [.62, '#f0b67a'], [.75, '#f7d9a0']], nightSky: [[0, '#071a26'], [.45, '#0f3346'], [.75, '#1f5566']], fog: '#2f6573',   // [stop 0..1 from the top, colour]
  road: ['#4d4338', '#b59a78'], sidewalk: '#a8a08c', hills: ['#2c5a5a', '#4f8a7c'], clouds: ['#f3e6cd', '#24505e'], skyLight: ['#fff1d6', '#5a8fb8'], sunLight: ['#ffd9a0', '#7fc4e8'], floor: ['#a9764c', '#6e4a2e'],   // pairs for sky/clouds/light: [dusk, night]
  walls: ['#d8b58a', '#8fb3a5', '#c98f7a', '#a9bf8a', '#d6c9a8', '#7fa0ad'], roofs: ['#2f5d62', '#a34f3a', '#5e6b3d', '#7a3e48'], awnings: ['#e0633f', '#f0b84a', '#3d8a86'],
  flags: ['#e0633f', '#f0b84a', '#3d8a86', '#f3e6cd'], bunting: false, wallpaper: ['#4f7f78', '#5a8d85', '#7fb0a4'],
};
