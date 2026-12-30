// Fusta morta que es toca: troncs caiguts, soques i troncs partits. S'hi topa, s'hi puja o s'hi salta per sobre
export const PAS=.24,COS=.22;// graó que es puja sense saltar i mig cos del caminant, en metres
// punts [x, z, alçada de l'eix, radi] d'un tronc caigut, iguals que els del model (vegeu mL a arbres.js)
export function punts(t,f){const c=Math.cos(t.a),s=Math.sin(t.a),ci=Math.cos(t.inc),si=Math.sin(t.inc),n=f.P.length-1,o=[];for(let i=0;i<=n;i+=2){const[a,b,z]=f.P[i],X=(a*ci-b*si)*t.L,Y=(a*si+b*ci)*t.L,Z=z*t.L;o.push([t.x+X*c-Z*s,t.z+X*s+Z*c,t.y+Y,f.z(i/n)*t.L])}return o}
// què hi ha a (x, z) per a uns peus a l'alçada y: h, alçada de la fusta que es trepitja (-Infinity si no n'hi ha), i cap on i quant empeny
const O={h:0,ux:0,uz:0,q:0,n:0},cop=(x,z,y,px,pz,cim,R,eix)=>{const a=x-px,b=z-pz,d=Math.hypot(a,b);if(d>R+COS)return;
 if(cim<=y+PAS){if(d<R)O.h=Math.max(O.h,eix===null?cim:eix+Math.sqrt(R*R-d*d));return}
 const q=R+COS-d;if(q>O.q){O.q=q;O.ux=d>1e-4?a/d:1;O.uz=d>1e-4?b/d:0}};
export function toca(L,x,z,y){O.h=-Infinity;O.q=0;for(const t of L){if(t.S){let m=1e9,k=0,u=0;const S=t.S;if(Math.hypot(t.x-x,t.z-z)>t.L*.75+1)continue;for(let i=0;i<S.length-1;i++){const A=S[i],B=S[i+1],dx=B[0]-A[0],dz=B[1]-A[1],w=Math.min(1,Math.max(0,((x-A[0])*dx+(z-A[1])*dz)/(dx*dx+dz*dz||1))),d=Math.hypot(A[0]+dx*w-x,A[1]+dz*w-z);if(d<m){m=d;k=i;u=w}}
   const A=S[k],B=S[k+1],e=A[2]+(B[2]-A[2])*u,R=A[3]+(B[3]-A[3])*u;if(e-R<y+1.7)cop(x,z,y,A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,e+R,R,e)}
  else cop(x,z,y,t.x,t.z,t.cim,t.R,null)}return O}
