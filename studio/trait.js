  /* TRAIT D'ENCRE : chaque pièce porte un numéro ; le bord de chaque numéro est tracé
     à l'écran, APRÈS le flou et l'étalonnage. Épaisseur garantie, jamais effacé. */
  import * as THREE from 'three';
  import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

  let numero = 0;
  const code = (g, s, w) => new THREE.Vector4((g >> 8) / 255, (g & 255) / 255, s / 255,
    w > 0 ? Math.min(1, .15 + w * 60) : 0);
  const matNumero = v => new THREE.ShaderMaterial({
    side: THREE.DoubleSide, depthWrite: false, blending: THREE.NoBlending,
    polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: -6,
    uniforms: { id: { value: v } },
    vertexShader: 'void main(){'+ /* même calcul, dans le même ordre, que les matériaux de three : sinon les profondeurs diffèrent d'un cheveu et des points apparaissent */
    'vec4 mvPosition=vec4(position,1.);mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;}',
    fragmentShader: 'uniform vec4 id;void main(){gl_FragColor=id;}'
  });

  /* donne un trait à la pièce m. w = épaisseur : .017 tête, .013 corps, .009 mains et petits
     vêtements, .006 petits objets, 0 = aucun trait propre */
  export function trait(m, w = .013, g = ++numero, s = 0) {
    const k = new THREE.Mesh(m.geometry, matNumero(code(g, s, w)));
    k.layers.set(2); k.userData.id = [g, s, w]; m.userData.encre = k; m.add(k); return m;
  }
  /* réunit des pièces en un seul volume : aucun trait aux jonctions lisses (bras + avant-bras),
     un trait dès que deux sous-pièces se chevauchent (doigt devant la paume) */
  export function fusion(liste, sous) {
    const g = ++numero;
    liste.forEach((m, i) => {
      const k = m.userData.encre; if (!k) return;
      k.userData.id = [g, sous ? sous[i] : i, k.userData.id[2]];
      k.material.uniforms.id.value = code(...k.userData.id);
    });
  }
  /* motif, couture, bouton, étiquette : partage le numéro de la pièce qui le porte,
     sinon le trait devient pointillé autour de lui */
  export function motif(m, support) {
    const d = support?.userData?.encre?.userData.id;
    return d ? trait(m, d[2], d[0], d[1]) : trait(m, 0);
  }

  const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const TETE = `varying vec2 u;uniform sampler2D dT,iT;uniform vec2 px,nf;
  float zz(vec2 c){float d=texture2D(dT,c).x*2.-1.;
    return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x));}
  bool on(vec4 a){return a.r+a.g>0.;}
  `;
  const plein = (uniforms, fragmentShader) => new FullScreenQuad(new THREE.ShaderMaterial({
    uniforms, vertexShader: VS, fragmentShader, depthTest: false, depthWrite: false }));

  /* flou de profondeur du DÉCOR seulement : les personnages restent nets
     et leurs couleurs ne bavent pas sur le fond */
  export class FlouDecor extends Pass {
    constructor(scene, camera, w, h, depth) {
      super(); this.scene = scene; this.camera = camera; this.cc = new THREE.Color();
      this.id = new THREE.WebGLRenderTarget(w, h, { minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter, depthTexture: depth });
    this.uniforms = { cT: { value: null }, dT: { value: depth }, iT: { value: this.id.texture },
      px: { value: new THREE.Vector2(1 / w, 1 / h) }, nf: { value: new THREE.Vector2() },
      focus: { value: 2 }, aperture: { value: .0032 }, maxblur: { value: .0065 } };
    this.q = plein(this.uniforms, TETE + `
uniform sampler2D cT;uniform float focus,aperture,maxblur;
float coc(float z){return min(abs(focus-z)*aperture,maxblur);}
void main(){
  vec4 c=texture2D(cT,u);float z=zz(u),r=coc(z);
  if(on(texture2D(iT,u))||r<px.x*.6){gl_FragColor=c;return;}
  vec3 s=min(c.rgb,vec3(1.3));float w=1.;
  for(int i=0;i<64;i++){
    float f=sqrt((float(i)+.5)/64.),a=float(i)*2.39996;
    vec2 q=u+vec2(cos(a),sin(a)*px.y/px.x)*r*f;
    if(on(texture2D(iT,q)))continue;
    float zq=zz(q),g=zq>z-.15?1.:smoothstep(.5,1.,coc(zq)/(r*f+1e-6));
    s+=min(texture2D(cT,q).rgb,vec3(1.3))*g;w+=g;}
  gl_FragColor=vec4(s/w,c.a);}`);
  }
  render(R, write, read) {
    const X = this.scene, cam = this.camera, bg = X.background, ac = R.autoClear;
    const ca = R.getClearAlpha(); R.getClearColor(this.cc);
    X.background = null; R.autoClear = false; cam.layers.set(2);
    R.setRenderTarget(this.id); R.setClearColor(0, 0); R.clear(true, false, false);
    R.render(X, cam);
    cam.layers.set(0); X.background = bg; R.autoClear = ac; R.setClearColor(this.cc, ca);
    this.uniforms.nf.value.set(cam.near, cam.far); this.uniforms.cT.value = read.texture;
    R.setRenderTarget(this.renderToScreen ? null : write); this.q.render(R);
  }
}

export class PasseEncre extends Pass {
  constructor(camera, w, h, depth, ids, couleur = 0x2a1066) {
    super(); this.camera = camera; this.h = h;
    const px = { value: new THREE.Vector2(1 / w, 1 / h) };
    const o = { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter, depthBuffer: false };
    this.a = new THREE.WebGLRenderTarget(w, h, o); this.b = new THREE.WebGLRenderTarget(w, h, o);
    /* 1. où passent les traits, qui en est propriétaire, quelle épaisseur */
    this.s = plein({ dT: { value: depth }, iT: { value: ids }, px,
      nf: { value: new THREE.Vector2() }, f: { value: 1 }, S: { value: h / 1080 } }, TETE + `
uniform float f,S;
/* un pixel isolé (trou de profondeur) prend le numéro qui l'entoure des quatre côtés : sinon un point clignote */
bool mm(vec4 a,vec4 b){return distance(a.rgb,b.rgb)<.001;}
vec4 I(vec2 c){vec4 a=texture2D(iT,c);
  for(float k=1.;k<2.5;k+=1.){vec2 x=vec2(px.x*k,0.),y=vec2(0.,px.y*k);
    vec4 l=texture2D(iT,c-x);if(!on(l)||mm(l,a))continue;
    if(mm(l,texture2D(iT,c+x))&&mm(l,texture2D(iT,c-y))&&mm(l,texture2D(iT,c+y)))return l;}
  return a;}
/* profondeur sans les pics d'un ou deux pixels de large que laissent les triangles vus par la tranche : médiane de 5 */
float med(float a,float b,float c,float d,float e){float x=max(min(a,b),min(c,d)),y=min(max(a,b),max(c,d));return max(min(x,y),min(max(x,y),e));}
float Z(vec2 c){float z=zz(c);vec2 e=vec2(px.x,0.);
  float m=med(z,zz(c-e),zz(c+e),zz(c-2.*e),zz(c+2.*e));if(abs(z-m)>.008)return m;
  e=vec2(0.,px.y);m=med(z,zz(c-e),zz(c+e),zz(c-2.*e),zz(c+2.*e));return abs(z-m)>.008?m:z;}
void main(){
  vec4 a=I(u);float za=zz(u);vec2 of=vec2(0.);float r=0.;
  for(int i=0;i<4;i++){
    vec2 d=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.);
    vec2 q=u+d*px;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;
    vec4 b=I(q);bool A=on(a),B=on(b);if(!A&&!B)continue;
    float zb=zz(q),dz=abs(za-zb),w=0.,zo=min(za,zb);
    if(A!=B){
      float zc=A?za:zb,zn=A?zb:za;zo=zc;w=(A?a.a:b.a)*smoothstep(0.,.02,zn+.05-zc); /* le trait naît et meurt en douceur au contact d'un meuble */
    }else if(distance(a.rg,b.rg)>.001){
      w=Z(u)<=Z(q)?a.a:b.a;if(min(a.a,b.a)<=0.&&dz<.03)w=0.;
    }else{
      float ya=Z(u),yb=Z(q),dy=abs(ya-yb),dd=min(abs(yb+Z(u-d*px)-2.*ya),dy*1.6);w=za<=zb?a.a:b.a;
      if(abs(a.b-b.b)>.001){if(min(a.b,b.b)<=0.&&dd<.012)w=0.;else w*=.8;}
      else w*=dd>.035*sqrt(zo)+.01?.85:0.;
    }
    if(w>0.){float t=clamp(.0138*f/zo,3.5*S,13.*S)*w*.5;of+=d*.5;r=max(r,t);}
  }
  gl_FragColor=vec4(of,r,1.);}`);
    /* 2. propagation du bord le plus proche (pas 8, 4, 2, 1) */
    this.j = plein({ t: { value: null }, px, st: { value: 1 } }, `
varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float st;
void main(){
  vec3 k=vec3(0.);float m=1e3;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 d=vec2(float(i),float(j))*st;vec3 s=texture2D(t,u+d*px).xyz;
    if(s.z<=0.)continue;vec2 o=s.xy+d;float l=length(o)-s.z;
    if(l<m){m=l;k=vec3(o,s.z);}}
  gl_FragColor=vec4(k,1.);}`);
    /* 3. dépôt de l'encre, bord lissé */
    const c = [couleur >> 16 & 255, couleur >> 8 & 255, couleur & 255].map(v => v / 255);
    this.e = plein({ t: { value: null }, cT: { value: null }, px,
      c: { value: new THREE.Vector3(...c) } }, `
varying vec2 u;uniform sampler2D t,cT;uniform vec3 c;uniform vec2 px;
void main(){
      vec4 q=texture2D(cT,u);float d=0.,n=0.;
      for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
        vec2 o=vec2(float(i),float(j));vec3 s=texture2D(t,u+o*px).xyz;
        float g=exp(-dot(o,o)*.22);d+=g*(s.z>0.?min(length(s.xy)-s.z,6.):6.);n+=g;}
      float k=1.-smoothstep(-.7,.7,d/n);gl_FragColor=vec4(mix(q.rgb,c,k),q.a);}`);
      }
      render(R, write, read) {
        const S = this.s.material.uniforms, J = this.j.material.uniforms, E = this.e.material.uniforms;
        const cam = this.camera; S.nf.value.set(cam.near, cam.far);
        S.f.value = cam.projectionMatrix.elements[5] * this.h / 2;
        R.setRenderTarget(this.a); this.s.render(R); let x = this.a, y = this.b;
        for (const pas of [8, 4, 2, 1]) {
          J.t.value = x.texture; J.st.value = pas; R.setRenderTarget(y); this.j.render(R);
          [x, y] = [y, x];
        }
        E.t.value = x.texture; E.cT.value = read.texture;
        R.setRenderTarget(this.renderToScreen ? null : write); this.e.render(R);
      }
  }
