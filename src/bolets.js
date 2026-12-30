// Rossinyols (Cantharellus cibarius): quatre edats, sis formes per edat, amb plecs decurrents bifurcats de veritat
import*as THREE from'three';import{mat}from'./llum.js';import{Inst}from'./arbres.js';import{rng,lerp,sm,clamp,VAR,CC,erolC,bolets,SP}from'./mon.js';import{model}from'./models.js';
const PI2=Math.PI*2,bez=(a,b,c,d,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*d[i])};
const ED=[// alçada, peu, base, on comença el barret, vora y, centre y, control inferior, ondulació, gruix vora
 {H:.92,rs:.215,rb:.25,y0:.52,ym:.60,yc:.92,w:.025,wy:.02,fr:0,th:.075},
 {H:.98,rs:.135,rb:.12,y0:.60,ym:.80,yc:.95,w:.06,wy:.05,fr:.004,th:.055},
 {H:.88,rs:.125,rb:.100,y0:.34,ym:.80,yc:.69,w:.12,wy:.065,fr:.012,th:.040},
 {H:.76,rs:.130,rb:.100,y0:.24,ym:.72,yc:.45,w:.17,wy:.085,fr:.026,th:.032}];
export function rossinyol(ed,v,det){const r=rng(ed*991+v*57+13),e=ED[ed],A=[320,88,26][det],NS=[16,7,3][det],NU=[46,14,5][det],NR=[7,3,1][det],NT=[30,10,3][det],j=()=>.85+.3*r();
 const H=e.H*(.88+.24*r()),rs=e.rs*j(),rb=e.rb*j(),y0=e.y0*H/e.H*(.9+.2*r()),ym=e.ym*H/e.H,yc=e.yc*H/e.H*(.96+.08*r()),th=e.th*j(),R=.5;
 const h=[];const n=[3+(r()*2|0),5+(r()*2|0),2,7+(r()*3|0),11+(r()*5|0)];const p=n.map(()=>r()*PI2),am=n.map(()=>.7+.6*r());
 const on=a=>.55*am[0]*Math.sin(n[0]*a+p[0])+.34*am[1]*Math.sin(n[1]*a+p[1])+.40*am[2]*Math.sin(a*2+p[2])+.25*Math.sin(a+p[3]),on2=a=>.6*am[1]*Math.sin(n[0]*a+p[0]+1.1)+.5*am[2]*Math.sin(n[1]*a+p[2])+.35*Math.sin(a+p[1]),fr=a=>Math.sin(n[3]*a+p[3]+.8*Math.sin(a*2))+.6*Math.sin(n[4]*a+p[4]+Math.sin(3*a));
 const esq=ed==3||(ed==2&&r()<.35)?Array.from({length:1+r()*2|0},()=>[r()*PI2,.05+.07*r(),.10+.16*r()]):[]; // vora esquinçada
 // plecs: 16 línies al peu que es bifurquen dues vegades fins a la vora
 const N0=[13,14,16,17][ed],P16=[],P32=[],P64=[],b1=[],b2=[];for(let i=0;i<N0;i++)P16.push((i+.5*r())/N0*PI2);for(let i=0;i<N0*2;i++){P32.push((i+.55*r()-.1)/(N0*2)*PI2);b1.push(.02+.40*r())}for(let i=0;i<N0*4;i++){P64.push((i+.5*r())/(N0*4)*PI2);b2.push(.34+.42*r())}
 const linia=(k,s)=>lerp(lerp(P16[k>>2],P32[k>>1],sm(b1[k>>1],b1[k>>1]+.26,s)),P64[k],sm(b2[k>>1],b2[k>>1]+.28,s));
 const plec=(a,s,rad)=>{const M=N0*4,w=lerp(.013,.0085,s)*(ed==0?.8:1);let m=0,k0=Math.floor(a/PI2*M);for(let q=-6;q<=5;q++){const k=((k0+q)%M+M)%M;let d=Math.abs(linia(k,s)-a);if(d>Math.PI)d=PI2-d;const x=d*Math.max(rad,.05)/w;if(x<2.4)m=Math.max(m,Math.exp(-x*x))}return m};
 const inc=(r()-.5)*.24,di=r()*PI2,tor=(r()-.5)*.5;const P=[],C=[];
 const posa=(rad,y,a,k,c)=>{const o=on(a),q=k*k;let R1=rad*(1+e.w*o*q)+e.fr*fr(a)*q*q*.5,Y=y+e.wy*on2(a)*q*(.4+.6*k)+e.fr*.45*fr(a)*k**6;for(const[a0,w,d]of esq){let u=Math.abs(a-a0);if(u>Math.PI)u=PI2-u;R1*=1-d*sm(w,0,u)*sm(.55,1,k)}const b=inc*Math.max(0,Y)*Math.max(0,Y)*.8;const A2=a+tor*Y;P.push(Math.cos(A2)*R1+Math.cos(di)*b,Y,Math.sin(A2)*R1+Math.sin(di)*b);C.push(...c)};
 const anell=(rad,y,k,f)=>{for(let i=0;i<A;i++){const a=i/A*PI2;f(a,rad,y,k)}};
 const pla=[.955,.715,.24],vl=[.80,.50,.12],pe=[.95,.80,.46],br=[.40,.24,.10];const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],clamp(t)));
 // sota del barret: corba de Bézier entre el peu i la vora
 const a0=[rs,y0],a1=[rs*1.05,y0+(ym-y0)*(ed<2?.75:.42)],a2=[R*(ed==0?.80:ed==1?.55:.66),ym-th*(ed==0?-.9:ed==1?.5:.6)-(ed>1?.02:0)],a3=[R,ym];let F=0;
 for(let i=0;i<=NS;i++){const t=i/NS,y=y0*t,rad=lerp(rb,rs,sm(0,.7,t))*(1+.10*Math.sin(t*5+p[0]));anell(rad*(i==0?.35:1),y-(i==0?.03:0),0,(a,rad,y)=>{const s=sm(.45,1,t),g=(s>0?plec(a,0,rad)*s:0),fi=.5+.5*Math.sin(a*23+p[1]+t*4);posa(rad*(1+.03*Math.sin(a*3+p[2])+.012*fi)+g*.007,y,a,0,[...mix(mix(mix(pe,br,sm(.18,.0,t)*.8),pla,sm(.25,.95,t)),vl,.16*(1-g)*s+.07*fi),0,.62+.38*sm(0,.3,t)])});F++}
 for(let i=1;i<=NU;i++){const t=i/NU,[rad,y]=bez(a0,a1,a2,a3,t),k=clamp((rad-rs)/(R-rs)),[x1,y1]=bez(a0,a1,a2,a3,Math.min(1,t+.01)),[x0,y2]=bez(a0,a1,a2,a3,t-.01);let nx=(y1-y2),ny=-(x1-x0);const l=Math.hypot(nx,ny);nx/=l;ny/=l;const al=.021*sm(0,.12,t)*sm(1,.90,t)*[.7,.85,1,1.05][ed]+.004*sm(1,.92,t);anell(rad,y,k,(a)=>{const g=plec(a,t,rad*(1+e.w*on(a)*k*k)),d=(g-.35)*al;posa(rad+nx*d,y+ny*d,a,k,[...mix(vl,pla,.12+g*.95),sm(.70,1,k),(.58+.42*g)])});F++}
 for(let i=1;i<=NR;i++){const b=i/NR*Math.PI,c=Math.cos(b),s=Math.sin(b);anell(R+s*th*.45,ym+th*.5*(1-c),1,(a,rad,y)=>posa(rad,y,a,1,[...mix(pla,[.97,.71,.20],.6),1,1]));F++}
 const t0=[R,ym+th],t3=[0,yc],t1=ed<2?[R*(ed==0?1.02:.86),lerp(ym,yc,ed==0?.72:1.0)+th*.5]:[R*.70,ym+th*(ed==2?1.4:.4)],t2=ed<2?[R*.55,yc+(ed==1?.02:.0)]:[R*.24,yc+(ed==2?.02:-.0)];
 for(let i=1;i<=NT;i++){const t=i/NT,[rad,y]=bez(t0,t1,t2,t3,t),k=rad/R;anell(Math.max(rad,.0008),y,k,(a,rad,y)=>{const f=.5+.5*Math.sin(a*41+p[2]+3*Math.sin(a*7+k*5)),g=.5+.5*Math.sin(a*9+p[4]+k*7);const ce=sm(.60,.0,k)*(ed<2?.18:.62);posa(rad,y+.0025*(f-.5)*sm(0,.4,k)+.006*(g-.5)*sm(0,.3,k),a,k*1,[...mix(mix([.955,.68,.19],[.84,.52,.10],ce+.14*f*sm(.2,.8,k)+.12*g),[.975,.76,.30],sm(.86,1,k)*.6),sm(.62,1,k),1-ce*(ed<2?.15:.55)])});F++}
 const I=[];for(let i=0;i<F-1;i++)for(let q=0;q<A;q++){const a=i*A+q,b=i*A+(q+1)%A;I.push(a,a+A,b,b,a+A,b+A)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('col',new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new Float32Array(C),5),3,0));g.setAttribute('tra',new THREE.InterleavedBufferAttribute(g.attributes.col.data,2,3));{const E=new Float32Array(P.length);for(let i=0;i<E.length;i+=3){E[i]=1;E[i+1]=.32}g.setAttribute('esp',new THREE.BufferAttribute(E,3))}g.setIndex(I);g.computeVertexNormals();return g}
// geometria de qualsevol espècie: v = espècie·24 + edat·6 + variant
export const geom=(v,det)=>{const s=v/24|0,e=(v%24)/VAR|0;return s?model(SP[s],e,v%VAR,det):rossinyol(e,v%VAR,det)};
const VF=`varying vec3 vP,vN,vO;varying vec3 vC;varying vec2 vTr;varying float vT;varying vec3 vE;`,FF=`${VF}// de lluny, un bolet ocupa menys d'un píxel i els valors interpolats se surten de mida a les vores: cal tornar-los a lloc
uniform float uProp;void main(){vec3 N=vN/max(length(vN),1e-4),C=clamp(vC,0.,1.),Es=clamp(vE,0.,1.);vec2 Tr=clamp(vTr,0.,1.);if(!gl_FrontFacing)N=-N;float d=length(uCam-vP);vec3 q=vO*6.+vT*17.;vec4 n=texture2D(uN,q.xz*.5+q.y*.31),n2=texture2D(uN,q.xy*1.9+q.z*1.3),n3=texture2D(uN,q.zy*.17+vT*7.);
 vec3 c=C;c=pow(c,vec3(2.2));c=mix(c,c*mix(vec3(.88,.84,.76),vec3(1.05,.80,.45),Es.x),smoothstep(.45,.75,n3.g)*.45);if(Es.z>.5){vec2 g=vO.xz*46.,i=floor(g),u=fract(g)-.5;float r=fract(sin(dot(i,vec2(12.9,78.2)))*43758.5);float p=smoothstep(.40,.18,length(u+.18*vec2(r-.5,fract(r*7.)-.5)));c*=1.-.42*p*smoothstep(2.6,.5,d);}c*=.84+.28*n.g+.10*n2.a;c=mix(c,vec3(.95,.62,.20),(vT-.5)*.35*step(.5,vT)*step(.99,Es.x));c=mix(c,c*vec3(.62,.42,.28),smoothstep(.68,.80,n.a*.55+n2.b*.45)*mix(.30,.65,Es.x));
 float f=smoothstep(3.,.4,d);float h=n2.a*.5+n.a*.5;N=relleu(vP,N,dFdx(h)*.0016*f,dFdy(h)*.0016*f);float ao=Tr.y*mix(1.,.45,uProp*smoothstep(.10,-.05,vO.y));float t=.22+.62*Tr.x;
 vec3 V=normalize(uCam-vP);float w=dot(N,uSun);vec3 e=c*mix(vec3(.30,.31,.27),vec3(.90,.61,.19),Es.x)*(.42+.30*Tr.x)*ao;gl_FragColor=vec4(llum(c*1.18,N,vP,ao,t,Es.y,mix(14.,46.,smoothstep(.4,.9,Es.y)))+e*exp(-d*.05),1.);}`;
export function fesBolets(sc){const m=mat({uni:{uProp:{value:1}},side:THREE.DoubleSide,vs:`attribute vec4 iA,iB;attribute vec3 col;attribute vec2 tra;attribute vec3 esp;${VF}void main(){float ca=cos(iB.x),sa=sin(iB.x);mat2 G=mat2(ca,sa,-sa,ca);vec3 p=position,N=normal;vO=position;p.xz=G*p.xz;N.xz=G*N.xz;p.xz+=iB.zw*p.y*(.5+.5*p.y);N=normalize(N-vec3(0.,dot(N.xz,iB.zw)*.7,0.));float dd=length(iA.xyz-uCam);float s=iA.w*(1.+clamp((dd-9.)*.022,0.,.75));vP=p*s+iA.xyz;vN=N;vC=col;vTr=tra;vE=esp;vT=iB.y;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fs:FF,ombra:'void main(){}'});
 const I={},cua=[],us=new Map(),MAX0=54;let tic=0;const inst=(v,d)=>{const k=v*3+d;if(!d)us.set(k,tic);return I[k]||(I[k]=new Inst(sc,[geom(v,d)],[m],[24,90,260][d]))};for(let v=0;v<24;v++)for(const d of[2,1])inst(v,d);
 // el detall màxim ocupa molta memòria: només es fa per als bolets de prop, i es llencen els que fa més que no es veuen
 const net=()=>{if(us.size<=MAX0)return;for(const[k]of[...us].sort((a,b)=>a[1]-b[1])){if(us.size<=MAX0)break;if(I[k]&&I[k].n)continue;if(I[k]){I[k].treu(sc);delete I[k]}us.delete(k)}};
 // la resta de models es fan a estones, sense aturar el joc; si en cal un abans, es fa al moment
 for(const d of[2,1])for(let s=0;s<SP.length;s++)for(let e=0;e<4;e++)for(let q=0;q<(s?3:VAR);q++)cua.push([s*24+e*VAR+q,d]);
 const collits=new Set();const o={collits,cua,prepara(ms){const t=performance.now();while(cua.length&&performance.now()-t<ms)inst(...cua.shift())},llista:[],mat:m,neteja(){collits.clear()},
  // pr: visor de la càmera {x,z: cap on es mira, k: augments}; dins del que s'hi veu, el detall és com si fos més a prop
  mou(x,z,pr){tic++;for(const k in I)I[k].buida();const L=o.llista=[];const a=Math.floor(x/CC),b=Math.floor(z/CC);for(let j=b-3;j<=b+3;j++)for(let i=a-3;i<=a+3;i++){const e=erolC(i,j);if(!e||Math.hypot(e.x-x,e.z-z)>58)continue;for(const k of bolets(e)){if(collits.has(k.id))continue;const d=Math.hypot(k.x-x,k.z-z);if(d>56)continue;if(d<14&&!us.has(k.v*3)){us.set(k.v*3,tic);cua.unshift([k.v,0])}else if(d<14)us.set(k.v*3,tic);const q=pr&&((k.x-x)*pr.x+(k.z-z)*pr.z)>d*.94?d/pr.k:d;inst(k.v,q<2.6&&d<14?0:q<9?1:2).posa(k.x,k.y,k.z,k.d*.01,k.rot,k.to,k.lx,k.lz);if(d<5)L.push(k)}}for(const k in I)I[k].fi();net()}};o.models=I;return o}
// material per als bolets solts (a la mà i dins del cistell)
export const FRAG=FF,VARI=VF;
