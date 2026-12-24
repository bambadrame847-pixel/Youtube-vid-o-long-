/* MATIÈRE DES PERSONNAGES : couleur douce, croissant d'ombre mauve, bandes de brillance,
   liseré de lumière. Le décor, lui, utilise MeshStandardMaterial. */
import * as THREE from 'three';
const rampe = new THREE.DataTexture(new Uint8Array(
  [232, 232, 240, 255, 246, 246, 250, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat);
rampe.minFilter = rampe.magFilter = THREE.LinearFilter; rampe.needsUpdate = true;
/* genre -> [ombre, brillance forte, bande de brillance, liseré]
   0 mat, 1 tissu, 2 peau, 3 brillant (métal, verre, céramique), 4 cheveux et poils */
const G = { 0: [.75, 0, 0, .06], 1: [1, .3, .15, .2], 2: [1, 0, 0, .1],
  3: [.9, .75, .22, .32], 4: [1, .26, 0, .22] };
const lustre = (s, k) => {
  s.uniforms.sk = { value: new THREE.Vector4(...G[k]) };
  s.fragmentShader = 'uniform vec4 sk;\n' + s.fragmentShader.replace('#include <opaque_fragment>', `{
  vec3 Nn=normalize(normal),Vv=normalize(vViewPosition),Lk=normalize(vec3(.62,.55,.56));
  float nl=dot(Nn,Lk),nh=dot(Nn,normalize(Lk+Vv)),nz=dot(Nn,Vv);
  float cr=smoothstep(.05,-.09,nl)*sk.x;
  outgoingLight*=mix(.90,1.,smoothstep(-.3,.75,nl));
  outgoingLight*=mix(vec3(1.),vec3(.70,.62,.86),cr);
  outgoingLight+=diffuseColor.rgb*vec3(.20,.17,.30)*cr*smoothstep(.55,.1,nz);
  float a=smoothstep(.962,.982,nh)*sk.y
    +smoothstep(.862,.876,nh)*(1.-smoothstep(.898,.912,nh))*sk.z;
  outgoingLight=mix(outgoingLight,outgoingLight*1.35+vec3(.16,.16,.18),a);
  outgoingLight+=(diffuseColor.rgb*.6+.25)*sk.w*smoothstep(.62,.2,nz)*smoothstep(.05,.6,nl);}
  #include <opaque_fragment>`);
};
export const toon = (color, { k = 1, ...o } = {}) => {
  const m = new THREE.MeshToonMaterial({ color, gradientMap: rampe, ...o });
  m.onBeforeCompile = s => lustre(s, k); m.customProgramCacheKey = () => 'lustre' + k; return m;
};
