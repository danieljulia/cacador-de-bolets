// Vida del bosc: esquirols, cabirols, gaigs, mallerengues i picots garsers, amb el seu comportament
import*as THREE from'three';import{TACT,U,mat}from'./llum.js';import{nou,prepara,VEL}from'./animals.js';import{alt,macro,bio,cella,cami,TC,clamp,lerp,sm}from'./mon.js';
const r=Math.random,R=(a,b)=>a+(b-a)*r(),PI=Math.PI,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),da=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
const s_=Math.sin,c_=Math.cos;
const X=V(),Y=V(),Z=V(),Mx=new THREE.Matrix4(),Q=new THREE.Quaternion();
// --- postures: omplen a.m.R (tres angles per os)
const P=(a,b,x,y,z)=>{const q=a.m.R;q[b*3]=x;q[b*3+1]=y;q[b*3+2]=z},zero=a=>a.m.R.fill(0);
const POS={
 cabirol(a,t){zero(a);const w=a.v,re=s_(t*1.6+a.f)*.012,q=a.post;
  if(q=='fuig'){const p=a.pas%1,o=[0,.07,.50,.57];for(const[b,f,h]of[[6,o[0],0],[9,o[1],0],[12,o[2],1],[15,o[3],1]]){const u=(p+f)%1,g=c_(u*2*PI),l=Math.max(0,s_(u*2*PI+(h?.5:.2)));P(a,b,0,0,(h?.75:.72)*g+(h?.05:.15));P(a,b+1,0,0,h?.95*l-.15:-1.25*l);P(a,b+2,0,0,h?-1.0*l:-.7*l)}const c=c_(p*2*PI);P(a,0,0,0,.13*s_(p*2*PI+.7));P(a,1,0,0,.10-.12*c);P(a,2,0,0,.05);P(a,3,0,0,-.10+.1*c);P(a,4,0,-.4,-.7);P(a,5,0,.4,-.7);return}
  if(w>.05){const A=.33*clamp(w/.8,.4,1.2);for(const[b,f,h]of[[12,0,1],[6,.27,0],[15,.5,1],[9,.77,0]]){const u=(a.pas+f)%1;const g=u<.62?lerp(1,-1,u/.62):-c_((u-.62)/.38*PI),l=u<.62?0:s_((u-.62)/.38*PI);P(a,b,0,0,A*g+(h?.10*l:.18*l));P(a,b+1,0,0,h?.42*l:-.62*l);P(a,b+2,0,0,h?-.45*l:-.45*l)}}
  const o=a.orella||0;
  if(q=='menja'){const n=s_(t*2.3+a.f)*.05,m=s_(t*7+a.f)*.03;P(a,1,0,.10*s_(t*.5+a.f),-1.42+n);P(a,2,0,.14*s_(t*.37+a.f),-.62);P(a,3,0,0,.42+m);P(a,0,0,0,-.05);if(w<.05){P(a,6,0,0,.22);P(a,9,0,0,-.12)}}
  else if(q=='alerta'){P(a,1,0,a.mira*.35,.16+re);P(a,2,0,a.mira*.35,.10);P(a,3,0,a.mira*.3,-.18)}
  else{P(a,1,0,a.mira*.3,-.16+re+.04*s_(a.pas*4*PI));P(a,2,0,a.mira*.3,-.06);P(a,3,0,a.mira*.3,.06)}
  const al=q=='alerta';P(a,4,0,(al?.55:0)+.5*Math.max(0,s_(t*.9+a.f))*(o%2),al?.10:-.12);P(a,5,0,(al?-.55:0)-.5*Math.max(0,s_(t*1.1+a.f*2))*((o+1)%2),al?.10:-.12)},
 esquirol(a,t){zero(a);const q=a.post,cu=(l,k=0)=>l.forEach((z,i)=>P(a,13+i,0,k*s_(t*1.3+i*.7+a.f),z));const tic=a.tic>0?s_(a.tic*34)*.35:0;
  if(q=='salta'||q=='corre'){const p=a.pas%1,g=c_(p*2*PI),A=q=='corre'?1.15:.8;P(a,0,0,0,.22*s_(p*2*PI+.5)*A);P(a,1,0,0,-.35*g*A);P(a,2,0,0,.25*g*A);for(const b of[3,5]){P(a,b,0,0,-.95*c_(p*2*PI+.4)*A+.2);P(a,b+1,0,0,.35*Math.max(0,s_(p*2*PI))*A)}for(const b of[7,10]){P(a,b,0,0,.85*c_(p*2*PI-.2)*A-.1);P(a,b+1,0,0,-.55*c_(p*2*PI-.2)*A);P(a,b+2,0,0,.5*c_(p*2*PI-.2)*A)}cu([-.35-.18*g,-.12+.12*g,.12,.16-.1*g,.12]);return}
  if(q=='puja'){const p=a.pas%1,g=c_(p*2*PI)*(a.v>.05?1:0);P(a,0,0,0,.08*g);P(a,1,0,0,-.22*g);P(a,2,0,a.mira*.5,a.v>.05?.1:.30);for(const[b,k]of[[3,1],[5,-1]]){P(a,b,-.45*k,0,.75-.7*g);P(a,b+1,0,0,.1)}for(const[b,k]of[[7,1],[10,-1]]){P(a,b,-.40*k,0,-.25+.7*g);P(a,b+1,0,0,-.4*g);P(a,b+2,0,0,-.5)}cu([-.18+tic,-.10+tic,-.05+tic,.1,.15],.06);return}
  if(q=='seu'){const n=s_(t*17)*.05*(a.menja?1:0);P(a,0,0,0,.98);P(a,1,0,0,.12);P(a,2,0,a.mira*.6,-1.02+n);for(const[b,k]of[[3,1],[5,-1]]){P(a,b,.28*k,0,.35+n);P(a,b+1,.35*k,0,1.25+n)}for(const b of[7,10]){P(a,b,0,0,-.62);P(a,b+1,0,0,-.10);P(a,b+2,0,0,-.26)}cu([-2.45+tic*.5,-.42,.05,.62,.75],.04);return}
  // ajupit, ensumant
  const n=s_(t*9)*.04;P(a,1,0,0,-.10);P(a,2,0,a.mira*.6,-.22+n);cu([-.75+tic,-.55+tic,-.10,.45,.55],.05)},
 ocell(a,t){zero(a);const S=a.m.S,o=a.obre;S[3]=lerp(1,.35,o);for(let i=4;i<8;i++)S[i]=lerp(i%2?1:.25,1,o);a.m.u.uObe.value=o;const g=a.k=='gaig';
  if(o>.5){const k=a.plega,w=a.ala*2*PI,u=c_(w)*(g?.85:.95)*(1-k),d=c_(w-.9)*(g?.55:.6)*(1-k);const sw=.25*Math.max(0,s_(w))*(1-k)+k*1.25;P(a,4,-(u*.9+.12),sw*.8,0);P(a,6,u*.9+.12,-sw*.8,0);P(a,5,-d,sw*.9,0);P(a,7,d,-sw*.9,0);P(a,1,0,0,-a.puja*.5);P(a,2,0,0,-a.fre*.5);P(a,8,0,0,-1.25+a.fre*1.5);P(a,0,0,0,a.fre*.65);return}
  const i=a.ajup||0,b=(g?.42:.50)-i*.75;P(a,0,0,0,b);P(a,8,0,0,-b);P(a,2,0,0,(g?-.10:-.06)+(a.tic>0?s_(a.tic*22)*.16:0));P(a,1,(a.incl||0),a.mira,-b*.75+(a.crit>0?.25:0)+i*-.35);P(a,9,0,0,a.crit>0?-.30-.15*s_(t*26):0)}};
// picot al tronc: dret, recolzat amb la cua; a.cop va de 0 (bec a l'escorça) a 1 (cap enrere)
POS.picot=(a,t)=>{POS.ocell(a,t);if(a.st=='vola')return;zero(a);const c=a.cop??1,s=a.salt>0?s_(a.salt*PI):0,pi=a.post=='pica'||a.post=='busca',b=pi?.02+(a.post=='pica'?.10:.16)*c:.16+.10*s;P(a,0,0,0,b);P(a,8,0,0,.42-b-.5*s);P(a,2,0,0,.44-b-.2*s);
 // recte cap a l'escorça: el cos es tira enrere i el bec hi va perpendicular, sense girar el coll de costat
 if(pi){const q=-1.50-b+(a.post=='pica'?.14:.30)*c;P(a,1,0,0,q*.46);P(a,9,0,0,q*.54)}else{P(a,1,a.incl*.2,a.mira*.4,-.24);P(a,9,a.incl*.3,a.mira*.5,-.26+(a.tic>0?s_(a.tic*20)*.15:0))}};
// guineu: trot lleuger en diagonal, ensumant, alerta o fugint a galop
POS.guineu=(a,t)=>{const w=a.v,q=a.post,cu=(z,k=.10,f=1.4)=>{for(let i=0;i<3;i++)P(a,18+i,0,k*s_(t*f+a.f-i*.8),z[i])};
 if(q=='fuig'){POS.cabirol(a,t);const c=c_((a.pas%1)*2*PI);P(a,1,0,0,-.22-.10*c);P(a,2,0,0,-.10);P(a,3,0,0,.18+.08*c);P(a,4,0,-.3,-.5);P(a,5,0,.3,-.5);cu([-.30+.14*c,.02+.10*c,.08],.04);return}
 zero(a);const re=s_(t*2+a.f)*.012;if(w>.05){const A=.40*clamp(w/1.6,.55,1.15);for(const[b,f,h]of[[6,0,0],[15,.04,1],[9,.5,0],[12,.54,1]]){const u=(a.pas+f)%1,g=u<.54?lerp(1,-1,u/.54):-c_((u-.54)/.46*PI),l=u<.54?0:s_((u-.54)/.46*PI);P(a,b,0,0,A*g+(h?.12:.22)*l);P(a,b+1,0,0,h?.50*l:-.80*l);P(a,b+2,0,0,h?-.55*l:-.50*l)}}
 const bo=s_(a.pas*4*PI)*.025*(w>.05?1:0);
 if(q=='ensuma'){const n=s_(t*6+a.f)*.03;P(a,0,0,0,-.05);P(a,1,0,.16*s_(t*.7+a.f),-.92+n);P(a,2,0,.12*s_(t*.5+a.f),-.42);P(a,3,0,0,.44-n);P(a,6,0,0,.16);P(a,9,0,0,-.10);cu([.10,.05,-.05])}
 else if(q=='alerta'){P(a,1,0,a.mira*.35,.10+re);P(a,2,0,a.mira*.35,.02);P(a,3,0,a.mira*.35,-.12);cu([.18,.05,-.08],.06,.9)}
 else{P(a,1,0,a.mira*.3,-.20+bo+re);P(a,2,0,a.mira*.3,-.12);P(a,3,0,a.mira*.3,.26-bo);cu([-.12+bo*2,-.02,-.02],.12,w>.05?5:1.2)}
 const al=q=='alerta',o=Math.max(0,s_(t*.8+a.f))*.35;P(a,4,0,al?.25:-.15-o,al?.06:-.10);P(a,5,0,al?-.25:.15+o,al?.06:-.10)};
// porc senglar (i garrí): pas feixuc amb el cap baix, furgant amb el musell, alerta o al galop
POS.senglar=(a,t)=>{zero(a);const w=a.v,q=a.post,g=a.gar,cu=(x,k,f)=>{P(a,18,k*s_(t*f+a.f),0,x);P(a,19,k*1.3*s_(t*f+a.f-.9),0,x*.4)};const al=q=='alerta'||q=='fuig',o=Math.max(0,s_(t*.9+a.f))*.3;P(a,4,0,al?.25:-.1-o,al?.12:-.12);P(a,5,0,al?-.25:.1+o,al?.12:-.12);
 if(q=='fuig'){const p=a.pas%1;for(const[b,f,h]of[[6,0,0],[9,.09,0],[12,.48,1],[15,.56,1]]){const u=(p+f)%1,e=c_(u*2*PI),l=Math.max(0,s_(u*2*PI+(h?.5:.2)));P(a,b,0,0,.62*e+(h?.05:.10));P(a,b+1,0,0,h?.75*l-.10:-1.0*l);P(a,b+2,0,0,h?-.8*l:-.55*l)}const c=c_(p*2*PI);P(a,0,0,0,.085*s_(p*2*PI+.7));P(a,1,0,0,-.04-.07*c);P(a,3,0,0,.05+.05*c);cu(-2.0,.15,9);return}
 if(w>.05){const A=.36*clamp(w/(g?.7:1),.5,1.2);for(const[b,f,h]of[[6,0,0],[15,.06,1],[9,.5,0],[12,.56,1]]){const u=(a.pas+f)%1,e=u<.58?lerp(1,-1,u/.58):-c_((u-.58)/.42*PI),l=u<.58?0:s_((u-.58)/.42*PI);P(a,b,0,0,A*e+(h?.10:.18)*l);P(a,b+1,0,0,h?.40*l:-.62*l);P(a,b+2,0,0,h?-.42*l:-.42*l)}}
 const bo=s_(a.pas*4*PI)*.03*(w>.05?1:0);
 if(q=='furga'){// empeny la terra amb el musell, amunt i endavant
  const e=s_(t*3.1+a.f*2),n=.09*e+.03*s_(t*8+a.f),y=.22*s_(t*.6+a.f);P(a,0,0,0,g?-.22:-.12);P(a,1,0,y,(g?-.75:-.56)+n);P(a,2,0,y*.6,-.36);P(a,3,0,0,(g?-.10:-.12)-n*1.6);if(w<.05){P(a,6,0,0,.34);P(a,7,0,0,-.42);P(a,8,0,0,.20);P(a,9,0,0,.12);P(a,10,0,0,-.42);P(a,11,0,0,.42);P(a,12,0,0,.12);P(a,15,0,0,.20)}cu(.08,.28,2.6)}
 else if(q=='alerta'){P(a,1,0,a.mira*.35,.16+.012*s_(t*2));P(a,2,0,a.mira*.35,.08);P(a,3,0,a.mira*.35,-.06);cu(-.25,.05,1)}
 else{P(a,1,0,a.mira*.3,-.10+bo);P(a,2,0,a.mira*.3,-.08);P(a,3,0,a.mira*.3,.02-bo);cu(.05,.22,w>.05?5:1.6)}};
// salamandra: camina a poc a poc, ondulant el cos
POS.salamandra=(a,t)=>{zero(a);const w=a.pas*2*PI,k=a.amp||0;P(a,0,0,.16*k*s_(w),0);P(a,1,0,-.34*k*s_(w),0);P(a,2,0,(a.mira||0)*.35+.12*k*s_(w),.05+(a.cap||0));for(let i=0;i<3;i++)P(a,3+i,0,.26*k*s_(w-1.1-i*.9)+.13*(1-k)*s_(a.f*3+i*1.1),0);
 for(const[b,f,s]of[[6,0,1],[8,.5,-1],[10,.55,1],[12,.05,-1]]){const u=(a.pas+f)%1,g=u<.65?lerp(1,-1,u/.65):-c_((u-.65)/.35*PI),l=u<.65?0:s_((u-.65)/.35*PI);P(a,b,-s*.45*l*k,s*.55*g*k,0);P(a,b+1,-s*.25*l*k,s*.25*g*k,0)}};
// eriçó: passets curts arran de terra; a.bola va de 0 (caminant) a 1 (feta la bola)
POS.erico=(a,t)=>{zero(a);const b=a.bola||0,S=a.m.S,w=a.v,e=b*b*(3-2*b);S[0]=lerp(1,.46,e);S[1]=lerp(1,.5,e);S[10]=lerp(.25,1+.012*s_(t*2.6+a.f),Math.min(1,e*1.15));P(a,1,0,(a.mira||0)*.30*(1-b),lerp(0,-1.3,e));
 const bo=w>.02?s_(a.pas*4*PI)*.03:0;if(a.post=='ensuma')P(a,1,0,.35*s_(t*.9+a.f),-.30+.05*s_(t*11));else if(b<.05)a.m.R[5]+=-.10+bo+.03*s_(t*9);P(a,0,0,0,bo*.6-.25*e);
 for(const[i,f]of[[2,0],[8,.06],[4,.5],[6,.56]]){const u=(a.pas+f)%1,g=w>.02?u<.6?lerp(1,-1,u/.6):-c_((u-.6)/.4*PI):0,l=w>.02&&u>.6?s_((u-.6)/.4*PI):0;P(a,i,0,0,.42*g+.15*l);P(a,i+1,0,0,-.6*l)}};
// gripau: assegut, caminant a poc a poc, saltant (a.salt de 0 a 1) o inflat (a.inf)
POS.gripau=(a,t)=>{zero(a);const s=a.salt>0?a.salt:0,e=s?s_(Math.min(1,s*1.25)*PI):0,q=a.inf||0,k=a.amp||0;a.m.S[0]=1+.013*s_(t*3.1+a.f)+.15*q;a.m.S[1]=1/(1+.15*q);P(a,0,0,.05*k*s_(a.pas*2*PI),.24*e*(s<.55?1:-.4)+.05*q);P(a,1,0,(a.mira||0)*.22,(a.crit>0?.12+.05*s_(t*30):0)-.12*q);
 for(const[b,f,d]of[[2,0,1],[4,.5,-1]]){const u=(a.pas+f)%1,g=u<.65?lerp(1,-1,u/.65):-c_((u-.65)/.35*PI),l=u<.65?0:s_((u-.65)/.35*PI);P(a,b,-d*.35*l*k,d*(.50*g*k-.7*e*(s<.6?1:-1)),0);P(a,b+1,-d*.2*l*k,0,0)}
 for(const[b,f,d]of[[6,.55,1],[8,.05,-1]]){const u=(a.pas+f)%1,g=u<.65?lerp(1,-1,u/.65):-c_((u-.65)/.35*PI);P(a,b,0,d*(-.28*k*(1-g)-1.9*e),0);P(a,b+1,0,d*(.30*k*(1-g)+1.95*e),0)}};
// pit-roig: dret i rodonet, a saltirons
POS.pitroig=(a,t)=>{POS.ocell(a,t);if(a.st=='vola')return;const s=a.salt>0?s_(Math.min(1,a.salt)*PI):0;if(s){a.m.R[2]-=.22*s;a.m.R[8*3+2]+=.35*s}};
// les quatre mallerengues, cadascuna al seu hàbitat. hab: com li agrada un lloc, de 0 a 1 (avetosa, pineda, roureda, clariana);
// arb: arbres que tria (A avet, P pi, R roure); h: alçada de les branques; terra: com sovint baixa a terra; penja: com sovint es penja cap per avall; n: quantes (mòbil, ordinador)
const MA={
 // la més generalista: rouredes, vores i clarianes, i sovint a terra
 mallerenga:{hab:b=>Math.max(b[2],.50*b[1],.36*b[0])*(1-sm(.45,.9,b[3])),arb:'APR',h:[1,3.3],terra:.6,penja:.05,n:[3,5]},
 // bosc endins: avetoses espesses, lluny de clarianes i camins, i més amunt a les branques
 petita:{hab:b=>b[0]*(1-sm(.02,.25,b[3])),endins:1,arb:'AP',h:[1.5,3.6],terra:.12,penja:.22,n:[3,5]},
 // rouredes: acròbata, es penja de les branques primes
 blava:{hab:b=>b[2]*(1-sm(.45,.9,b[3])),arb:'R',h:[1.2,3.5],terra:.10,penja:.42,n:[3,4]},
 // pinedes: en parelles o grupets, a les branques baixes i per terra
 plomall:{hab:b=>b[1]*(1-sm(.35,.8,b[3])),arb:'PA',h:[1,2.7],terra:.38,penja:.15,n:[2,3]}};
const menaArb=t=>t.a<4||t.a==7||t.a==8?'A':t.a<7||t.a==16||t.a==17?'P':t.a==9?'':'R';
// instant de cada cop (segons) a les cinc gravacions de repicó, tretes del mateix so
const COPS=[[.088,.154,.214,.274,.33,.386,.44,.49,.538,.582,.624],[.09,.154,.214,.272,.33,.384,.434,.482,.526,.578],[.084,.15,.214,.274,.33,.384,.434,.482,.524,.58],[.068,.134,.194,.252,.308,.362,.414,.462,.506,.55],[.072,.138,.196,.268,.312,.364,.416,.466,.514,.556,.6]];
// OBT: segons d'obturador obert per als animals ràpids (0 en treu el desenfocament)
const OBT=.014;let nq=0;
export function fesFauna(sc,arb){let so=null;const L=[],F=arb.forma,N=TACT?{erico:1,gripau:2,senglar:1,pitroig:2,guineu:1,salamandra:3,esquirol:3,cabirol:1,gaig:2,picot:2}:{erico:2,gripau:3,senglar:1,pitroig:2,guineu:1,salamandra:4,esquirol:4,cabirol:1,gaig:3,picot:2};for(const k in MA)N[k]=MA[k].n[TACT?0:1];
 const espera={erico:0,gripau:0,senglar:0,pitroig:0,guineu:0,salamandra:0,esquirol:0,cabirol:0,gaig:0,mallerenga:0,petita:0,blava:0,plomall:0,picot:0};let ex=0,ez=0,per=1,calma=0,cfx=0,cfz=-1;
 // ombra suau a terra, desplaçada segons el sol
 const og=new THREE.PlaneGeometry(2,2,8,8).rotateX(-PI/2),NO=30,oA=new THREE.InstancedBufferAttribute(new Float32Array(NO*4),4),oB=new THREE.InstancedBufferAttribute(new Float32Array(NO*2),2);oA.setUsage(THREE.DynamicDrawUsage);const oi=new THREE.InstancedBufferGeometry();oi.index=og.index;oi.setAttribute('position',og.attributes.position);oi.setAttribute('iA',oA);oi.setAttribute('iB',oB);
 const om=mat({vs:`attribute vec4 iA;attribute vec2 iB;varying vec2 v;varying float k;varying vec3 vP;void main(){v=position.xz;k=iB.y;vec2 q=position.xz*vec2(iA.w,iB.x);float c=cos(iA.z),s=sin(iA.z);vec2 w=vec2(c*q.x-s*q.y,s*q.x+c*q.y)+iA.xy;vP=vec3(w.x,mapa(w).x+.035,w.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);gl_Position.z-=.0006*gl_Position.w;}`,fs:`varying vec2 v;varying float k;varying vec3 vP;void main(){float a=smoothstep(1.,.15,length(v))*k*exp(-dot(vP-uCam,vP-uCam)*.0006);gl_FragColor=vec4(vec3(1.-a),1.);}`});om.transparent=true;om.depthWrite=false;om.blending=THREE.MultiplyBlending;om.premultipliedAlpha=true;const omO=new THREE.Mesh(oi,om);omO.frustumCulled=false;sc.add(omO);
 // clapes de terra remoguda pels senglars: iA = x, z, radi, llavor; iB = com de furgada està, de 0 a 1
 const NF=36,FU=Array.from({length:NF},()=>null),fg=new THREE.PlaneGeometry(2.3,2.3,TACT?20:30,TACT?20:30).rotateX(-PI/2),fA=new THREE.InstancedBufferAttribute(new Float32Array(NF*4),4).setUsage(THREE.DynamicDrawUsage),fB=new THREE.InstancedBufferAttribute(new Float32Array(NF),1).setUsage(THREE.DynamicDrawUsage),fi=new THREE.InstancedBufferGeometry();fi.index=fg.index;fi.setAttribute('position',fg.attributes.position);fi.setAttribute('iA',fA);fi.setAttribute('iB',fB);fi.instanceCount=0;let fuI=0;
 const FT=`float terros(vec2 w){vec4 a=texture2D(uN,w*.23),b=texture2D(uN,w*.71+.3);return smoothstep(.30,.72,a.g*.55+b.r*.45);}float clapa(vec2 v,vec2 w,float k){vec4 n=texture2D(uN,w*.13+.17);return k*1.15-length(v)-.62*(n.g-.5)-.30*(texture2D(uN,w*.45).b-.5);}`;
 const fM=mat({a2c:true,vs:`attribute vec4 iA;attribute float iB;varying vec3 vP;varying vec2 v;varying float vK;${FT.replaceAll('texture2D(uN,','tL(').replace('float terros','vec4 tL(vec2 u){return textureLod(uN,u,1.);}float terros')}void main(){v=position.xz;vK=iB;float c=cos(iA.w),s=sin(iA.w);vec2 w=vec2(c*v.x-s*v.y,s*v.x+c*v.y)*iA.z+iA.xy;float d=clapa(v,w,iB),m=smoothstep(-.02,.22,d);vP=vec3(w.x,mapa(w).x-.03+m*(.028+.085*terros(w)),w.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fs:`varying vec3 vP;varying vec2 v;varying float vK;${FT}void main(){float d=clapa(v,vP.xz,vK),al=smoothstep(.0,.07,d+.10*(texture2D(uN,vP.xz*2.3).a-.5));if(al<.08)discard;float D=length(uCam-vP),h=terros(vP.xz);vec4 n=texture2D(uN,vP.xz*1.9),n2=texture2D(uN,vP.xz*4.3+.2);float g1=smoothstep(.16,.02,abs(n.b-.5)),g2=smoothstep(.15,.02,abs(n2.r-.5)),es=max(g1,g2*.7);vec3 N=normalize(cross(dFdy(vP),dFdx(vP)));if(N.y<0.)N=-N;N=normalize(N+vec3(0.,.9,0.));float f=smoothstep(16.,3.,D),r=h*1.6+n.g*.8+n2.a*.5-1.5*g1-.8*g2;N=relleu(vP,N,dFdx(r)*.034*f,dFdy(r)*.034*f);
   vec3 c=mix(vec3(.066,.044,.029),vec3(.225,.153,.098),clamp(h*.55+n.g*.35+n2.b*.25-.12,0.,1.));c=mix(c,vec3(.26,.20,.13),smoothstep(.66,.74,n2.g)*.5);c*=1.-.55*es*mix(.5,1.,f);gl_FragColor=vec4(llum(c,N,vP,mix(.45,1.,h)*(1.-.35*es),0.,0.,1.),al);}`}),fO=new THREE.Mesh(fi,fM);fO.frustumCulled=false;sc.add(fO);
 // una clapa nova; si n'hi ha una de molt a prop, es fa més gran aquella
 const remou=(x,z,r0,k)=>{for(const f of FU)if(f&&Math.hypot(f.x-x,f.z-z)<f.r*.6){f.m=Math.min(1,f.m+.35);return f}const f={x,z,r:r0,s:r()*6.283,k,m:Math.max(k,.55)};FU[fuI]=f;fuI=(fuI+1)%NF;return f};
 const clapes=dt=>{let n=0;for(let i=0;i<NF;i++){const f=FU[i];if(!f)continue;const d=Math.hypot(f.x-ex,f.z-ez);if(d>90){FU[i]=null;continue}f.k+=(f.m-f.k)*Math.min(1,dt*.35);if(d>46)continue;fA.array.set([f.x,f.z,f.r,f.s],n*4);fB.array[n++]=f.k*(1-sm(36,46,d))}fi.instanceCount=n;fO.visible=n>0;fA.needsUpdate=fB.needsUpdate=true};
 // --- arbres: punts del tronc i de les branques, en coordenades del món
 const aprop=(x,z,d,f)=>{const o=[];for(let j=Math.floor((z-d)/TC);j<=Math.floor((z+d)/TC);j++)for(let i=Math.floor((x-d)/TC);i<=Math.floor((x+d)/TC);i++)for(const t of cella(i,j).A){const e=Math.hypot(t.x-x,t.z-z);if(e<d&&(!f||f(t)))o.push([e,t])}return o.sort((a,b)=>a[0]-b[0])};
 const mon=(t,p,o)=>{const x=p[0]*t.s,y=p[1]*t.s,z=p[2]*t.s,c=c_(t.rot),s=s_(t.rot);return o.set(t.x+c*x-s*z+t.lx*y,t.y+y,t.z+s*x+c*z+t.lz*y)};
 const tronc=(t,h,an,o)=>{const g=F[t.a],u=Math.pow(clamp((h/t.s+.35)/g.H,0,1),1/1.35),c=g.eix(u),l=an-t.rot,q=g.ra(u,l);return mon(t,[c[0]+c_(l)*q,h/t.s,c[2]+s_(l)*q],o)};
 const gros=t=>!t.j&&t.s>.6;
 function branca(t,a,b){const L=F[t.a].br,o=[V(),V()];for(let n=0;n<14;n++){const q=L[r()*L.length|0],y=t.y+q[0][1]*t.s,dx=Math.hypot(q[1][0]-q[0][0],q[1][2]-q[0][2]),dy=Math.abs(q[1][1]-q[0][1]);if(y<t.y+a||y>t.y+b||dx*t.s<.07||dy>dx*.9)continue;const u=R(.18,.55);mon(t,q[0],o[0]);mon(t,q[1],o[1]);const p=o[0].clone().lerp(o[1],u);p.y+=lerp(q[2],q[3],u)*t.s*.9;return{p,g:lerp(q[2],q[3],u)*t.s*2,yaw:Math.atan2(-(o[1].z-o[0].z),o[1].x-o[0].x)+PI/2*(r()<.5?1:-1),t}}return null}
 const forav=(x,z,d)=>{const a=x-ex,b=z-ez,l=Math.hypot(a,b)||1;return l>d||(a*cfx+b*cfz)/l<.45};
 // on neixen: més sovint cap on mira el caminant, però prou lluny perquè no es vegi
 const rumb=ini=>ini||r()<.3?r()*6.283:Math.atan2(cfz,cfx)+R(-.95,.95);
 // un punt davant del caminant, a q metres: hi passen els animals que tenen curiositat
 const davant=(q,am=.7)=>{const a=Math.atan2(cfz,cfx)+R(-am,am);return[ex+c_(a)*q,ez+s_(a)*q]};
 // els models es reaprofiten: així no cal tornar-los a preparar a mitja passejada
 const reserva={};let escalfa=[];const model=k=>{const m=(reserva[k]||[]).pop();if(!m)return nou(k);m.C.fill(0);m.S.fill(1);m.esc=m.esc0;return m};
 const crea=(k,o)=>{const m=model(k=='cabirol'&&o.mascle?'mascle':o.gar?'garri':k),a={k,m,p:V(),q:new THREE.Quaternion(),v:0,pas:r(),f:r()*9,mira:0,miraT:0,t:0,tic:0,crit:0,post:'',nou:true,...o};m.esc0??=m.esc;sc.add(m.o);L.push(a);return a};
 const treu=a=>{a.m.o.removeFromParent();(reserva[a.m.k]||=[]).push(a.m);L.splice(L.indexOf(a),1)};
 // orientació: endavant (dx,dy,dz) i amunt
 const orienta=(a,dx,dy,dz,ux,uy,uz,k)=>{X.set(dx,dy,dz).normalize();Y.set(ux,uy,uz);Y.addScaledVector(X,-Y.dot(X)).normalize();Z.crossVectors(X,Y);Mx.makeBasis(X,Y,Z);Q.setFromRotationMatrix(Mx);a.nou?a.q.copy(Q):a.q.slerp(Q,k)};
 const aTerra=(a,dt,b,k=10)=>{const c=c_(a.yaw),s=-s_(a.yaw),e=(macro(a.p.x+c*b,a.p.z+s*b)-macro(a.p.x-c*b,a.p.z-s*b))/(2*b);orienta(a,c,e*.85,s,0,1,0,Math.min(1,dt*k))};
 // distància a què s'espanten: corrent, caminant, ajupit i ajupit sense moure's (calma)
 const espant=(a,b,c,d)=>per>1.3?a:per<.8?lerp(c,d,calma):b;
 const dir=(dx,dz)=>Math.atan2(-dz,dx);
 const mirar=(a,dt,cap)=>{if(cap!==undefined)a.miraT=clamp(cap,-1.7,1.7);else if(r()<dt*.5)a.miraT=r()<.4?0:R(-1,1);a.mira+=(a.miraT-a.mira)*Math.min(1,dt*(a.k=='cabirol'?3:a.k=='guineu'||a.k=='senglar'?4:a.k=='salamandra'||a.k=='gripau'?2:a.k=='erico'?4:14))};
 const capA=a=>da(a.yaw,dir(ex-a.p.x,ez-a.p.z)),dj=a=>Math.hypot(a.p.x-ex,a.p.z-ez);
 const crida=(a,k)=>{if(so){const d=so.animal(k,a.p.x,a.p.y+.3,a.p.z);a.crit=d||0}};
 // --- esquirol
 const E={
  neix(ini){for(let n=0;n<24;n++){const an=rumb(ini),d=ini?R(7,18):R(13,26),x=ex+c_(an)*d,z=ez+s_(an)*d;if(!ini&&!forav(x,z,17)||bio(x,z)[3]>.4)continue;const t=aprop(x,z,7,gros)[0];if(!t)continue;const a=crea('esquirol',{casa:t[1],yaw:r()*6.283,h:0,an:0});if(r()<.35){a.st='tronc';a.h=R(.8,2.2);a.an=r()*6.283;a.am=-1;a.t=R(2,6)}else{a.st='terra';const q=t[1],b=r()*6.283,e=q.R+R(.8,3);a.p.set(q.x+c_(b)*e,0,q.z+s_(b)*e);a.y0=a.p.y=alt(a.p.x,a.p.z);a.post='seu';a.menja=1;a.t=R(2,6)}return a}},
  frame(a,dt){const d=dj(a),por=espant(9.5,4.6,2.8,1);a.tic-=dt;
   if(a.st=='terra'||a.st=='fuig'){if(d<por&&a.st=='terra'){const T=aprop(a.p.x,a.p.z,14,gros);let b=null,m=1e9;for(const[e,t]of T){const al=(t.x-a.p.x)*(ex-a.p.x)+(t.z-a.p.z)*(ez-a.p.z),q=e+(al>0?6*al/(e*d+.01):0);if(q<m){m=q;b=t}}if(b){a.casa=b;a.st='fuig';a.salt=null;so&&so.animal('frec',a.p.x,a.p.y,a.p.z)}}
    if(a.salt){// un salt: parabòlic, d'un punt a l'altre
     const s=a.salt;s.u+=dt/s.d;const u=Math.min(1,s.u);a.pas=u*.999;a.v=s.l/s.d;a.p.x=lerp(s.x0,s.x1,u);a.p.z=lerp(s.z0,s.z1,u);a.p.y=lerp(s.y0,s.y1,u)+4*u*(1-u)*s.h+.012;if(s.u>=1){a.salt=null;a.v=0;a.t=a.st=='fuig'?0:r()<.45?0:R(.15,1.1)}}
    else if(a.st=='fuig'){const t=a.casa,dx=t.x-a.p.x,dz=t.z-a.p.z,e=Math.hypot(dx,dz)-t.R*1.25-.10;if(e<.14){a.st='tronc';a.h=.12;a.an=Math.atan2(a.p.z-t.z,a.p.x-t.x);a.am=1;a.corre=R(2,3.4);a.t=0;return}const l=Math.min(e,.75);E.salta(a,dx/(e+t.R),dz/(e+t.R),l,l/4.6,.09);a.post='corre'}
    else if((a.t-=dt)<0){if(a.post=='seu'||r()<.75){let t=a.casa,far=Math.hypot(a.p.x-t.x,a.p.z-t.z)>5;const cap=calma>.15&&r()<.35+.5*calma&&d>1.7;if(far&&calma>.15){const q=aprop(a.p.x,a.p.z,9,gros)[0];if(q){a.casa=t=q[1];far=q[0]>5}}if(a.post=='seu'||!a.obj||r()<.2)a.obj=far?dir(t.x-a.p.x,t.z-a.p.z)+R(-.5,.5):a.yaw+R(-1.1,1.1);if(cap)a.obj=dir(ex-a.p.x,ez-a.p.z)+R(-.45,.45);let o=a.obj;for(const[e,q]of aprop(a.p.x,a.p.z,1.2))if(e<q.R+.5)o=dir(a.p.x-q.x,a.p.z-q.z)+R(-.6,.6);a.obj=o;if(!cap&&d>9&&r()<.4){const q=davant(6,.3);a.obj=o=dir(q[0]-a.p.x,q[1]-a.p.z)+R(-.4,.4)}const l=R(.18,.34)*(d>9?1.7:1);E.salta(a,c_(o),-s_(o),l,l/1.35,.055);a.post='salta'}else{a.post=r()<.6?'seu':'ensuma';a.menja=r()<.75;a.t=a.post=='seu'?R(3,8):R(.8,2);if(r()<.3)a.tic=.6}}
    else if(a.post=='salta'||a.post=='corre')a.post='ensuma';
    mirar(a,dt,a.post=='seu'&&d<por*1.6?capA(a):undefined);aTerra(a,dt,.12,16);if(a.st=='terra'&&!a.salt)a.p.y=alt(a.p.x,a.p.z)+.008}
   else{const t=a.casa,op=Math.atan2(t.z-ez,t.x-ex);a.post='puja';a.t-=dt;const prop=d<por*1.25;let v=0;
    if(a.corre>0){v=2.6;a.corre-=v*dt;if(a.corre<=0){a.t=R(1.5,4);a.tic=.7;if(r()<.6)crida(a,'esquirol')}}
    else if(prop&&a.t<0){a.am=1;a.corre=R(1.2,2.8)}
    else if(!prop&&a.t<0){if(r()<.35*(1-calma)&&a.h>1){a.t=R(2,5);if(r()<.5)a.tic=.6}else{a.am=a.h>1?-1:a.am;a.baixa=R(.4,1.4);a.t=R(.6,2)+a.baixa/1.1}}
    if(!(a.corre>0)&&a.baixa>0&&!prop){v=1.1*(s_(a.f+=dt*9)>-.3?1:0);a.baixa-=1.1*dt}
    a.v=v;a.h+=v*a.am*dt;a.pas+=v*dt/.26;if(prop){const e=da(a.an,op+.5*s_(a.f*3));a.an+=clamp(e,-1,1)*Math.min(1,dt*2.2);if(Math.abs(e)>.25){a.pas+=dt*2;a.v=.3}}
    if(a.am<0&&a.h<.12){a.st='terra';a.post='ensuma';a.salt=null;a.yaw=dir(c_(a.an),s_(a.an));a.p.x=t.x+c_(a.an)*(t.R*1.4+.16);a.p.z=t.z+s_(a.an)*(t.R*1.4+.16);a.p.y=alt(a.p.x,a.p.z);a.t=.4;a.obj=a.yaw;return}
    if(a.h>11*t.s){a.mort=1;return}
    tronc(t,a.h,a.an,a.p);const n=[c_(a.an),s_(a.an)],tw=prop&&!(a.corre>0)?clamp(da(a.an,op),-.6,.6):0;a.p.x+=n[0]*.006;a.p.z+=n[1]*.006;orienta(a,-n[1]*tw+t.lx,a.am,n[0]*tw+t.lz,n[0],0,n[1],Math.min(1,dt*9));mirar(a,dt)}},
  salta(a,x,z,l,d,h){a.yaw=dir(x,z);const x1=a.p.x+x*l,z1=a.p.z+z*l;a.salt={u:0,d,l,h,x0:a.p.x,z0:a.p.z,y0:alt(a.p.x,a.p.z),x1,z1,y1:alt(x1,z1)}}};
 // --- cabirols: un grup d'un a tres
 const grup={};
 const C={
  neix(ini){for(let n=0;n<30;n++){const an=rumb(ini),d=ini?R(28,44):R(38,62),x=ex+c_(an)*d,z=ez+s_(an)*d;if(!ini&&!forav(x,z,50)||aprop(x,z,1.2)[0])continue;const n2=1+(r()*2.4|0);grup.st='tranquil';grup.t=0;const y=r()*6.283;for(let i=0;i<n2;i++){const b=r()*6.283,e=i?R(2.2,5):0,a=crea('cabirol',{mascle:i==1||n2==1&&r()<.4,yaw:y+R(-1,1),st:'menja',post:'menja',t:R(3,9),x0:x,z0:z,orella:i});a.p.set(x+c_(b)*e,0,z+s_(b)*e);a.p.y=alt(a.p.x,a.p.z);a.m.esc=(i==2?.80:1)*R(.95,1.04)}return 1}},
  frame(a,dt){const d=dj(a),por=espant(40,24,12,3.6);
   if(grup.st=='tranquil'&&d<por){grup.st='alerta';grup.t=R(1.6,3.2)}
   if(grup.st!='tranquil'&&a.st!='fuig'&&a.st!='alerta'){a.st='alerta';a.ret=R(0,.35)}
   if(grup.st=='fuig'&&a.st=='alerta'&&(a.ret-=dt)<0){a.st='fuig';a.dir=grup.dir+R(-.15,.15)}
   let v=0;
   if(a.st=='alerta'){a.post='alerta';mirar(a,dt,capA(a))}
   else if(a.st=='fuig'){a.post='fuig';v=a.v+(8.2-a.v)*Math.min(1,dt*2.5);let o=a.dir;const fx=c_(a.yaw),fz=-s_(a.yaw);for(const[e,t]of aprop(a.p.x+fx*3,a.p.z+fz*3,4.2)){if(t.j==2)continue;const x=t.x-a.p.x,z=t.z-a.p.z,f=x*fx+z*fz,l=x*-fz+z*fx;if(f>-.3&&f<6.5&&Math.abs(l)<1.0+t.R)o+=(l>0?1:-1)*1.1*(1-f/7)}a.yaw+=clamp(da(a.yaw,o),-1,1)*Math.min(1,dt*5);mirar(a,dt,0);if(d>70)a.dir+=R(-.5,.5)*dt}
   else{a.t-=dt;if(a.st=='menja'&&a.t<0){a.st='camina';a.t=R(1.5,4);const e=Math.hypot(a.p.x-a.x0,a.p.z-a.z0);a.dir=e>9?dir(a.x0-a.p.x,a.z0-a.p.z):a.yaw+R(-1,1);if(calma>.1&&d>5.5&&r()<.6+.4*calma){a.dir=dir(ex-a.p.x,ez-a.p.z)+R(-.35,.35);a.t=clamp((d-4.6)/.95,2,14);a.x0=lerp(a.p.x,ex,.5);a.z0=lerp(a.p.z,ez,.5)}}else if(a.st=='camina'&&a.t<0){a.st=r()<.75?'menja':'mira';a.t=a.st=='menja'?R(4,12)*(1-.75*calma):R(1.5,4)}else if(a.st=='mira'&&a.t<0){a.st='menja';a.t=R(4,10)}
    if(a.st=='camina'){a.post='cam';v=.75+.2*calma;for(const[e,t]of aprop(a.p.x+c_(a.yaw),a.p.z-s_(a.yaw),1.5))a.dir=dir(a.p.x-t.x,a.p.z-t.z)+.7;a.yaw+=clamp(da(a.yaw,a.dir),-1,1)*Math.min(1,dt*1.4)}else a.post=a.st=='menja'?'menja':'cam';mirar(a,dt)}
   a.v+=(v-a.v)*Math.min(1,dt*4);a.p.x+=c_(a.yaw)*a.v*dt;a.p.z-=s_(a.yaw)*a.v*dt;const ab=a.pas%1;a.pas+=a.post=='fuig'?dt*(a.v/2.9+.4):a.v*dt/1.05;const bx=c_(a.yaw)*.28,bz=-s_(a.yaw)*.28,y=(alt(a.p.x+bx,a.p.z+bz)+alt(a.p.x-bx,a.p.z-bz))/2-.015;a.y0=a.nou?y:a.y0+(y-a.y0)*Math.min(1,dt*10);const sa=a.post=='fuig'?Math.max(0,s_((a.pas%1)*2*PI-.6))*.42*clamp(a.v/8):0;a.p.y=a.y0+sa;
   if(a.post=='fuig'&&a.pas%1<ab&&d<45&&so)so.animal('corre',a.p.x,a.p.y,a.p.z,.9);aTerra(a,dt,.45,a.post=='fuig'?9:4)},
  grup(dt){if(!L.some(a=>a.k=='cabirol'))return;if(grup.st=='alerta'&&(grup.t-=dt)<0){let m=null;for(const a of L)if(a.k=='cabirol'&&(!m||dj(a)<dj(m)))m=a;const por=espant(40,23,11,3.4);if(dj(m)<por){grup.st='fuig';grup.dir=dir(m.p.x-ex,m.p.z-ez)+R(-.5,.5);crida(m,'cabirol')}else{grup.st='tranquil';for(const a of L)if(a.k=='cabirol'){a.st='menja';a.t=R(3,8)}}}}};
 // --- ocells
 const vola=(a,p,yaw,t,penja)=>{const A=a.p.clone(),B=p.clone(),d=A.distanceTo(B),g=a.k=='gaig';const n=V(-(B.z-A.z),0,B.x-A.x).normalize().multiplyScalar(R(-.18,.18)*d);a.vol={u:0,A,B,C:A.clone().lerp(B,.33).add(n).add(V(0,g?.06*d-.2:.10*d,0)),D:A.clone().lerp(B,.70).add(n.multiplyScalar(.6)).add(V(0,g?-.07*d:.02*d,0)),d:Math.max(.35,d/(g?7.5:d<4?3.6:6)),yaw,l:d,penja};a.st='vola';a.arbre=t;a.ala=0};
 const lliure=(A,B)=>{const dx=B.x-A.x,dz=B.z-A.z,l=Math.hypot(dx,dz);{const u=clamp(((ex-A.x)*dx+(ez-A.z)*dz)/(l*l||1)),m=Math.hypot(A.x+dx*u-ex,A.z+dz*u-ez);if(m<1.1&&Math.hypot(A.x-ex,A.z-ez)>1.1)return false}if(l<1)return true;let n=0;for(const[,t]of aprop((A.x+B.x)/2,(A.z+B.z)/2,l/2+1)){if(t.j)continue;const u=((t.x-A.x)*dx+(t.z-A.z)*dz)/(l*l);if(u<.04||u>.96)continue;if(Math.abs((t.x-A.x)*dz-(t.z-A.z)*dx)/l<t.R+.25)n++}return n==0};
 const PEU={pitroig:.061*.64,gaig:.059*1.2,mallerenga:.061*.62,petita:.061*.50,blava:.061*.54,plomall:.061*.55};
 // com li agrada un lloc a cada mallerenga; la petita, a més, vol bosc espès al voltant
 const gust=(k,x,z)=>{const m=MA[k];let q=m.hab(bio(x,z));if(m.endins&&q>.1){for(const[a,b]of[[11,0],[-11,0],[0,11],[0,-11]])q=Math.min(q,1-sm(.1,.5,bio(x+a,z+b)[3]));q*=1-.8*cami(x,z)}return q};
 const posa=(a,b)=>{const m=MA[a.k];b.penja=m&&b.g<.09&&r()<m.penja;b.p.y+=b.penja?-b.g-PEU[a.k]:PEU[a.k];return b};
 function lloc(a,x,z,d0,d1,h0,h1,fug){for(let n=0;n<16;n++){const an=fug!==undefined?fug+R(-.9,.9):r()*6.283,d=R(d0,d1),T=aprop(x+c_(an)*d,z+s_(an)*d,3.5,t=>F[t.a].br.length>4&&(MA[a.k]?MA[a.k].arb.includes(menaArb(t)):!t.j));if(!T.length)continue;const b=branca(T[r()*Math.min(3,T.length)|0][1],h0,h1);if(!b)continue;const pd=Math.hypot(b.p.x-ex,b.p.z-ez);if(pd<(a.k=='gaig'?2.4:1.2)||(n<11||pd<9)&&!lliure(a.p,b.p)||fug!==undefined&&Math.hypot(b.p.x-ex,b.p.z-ez)<6)continue;return posa(a,b)}}
 const O={g:{},
  neix(k,ini){const g=k=='gaig',G=MA[k],u=g?0:R(.33,.95);let n=g?1:N[k];for(let q=0;q<20;q++){const an=rumb(ini),d=ini?g?R(9,18):R(6,11):g?R(18,30):R(13,22),x=ex+c_(an)*d,z=ez+s_(an)*d;if(!ini&&!forav(x,z,g?20:14)||G&&gust(k,x,z)<u)continue;if(G)n=Math.max(2,Math.round(N[k]*gust(k,x,z)));const o={k,p:V(x,0,z)},H=g?[1.5,3.4]:[G.h[0],G.h[1]-.7],F0=[];for(let i=0;i<n;i++){const b=lloc(o,x,z,0,4,...H);if(b)F0.push(b)}if(F0.length<Math.max(1,n-2))continue;for(const b of F0){const a=crea(k,{st:'posat',obre:0,plega:0,ala:0,fre:0,puja:0,arbre:b.t,yaw:b.yaw,t:R(1,g?14:4),penja:b.penja,cx:x,cz:z,m2:0});a.p.copy(b.p)}if(G)O.g[k]={cx:x,cz:z,ct:R(3,8)};return 1}},
  frame(a,dt){const g=a.k=='gaig',d=Math.hypot(a.p.x-ex,a.p.z-ez,(a.p.y-alt(a.p.x,a.p.z)-1.5)*.7),por=g?espant(12,6.2,3.8,2):espant(4.2,2.2,1.5,.7);a.tic-=dt;a.crit-=dt;a.t-=dt;
   if(a.st=='vola'){const f=a.vol;f.u=Math.min(1,f.u+dt/f.d);const u=f.u,w=1-u,e=.001,bz=(u,o)=>{const w=1-u;return o.set(0,0,0).addScaledVector(f.A,w*w*w).addScaledVector(f.C,3*w*w*u).addScaledVector(f.D,3*w*u*u).addScaledVector(f.B,u*u*u)};bz(u,a.p);{const q=Math.hypot(a.p.x-ex,a.p.z-ez);if(q<1.1){const k=1.1/(q||.01);a.p.x=ex+(a.p.x-ex)*k;a.p.z=ez+(a.p.z-ez)*k}}const n=V(),m=V();bz(Math.min(1,u+.02),n);bz(Math.max(0,u-.02),m);n.sub(m).normalize();
    a.obre=Math.min(1,a.obre+dt*9);if(u>.965)a.obre=Math.max(0,1-(u-.965)*20);a.fre=sm(.80,.97,u);a.puja=n.y;const B=!g&&f.l>5&&(u*f.l*.9%1)>.55&&u<.75;a.plega+=((B?1:0)-a.plega)*Math.min(1,dt*22);if(!g&&B)a.p.y-=.05;a.ala+=dt*(g?a.fre>.3||u<.15?6.5:4.6:13);
    if(n.lengthSq()>.1){const ya=dir(n.x,n.z);a.yaw=u>.93?a.yaw+da(a.yaw,f.yaw)*Math.min(1,dt*12):ya;orienta(a,c_(a.yaw),clamp(n.y,-.7,.7)*(1-a.fre),-s_(a.yaw),0,1,0,Math.min(1,dt*10))}
    if(u>=1){a.st=f.terra?'terra':'posat';a.penja=f.penja;a.obre=0;a.fre=0;a.yaw=f.yaw;a.p.copy(f.B);a.t=g?R(6,14):R(.7,3.6);a.tic=.5}return}
   a.obre=0;mirar(a,dt*(g?1:2));orienta(a,c_(a.yaw),0,-s_(a.yaw),0,a.penja&&a.st!='terra'?-1:1,0,Math.min(1,dt*12));if(r()<dt*.12)a.tic=.5;a.incl=a.incl||0;if(r()<dt*.6)a.incl=R(-.25,.25);
   if(g){if(d<por){const b=lloc(a,a.p.x,a.p.z,14,34,2.5,7,Math.atan2(a.p.z-ez,a.p.x-ex));if(b){crida(a,'gaig');vola(a,b.p,b.yaw,b.t);return}}
    if(a.st=='terra'){a.ajup+=(((a.f+U.uT.value*.55)%1<.35?1:0)-a.ajup)*Math.min(1,dt*9);if(a.t<0){a.ajup=0;const b=lloc(a,a.p.x,a.p.z,3,16,1.8,5);if(b)vola(a,b.p,b.yaw,b.t);else a.t=3}return}a.ajup=0;
    if(a.t<0){const B=bio(a.p.x,a.p.z);if(r()<.6+.2*B[2]&&d>por*1.2){const an=r()*6.283,ve=calma>.2&&r()<.75,q=ve?R(2.8,5):R(3,9),dv=!ve&&r()<.7&&davant(R(7.5,11),.45),x=dv?dv[0]:(ve?ex:a.p.x)+c_(an)*q,z=dv?dv[1]:(ve?ez:a.p.z)+s_(an)*q;if(Math.hypot(x-ex,z-ez)>por*1.25&&bio(x,z)[3]<.35&&!aprop(x,z,.8)[0]){const p=V(x,alt(x,z)+PEU.gaig,z);if(lliure(a.p,p)){vola(a,p,r()*6.283,null);a.vol.terra=1;return}}}const b=calma>.2&&r()<.7&&lloc(a,ex,ez,3,8,1.5,3.4)||r()<.65&&lloc(a,...davant(R(7,11),.45),0,4,1.5,3.4)||lloc(a,a.p.x,a.p.z,5,16,1.6,4);if(b){if(r()<.3)crida(a,'gaig');vola(a,b.p,b.yaw,b.t)}else a.t=4}}
   else{a.ajup=a.st=='terra'?(a.ajup||0)+(((a.f+U.uT.value*.9)%1<.4?1:0)-(a.ajup||0))*Math.min(1,dt*12):0;const mou=d<por;if(mou||a.t<0){const G=MA[a.k],gr=O.g[a.k],f=mou?Math.atan2(a.p.z-ez,a.p.x-ex):undefined,lluny=Math.hypot(a.p.x-gr.cx,a.p.z-gr.cz)>5;let b=null;
     if(!mou&&r()<G.terra){const an=r()*6.283,q=R(.3,2.2),x=gr.cx+c_(an)*q,z=gr.cz+s_(an)*q,p=V(x,0,z);if(Math.hypot(x-ex,z-ez)>por*1.2&&bio(x,z)[3]<.35&&!aprop(x,z,.7)[0]&&lliure(a.p,p)){p.y=alt(x,z)+PEU[a.k];vola(a,p,r()*6.283,null);a.vol.terra=1;return}}if(!mou&&!lluny&&r()<.6&&a.arbre){b=branca(a.arbre,...G.h);if(b&&(!lliure(a.p,b.p)||b.p.distanceTo(a.p)>2.2||Math.hypot(b.p.x-ex,b.p.z-ez)<por))b=null;else if(b)posa(a,b)}if(!b)b=lluny&&!mou?lloc(a,gr.cx,gr.cz,0,3.5,...G.h):lloc(a,a.p.x,a.p.z,mou?4:0,mou?10:3.5,...G.h,f);if(b){vola(a,b.p,b.yaw,b.t,b.penja);if(mou&&gust(a.k,b.p.x,b.p.z)>.3){gr.cx=b.p.x;gr.cz=b.p.z}}else a.t=1.5}}},
  estol(k,dt){const G=O.g[k];if(!G||(G.ct-=dt)>0)return;G.ct=R(5,10)*(1-.3*calma);const A=L.filter(a=>a.k==k);if(!A.length)return;if(r()<.6)crida(A[r()*A.length|0],k);for(let n=0;n<14;n++){const an=r()*6.283,ve=calma>.15&&r()<.8,q=ve?R(1.5,7):R(6,12),dv=!ve&&r()<.9&&davant(R(3.5,6),.4),x=dv?dv[0]:(ve?ex:G.cx)+c_(an)*q,z=dv?dv[1]:(ve?ez:G.cz)+s_(an)*q,d=Math.hypot(x-ex,z-ez);if(!ve&&d<5||d>30||gust(k,x,z)<.33||!lloc({k,p:V(x,0,z)},x,z,0,2.5,...MA[k].h))continue;G.cx=x;G.cz=z;break}}};
 // --- picot garser: s'enfila pels troncs, hi busca cucs i, de tant en tant, hi repica
 const PT=.047;// del cos a l'escorça
 const K={
  punt:(t,h,an,o)=>{tronc(t,h,an,o);o.x+=c_(an)*PT;o.z+=s_(an)*PT;return o},
  // un tronc gros a la vista, i el costat que mira cap al caminant
  tria(x,z,d0,d1,de){const T=aprop(x,z,d1,t=>gros(t)&&t.a>3).filter(q=>q[0]>=d0);for(let n=0;n<14&&T.length;n++){const t=T[r()*T.length|0][1],e=Math.hypot(t.x-ex,t.z-ez);if(e<4)continue;const h=R(1.2,2.7),an=Math.atan2(ez-t.z,ex-t.x)+R(-.85,.85),p=K.punt(t,h,an,V());if(n<9&&!lliure(V(ex,0,ez),p)||de&&!lliure(de,p))continue;return{t,h,an,p}}return null},
  neix(ini){for(let n=0;n<16;n++){const an=rumb(ini),d=ini?R(7,13):R(14,22),x=ex+c_(an)*d,z=ez+s_(an)*d;if(!ini&&!forav(x,z,15))continue;const q=K.tria(x,z,0,6);if(!q)continue;const a=crea('picot',{st:'tronc',post:'quiet',arbre:q.t,h:q.h,an:q.an,yaw:0,obre:0,plega:0,ala:0,fre:0,puja:0,incl:0,cop:1,salt:0,t:R(1,3),reps:ini?1:0,vida:R(10,22)});a.p.copy(q.p);return a}},
  marxa(a,por){const f=Math.atan2(a.p.z-ez,a.p.x-ex);let q=null;if(por)for(let n=0;n<8&&!q;n++)q=K.tria(a.p.x+c_(f)*12,a.p.z+s_(f)*12,0,10,a.p);else q=calma>.2&&r()<.75&&K.tria(ex,ez,4,11,a.p)||r()<.85&&K.tria(...davant(R(6,9),.4),0,4,a.p)||K.tria(a.p.x,a.p.z,4,20,a.p);if(!q||q.t===a.arbre)return false;vola(a,q.p,dir(-c_(q.an),-s_(q.an)),q.t);a.desti=q;a.vida=R(10,22);a.post='quiet';a.cop=1;return true},
  repica(a){a.post='pica';a.tp=0;a.cops=COPS[r()*COPS.length|0];if(so){const w=so.animal('picot',a.p.x,a.p.y,a.p.z);if(w){a.cops=COPS[so.ult.picot]||a.cops;a.crit=w}}},
  frame(a,dt){if(a.st=='vola'){O.frame(a,dt);if(a.st!='vola'){const q=a.desti;a.st='tronc';a.arbre=q.t;a.h=q.h;a.an=q.an;a.t=R(.8,2);a.reps=r()<.7?1+(r()*3|0):0}return}
   const d=dj(a),por=espant(8,3.9,2.7,1.5),t=a.arbre;a.t-=dt;a.tic-=dt;a.crit-=dt;a.vida-=dt;
   if(d<por&&K.marxa(a,true))return;
   if(a.post=='pica'){// el bec toca just quan sona cada cop
    a.tp+=dt;const C=a.cops,n=C.length;let i=0;while(i<n&&C[i]<=a.tp)i++;if(i==n&&a.tp>C[n-1]+.12){a.post='quiet';a.cop=1;a.reps--;a.t=a.reps>0?R(1.6,4.5):R(1.5,4)}else{const t0=i?C[i-1]:C[0]-.09,t1=i<n?C[i]:C[n-1]+.12;a.cop=i<n?s_(PI*clamp((a.tp-t0)/(t1-t0)))*(i?1:.8):clamp((a.tp-t0)/(t1-t0))}}
   else if(a.post=='busca'){a.tp+=dt;const T=a.per,u=a.tp/T;a.cop=u<.72?sm(0,.6,u):1-sm(.72,1,u);if(u>=1){a.tp=0;a.per=R(.24,.6);if(so&&d<30)so.toc(a.p.x,a.p.y,a.p.z,R(.5,1));if(--a.n<0){a.post='quiet';a.cop=1;a.t=R(.5,2)}}}
   else if(a.salt>0){const u=Math.min(dt/.17,a.salt);a.salt-=u;a.h+=a.dh*u;a.an+=a.da*u;if(a.salt<=0){a.salt=0;a.t=--a.n>0?R(.10,.35):R(.6,2)}}
   else if(a.t<0){const q=r();if(a.reps>0&&so&&so.ef||a.reps>0&&q<.5)K.repica(a);else if(a.n>0){a.salt=1;a.dh=R(.07,.13);a.da=(a.gir||0)*R(.05,.25)}
    else if(a.vida<0&&K.marxa(a,false))return;else if(q<.40){a.post='busca';a.n=2+(r()*7|0);a.tp=0;a.per=.4}else if(q<.58)a.reps=1+(r()*3|0);else if(a.h<4.4*t.s){a.n=2+(r()*5|0);const o=da(a.an,Math.atan2(ez-t.z,ex-t.x));a.gir=Math.abs(o)>1.1?Math.sign(o):R(-1,1)}else{a.vida=0;a.t=1}}
   K.punt(t,a.h,a.an,a.p);const n0=c_(a.an),n1=s_(a.an);orienta(a,t.lx,1,t.lz,n0,0,n1,Math.min(1,dt*10));mirar(a,dt)}};
 // --- pit-roig: va a saltirons per terra i, com que és xafarder, segueix qui remena la fullaraca
 const S={
  sol(a,x,z){if(bio(x,z)[3]>.6||aprop(x,z,.7)[0]||Math.hypot(x-ex,z-ez)<1.1)return false;const p=V(x,alt(x,z)+PEU.pitroig,z);if(!lliure(a.p,p))return false;vola(a,p,r()<.6?dir(ex-x,ez-z)+R(-.9,.9):r()*6.283,null);a.vol.terra=1;a.n=R(2,5)|0;return true},
  neix(ini){for(let n=0;n<20;n++){const an=rumb(ini),d=ini?R(5,9):R(10,16),x=ex+c_(an)*d,z=ez+s_(an)*d;if(!ini&&!forav(x,z,12)||bio(x,z)[3]>.6||aprop(x,z,.8)[0])continue;const a=crea('pitroig',{st:'terra',obre:0,plega:0,ala:0,fre:0,puja:0,incl:0,salt:0,arbre:null,yaw:r()*6.283,t:R(.3,2),n:3});a.p.set(x,alt(x,z)+PEU.pitroig,z);return a}},
  frame(a,dt){if(a.st=='vola'){O.frame(a,dt);return}
   const d=dj(a),por=espant(4.2,1.7,1.05,.45);a.tic-=dt;a.crit-=dt;a.t-=dt;a.obre=0;
   if(d<por&&!(a.salt>0)){const f=Math.atan2(a.p.z-ez,a.p.x-ex);for(let n=0;n<6;n++){const an=f+R(-.8,.8),q=R(2.5,5);if(S.sol(a,a.p.x+c_(an)*q,a.p.z+s_(an)*q))return}const b=lloc(a,a.p.x,a.p.z,2,8,1,2.6,f);if(b){vola(a,b.p,b.yaw,b.t);return}}
   if(a.salt>0){a.salt-=dt/.15;const u=1-Math.max(0,a.salt),x=lerp(a.x0,a.x1,u),z=lerp(a.z0,a.z1,u);a.p.set(x,alt(x,z)+PEU.pitroig+.035*4*u*(1-u),z);if(a.salt<=0)a.t=--a.n>0?R(.05,.28):R(.8,2.6)}
   else if(a.t<0){a.ajup=0;const q=r();
    if(a.st=='posat'){if(q<.4&&!(a.crit>0)){crida(a,'pitroig');a.t=R(2.5,5)}else{const c=r()<.75?[ex,ez,2.2,4.5]:[a.p.x,a.p.z,1,5],an=c[0]==ex?Math.atan2(cfz,cfx)+R(-.8,.8):r()*6.283,e=R(c[2],c[3]);if(!S.sol(a,c[0]+c_(an)*e,c[1]+s_(an)*e))a.t=.4}return}
    if(a.n>0){let o=r()<.45?a.yaw+R(-.8,.8):d>4?dir(ex-a.p.x,ez-a.p.z)+R(-.6,.6):r()*6.283;for(const[e,t]of aprop(a.p.x,a.p.z,1))if(e<t.R+.4)o=dir(a.p.x-t.x,a.p.z-t.z)+R(-.5,.5);const l=R(.09,.17);a.yaw=o;a.x0=a.p.x;a.z0=a.p.z;a.x1=a.x0+c_(o)*l;a.z1=a.z0-s_(o)*l;a.salt=1}
    else if(d>5.5&&q<.65){for(let n=0;n<5;n++){const c=davant(R(2.4,4.4),.7);if(S.sol(a,...c))return}a.n=3}
    else if(q<.16){const b=lloc(a,a.p.x,a.p.z,0,5,1,2.4);if(b){vola(a,b.p,b.yaw,b.t);return}a.n=2}
    else if(q<.55){a.pica=R(.5,1.3);a.t=a.pica+.2}
    else if(q<.68&&!(a.crit>0)){crida(a,'pitroig');a.tic=.4;a.t=R(1.5,3)}else{a.n=2+(r()*5|0);a.tic=r()<.4?.4:0}}
   if(a.pica>0){a.pica-=dt;a.ajup=(a.ajup||0)+(((a.pica*2.6)%1>.4?1:0)-(a.ajup||0))*Math.min(1,dt*18)}else a.ajup=0;
   mirar(a,dt,d<4&&r()<.02?capA(a):undefined);orienta(a,c_(a.yaw),0,-s_(a.yaw),0,1,0,Math.min(1,dt*14))}};
 // --- guineu: travessa el bosc al trot, s'atura a ensumar i, si et descobreix, et mira un moment abans de fugir
 const W={
  neix(ini){for(let n=0;n<24;n++){const an=rumb(ini),d=ini?R(15,24):R(22,34),x=ex+c_(an)*d,z=ez+s_(an)*d;if(!ini&&!forav(x,z,24)||aprop(x,z,1.1)[0])continue;const a=crea('guineu',{st:'va',post:'trot',yaw:r()*6.283,t:12,vist:0});a.p.set(x,alt(x,z),z);W.tria(a);return a}},
  tria(a){const c=calma>.2&&r()<.8?(()=>{const n=r()*6.283,q=R(3.2,5.5);return[ex+c_(n)*q,ez+s_(n)*q]})():r()<.75?davant(R(10,15),.65):[a.p.x+R(-12,12),a.p.z+R(-12,12)];a.x1=c[0];a.z1=c[1];a.st='va';a.t=R(8,16);a.vel=r()<.7?1.9:.85},
  frame(a,dt){const d=dj(a),por=espant(22,8.5,4.8,2);a.t-=dt;let v=0;
   if(a.st!='fuig'&&a.st!='alerta'&&d<por){a.st='alerta';a.t=R(1.8,3.2)}
   if(a.st=='alerta'){a.post='alerta';mirar(a,dt,capA(a));const g=da(a.yaw,dir(ex-a.p.x,ez-a.p.z));if(Math.abs(g)>1.3)a.yaw+=Math.sign(g)*dt*1.2;if(a.t<0){if(d<por){a.st='fuig';a.dir=dir(a.p.x-ex,a.p.z-ez)+R(-.5,.5);so&&so.animal('corre',a.p.x,a.p.y,a.p.z,.6)}else W.tria(a)}}
   else if(a.st=='fuig'){a.post='fuig';v=7;a.yaw+=clamp(da(a.yaw,W.gira(a,a.dir,3.2)),-1,1)*Math.min(1,dt*6);mirar(a,dt,0);if(d>46)a.mort=1;else if(d>26&&a.t<-6)W.tria(a)}
   else if(a.st=='va'){a.post='trot';const e=Math.hypot(a.x1-a.p.x,a.z1-a.p.z);if(e<.8||a.t<0){a.st='para';a.post=r()<.62?'ensuma':'alerta';a.t=R(2.5,6)}else{v=a.vel;a.yaw+=clamp(da(a.yaw,W.gira(a,dir(a.x1-a.p.x,a.z1-a.p.z),1.7)),-1,1)*Math.min(1,dt*3.2)}mirar(a,dt)}
   else{if(a.t<0){if(a.post=='ensuma'&&r()<.45){a.post='alerta';a.t=R(1.5,3)}else W.tria(a)}mirar(a,dt,a.post=='alerta'&&d<18?capA(a):undefined)}
   a.v+=(v-a.v)*Math.min(1,dt*(v>3?3:5));if(a.v<.04)a.v=0;a.p.x+=c_(a.yaw)*a.v*dt;a.p.z-=s_(a.yaw)*a.v*dt;a.pas+=a.post=='fuig'?dt*(a.v/2.2+.5):a.v*dt/.80;
   const bx=c_(a.yaw)*.16,bz=-s_(a.yaw)*.16,y=(alt(a.p.x+bx,a.p.z+bz)+alt(a.p.x-bx,a.p.z-bz))/2-.008;a.y0=a.nou?y:a.y0+(y-a.y0)*Math.min(1,dt*12);a.p.y=a.y0+(a.post=='fuig'?Math.max(0,s_((a.pas%1)*2*PI-.6))*.13*clamp(a.v/7,0,1):0);aTerra(a,dt,.26,a.post=='fuig'?10:6)},
  // esquiva els arbres que té al davant
  gira(a,o,l){const fx=c_(a.yaw),fz=-s_(a.yaw);for(const[,t]of aprop(a.p.x+fx*l*.7,a.p.z+fz*l*.7,l)){if(t.j==2)continue;const x=t.x-a.p.x,z=t.z-a.p.z,f=x*fx+z*fz,q=x*-fz+z*fx;if(f>-.2&&f<l*1.6&&Math.abs(q)<.38+t.R)o+=(q>0?1:-1)*1.2*(1-f/(l*1.8))}return o}};
 // --- porcs senglars: una truja amb garrins que va furgant; d'on han passat queda la terra remoguda
 const fam={mare:null};
 const B={
  neix(ini){for(let n=0;n<40;n++){const an=rumb(ini),d=ini?R(24,38):R(32,48),x=ex+c_(an)*d,z=ez+s_(an)*d,b=bio(x,z);if(!ini&&!forav(x,z,40)||b[3]>.55||n<26&&r()>.35+.65*b[2]||aprop(x,z,1.6)[0])continue;
   const m=fam.mare=crea('senglar',{st:'furga',post:'furga',yaw:r()*6.283,t:R(5,10),vist:0});m.p.set(x,alt(x,z),z);m.m.esc=m.m.esc0*R(.96,1.04);const N1=TACT?2+(r()*2|0):3+(r()*3|0);
   for(let i=0;i<N1;i++){const a=crea('senglar',{gar:1,st:'segueix',post:'cam',yaw:r()*6.283,t:R(0,3),i});a.m.esc=a.m.esc0*R(.92,1.10);B.lloc(a,m);a.p.set(a.x1,alt(a.x1,a.z1),a.z1)}
   // el rastre: clapes que venen d'on tu ets cap a ells
   const nx=(ex-x)/d,nz=(ez-z)/d;for(let i=0;i<8;i++){const q=i*3.1+R(0,1.6),X=x+nx*q+R(-2.2,2.2),Z=z+nz*q+R(-2.2,2.2),D=Math.hypot(X-ex,Z-ez);if(D<4||!ini&&!forav(X,Z,22)||bio(X,Z)[3]>.8||aprop(X,Z,.7)[0])continue;remou(X,Z,R(.55,1.0),R(.55,.95))}return m}},
  lloc(a,m){for(let n=0;n<8;n++){const an=r()*6.283,q=R(.9,2.3);a.x1=m.p.x+c_(an)*q-c_(m.yaw)*.6;a.z1=m.p.z+s_(an)*q+s_(m.yaw)*.6;if(!aprop(a.x1,a.z1,.55)[0])return}},
  tria(a){a.x1=a.p.x+c_(a.yaw)*3;a.z1=a.p.z-s_(a.yaw)*3;for(let n=0;n<10;n++){const c=calma>.2&&r()<.7?(()=>{const an=r()*6.283,q=R(6,10);return[ex+c_(an)*q,ez+s_(an)*q]})():r()<.55?davant(R(13,20),.7):[a.p.x+R(-9,9),a.p.z+R(-9,9)];if(bio(c[0],c[1])[3]>.6||aprop(c[0],c[1],1)[0])continue;a.x1=c[0];a.z1=c[1];break}a.st='va';a.t=R(6,14)},
  frame(a,dt){const m=fam.mare,d=dj(a);a.t-=dt;let v=0;
   if(a.gar&&(!m||m.mort||!L.includes(m))){a.mort=1;return}
   if(!a.gar){const por=espant(28,12,7,3);
    if(a.st!='fuig'&&a.st!='alerta'&&Math.min(d,...L.filter(o=>o.gar).map(o=>dj(o)+.8))<por){a.st='alerta';a.t=R(1.6,3);if(so)so.animal('esbufec',a.p.x,a.p.y+.4,a.p.z)}
    if(a.st=='alerta'){a.post='alerta';mirar(a,dt,capA(a));const g=da(a.yaw,dir(ex-a.p.x,ez-a.p.z));if(Math.abs(g)>1.1)a.yaw+=Math.sign(g)*dt*1.1;if(a.t<0){if(d<por*1.1){a.st='fuig';a.t=R(9,14);a.dir=dir(a.p.x-ex,a.p.z-ez)+R(-.5,.5);if(so){so.animal('esbufec',a.p.x,a.p.y+.4,a.p.z,1.1);so.animal('garri',a.p.x,a.p.y+.2,a.p.z)}}else B.tria(a)}}
    else if(a.st=='fuig'){a.post='fuig';v=6.6;a.yaw+=clamp(da(a.yaw,W.gira(a,a.dir,4.2)),-1,1)*Math.min(1,dt*4.5);mirar(a,dt,0);if(d>58&&a.t<0)B.tria(a)}
    else if(a.st=='va'){a.post='cam';const e=Math.hypot(a.x1-a.p.x,a.z1-a.p.z);if(e<.9||a.t<0){a.st='furga';a.t=R(6,14)*(1-.3*calma);a.clapa=null}else{v=.95;a.yaw+=clamp(da(a.yaw,W.gira(a,dir(a.x1-a.p.x,a.z1-a.p.z),2.1)),-1,1)*Math.min(1,dt*1.8)}mirar(a,dt)}
    else{a.post='furga';mirar(a,dt,0);v=s_(U.uT.value*.7+a.f)>.75?.22:0;if(!a.clapa){const X=a.p.x+c_(a.yaw)*.62,Z=a.p.z-s_(a.yaw)*.62;a.clapa=remou(X,Z,R(.6,.95),.12)}a.clapa.m=Math.min(1,a.clapa.m+dt*.05);if((a.so_=(a.so_??R(1,4))-dt)<0){a.so_=R(3,8);if(so&&d<45){if(r()<.6)crida(a,'senglar');else so.animal('frec',a.p.x,a.p.y,a.p.z,.8)}}if(a.t<0){r()<.25?(a.clapa=null,a.st='va',a.x1=a.p.x+c_(a.yaw+R(-.8,.8))*2.2,a.z1=a.p.z-s_(a.yaw)*2.2,a.t=4):B.tria(a)}}
   }else{const f=m.st=='fuig',al=m.st=='alerta',D=Math.hypot(a.p.x-m.p.x,a.p.z-m.p.z);
    if(f){// en fila, darrere de la mare
     const q=1.15+.55*a.i,X=m.p.x-c_(m.yaw)*q+s_(m.yaw)*.35*(a.i%2?1:-1),Z=m.p.z+s_(m.yaw)*q+c_(m.yaw)*.35*(a.i%2?1:-1),e=Math.hypot(X-a.p.x,Z-a.p.z);a.post='fuig';v=clamp(4.5+e*1.6,3,8.2);a.yaw+=clamp(da(a.yaw,W.gira(a,dir(X-a.p.x,Z-a.p.z),2)),-1.5,1.5)*Math.min(1,dt*8);a.st='segueix';a.t=0;mirar(a,dt,0)}
    else if(al&&D<4){a.post='alerta';mirar(a,dt,capA(a))}
    else if(a.st=='furga'){a.post='furga';mirar(a,dt,0);if(a.t<0||D>4.2){B.lloc(a,m);a.st='segueix';a.t=5;if(so&&d<30&&r()<.10)crida(a,'garri')}}
    else{const e=Math.hypot(a.x1-a.p.x,a.z1-a.p.z);if(D>3.4&&(a.re=(a.re||0)-dt)<0){B.lloc(a,m);a.re=.8}if(e<.25||a.t<-6){a.st='furga';a.t=R(1.5,6);a.post=r()<.8?'furga':'cam'}else{a.post='cam';v=clamp(e*.9,.45,D>3?2.6:1.2);a.yaw+=clamp(da(a.yaw,W.gira(a,dir(a.x1-a.p.x,a.z1-a.p.z),.9)),-1.4,1.4)*Math.min(1,dt*5)}mirar(a,dt)}
    // no s'encavalquen ni passen pel mig de la mare
    for(const o of L){if(o===a||o.k!='senglar')continue;const x=a.p.x-o.p.x,z=a.p.z-o.p.z,l=Math.hypot(x,z)||.01,q=o.gar?.26:.62;if(l<q){const u=(q-l)*Math.min(1,dt*6);a.p.x+=x/l*u;a.p.z+=z/l*u}}}
   a.v+=(v-a.v)*Math.min(1,dt*(v>3?2.6:4));if(a.v<.04)a.v=0;a.p.x+=c_(a.yaw)*a.v*dt;a.p.z-=s_(a.yaw)*a.v*dt;const ab=a.pas%1;a.pas+=a.post=='fuig'?dt*(a.gar?a.v/1.5+1:a.v/2.5+.5):a.v*dt/(a.gar?.34:.92);const b=a.gar?.09:.30;
   const bx=c_(a.yaw)*b,bz=-s_(a.yaw)*b,y=(alt(a.p.x+bx,a.p.z+bz)+alt(a.p.x-bx,a.p.z-bz))/2-(a.gar?.004:.012);a.y0=a.nou?y:a.y0+(y-a.y0)*Math.min(1,dt*12);const sa=a.post=='fuig'?Math.max(0,s_((a.pas%1)*2*PI-.6))*(a.gar?.06:.12)*clamp(a.v/6,0,1):0,ba=a.post=='furga'&&a.v<.1?(a.gar?.022:.045):0;a.ba=(a.ba||0)+(ba-(a.ba||0))*Math.min(1,dt*4);a.p.y=a.y0+sa-a.ba;
   if(a.post=='fuig'&&!a.gar&&a.pas%1<ab&&d<45&&so)so.animal('corre',a.p.x,a.p.y,a.p.z,1);aTerra(a,dt,a.gar?.12:.42,a.post=='fuig'?9:4)}};
 // --- salamandra: només surt quan plou; camina a poc a poc i no fuig
 const H={
  neix(){if(U.uTe.value.y<.3)return;for(let n=0;n<24;n++){const c=davant(R(2.6,7),1),x=c[0],z=c[1];if(aprop(x,z,.5)[0]||L.some(a=>a.k=='salamandra'&&Math.hypot(a.p.x-x,a.p.z-z)<1.6))continue;const a=crea('salamandra',{st:'va',yaw:r()*6.283,t:R(1,6),vida:R(35,60),amp:0,vel:.05});a.o=a.yaw;a.p.set(x,alt(x,z),z);return a}},
  frame(a,dt){a.t-=dt;if(U.uTe.value.y<.05&&(a.vida-=dt)<0&&(dj(a)>4||(a.p.x-ex)*cfx+(a.p.z-ez)*cfz<0)){a.mort=1;return}
   if(a.t<0){a.st=a.st=='va'?'para':'va';a.t=a.st=='va'?R(4,10):R(3,8);if(a.st=='va')a.o=a.yaw+R(-.9,.9)}for(const[e,t]of aprop(a.p.x,a.p.z,.9))if(e<t.R+.22)a.o=dir(a.p.x-t.x,a.p.z-t.z);
   const v=a.st=='va'?a.vel:0;a.amp+=((v?1:0)-a.amp)*Math.min(1,dt*2);a.v=v*a.amp;a.yaw+=clamp(da(a.yaw,a.o),-1,1)*Math.min(1,dt*.7)*a.amp;a.pas+=a.v*dt/.085;a.cap=a.st=='para'?.12+.06*s_(U.uT.value*.6+a.f):0;a.p.x+=c_(a.yaw)*a.v*dt;a.p.z-=s_(a.yaw)*a.v*dt;a.p.y=alt(a.p.x,a.p.z)+.003;
   const c=c_(a.yaw),s=-s_(a.yaw),b=.07,e=(alt(a.p.x+c*b,a.p.z+s*b)-alt(a.p.x-c*b,a.p.z-s*b))/(2*b),l=(alt(a.p.x-s*b,a.p.z+c*b)-alt(a.p.x+s*b,a.p.z-c*b))/(2*b);orienta(a,c,e,s,s*l,1,-c*l,Math.min(1,dt*4));mirar(a,dt)}};
 // --- eriçó: remena la fullaraca a passets; si t'hi acostes es fa una bola, i s'obre al cap d'una estona de no moure't
 const I={
  neix(ini){for(let n=0;n<30;n++){const an=rumb(ini),d=ini?R(6,14):R(10,17),x=ex+c_(an)*d,z=ez+s_(an)*d,b=bio(x,z);if(!ini&&!forav(x,z,12)||b[3]>.7||n<18&&r()>.35+.65*b[2]||aprop(x,z,.6)[0])continue;const a=crea('erico',{st:'va',yaw:r()*6.283,t:R(3,8),bola:0,bo:0,vel:R(.17,.26),conf:0,so_:R(0,2)});a.o=a.yaw;a.p.set(x,alt(x,z),z);return a}},
  frame(a,dt){const d=dj(a),mou=Math.abs(d-(a.d0??d))/Math.max(dt,.001)>.25;a.d0=d;a.t-=dt;a.conf-=dt;a.so_-=dt;if(mou&&d<2)a.conf=Math.min(a.conf,1);const por=espant(6,2.7,1.5,.7)*(a.conf>0?.4:1);let v=0;
   if(a.st!='bola'&&d<por){a.st='bola';a.t=R(5,8);if(so)so.animal('erico',a.p.x,a.p.y,a.p.z,1.3)}
   if(a.st=='bola'){// primer treu una mica el morro i després s'obre del tot
    if(mou&&d<por*1.1)a.t=Math.max(a.t,3);a.bo=a.t<1.5?.62+.08*s_(U.uT.value*5):1;if(a.t<0){a.st='ensuma';a.t=R(1.5,3);a.bo=0;a.conf=14}}
   else{a.bo=0;if(a.t<0){if(a.st=='va'){a.st='ensuma';a.t=R(1.5,4.5);if(so&&d<12&&r()<.6)so.animal('erico',a.p.x,a.p.y,a.p.z,.7)}else{a.st='va';a.t=R(4,10);a.o=calma>.2&&d>1.6?dir(ex-a.p.x,ez-a.p.z)+R(-.4,.4):d>7&&r()<.7?(q=>dir(q[0]-a.p.x,q[1]-a.p.z))(davant(R(3,5),.6)):a.yaw+R(-1.2,1.2)}}
    if(a.st=='va'&&a.bola<.05){v=a.vel;for(const[e,t]of aprop(a.p.x,a.p.z,1.2))if(e<t.R+.30)a.o=dir(a.p.x-t.x,a.p.z-t.z)+R(-.3,.3);if(d<1)a.o=dir(a.p.x-ex,a.p.z-ez);if(a.so_<0){a.so_=R(.9,2.4);if(so&&d<14)so.animal('frec',a.p.x,a.p.y,a.p.z,.35)}}}
   a.post=a.st=='ensuma'?'ensuma':'cam';a.bola+=clamp(a.bo-a.bola,-dt*.8,dt*3.4);a.yaw+=clamp(da(a.yaw,a.o),-1,1)*Math.min(1,dt*1.6)*(v?1:0);a.v+=(v-a.v)*Math.min(1,dt*(v?5:10));if(a.v<.01)a.v=0;a.p.x+=c_(a.yaw)*a.v*dt;a.p.z-=s_(a.yaw)*a.v*dt;a.pas+=a.v*dt/.082;
   const bx=c_(a.yaw)*.05,bz=-s_(a.yaw)*.05,y=(alt(a.p.x+bx,a.p.z+bz)+alt(a.p.x-bx,a.p.z-bz))/2;a.y0=a.nou?y:a.y0+(y-a.y0)*Math.min(1,dt*12);a.p.y=a.y0-.002;aTerra(a,dt,.09,6);mirar(a,dt)}};
 // --- gripau: surt amb la pluja i rauca; si l'atabales fa uns quants salts i, si l'atrapes, s'infla
 const J={
  neix(){if(U.uTe.value.y<.3)return;for(let n=0;n<24;n++){const c=davant(R(3,8),1),x=c[0],z=c[1];if(aprop(x,z,.5)[0]||L.some(a=>a.k=='gripau'&&Math.hypot(a.p.x-x,a.p.z-z)<2))continue;const a=crea('gripau',{st:'seu',yaw:r()*6.283,t:R(1,5),vida:R(35,60),amp:0,inf:0,n:0,salt:0,ca:R(1,6)});a.o=a.yaw;a.p.set(x,alt(x,z),z);return a}},
  frame(a,dt){const d=dj(a),por=espant(2.6,1.35,.8,.35);a.t-=dt;a.crit-=dt;if(U.uTe.value.y<.05&&(a.vida-=dt)<0&&(d>4||(a.p.x-ex)*cfx+(a.p.z-ez)*cfz<0)){a.mort=1;return}
   if((a.ca-=dt)<0){a.ca=r()<.55?R(.8,2):R(5,12);if(so&&d<18&&!(a.salt>0))crida(a,'gripau')}
   const arb=()=>{for(const[e,t]of aprop(a.p.x,a.p.z,1))if(e<t.R+.28)a.o=dir(a.p.x-t.x,a.p.z-t.z)+R(-.4,.4)};let v=0,al=0;
   if(a.salt>0){a.salt+=dt/.34;const u=Math.min(1,a.salt);a.p.x=lerp(a.x0,a.x1,u);a.p.z=lerp(a.z0,a.z1,u);al=.075*4*u*(1-u);if(u>=1){a.salt=0;a.t=a.n>0?R(.12,.4):R(3,7);a.st='seu'}}
   else if(d<por&&a.n<=0&&!(a.cans>0)){a.n=2+(r()*2|0);a.cans=R(6,10);a.t=0;a.o=dir(a.p.x-ex,a.p.z-ez)+R(-.6,.6)}
   else if(a.n>0){a.yaw+=clamp(da(a.yaw,a.o),-1,1)*Math.min(1,dt*9);if(a.t<0&&Math.abs(da(a.yaw,a.o))<.35){a.n--;arb();const l=R(.16,.26);a.x0=a.p.x;a.z0=a.p.z;a.x1=a.x0+c_(a.o)*l;a.z1=a.z0-s_(a.o)*l;a.salt=.001}}
   else{if(a.t<0){a.st=a.st=='va'?'seu':'va';a.t=a.st=='va'?R(3,7):R(4,10);if(a.st=='va'){a.o=a.yaw+R(-1,1);if(r()<.25)a.n=1}}arb();if(a.st=='va'&&a.inf<.1)v=.055}
   a.cans-=dt;a.inf+=((d<por*1.1&&a.n<=0&&!(a.salt>0)?1:0)-a.inf)*Math.min(1,dt*1.6);a.amp+=((v?1:0)-a.amp)*Math.min(1,dt*3);a.v=v*a.amp;if(v)a.yaw+=clamp(da(a.yaw,a.o),-1,1)*Math.min(1,dt*.9);a.pas+=a.v*dt/.07;a.p.x+=c_(a.yaw)*a.v*dt;a.p.z-=s_(a.yaw)*a.v*dt;
   const y=alt(a.p.x,a.p.z)+.001;a.y0=a.nou?y:a.y0+(y-a.y0)*Math.min(1,dt*16);a.p.y=a.y0+al+.006*a.inf;const c=c_(a.yaw),s=-s_(a.yaw),b=.05,e=(alt(a.p.x+c*b,a.p.z+s*b)-alt(a.p.x-c*b,a.p.z-s*b))/(2*b),l=(alt(a.p.x-s*b,a.p.z+c*b)-alt(a.p.x+s*b,a.p.z-c*b))/(2*b);orienta(a,c,e*.8,s,s*l,1,-c*l,Math.min(1,dt*6));mirar(a,dt,d<2?capA(a):undefined)}};
 const NEIX={erico:I.neix,gripau:J.neix,senglar:B.neix,pitroig:S.neix,guineu:W.neix,salamandra:H.neix,picot:K.neix,esquirol:E.neix,cabirol:C.neix,gaig:i=>O.neix('gaig',i),...Object.fromEntries(Object.keys(MA).map(k=>[k,i=>O.neix(k,i)]))},LL={erico:30,gripau:14,senglar:90,pitroig:26,guineu:60,salamandra:11,picot:42,esquirol:34,cabirol:98,gaig:44,mallerenga:34,petita:34,blava:34,plomall:34},TE={erico:[4,12],gripau:[1,4],senglar:[12,28],pitroig:[2,6],guineu:[8,20],salamandra:[1,3],picot:[3,8],esquirol:[2,6],cabirol:[20,45],gaig:[3,9],mallerenga:[3,7],petita:[2,5],blava:[2,6],plomall:[2,6]};
 const f3=V();
 const rap=[];return{L,O,grup,rap,get calma(){return calma},*prepara(){for(const k of prepara()){const m=nou(k);m.esc0=m.esc;m.u.uM.value.makeScale(0,0,0);sc.add(m.o);escalfa.push(m);yield k}},tronc,aprop,crea,branca,crida,vola,K,
  gust,MA,
  set so(s){so=s;if(s)s.escau=k=>MA[k]?gust(k,ex,ez):k=='senglar'||k=='gripau'?+(L.some(a=>a.k==k)):1;if(s)s.lloc=k=>{if(k=='picot')return null;const A=L.filter(a=>a.k==k&&!(a.crit>0));if(!A.length)return null;const a=A[r()*A.length|0];return{x:a.p.x,y:a.p.y+.2,z:a.p.z,fet:d=>a.crit=d}}},
  neteja(){while(L.length)treu(L[0]);fam.mare=null},remou,clapes:FU,
  // primers animals, abans d'entrar al bosc
  comenca(x,z){this.neteja();FU.fill(null);ex=x;ez=z;for(const k in NEIX)for(let i=0;i<(k=='cabirol'||MA[k]?1:N[k]);i++)NEIX[k](true)||NEIX[k](true);for(const k in espera)espera[k]=R(1,4)},
  frame(dt,e,cam){if(escalfa.length&&escalfa.fet){for(const m of escalfa){m.o.removeFromParent();(reserva[m.k]||=[]).push(m)}escalfa=[]}escalfa.fet=1;ex=e.x;ez=e.z;const v=Math.hypot(e.vx,e.vz);per=v>3.2||e.brogit>0?1.6:e.aj>.5?.6:1;calma=e.aj>.5&&v<.25&&!(e.brogit>0)?Math.min(1,calma+dt/14):Math.max(0,calma-dt*(v>1.5?1:.25));cam.getWorldDirection(f3);const l=Math.hypot(f3.x,f3.z)||1;cfx=f3.x/l;cfz=f3.z/l;
   for(const k in NEIX){const n=L.reduce((s,a)=>s+(a.k==k),0),m=k=='cabirol'||MA[k]?1:N[k];if(n<m&&(espera[k]-=dt*(1+2*calma))<0){NEIX[k](false);espera[k]=R(...TE[k])}}
   C.grup(dt);clapes(dt);for(const k in MA)O.estol(k,dt);const T=U.uT.value,px=1/Math.tan(cam.fov*PI/360);let no=0;const OA=oA.array,OB=oB.array;rap.length=0;nq++;VEL.uK.value=OBT/Math.max(dt,.004);const sx=U.uSun.value.x/U.uSun.value.y,sz=U.uSun.value.z/U.uSun.value.y;
   for(let i=L.length-1;i>=0;i--){const a=L[i],k=a.k,d=dj(a);if(d>LL[k]||a.mort||k!='cabirol'&&k!='guineu'&&k!='senglar'&&v>.8&&d>17&&(a.p.x-ex)*cfx+(a.p.z-ez)*cfz<-.2*d){treu(a);continue}if(!a.fix)(k=='esquirol'?E:k=='cabirol'?C:k=='picot'?K:k=='pitroig'?S:k=='guineu'?W:k=='senglar'?B:k=='salamandra'?H:k=='erico'?I:k=='gripau'?J:O).frame(a,dt);
    const dx=a.p.x-cam.position.x,dy=a.p.y-cam.position.y,dz=a.p.z-cam.position.z,b=dx*f3.x+dy*f3.y+dz*f3.z,D=Math.hypot(dx,dy,dz),vis=b>-a.m.r&&b>D*.25-a.m.r*1.5;a.m.o.visible=vis;
    (POS[k]||POS.ocell)(a,T);const ra=k=='guineu'||k=='senglar'?a.post=='fuig'?34:a.v>.3?22:5:k=='salamandra'?8:k=='erico'?18:k=='gripau'?a.salt>0?40:9:k=='cabirol'?a.post=='fuig'?30:4.5:k=='esquirol'?a.v>.3?45:9:a.st=='vola'?60:a.post=='pica'?400:a.post=='busca'?60:16;if(vis)a.m.ant();if(vis||a.nou)a.m.ossos(a.nou?1:Math.min(1,dt*ra));a.nou=false;if(!vis)continue;
    Mx.compose(a.p,a.q,X.setScalar(a.m.esc));a.m.u.uM.value.copy(Mx);let mo=a.m.corre();if(a.iv!==nq-1||mo>1.5||a.nn!==a.m){a.m.ant();mo=0}else{const ve=Math.max(mo/dt,a.st=='vola'?5:a.post=='pica'?1.5:0);if(OBT&&ve>.8&&ve*OBT/D>.0016)rap.push(a)}a.iv=nq;a.nn=a.m;a.m.capes(D/(k=='cabirol'||k=='senglar'&&!a.gar?9:k=='senglar'?4.5:k=='guineu'?6.5:k=='esquirol'?3.6:2.6),1/px*.65);
    const h=Math.max(0,a.p.y-alt(a.p.x,a.p.z)),se=k=='senglar',g=k=='cabirol'||se&&!a.gar,gu=k=='guineu';if(no<NO&&h<(g?1:.5)&&d<30){const j=no*4,z=g?.52*a.m.esc:gu?.34:se?.19:k=='esquirol'?.12:k=='salamandra'?.09:k=='erico'?lerp(.125,.085,a.bola):k=='gripau'?.075:.07,hh=g?se?.45:.62:gu?.3:se?.15:k=='salamandra'?.01:k=='gripau'?.02:.05;OA[j]=a.p.x-sx*hh*.35;OA[j+1]=a.p.z-sz*hh*.35;OA[j+2]=-a.yaw;OA[j+3]=z*1.25;OB[no*2]=z*(g||gu||se?.62:k=='salamandra'?.45:.8);OB[no*2+1]=.55*(1-h/(g?1:.5));no++}}
   oi.instanceCount=no;omO.visible=no>0;oA.needsUpdate=oB.needsUpdate=true}}}
