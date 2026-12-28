// Pista general: a prop d'un bolet que falta a la cartilla suren espores daurades, i una nota puja o baixa segons si t'hi acostes
import*as THREE from'three';import{TACT,mat}from'./llum.js';import{clamp,sm,CC,erolC,bolets}from'./mon.js';
const GRAONS=7;
// al principi gairebé tots els bolets són nous i n'hi ha prou amb pocs metres; quan en falten pocs, se senten de més lluny
export const abast=vist=>8+8*Math.min(1,vist.size/18);
export function fesEspores(sc){const N=TACT?54:90,lloc={value:new THREE.Vector4()},n={value:0},g=new THREE.InstancedBufferGeometry(),a=new Float32Array(N*4);
 g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);for(let i=0;i<N;i++){a[i*4]=Math.random();a[i*4+1]=Math.random();a[i*4+2]=Math.random();a[i*4+3]=(i+.5)/N}g.setAttribute('aS',new THREE.InstancedBufferAttribute(a,4));g.instanceCount=N;
 // lloc: posició i intensitat; uQ: quina part de les espores es veu
 const m=mat({side:THREE.DoubleSide,uni:{uL:lloc,uQ:n},vs:`attribute vec4 aS;uniform vec4 uL;uniform float uQ;varying vec2 q;varying float al;void main(){q=position.xy;float t=fract(aS.y+uT*(.035+.035*aS.z)),an=aS.x*6.283+uT*(.10+.16*aS.z)*(aS.z>.5?1.:-1.),R=(.10+.95*sqrt(aS.x*.5+aS.w*.5))*(.45+.75*t);vec2 w=vent(uL.xz);vec3 P=uL.xyz+vec3(cos(an)*R+w.x*t*.6,.05+1.9*t+.05*sin(uT*1.3+aS.x*40.),sin(an)*R+w.y*t*.6);
  float d=length(P-uCam),z=max(.013,d*.0036)*(.65+.8*aS.z);al=uL.w*smoothstep(0.,.12,t)*smoothstep(1.,.6,t)*smoothstep(uQ+.04,uQ-.04,fract(aS.w*7.13))*(.65+.35*sin(uT*(1.5+2.*aS.z)+aS.x*30.))*smoothstep(.15,.5,d);vec4 v=viewMatrix*vec4(P,1.);v.xy+=q*z*3.;gl_Position=al>.003?projectionMatrix*v:vec4(2.,2.,2.,1.);}`,
  fs:`varying vec2 q;varying float al;void main(){float r=length(q);if(r>1.)discard;float k=smoothstep(.42,.12,r),h=pow(1.-r,2.2);gl_FragColor=vec4(mix(vec3(1.9,1.05,.18),vec3(3.2,2.5,1.1),k),al*max(k*.95,h*.75));}`});
 m.transparent=true;m.depthWrite=false;const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.matrixAutoUpdate=false;o.renderOrder=19;o.visible=false;sc.add(o);
 const dist=(k,x,z)=>Math.hypot(k.x-x,k.z-z);
 const X={o,k:null,d:99,f:0,graó:0,t:0,rec:0,
  // el bolet més proper d'una espècie que encara falta
  busca(x,z,vist,collits){const AB=abast(vist), I=Math.floor(x/CC),J=Math.floor(z/CC);let b=null,m=AB;for(let i=I-1;i<=I+1;i++)for(let j=J-1;j<=J+1;j++){const e=erolC(i,j);if(!e||vist.has(e.sp))continue;for(const k of bolets(e)){if(collits.has(k.id))continue;const d=dist(k,x,z);if(d<m){m=d;b=k}}}return b},
  buida(){X.k=null;X.f=0;X.graó=0;lloc.value.w=0;o.visible=false},
  frame(dt,E,vist,collits,so){const AB=abast(vist),x=E.x,z=E.z,val=k=>k&&!vist.has(k.sp)&&!collits.has(k.id);
   if((X.t-=dt)<0){X.t=.2;const b=X.busca(x,z,vist,collits),v=val(X.k)?dist(X.k,x,z):99;if(b?v>AB+1||dist(b,x,z)<v-1.5:v>AB+1)X.nou=b||null;else X.nou=X.k}
   const canvi=X.nou!==X.k||!val(X.k);
   // en canviar de bolet, les espores s'apaguen abans de sortir al lloc nou
   X.f=clamp(X.f+(canvi?-dt*1.6:dt*.9));if(canvi&&X.f<=0){X.k=val(X.nou)?X.nou:null;if(X.k)lloc.value.set(X.k.x,X.k.y,X.k.z,0);else X.graó=0}
   o.visible=!!X.k&&X.f>0;if(!X.k)return;X.d=dist(X.k,x,z);const p=1-sm(1.5,AB,X.d);lloc.value.w=X.f*(.55+.45*p);n.value=.30+.75*p;
   // la nota sona en canviar de graó; si et quedes quiet, un recordatori de tant en tant
   const q=canvi?0:clamp(Math.ceil((AB-X.d)/(AB-1.4)*GRAONS),0,GRAONS);X.rec+=dt;if(q&&(q!=X.graó&&X.rec>.35||X.rec>9)){X.graó=q;X.rec=0;if(so){const an=Math.atan2(X.k.x-x,-(X.k.z-z))+E.yaw;so.olor(q,Math.sin(an)*.6)}}}};
 return X}
