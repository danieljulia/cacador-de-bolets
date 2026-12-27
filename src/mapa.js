// Mapa del bosc: tipus de bosc pintats i dibuixats amb símbols, nord a dalt (-z)
import{bio,cami,rng}from'./mon.js';
export const TIPUS=[{nom:'Avetosa',art:'una avetosa',b:'avets',c:'#7fa088',f:'#234a35'},{nom:'Pineda',art:'una pineda',b:'pins',c:'#b9bd84',f:'#5c6325'},{nom:'Roureda',art:'una roureda',b:'roures',c:'#d3a873',f:'#7d4a1c'},{nom:'Clariana',art:'una clariana',b:'claps sense arbres',c:'#dbe3a0',f:'#7f9133'},{nom:'Prat',art:'un prat',b:'herba alta',c:'#f4e58c',f:'#a8841c'}];
export function mena(x,z){const b=bio(x,z);return b[3]>.5?(b[4]>.5?4:3):b[2]>=b[0]&&b[2]>=b[1]?2:b[1]>b[0]?1:0}
export function simbol(x,k,X,Y,s){x.fillStyle=x.strokeStyle=TIPUS[k].f;x.lineWidth=s*.16;x.lineCap='round';x.beginPath();
 if(k==0){for(const[y,w]of[[-1,.42],[-.45,.62],[.1,.8]]){x.moveTo(X,Y+y*s);x.lineTo(X+w*s,Y+(y+.75)*s);x.lineTo(X-w*s,Y+(y+.75)*s);x.closePath()}x.fill();x.fillRect(X-s*.08,Y+.8*s,s*.16,s*.3)}
 else if(k==1){x.moveTo(X,Y+s*1.1);x.lineTo(X,Y-s*.2);x.stroke();x.beginPath();x.ellipse(X,Y-s*.45,s*.85,s*.42,0,0,7);x.fill()}
 else if(k==2){x.moveTo(X,Y+s*1.1);x.lineTo(X,Y);x.lineWidth=s*.28;x.stroke();x.beginPath();for(const[a,b]of[[-.45,-.15],[.45,-.15],[0,-.6]]){x.moveTo(X+a*s+s*.5,Y+b*s);x.arc(X+a*s,Y+b*s,s*.5,0,7)}x.fill()}
 else if(k==3){for(const a of[-.45,0,.45]){x.moveTo(X+a*s*.5,Y+s*.4);x.lineTo(X+a*s*1.2,Y-s*.25)}x.stroke()}
 else{for(const a of[-.6,-.2,.2,.6]){x.moveTo(X+a*s*.6,Y+s*.7);x.quadraticCurveTo(X+a*s*.8,Y,X+a*s*1.5,Y-s*.7)}x.stroke()}}
// dibuixa un quadrat de `m` metres de costat centrat al caminant
export function pintaMapa(cv,px,pz,yaw,m,rastre){const W=cv.width,x=cv.getContext('2d'),n=230,o=document.createElement('canvas');o.width=o.height=n;const y=o.getContext('2d'),im=y.createImageData(n,n),RGB=TIPUS.map(t=>[1,3,5].map(i=>parseInt(t.c.slice(i,i+2),16))),K=new Uint8Array(n*n);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++)K[j*n+i]=mena(px+((i+.5)/n-.5)*m,pz+((j+.5)/n-.5)*m);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const q=j*n+i,k=K[q],v=i<n-1&&K[q+1]!=k||j<n-1&&K[q+n]!=k?.80:1;for(let c=0;c<3;c++)im.data[q*4+c]=RGB[k][c]*v;im.data[q*4+3]=255}
 y.putImageData(im,0,0);x.imageSmoothingEnabled=true;x.drawImage(o,0,0,W,W);const P=v=>(v)/m*W+W/2;
 // corriols
 const e=W/420;x.fillStyle='rgba(255,250,232,.9)';for(let j=0;j<420;j++)for(let i=0;i<420;i++)if(cami(px+((i+.5)/420-.5)*m,pz+((j+.5)/420-.5)*m)>.35)x.fillRect(i*e,j*e,e+.6,e+.6);
 // símbols sobre una quadrícula fixa al terreny, perquè no ballin
 const g=m/17,i0=Math.floor((px-m/2)/g),j0=Math.floor((pz-m/2)/g);for(let j=j0;j<=j0+18;j++)for(let i=i0;i<=i0+18;i++){const r=rng(i*7919+j*104729+3),a=(i+.2+.6*r())*g,b=(j+.2+.6*r())*g,X=P(a-px),Y=P(b-pz);if(X<18||Y<18||X>W-18||Y>W-18||Math.hypot(X-W/2,Y-W/2)<40)continue;if(cami(a,b)>.05)continue;simbol(x,mena(a,b),X,Y,W/62)}
 // rastre caminat
 if(rastre.length>1){x.strokeStyle='#b3261e';x.lineWidth=W/260;x.lineJoin='round';x.setLineDash([W/110,W/110]);x.beginPath();for(const[a,b]of rastre)x.lineTo(P(a-px),P(b-pz));x.lineTo(W/2,W/2);x.stroke();x.setLineDash([])}
 // tu
 x.save();x.translate(W/2,W/2);x.rotate(-yaw);x.beginPath();x.moveTo(0,-W/34);x.lineTo(W/52,W/52);x.lineTo(0,W/95);x.lineTo(-W/52,W/52);x.closePath();x.lineWidth=W/130;x.lineJoin='round';x.strokeStyle='#fffdf3';x.stroke();x.fillStyle='#b3261e';x.fill();x.restore();
 // escala i nord
 const L=100/m*W,Y0=W-26;x.fillStyle='rgba(255,253,243,.92)';x.fillRect(16,Y0-38,L+28,52);x.fillRect(W-62,16,46,64);x.fillStyle=x.strokeStyle='#1d2a1e';x.font=`700 ${W/38}px Figtree,system-ui,sans-serif`;x.textAlign='center';x.fillText('100 m',30+L/2,Y0-12);x.lineWidth=4;x.beginPath();x.moveTo(30,Y0);x.lineTo(30+L,Y0);x.stroke();x.fillText('N',W-39,70);x.beginPath();x.moveTo(W-39,22);x.lineTo(W-29,44);x.lineTo(W-49,44);x.fill()}
