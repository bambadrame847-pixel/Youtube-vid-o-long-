 /* CHAÎNE D'IMAGE : scène lissée -> ombres de contact -> flou du décor -> couleurs -> encre */
 import * as THREE from 'three';
 import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
 import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
 import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
 import { FlouDecor, PasseEncre } from './trait.js';

 const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const COMMUN = `varying vec2 u;uniform sampler2D dT;uniform mat4 iP,P;uniform vec2 px;
 uniform float rad;
 vec3 pos(vec2 c){vec4 p=iP*vec4(c*2.-1.,texture2D(dT,c).x*2.-1.,1.);return p.xyz/p.w;}
 `;
 /* ombres douces dans les coins, sous les meubles et aux jointures */
 class Contact extends Pass {
   constructor(scene, camera, w, h, source) {
     super(); this.scene = scene; this.camera = camera; this.source = source; this.radius = .2;
     this.depth = new THREE.WebGLRenderTarget(w, h,
       { depthTexture: new THREE.DepthTexture(w, h, THREE.FloatType) });
     this.a = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType });
     const un = () => ({ dT: { value: this.depth.depthTexture }, iP: { value: new THREE.Matrix4() },
       P: { value: new THREE.Matrix4() }, px: { value: new THREE.Vector2(1 / w, 1 / h) },
       rad: { value: .2 }, aT: { value: this.a.texture }, cT: { value: null } });
     const q = f => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: un(), vertexShader: VS,
       fragmentShader: COMMUN + f, depthTest: false, depthWrite: false }));
     this.q1 = q(`void main(){
   if(texture2D(dT,u).x>=1.){gl_FragColor=vec4(1.);return;}
   vec3 p=pos(u);vec2 X=vec2(px.x,0.),Y=vec2(0.,px.y);
   vec3 r1=pos(u+X)-p,r2=p-pos(u-X),t1=pos(u+Y)-p,t2=p-pos(u-Y);
   vec3 n=normalize(cross(abs(r1.z)<abs(r2.z)?r1:r2,abs(t1.z)<abs(t2.z)?t1:t2));
   float R=rad*P[1][1]/(-p.z)*.5,o=0.;
   float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831;
   for(int i=0;i<24;i++){
     float f=(float(i)+.5)/24.,a=float(i)*2.39996+ph;
     vec2 q=u+vec2(cos(a)*px.x/px.y,sin(a))*R*sqrt(f)*f;vec3 d=pos(q)-p;float l=length(d);
     o+=max(0.,dot(n,d)/(l+1e-5)-.12)*smoothstep(1.,.35,l/rad);}
   gl_FragColor=vec4(clamp(1.-o/24.*2.6,0.,1.));}`);
     this.q2 = q(`uniform sampler2D aT,cT;void main(){
   float z=pos(u).z,s=0.,w=0.;
   for(int i=-3;i<=3;i++)for(int j=-3;j<=3;j++){
     vec2 q=u+vec2(float(i),float(j))*px*1.5;float g=exp(-abs(pos(q).z-z)/(rad*.25));
     s+=texture2D(aT,q).x*g;w+=g;}
   vec4 c=texture2D(cT,u);gl_FragColor=vec4(c.rgb*mix(vec3(.36,.2,.3),vec3(1.),s/w),c.a);}`);
   }
   render(R, write) {
     R.setRenderTarget(this.depth); R.clear(); R.render(this.scene, this.camera);
        for (const m of [this.q1.material, this.q2.material]) {
          m.uniforms.iP.value.copy(this.camera.projectionMatrixInverse);
          m.uniforms.P.value.copy(this.camera.projectionMatrix); m.uniforms.rad.value = this.radius;
        }
        R.setRenderTarget(this.a); this.q1.render(R);
        this.q2.material.uniforms.cT.value = this.source.texture;
        R.setRenderTarget(this.renderToScreen ? null : write); this.q2.render(R);
    }
}

/* h = 1440 par défaut. Retourne dessine(scene, distanceDuSujet, reglages) */
export function chaineImage(camera, h = 1440) {
  const w = Math.round(h * 16 / 9), vide = new THREE.Scene();
  const R = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
  R.setSize(w, h, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
  /* 4 échantillons sur la scène SEULE : le reste de la chaîne n'en a pas besoin */
  const ms = new THREE.WebGLRenderTarget(w, h, { samples: 4, type: THREE.HalfFloatType });
  const comp = new EffectComposer(R, new THREE.WebGLRenderTarget(w, h,
    { depthBuffer: false, type: THREE.HalfFloatType }));
  const base = { scene: vide, enabled: true, needsSwap: false, setSize() {},
    render(R) { R.setRenderTarget(ms); R.clear(); R.render(this.scene, camera); } };
  const ao = new Contact(vide, camera, w, h, ms);
  const flou = new FlouDecor(vide, camera, w, h, ao.depth.depthTexture);
  const encre = new PasseEncre(camera, w, h, ao.depth.depthTexture, flou.id.texture);
  for (const p of [base, ao, flou, new OutputPass(), encre]) comp.addPass(p);
  /* une passe d'étalonnage maison se glisse juste AVANT encre */
  const dessine = (scene, distance, { large = false, dehors = false } = {}) => {
    base.scene = ao.scene = flou.scene = scene; ao.radius = dehors ? .5 : .2;
    const u = flou.uniforms; u.focus.value = distance;
    u.aperture.value = dehors ? .0004 : large ? .0012 : .0032;
    u.maxblur.value = large ? .003 : .0065;
    comp.render();
  };
  return { R, comp, ao, flou, encre, w, h, dessine };
}
