// engine.js — rendu : matières procédurales en relief, flou de mouvement (sous-images), GTAO, halo, tonemapping Khronos Neutral, étalonnage.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";

export const WID = 1080, HEI = 1920;   // format vertical 9:16
export const canvas = document.getElementById("gl");
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, stencil: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1); renderer.setSize(WID, HEI, false);
renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
export const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
export const camera = new THREE.PerspectiveCamera(45, WID / HEI, 0.1, 900);

// ---------- matières ----------
const NOISE = `
float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float nn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return nn(p)*.5+nn(p*2.03)*.25+nn(p*4.01)*.125+nn(p*8.05)*.0625;}
varying vec3 vLP; varying vec3 vLN;
vec2 duv(){vec3 a=abs(vLN);return a.y>max(a.x,a.z)?vLP.xz:(a.x>a.z?vLP.zy:vLP.xy);}
`;
// chaque matière renvoie vec3(hauteur en unités, multiplicateur de couleur, rugosité ajoutée)
const SURF = {
  plastic: `float a=fb(vLP*1.7),b=fb(vLP*11.);return vec3(b*.012,.93+.14*a,.22*(b-.45));`,
  skin: `float a=fb(vLP*2.3),b=nn(vLP*26.);return vec3(b*.0014,.965+.07*a,.12*(b-.5));`,
  fabric: `vec2 u=duv();float w=1.-smoothstep(.25,.8,length(fwidth(u*64.)));float k=(sin(u.x*200.)*sin(u.y*200.)*.5+.5)*w;float f=fb(vLP*1.9);return vec3(k*.004+f*.07,.9+.14*f+.06*k,.12);`,
  wool: `vec2 u=duv();float w=1.-smoothstep(.25,.9,length(fwidth(u*22.)));vec2 q=vec2(u.x*22.,u.y*22.+abs(fract(u.x*11.)-.5)*1.2);float k=(sin(q.y*6.283)*.5+.5)*w;return vec3(k*.009+fb(vLP*2.)*.05,.88+.1*k+.08*fb(vLP*3.),.15);`,
  planks: `vec2 u=duv();float id=floor(u.y/.82);float x=u.x+hh(vec3(id,3.,1.))*9.;float jid=floor(x/5.);float g=fb(vec3(x*.55,u.y*13.,id));float e=smoothstep(0.,.05,abs(fract(u.y/.82)-.5)*-1.+.5)*smoothstep(0.,.012,.5-abs(fract(x/5.)-.5));return vec3(g*.03+e*.05,(.74+.42*g)*(.82+.3*hh(vec3(id,jid,7.)))*mix(.35,1.,e),.25*(g-.5));`,
  siding: `float y=fract(vLP.y/.52);float g=fb(vec3(duv()*vec2(2.5,16.),floor(vLP.y/.52)));float w=smoothstep(.62,.7,fb(vLP*1.3+4.));return vec3((1.-y)*.07+g*.01,(.9+.14*g)*mix(.62,1.,smoothstep(0.,.1,y))*(1.-.1*w),.1*g);`,
  brick: `vec2 u=duv()/vec2(.95,.36);u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u);float m=smoothstep(0.,.05,f.x)*smoothstep(0.,.12,f.y)*smoothstep(0.,.05,1.-f.x)*smoothstep(0.,.12,1.-f.y);float n=fb(vLP*7.);return vec3(m*.05+n*.03,mix(1.45,.72+.4*hh(vec3(floor(u),2.))+.2*n,m),.1);`,
  asphalt: `float n=nn(vLP*19.),f=fb(vLP*.7),c=smoothstep(.0,.009,abs(fb(vLP*.3+9.)-.47));return vec3(n*.022+c*.03,(.8+.28*f+.18*n)*mix(.55,1.,c),-.18*smoothstep(.5,.65,f));`,
  slabs: `vec2 u=duv()/2.5;vec2 f=abs(fract(u)-.5);float j=smoothstep(.5,.484,max(f.x,f.y));float n=fb(vLP*5.),s=hh(vec3(floor(u),5.));return vec3(j*.06+n*.025,(.8+.14*s+.2*n)*mix(.42,1.,j),.1*n);`,
  roof: `vec2 u=vec2(vLP.z/.8,vLP.y/.42);u.x+=.5*mod(floor(u.y),2.);vec2 f=fract(u);float r=1.-smoothstep(.42,.5,length(vec2(f.x-.5,max(0.,.5-f.y))));float s=hh(vec3(floor(u),3.));return vec3((1.-f.y)*.1*r,(.66+.42*s+.2*fb(vLP*4.))*mix(.4,1.,smoothstep(.0,.16,f.y)),.1);`,
  plaster: `float n=fb(vLP*6.),f=fb(vLP*.5);return vec3(n*.02,.93+.1*f+.05*n,.05);`,
  ground: `float f=fb(vLP*.18),n=fb(vLP*3.);return vec3(n*.12,.62+.5*f+.35*n,.1);`,
  stone: `float n=fb(vLP*3.),c=smoothstep(0.,.05,abs(fb(vLP*.9+3.)-.46));return vec3(n*.09+c*.04,(.72+.45*n)*mix(.6,1.,c),.1);`,
  metal: `float n=fb(vLP*5.),c=smoothstep(.66,.72,fb(vLP*3.1+2.));return vec3(n*.008-c*.01,(.9+.18*n)*(1.-.35*c),.35*c+.15*(n-.5));`,
  wood: `float g=fb(vec3(vLP.x*1.3,vLP.y*8.,vLP.z*1.3)),k=fb(vLP*.8);return vec3(g*.008,.74+.36*g+.16*k,.15*(g-.5));`,
  hair: `float g=fb(vec3(vLP.x*9.,vLP.y*9.,vLP.z*9.));return vec3(g*.05,.7+.6*g,.1);`,
  bark: `float g=fb(vec3(vLP.x*7.,vLP.y*1.3,vLP.z*7.));return vec3(g*.14,.55+.75*g,.1);`,
};
export function patch(m, kind = "plastic", space = "world", scale = 1) {
  if (!m || m.userData.patched || !m.isMeshStandardMaterial) return m;
  m.userData.patched = kind; const world = space === "world";
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vLP; varying vec3 vLN;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>\nvec4 q_=vec4(transformed,1.);vec3 n_=normal;\n#ifdef USE_INSTANCING\nq_=instanceMatrix*q_;n_=mat3(instanceMatrix)*n_;\n#endif\n` + (world ? "vLP=(modelMatrix*q_).xyz;vLN=normalize(mat3(modelMatrix)*n_);" : `vLP=q_.xyz*${scale.toFixed(2)};vLN=n_;`));
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + NOISE + `vec3 surf(){${SURF[kind]}}\n`)
      .replace("#include <map_fragment>", "#include <map_fragment>\nvec3 sf_=surf();diffuseColor.rgb*=sf_.y;")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+sf_.z,.12,1.);")
      .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n{vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);float hx=dFdx(sf_.x),hy=dFdy(sf_.x);vec3 r1=cross(py,normal),r2=cross(normal,px);float dt=dot(px,r1);vec3 gd=sign(dt)*(hx*r1+hy*r2);normal=normalize(abs(dt)*normal-gd);}");
  };
  m.customProgramCacheKey = () => kind + space + scale; m.needsUpdate = true; return m;
}
export function patchAll(root, kind = "plastic", space = "world", scale = 1) { root.traverse((o) => { if (o.isMesh) for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (!m.transparent) patch(m, m.userData.k || kind, space, scale); }); }

// ---------- chaîne d'image ----------
const opt = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(WID, HEI, { ...opt, stencilBuffer: true }));
composer.renderToScreen = false; composer.addPass(new RenderPass(scene, camera));
const gtao = new GTAOPass(scene, camera, WID, HEI); gtao.blendIntensity = 0.85;
gtao.updateGtaoMaterial({ radius: 1.0, distanceExponent: 1.4, thickness: 1.6, scale: 1.15, samples: 8 });
gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 5, rings: 2, samples: 8 });
composer.addPass(gtao);
const acc = new THREE.WebGLRenderTarget(WID, HEI, opt), b1 = new THREE.WebGLRenderTarget(WID / 4, HEI / 4, opt), b2 = b1.clone(), b3 = new THREE.WebGLRenderTarget(WID / 12, HEI / 12, opt), b4 = b3.clone();
const VS = "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";
const fsq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), fsS = new THREE.Scene(), fsC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); fsq.frustumCulled = false; fsS.add(fsq);
const mk = (fs, u, o = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: "varying vec2 v;" + fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, ...o });
const mAdd = mk("uniform sampler2D t;uniform float k;void main(){gl_FragColor=vec4(min(texture2D(t,v).rgb,vec3(24.))*k,1.);}", { t: { value: null }, k: { value: 1 } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, transparent: true });
const mBr = mk("uniform sampler2D t;void main(){vec3 c=texture2D(t,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,2.2,l),1.);}", { t: { value: null } });
const mBl = mk("uniform sampler2D t;uniform vec2 d;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/18.);c+=texture2D(t,v+d*float(i)).rgb*g;w+=g;}gl_FragColor=vec4(c/w,1.);}", { t: { value: null }, d: { value: new THREE.Vector2() } });
export const grade = { expo: { value: 1 }, sat: { value: 1.16 }, con: { value: 1.06 }, tint: { value: new THREE.Color(1, 1, 1) }, vig: { value: 0.28 }, fade: { value: 0 }, bloom: { value: 0.5 } };
const mOut = mk(`uniform sampler2D t,a,b;uniform float expo,sat,con,vig,fade,bloom;uniform vec3 tint;
vec3 neu(vec3 c){float s=.8-.04,d=.15;float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<s)return c;float q=1.-s;float n=1.-q*q/(p+q-s);c*=n/p;float g=1.-1./(d*(p-n)+1.);return mix(c,vec3(n),g);}
void main(){vec3 c=texture2D(t,v).rgb+bloom*(texture2D(a,v).rgb*.55+texture2D(b,v).rgb*.6);c=neu(c*expo*tint);float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,sat),0.);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),(con-1.)*3.);vec2 q=(v-.5)*vec2(.9,1.);c*=1.-vig*smoothstep(.25,.75,length(q));c*=1.-fade;gl_FragColor=vec4(c,1.);}`, { t: { value: acc.texture }, a: { value: b1.texture }, b: { value: b3.texture }, ...grade });
function draw(m, rt, clear = true) { fsq.material = m; renderer.setRenderTarget(rt); const ac = renderer.autoClear; renderer.autoClear = clear; renderer.render(fsS, fsC); renderer.autoClear = ac; }
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
// pose(t) place toute la scène ; N sous-images réparties sur l'obturateur
export function shoot(pose, t, N = 4, lo = 0, hi = 1e9, shutter = 0.5 / 30) {
  renderer.setRenderTarget(acc); renderer.setClearColor(0x000000, 1); renderer.clear(true, true, true);
  for (let i = 0; i < N; i++) {
    const tt = Math.min(hi, Math.max(lo, t + (N > 1 ? (i / (N - 1) - 0.5) * shutter : 0))); pose(tt);
    camera.setViewOffset(WID, HEI, halton(i + 1, 2) - 0.5, halton(i + 1, 3) - 0.5, WID, HEI); camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = i === 0; composer.render();
    mAdd.uniforms.t.value = composer.readBuffer.texture; mAdd.uniforms.k.value = 1 / N; draw(mAdd, acc, false);
  }
  camera.clearViewOffset();
  mBr.uniforms.t.value = acc.texture; draw(mBr, b1);
  const blur = (s, d, x, y) => { mBl.uniforms.t.value = s.texture; mBl.uniforms.d.value.set(x, y); draw(mBl, d); };
  blur(b1, b2, 4 / WID, 0); blur(b2, b1, 0, 4 / HEI); blur(b1, b4, 13 / WID, 0); blur(b4, b3, 0, 13 / HEI);
  draw(mOut, null);
}
