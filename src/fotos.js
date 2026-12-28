// Les fotos del caminant: es desen al navegador (IndexedDB) i es veuen a la galeria, d'on es poden baixar o esborrar
import{tt,llengua,locale}from'./idioma.js';const $=i=>document.getElementById(i),MES=['gener','febrer','març','abril','maig','juny','juliol','agost','setembre','octubre','novembre','desembre'];
const obre=()=>new Promise((f,x)=>{const q=indexedDB.open('cacador-de-bolets',1);q.onupgradeneeded=()=>q.result.createObjectStore('fotos',{keyPath:'id'});q.onsuccess=()=>f(q.result);q.onerror=()=>x(q.error)});
const jpg=(c,q)=>new Promise((f,x)=>c.toBlob(b=>b?f(b):x(new Error('jpeg')),'image/jpeg',q));
export const data=t=>{const d=new Date(t),m=MES[d.getMonth()];if(llengua()!='ca')return d.toLocaleString(locale(),{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'});return`${d.getDate()} ${/^[ao]/.test(m)?'d’':'de '}${m} de ${d.getFullYear()}, ${d.getHours()}.${String(d.getMinutes()).padStart(2,'0')}`};
export function fesFotos({tancada,avisa,nomLloc}){const lloc=f=>f.on?nomLloc(f.on.a,f.on.m):f.lloc;let L=[],db=null,i=-1,urls=[],segur=0;const url=b=>{const u=URL.createObjectURL(b);urls.push(u);return u};
 const tx=(m,f)=>new Promise((ok,ko)=>{const t=db.transaction('fotos',m),r=f(t.objectStore('fotos'));t.oncomplete=()=>ok(r&&r.result);t.onerror=t.onabort=()=>ko(t.error)});
 const llest=obre().then(async d=>{db=d;L=[...await tx('readonly',s=>s.getAll()),...L].sort((a,b)=>a.id-b.id)}).catch(e=>console.warn('fotos',e));
 const G={get n(){return L.length},oberta:false,llest,
  // cv: llenç amb la foto; on: animal i mena de bosc
  async desa(cv,on,t=''){const k=Math.min(1,480/cv.width),p=document.createElement('canvas');p.width=cv.width*k|0;p.height=cv.height*k|0;p.getContext('2d').drawImage(cv,0,0,p.width,p.height);const[b,m]=await Promise.all([jpg(cv,.9),jpg(p,.82)]);await llest;let id=Date.now();while(L.some(f=>f.id==id))id++;const f={id,on,b,m,w:cv.width,h:cv.height};L.push(f);
   try{if(!db)throw 0;await tx('readwrite',s=>s.put(f));if(t)avisa(t)}catch(e){avisa(tt('Foto feta, però no s’ha pogut desar: baixa-la des de la galeria'),true)}},
  async obre(){await llest;G.oberta=true;$('galeria').hidden=false;graella();$('galeria').scrollTop=0;$('gat').focus({preventScroll:true})},
  tanca(){G.oberta=false;$('galeria').hidden=true;neteja();tancada()},
  // torna cert si la tecla era per a la galeria
  tecla(k){if(k=='Escape')i<0?G.tanca():graella(i);else if(k=='KeyG')G.tanca();else if(i>=0&&k=='ArrowLeft')veu(i+1);else if(i>=0&&k=='ArrowRight')veu(i-1);else return false;return true}};
 function neteja(){for(const u of urls)URL.revokeObjectURL(u);urls=[];$('gaf').replaceChildren();$('gai').removeAttribute('src');i=-1}
 // la més nova, primer
 function graella(j=-1){neteja();$('gav').hidden=true;$('gaq').hidden=false;$('galeria').classList.remove('una');$('gap').textContent=L.length?L.length==1?tt('1 foto'):tt('{n} fotos',{n:L.length}):tt('Encara no has fet cap foto. Al bosc, mantén premut el botó dret del ratolí per apuntar i fes clic amb l’esquerre.');if(!L.length&&document.body.classList.contains('tac'))$('gap').textContent=tt('Encara no has fet cap foto. Al bosc, toca el botó de la càmera i després «Foto».');
  $('gaf').replaceChildren(...L.map((f,n)=>{const l=document.createElement('li'),b=document.createElement('button'),m=document.createElement('img'),s=document.createElement('span');b.type='button';m.src=url(f.m);m.alt='';s.textContent=lloc(f);b.append(m,s);b.setAttribute('aria-label',`${tt('Foto')}: ${lloc(f)}, ${data(f.id)}`);b.onclick=()=>veu(n);l.append(b);if(n==j)setTimeout(()=>b.focus());return l}).reverse())}
 function veu(n){if(n<0||n>=L.length)return;i=n;const f=L[n];$('gaq').hidden=true;$('gav').hidden=false;$('galeria').classList.add('una');$('gai').src=url(f.b);$('gai').alt=`${lloc(f)}, ${data(f.id)}`;$('gac').textContent=`${lloc(f)}. ${data(f.id)}`;$('gan').hidden=n==L.length-1;$('gas').hidden=n==0;$('gae').textContent=tt('Esborra');segur=0;if(!$('gav').contains(document.activeElement)||document.activeElement.disabled)$('gax').focus({preventScroll:true})}
 const fitxer=f=>new File([f.b],`bosc-${new Date(f.id-new Date(f.id).getTimezoneOffset()*6e4).toISOString().slice(0,19).replace(/[T:]/g,'-')}.jpg`,{type:'image/jpeg'});
 $('gat').onclick=()=>G.tanca();$('gab').onclick=()=>graella(i);$('gax').onclick=()=>G.tanca();$('gan').onclick=()=>veu(i+1);$('gas').onclick=()=>veu(i-1);
 // al mòbil també es passa de foto arrossegant el dit
 let x0=null;$('gav').addEventListener('touchstart',e=>x0=e.touches.length==1?[e.touches[0].clientX,e.touches[0].clientY]:null,{passive:true});$('gav').addEventListener('touchend',e=>{if(!x0)return;const t=e.changedTouches[0],dx=t.clientX-x0[0],dy=t.clientY-x0[1];x0=null;if(Math.abs(dx)>45&&Math.abs(dx)>1.6*Math.abs(dy))veu(i+(dx>0?1:-1))},{passive:true});
 $('gad').onclick=()=>{const f=fitxer(L[i]),a=document.createElement('a');a.href=url(f);a.download=f.name;a.click()};
 $('gae').onclick=async()=>{if(!segur){segur=1;$('gae').textContent=tt('Segur? Esborra-la');return}const f=L[i];try{if(db)await tx('readwrite',s=>s.delete(f.id))}catch(e){$('gae').textContent=tt('No s’ha pogut esborrar');segur=0;return}L=L.filter(o=>o!==f);const n=i;L.length?veu(Math.min(n,L.length-1)):graella();if(!L.length)$('gat').focus()};
 return G}
