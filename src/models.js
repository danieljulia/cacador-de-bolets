// Models de totes les espècies menys el rossinyol: peu, sota del barret (làmines, tubs, agulles o llis), barret, anella, volva, berrugues i escates.
// Tot es mesura en diàmetres de barret. Atributs: col, tra (transparència, ombra pròpia) i esp (to càlid, brillantor, porus)
import*as THREE from'three';import{rng,lerp,sm,clamp}from'./mon.js';
const PI2=Math.PI*2,mix=(a,b,t)=>{t=clamp(t);return[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]},bez=(a,b,c,d,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*a[i]+3*u*u*t*b[i]+3*u*t*t*c[i]+t*t*t*d[i])};
// per a cada edat [botó, jove, adult, vell]: ym vora, h alçada del barret, u quant pugen les làmines, R vora, bo bombament, rs peu dalt, rb peu baix, on ondulació
const F={
 cep:{sota:'tubs',ym:[.92,.80,.74,.72],h:[.52,.47,.40,.32],u:[-.02,-.02,.0,.02],R:[.40,.45,.480,.492],bo:[.62,.60,.56,.53],rs:[.30,.23,.18,.155],rb:[.50,.37,.26,.21],on:[.02,.03,.05,.09],th:[.03,.03,.028,.025],coixi:[.03,.05,.07,.085],ondY:[0,.01,.02,.035],esp:[.35,.42]},
 pinetell:{sota:'lam',ym:[.50,.52,.50,.50],h:[.20,.10,.02,.0],u:[-.12,-.14,-.17,-.20],R:[.44,.47,.492,.495],bo:[.58,.55,.52,.50],rs:[.19,.155,.135,.125],rb:[.18,.145,.125,.11],on:[.02,.03,.05,.10],th:[.075,.06,.045,.035],fons:[.03,.07,.13,.19],ondY:[0,.01,.025,.05],N:56,esp:[.75,.30]},
 rovello:{sota:'lam',ym:[.50,.52,.50,.50],h:[.20,.10,.02,.0],u:[-.12,-.14,-.17,-.20],R:[.44,.47,.492,.495],bo:[.58,.55,.52,.50],rs:[.22,.185,.165,.15],rb:[.20,.165,.145,.13],on:[.03,.05,.09,.14],th:[.075,.06,.045,.035],fons:[.02,.05,.09,.13],ondY:[0,.01,.025,.05],N:78,esp:[.15,.22]},
 reig:{sota:'lam',ym:[.62,1.0,1.02,1.05],h:[.52,.40,.25,.13],u:[.10,.10,.06,.02],R:[.36,.455,.49,.495],bo:[.64,.60,.55,.52],rs:[.12,.10,.085,.08],rb:[.17,.125,.105,.10],on:[.01,.02,.04,.07],th:[.02,.018,.015,.014],ondY:[0,.005,.012,.025],N:60,anella:.80,volva:1,esp:[.75,.75]},
 trompeta:{sota:'llis',emb:1,esp:[.15,.12]},
 llengua:{sota:'agu',ym:[.50,.46,.44,.42],h:[.26,.23,.19,.14],u:[.0,-.01,-.02,-.04],R:[.43,.46,.485,.49],bo:[.60,.57,.55,.52],rs:[.24,.19,.165,.15],rb:[.25,.20,.18,.17],on:[.05,.10,.14,.19],th:[.05,.045,.04,.035],ondY:[.01,.025,.045,.07],fora:.09,esp:[.55,.15]},
 fredolic:{sota:'lam',ym:[.80,.82,.80,.78],h:[.46,.33,.23,.17],u:[.12,.10,.07,.04],R:[.40,.465,.49,.495],bo:[.60,.56,.52,.50],rs:[.13,.10,.090,.085],rb:[.145,.11,.10,.095],on:[.02,.04,.07,.11],th:[.018,.015,.013,.012],ondY:[0,.01,.025,.05],N:40,melic:.045,esp:[.15,.16]},
 apagallums:{sota:'lam',ym:[1.9,1.42,1.16,1.10],h:[.85,.40,.21,.14],u:[.30,.12,.07,.04],R:[.30,.465,.49,.495],bo:[.66,.60,.54,.51],rs:[.085,.052,.042,.040],rb:[.15,.095,.080,.075],on:[.01,.02,.03,.05],th:[.02,.014,.012,.011],ondY:[0,.006,.014,.025],N:60,anella:.74,melic:.055,bulb:1,esc:1,esp:[.45,.10]},
 muscaria:{sota:'lam',ym:[.62,.98,1.0,1.0],h:[.60,.42,.24,.10],u:[.10,.10,.06,.02],R:[.36,.455,.49,.495],bo:[.66,.60,.55,.52],rs:[.15,.095,.080,.075],rb:[.24,.16,.125,.115],on:[.01,.015,.03,.05],th:[.02,.018,.015,.014],ondY:[0,.004,.010,.02],N:60,anella:.80,bulb:1,ber:1,esp:[.45,.85]},
 phalloides:{sota:'lam',ym:[.66,1.08,1.08,1.08],h:[.54,.40,.24,.13],u:[.10,.10,.06,.02],R:[.36,.455,.49,.495],bo:[.64,.60,.55,.52],rs:[.12,.085,.075,.070],rb:[.18,.125,.105,.10],on:[.01,.015,.03,.05],th:[.02,.016,.014,.013],ondY:[0,.004,.012,.022],N:58,anella:.84,volva:1,esp:[.30,.55]},
 camagroc:{sota:'llis',emb:1,esp:[.75,.12]},
 llenega:{sota:'lam',ym:[.95,1.0,.96,.92],h:[.50,.34,.23,.15],u:[.06,.0,-.04,-.08],R:[.36,.455,.49,.495],bo:[.62,.58,.53,.51],rs:[.24,.18,.155,.145],rb:[.24,.18,.15,.14],on:[.01,.03,.05,.08],th:[.03,.022,.018,.015],ondY:[0,.006,.015,.03],N:36,melic:.035,esp:[.25,.95]},
 carlet:{sota:'lam',ym:[.72,.74,.70,.68],h:[.46,.34,.22,.12],u:[.05,.02,-.02,-.05],R:[.39,.46,.49,.495],bo:[.64,.60,.55,.52],rs:[.21,.17,.145,.135],rb:[.20,.155,.13,.12],on:[.02,.04,.07,.11],th:[.045,.035,.026,.02],ondY:[0,.01,.022,.045],N:74,esp:[.30,.45]},
 llora:{sota:'lam',ym:[.66,.66,.64,.62],h:[.50,.36,.20,.05],u:[.07,.05,.02,-.02],R:[.40,.465,.49,.495],bo:[.66,.62,.56,.52],rs:[.20,.165,.145,.135],rb:[.20,.16,.14,.13],on:[.015,.03,.05,.08],th:[.035,.028,.022,.018],ondY:[0,.006,.016,.035],N:62,esp:[.10,.12]},
 camasec:{sota:'lam',ym:[1.75,1.55,1.40,1.35],h:[.46,.32,.19,.10],u:[.16,.13,.10,.06],R:[.40,.465,.49,.495],bo:[.62,.56,.50,.48],rs:[.075,.055,.046,.042],rb:[.080,.058,.050,.046],on:[.01,.02,.04,.07],th:[.03,.022,.018,.016],ondY:[0,.008,.02,.045],N:22,melic:.07,esp:[.55,.22]},
 camperol:{sota:'lam',ym:[.62,.72,.74,.74],h:[.54,.42,.28,.15],u:[.10,.10,.08,.04],R:[.38,.46,.49,.495],bo:[.66,.62,.57,.53],rs:[.16,.125,.11,.10],rb:[.17,.125,.105,.095],on:[.01,.015,.03,.05],th:[.03,.024,.018,.015],ondY:[0,.004,.010,.022],N:66,anella:.72,esp:[.30,.20]},
 molleric:{sota:'tubs',ym:[.72,.68,.62,.60],h:[.44,.34,.24,.16],u:[-.01,-.01,.0,.02],R:[.40,.46,.485,.494],bo:[.62,.58,.54,.52],rs:[.17,.135,.115,.11],rb:[.17,.13,.11,.10],on:[.01,.025,.05,.08],th:[.03,.028,.024,.02],coixi:[.03,.05,.065,.075],ondY:[0,.008,.018,.03],esp:[.60,.95]},
 peurata:{sota:'llis',coral:1,esp:[.35,.12]},
 pimpinella:{sota:'lam',ym:[.62,.64,.62,.60],h:[.42,.28,.15,.06],u:[.05,.03,.0,-.03],R:[.39,.46,.49,.495],bo:[.62,.58,.53,.50],rs:[.17,.135,.115,.11],rb:[.22,.165,.14,.13],on:[.02,.04,.08,.13],th:[.05,.036,.026,.02],ondY:[0,.010,.028,.055],N:80,melic:.02,esp:[.15,.50]},
 mataparent:{sota:'tubs',ym:[.74,.66,.60,.58],h:[.54,.48,.40,.31],u:[-.02,-.02,.0,.02],R:[.40,.455,.482,.492],bo:[.64,.61,.57,.54],rs:[.28,.21,.17,.15],rb:[.52,.42,.33,.28],on:[.02,.03,.05,.08],th:[.03,.03,.028,.025],coixi:[.02,.04,.055,.07],ondY:[0,.008,.018,.03],esp:[.20,.18]},
 oliva:{sota:'lam',ym:[.95,1.0,1.0,.98],h:[.26,.14,.05,.04],u:[-.18,-.26,-.34,-.38],R:[.42,.465,.49,.495],bo:[.58,.55,.52,.50],rs:[.13,.105,.092,.085],rb:[.10,.080,.068,.062],on:[.03,.06,.10,.15],th:[.06,.045,.034,.026],fons:[.03,.07,.13,.18],ondY:[.005,.015,.035,.065],N:64,esp:[.85,.40]}};
export const ALT={rovello:.55,rossinyol:.85,cep:1.1,pinetell:.55,reig:1.2,trompeta:1.35,llengua:.55,fredolic:1,apagallums:1.35,muscaria:1.2,phalloides:1.25,camagroc:1.6,llenega:1.15,carlet:.95,llora:.95,camasec:1.6,camperol:1.05,molleric:.9,peurata:.8,pimpinella:.8,mataparent:.95,oliva:1.05};
export function model(sp,ed,v,det){const r=rng(ed*991+v*57+sp.length*7717+sp.charCodeAt(1)*131+5),f=F[sp],lac=sp=='pinetell'||sp=='rovello',dec=lac||sp=='oliva',A=[240,60,20][det],P=[],C=[],I=[],q=k=>f[k]?f[k][ed]:0,E0=f.esp;
 const ph=Array.from({length:8},()=>r()*PI2),am=Array.from({length:4},()=>.65+.7*r()),n1=3+(r()*2|0),n2=5+(r()*3|0);const on=a=>.50*am[0]*Math.sin(n1*a+ph[0])+.30*am[1]*Math.sin(n2*a+ph[1])+.45*am[2]*Math.sin(2*a+ph[2])+.25*Math.sin(a+ph[3]),onY=a=>.6*am[1]*Math.sin(n1*a+ph[4])+.5*am[2]*Math.sin(n2*a+ph[5])+.4*Math.sin(a+ph[6]);
 const inc=(r()-.5)*(f.fora?.30:.20),di=r()*PI2,cd=Math.cos(di),sd=Math.sin(di),tilt=(r()-.5)*[.10,.22,.34,.40][ed];
 // un punt: deforma la vora, inclina el barret i corba el peu
 const pt=(rad,y,a,k,c,t,o,po=0)=>{const kk=k*k;let R1=rad*(1+q('on')*on(a)*kk),x=Math.cos(a)*R1,z=Math.sin(a)*R1,Y=y+q('ondY')*onY(a)*kk*k;const s=x*cd+z*sd,cap=k>=0&&!f.emb?sm(.0,.25,rad)*(k>0?1:0):0;Y+=tilt*s*cap;const b=inc*Math.max(0,y)**2*.6+(f.fora||0)*(k>0?sm(0,.3,rad)*.5:0);P.push(x+cd*b,Y,z+sd*b);C.push(c[0],c[1],c[2],t,o,E0[0],E0[1],po)};
 // anells successius units per triangles
 const pell=(n,fn,B=A)=>{const b0=P.length/3;for(let i=0;i<=n;i++)for(let j=0;j<B;j++)fn(i/n,j/B*PI2,j,i);for(let i=0;i<n;i++)for(let j=0;j<B;j++){const a=b0+i*B+j,b=b0+i*B+(j+1)%B;I.push(a,a+B,b,b,a+B,b+B)}};
 const nf=(a,y)=>.5+.5*Math.sin(a*13+ph[1]+y*7+2*Math.sin(a*3+y*11));
 if(f.emb){// trompeta: un embut buit amb la vora girada enfora
  const g_=sp=='camagroc',H=(g_?[2.3,1.95,1.65,1.45]:[1.7,1.55,1.40,1.25])[ed]*(.88+.24*r()),RR=(g_?[.30,.42,.5,.5]:[.34,.44,.5,.5])[ed],w=(g_?[.03,.055,.08,.11]:[.03,.06,.09,.11])[ed],rb=g_?.075:.07,cl=g_?.105:.17,c1=g_?.55:.35,NN=[60,20,7][det];const pr=t=>[lerp(rb,cl,sm(0,.6,t))+(RR-cl)*Math.pow(sm(c1,1,t),1.5),H*(1-.0*t)*Math.min(1,t*1.04)-(g_?(t>.74?(t-.74)*(t-.74)*H*[3.2,3.0,2.6,1.9][ed]:0):t>.88?(t-.88)*(t-.88)*H*[4,7,11,14][ed]:0)];
  const po=(rad,y,a,t)=>{const k=sm(.45,1,t);const R1=rad*(1+w*on(a)*k*1.3),b=inc*y*y*.5;P.push(Math.cos(a)*R1+cd*b,y+w*.9*onY(a)*k*k,Math.sin(a)*R1+sd*b)};
  pell(NN,(t,a)=>{const[R,y]=pr(t),g=Math.sin(a*7+ph[1]+t*5+Math.sin(a*3+t*9))*.5+.5,g2=Math.sin(a*17+ph[2]+3*Math.sin(t*6))*.5+.5;po(R+.008*g*sm(0,.3,t)+.004*g2,y,a,t);const c=g_?mix(mix(mix([.95,.80,.42],[.93,.68,.20],sm(0,.35,t)),[.88,.70,.46],sm(.62,.95,t)*.85),[.78,.52,.24],g2*.25+.12*g):mix(mix([.24,.22,.21],[.50,.48,.47],sm(.05,.6,t)*.8+.2*g),[.36,.34,.33],g2*.5);C.push(...c,.12*t,.55+.45*t,...E0,0)});
  pell(NN,(t,a)=>{const u=1-t,[R,y]=pr(u),g=Math.sin(a*29+ph[3]+Math.sin(u*20))*.5+.5;const p2=Math.max(.001,R-.018-.004*g);po(t>.98?.001:p2,Math.max(y+.012,.12),a,u);const c=g_?mix(mix([.33,.20,.09],[.50,.34,.19],sm(.6,1,u)),[.74,.54,.28],sm(.96,1,u)*.6+.30*g*sm(.6,1,u)):mix(mix([.13,.105,.095],[.31,.265,.235],sm(.55,1,u)),[.42,.36,.31],sm(.93,1,u)*.5+.22*g*sm(.6,1,u));C.push(...c,.1,.18+.82*sm(.35,.95,u),...E0,0)});
  return fi()}
 if(f.coral)return corall();
 const j=()=>.9+.2*r(),ym=q('ym')*(.9+.2*r()),h=q('h')*j(),R=q('R'),rs=q('rs')*j(),rb=q('rb')*j(),th=q('th'),y0=ym+q('u'),bo=q('bo'),NS=[26,9,4][det],NU=[26,8,3][det],NT=[sp=='llora'?70:34,11,4][det];
 // colors
 
 const peuC=(t,a,y)=>{const n=nf(a,y);switch(sp){
  case'cep':{const x=a*13/PI2*2,yy=t*13,m=Math.min(Math.abs(((x+yy)%1+1)%1-.5),Math.abs(((x-yy)%1+1)%1-.5))*2;return mix(mix([.80,.68,.52],[.90,.82,.69],n),[.97,.93,.85],sm(.30,.0,m)*sm(.35,.8,t))}
  case'pinetell':{const s=Math.sin(a*5+ph[3])*Math.sin(y*30+ph[4])+.5*Math.sin(a*9+y*19);return mix(mix([.93,.72,.50],[.90,.60,.33],n),[.80,.40,.16],sm(.75,1.0,s)*.8)}
  case'rovello':{const s=Math.sin(a*5+ph[3])*Math.sin(y*30+ph[4])+.5*Math.sin(a*9+y*19);return mix(mix([.84,.66,.56],[.74,.46,.38],n),[.58,.22,.20],sm(.7,1.0,s)*.85)}
  case'reig':return mix([.97,.86,.45],[.95,.77,.32],n);
  case'llengua':return mix([.96,.90,.80],[.90,.76,.55],.35*n+.4*sm(.3,0,t));
  case'fredolic':return mix(mix([.95,.94,.92],[.80,.79,.77],n*.6),[.62,.61,.60],.25*sm(.4,1,t)*n);
  case'apagallums':{const z=Math.sin(y*62+2.2*Math.sin(a*2+ph[2])+1.2*Math.sin(a*5+y*9));return mix([.52,.43,.34],[.83,.76,.65],sm(.05,.65,z)*.95+(t>f.anella?.4:0))}
  case'muscaria':return mix([.97,.95,.90],[.91,.87,.78],n*.6+.3*sm(.3,0,t));
  case'llenega':{const z=Math.sin(y*34+2.4*Math.sin(a*2+ph[2])+1.2*Math.sin(a*5));return mix([.95,.93,.86],[.47,.41,.31],sm(.25,.95,z)*.6*sm(.86,.70,t))}
  case'carlet':return mix(mix([.96,.90,.86],[.88,.66,.66],n*.55),[.66,.30,.36],sm(.72,1,Math.sin(a*7+ph[3])*Math.sin(y*26+ph[4]))*.75);
  case'llora':return mix([.97,.96,.92],[.90,.87,.79],n*.6);
  case'camasec':return mix([.93,.83,.65],[.76,.58,.37],.6*sm(1,.1,t)+.25*n);
  case'camperol':return mix([.97,.95,.92],[.88,.82,.75],n*.5+.35*sm(.2,0,t));
  case'molleric':{const s=Math.sin(a*17+ph[3]+y*9)*Math.sin(y*70+ph[4]+a*3);return mix(mix([.95,.85,.48],[.88,.72,.36],n*.5+.4*sm(.4,0,t)),[.62,.36,.14],sm(.45,.9,s)*.65*sm(.35,.8,t))}
  case'pimpinella':return mix(mix([.60,.51,.67],[.79,.73,.80],.5*n+.3*(.5+.5*Math.sin(a*41+ph[1]))),[.80,.74,.76],.35*sm(.3,0,t));
  case'mataparent':{const x=a*17/PI2*2,yy=t*17,m=Math.min(Math.abs(((x+yy)%1+1)%1-.5),Math.abs(((x-yy)%1+1)%1-.5))*2;return mix(mix([.80,.36,.31],[.91,.68,.32],sm(.60,1,t)+.2*n),[.66,.12,.13],sm(.32,.0,m)*.7*sm(.05,.3,t))}
  case'oliva':return mix(mix([.93,.56,.12],[.80,.38,.08],n*.6),[.42,.20,.07],sm(.35,0,t)*.8);
  default:{const z=Math.sin(y*46+2.6*Math.sin(a*3+ph[2])+1.3*Math.sin(a*7));return mix([.94,.93,.85],[.80,.80,.62],sm(.2,.9,z)*.5)}}};
 const lamC={pinetell:[.93,.60,.29],rovello:[.66,.42,.42],reig:[.98,.83,.36],fredolic:[.86,.85,.82],apagallums:[.96,.92,.84],muscaria:[.97,.95,.90],phalloides:[.95,.95,.89],llenega:[.97,.95,.90],carlet:mix([.97,.91,.88],[.86,.60,.60],[0,.15,.4,.75][ed]),llora:[.97,.95,.88],camasec:[.94,.86,.70],camperol:[[.93,.74,.72],[.89,.56,.54],[.60,.32,.29],[.27,.16,.14]][ed],pimpinella:mix([.60,.47,.70],[.70,.57,.62],ed/4),oliva:[.96,.58,.08]}[sp],tubC=(sp=='mataparent'?[[.93,.62,.20],[.88,.28,.13],[.80,.13,.09],[.70,.16,.09]]:sp=='molleric'?[[.96,.90,.62],[.94,.84,.44],[.86,.74,.28],[.70,.60,.22]]:[[.96,.94,.86],[.95,.90,.74],[.84,.80,.48],[.62,.62,.28]])[ed];
 const zon=(k,a)=>.5+.5*Math.sin(k*44+1.9*Math.sin(a*2+ph[1])+.8*Math.sin(a*5+ph[2]));
 const barC=(k,a)=>{const n=.5+(nf(a,k)-.5)*sm(.02,.55,k),fb=.5+.5*Math.sin(a*67+ph[2]+3*Math.sin(k*8+a*4)),fb2=.5+.5*Math.sin(a*113+ph[5]+2*Math.sin(k*13));switch(sp){
  case'cep':{const c=mix([[.70,.53,.36],[.60,.39,.22],[.52,.31,.16],[.50,.30,.15]][ed],[.40,.22,.11],.45*sm(.9,.1,k)+.25*n);return mix(c,[.86,.74,.57],sm(.965,1,k)*.7)}
  case'pinetell':{let c=mix([.91,.57,.27],[.78,.38,.15],zon(k,a)*sm(.12,.4,k)*(.30+.35*(.5+.5*Math.sin(a*3+k*9+ph[5])))+.25*n);c=mix(c,[.94,.74,.50],.35*fb*sm(.8,1,k));return mix(c,[.50,.52,.33],[0,.10,.35,.70][ed]*sm(.45,1.15,.5*Math.sin(a*3+k*7+ph[4])+.5*Math.sin(a*7-k*5+ph[6])+.35))}
  case'rovello':{let c=mix([.77,.53,.38],[.64,.38,.28],zon(k,a)*.28*sm(.2,.6,k)+.45*n);c=mix(c,[.60,.38,.32],.35*sm(.45,.0,k));return mix(c,[.47,.53,.40],[.05,.30,.55,.85][ed]*sm(.35,1.1,.5*Math.sin(a*3+k*6+ph[4])+.5*Math.sin(a*5-k*4+ph[6])+.35))}
  case'reig':return mix(mix([.90,.22,.03],[.93,.33,.05],n*.6+.3*k),[.97,.60,.14],sm(.88,1,k)*(.55+.45*(.5+.5*Math.sin(a*60)))*(ed?1:.2));
  case'llengua':return mix(mix([.90,.70,.46],[.82,.57,.33],n*.7+.25*Math.sin(a*2+ph[3])*k),[.97,.87,.71],sm(.85,1,k)*.6);
  case'fredolic':return mix(mix([.25,.24,.235],[.53,.51,.49],sm(.05,1,k)*.75+.12*n),[.19,.18,.18],fb*fb2*.6*sm(.0,.25,k)+.35*sm(.22,0,k));
  case'apagallums':return mix(mix([.88,.80,.67],[.76,.63,.47],n*.5+.35*fb*k),[.40,.27,.17],sm(.24,.13,k));
  case'muscaria':return mix(mix([.74,.045,.025],[.86,.13,.03],n*.5+.35*k),[.95,.44,.10],sm(.80,1,k)*[.0,.25,.55,.85][ed]);
  case'llenega':return mix(mix([.20,.165,.12],[.50,.44,.33],sm(.10,1,k)+.10*n),[.15,.12,.09],fb*fb2*.45*sm(1,.3,k)*sm(.02,.2,k)+.35*sm(.3,0,k));
  case'carlet':{const s=sm(.62,1,.5+.5*Math.sin(a*19+ph[3]+k*13)*Math.sin(k*31+a*5));return mix(mix(mix([.52,.25,.23],[.76,.53,.47],sm(.25,.95,k)*.8+.2*n),[.44,.19,.21],s*.6),[.92,.82,.77],sm(.90,1,k)*.75)}
  case'llora':{const X=k*Math.cos(a)*7,Z=k*Math.sin(a)*7;let d1=9,d2=9,hh=0;for(let i=Math.floor(X)-1;i<=Math.floor(X)+1;i++)for(let j=Math.floor(Z)-1;j<=Math.floor(Z)+1;j++){const u=Math.sin(i*127.1+j*311.7+ph[1])*43758.5,v=Math.sin(i*269.5+j*183.3+ph[2])*43758.5,d=Math.hypot(i+.15+.7*(u-Math.floor(u))-X,j+.15+.7*(v-Math.floor(v))-Z);if(d<d1){d2=d1;d1=d;hh=u-Math.floor(u)}else if(d<d2)d2=d}const cr=sm(.03,.20,d2-d1);return mix([.82,.83,.68],mix([.45,.50,.39],[.60,.63,.51],hh*.35+.5*n),lerp(1,cr,sm(.15,.85,k)*.6)*(ed?.92:.7)*(1-.35*sm(.9,1,k)))}
  case'camasec':return mix(mix([.66,.42,.23],[.84,.65,.42],sm(.05,.75,k)+.12*n),[.80,.62,.40],.30*sm(.8,1,k)*(.5+.5*Math.sin(a*44)));
  case'camperol':return mix(mix([.97,.95,.92],[.86,.78,.70],.45*n*sm(1,.1,k)+.25*fb*fb2),[.80,.70,.62],[0,.05,.15,.35][ed]);
  case'molleric':return mix(mix([.46,.24,.13],[.64,.39,.22],sm(.1,1,k)*.8+.25*n),[.86,.72,.44],sm(.93,1,k)*.6);
  case'pimpinella':return mix(mix([.40,.30,.43],[.55,.45,.58],sm(.2,1,k)*.8+.2*n),[.62,.45,.38],[.05,.25,.5,.75][ed]*sm(1,.05,k));
  case'mataparent':return mix(mix([.90,.87,.80],[.74,.71,.62],n*.6+.25*fb),[.82,.66,.58],sm(.88,1,k)*.45);
  case'oliva':return mix(mix([.56,.27,.08],[.82,.45,.13],sm(.1,.95,k)*.8+.2*n),[.55,.20,.04],fb*fb2*.6*sm(1,.3,k));
  default:return mix(mix([.47,.48,.24],[.64,.64,.42],sm(.1,.9,k)+.12*n),[.38,.42,.18],fb*fb2*.55*sm(1,.3,k)+.0)}};
 // peu
 const bulb=f.bulb?1:0;
 pell(NS,(t,a,_,i)=>{const y=y0*t;let R1=lerp(rb,rs,sm(0,sp=='cep'?.95:.6,t));if(sp=='cep'||sp=='mataparent')R1*=1+.16*Math.sin(Math.PI*clamp(t*1.4))*(ed<2?1:.3);if(bulb)R1*=1+.55*sm(.13,.02,t)-.02;R1*=(1+.03*Math.sin(a*3+ph[2])+.012*nf(a,y));
  if(sp=='muscaria'){const e=sm(.24,.05,t);R1*=1+.09*e*Math.max(0,Math.sin(t*95))*(.6+.4*Math.sin(a*11+t*40))}
  pt(i==0?R1*.3:R1,y-(i==0?.03:0),a,0,peuC(t,a,y),.15,(.60+.40*sm(0,.25,t))*(1-.35*sm(.85,1,t)))});
 // sota del barret
 const N=f.N||0,cu=Array.from({length:(N||60)+1},()=>[r(),r()]);const a0=[rs*.98,y0],a3=[R,ym],a1=[lerp(rs,R,.38),y0-q('coixi')+(f.sota=='lam'&&q('u')>0?.015:0)-(dec?-.03:0)],a2=[lerp(rs,R,.86),ym-q('coixi')*1.15+(q('u')>0?q('u')*.55:-.02)];
 pell(NU,(t,a,jx)=>{let[rad,y]=bez(a0,a1,a2,a3,t);const k=clamp((rad-rs)/(R-rs));let c,ao=1,tr=.35,po=0;const e=sm(0,.08,t)*sm(1,.72,t);
  if(f.sota=='lam'){const u=a/PI2*N,g=Math.floor(u),fr=u-g,l=cu[g%N];// fulla prima, vall ampla; una de cada dues és curta
   let m=det==0?[1,.25,0,.25][Math.floor(fr*4+.01)%4]:det==1?(jx%2?1:.1):.5;if(g%2)m*=sm(.10+.42*l[0],.20+.42*l[0],t);y-=(m)*.040*e*(R>.42?1:.6);c=mix(mix(lamC,[lamC[0]*.62,lamC[1]*.55,lamC[2]*.48],.9*(1-m)),lamC,.15*l[1]);ao=.45+.55*m;tr=.5+.4*k;if(lac&&ed>1)c=mix(c,[.52,.56,.36],sm(.7,1,Math.sin(a*4+ph[2]+t*6))*.5)}
  else if(f.sota=='tubs'){c=mix(tubC,[tubC[0]*.86,tubC[1]*.84,tubC[2]*.74],nf(a,t*3)*.5);ao=.72+.28*sm(0,.4,t);tr=.2;po=1}
  else{const M=80,row=Math.round(t*NU),m=det==0?((jx%3==0)==true&&(row%2==0)?1:0):det==1?(jx+row)%2:.5;y-=m*(.050+.02*cu[(jx/3|0)%60][0])*e;c=mix([.82,.62,.40],[.97,.86,.69],m);ao=.5+.5*m;tr=.45}
  pt(rad,y,a,.12+.88*k,c,tr,ao*(.62+.38*sm(0,.5,t)),po)});
 // vora i barret
 const NR=[4,2,1][det],cv=barC(1,0);pell(NR,(t,a)=>{const b=t*Math.PI;pt(R+Math.sin(b)*th*.5,ym+th*.5*(1-Math.cos(b)),a,1,mix(lamC||tubC,barC(1,a),sm(.1,.6,t)),.6,.95)});
 const yT=ym+th,yc=f.fons?yT+h-q('fons'):yT+h,t1=f.fons?[bo*1.02,yT+h*.7+.035]:[bo*1.10,yT+h*.55],t2=f.fons?[.26,yT+h*.9+[.03,.0,-.06,-.12][ed]]:[bo*(ed==0?.80:.70),yc+(.0)];const cim=t=>{let[x,y]=bez([R,yT],t1,t2,[0,yc],t);if(f.melic)y+=f.melic*Math.exp(-((x/.11)**2));return[x,y]};
 pell(NT,(t,a,_,i)=>{const[x,y]=cim(t),k=clamp(x/.5),fb=Math.sin(a*67+ph[2]+3*Math.sin(k*8+a*4));let d=.003*(nf(a,k*3)-.5)*sm(0,.4,k);if(sp=='fredolic')d+=.0004*fb*sm(.05,.4,k);if(sp=='llengua'||sp=='cep'||sp=='mataparent'||sp=='pimpinella')d+=.007*Math.sin(a*5+ph[1]+k*9)*sm(0,.4,k);if(sp=='reig'&&ed)d-=.004*(.5+.5*Math.sin(a*60))*sm(.86,.98,k);pt(Math.max(x,.00004),y+d,a,k,barC(k,a),f.sota=='lam'&&!dec?.25+.4*sm(.6,1,k):.10,f.fons?1-.35*sm(.5,.0,k)*(ed>1?1:.3):1)});
 // anella: faldilla que penja del peu
 if(f.anella&&ed>0){const ya=y0*f.anella,w=sp=='apagallums'?.055:sp=='camperol'?[0,.05,.045,.03][ed]:[0,.075,.085,.07][ed],L=sp=='apagallums'?.035:sp=='camperol'?[0,.05,.05,.04][ed]:[0,.11,.13,.12][ed],c=sp=='reig'?[.97,.83,.40]:sp=='apagallums'?[.90,.83,.72]:[.96,.95,.89],B=[96,36,12][det],rk=lerp(rb,rs,sm(0,.6,f.anella));
  pell([10,4,2][det],(t,a)=>{const g=Math.sin(a*19+ph[1]+Math.sin(a*4))*.5+.5,x=rk*.97+w*Math.pow(t,.7)*(1+.16*g*t+.12*Math.sin(a*3+ph[5])*t),y=ya-L*t*t*(.85+.3*Math.sin(a*2+ph[3])*.5)+.012*t;pt(x,y,a,0,mix(c,[c[0]*.86,c[1]*.84,c[2]*.76],.6*g*(1-t)+(sp=='apagallums'?sm(.8,1,t)*.7:0)),.6,.78+.22*t)},B)}
 // volva: bossa blanca a la base; al botó, encara embolcalla mig bolet
 if(f.volva){const B=[96,36,12][det],hv=ed==0?ym+h*(sp=='reig'?.34:.42):[0,.34,.30,.26][ed]*(.9+.2*r()),rv=ed==0?.54:rb*1.75,bl=[.965,.955,.92];pell([14,6,3][det],(t,a)=>{const l=.16*Math.sin(n1*a+ph[5])+.10*Math.sin(n2*a+ph[1]),x=ed==0?rv*Math.pow(Math.sin(Math.PI*clamp(.10+.62*t)),.55):lerp(rb*.6,rv,sm(0,.35,t))*(1+.12*t*Math.sin(a*2+ph[2])),y=-.05+(hv+.05)*t*(1+l*t*(ed==0?.45:1));pt(x+(ed==0?.012:0),y,a,0,mix(bl,[.78,.74,.64],.35*nf(a,t*2)+.45*sm(.25,0,t)),.35,.65+.35*t)},B)}
 // berrugues i escates enganxades al barret
 if(f.ber||f.esc){const M=f.ber?[95,80,58,42][ed]:[80,190,260,250][ed],S=[7,5,3][det];for(let i=0;i<M;i++){const u=(i+.5)/M,k0=f.ber?Math.sqrt(u)*.94:.2+.77*Math.pow(u,.62),a=i*2.39996+(r()-.5)*.5;if(det==2&&i%2)continue;let lo=0,hi=1;for(let s=0;s<14;s++){const m=(lo+hi)/2;cim(m)[0]>k0*.5?lo=m:hi=m}
   const sz=f.ber?(.017+.019*r())*(1.15-.35*k0)*[1.15,1,.95,.9][ed]:(.010+.016*r())*(1.25-.55*k0),st=f.ber?1:1.7,b0=P.length/3,al=f.ber?(.013+.008*r())*[1,1,.8,.6][ed]:.006;const c=f.ber?mix([.985,.965,.90],[.93,.86,.70],r()*.7):mix([.56,.42,.29],[.45,.32,.22],r());const am2=r()*6;
   const vt=(dr,da,up,o)=>{const kk=clamp(k0*.5+dr,.002,.499);let l=0,g=1;for(let s=0;s<12;s++){const m=(l+g)/2;cim(m)[0]>kk?l=m:g=m}pt(kk,cim((l+g)/2)[1]+up,a+da/Math.max(kk,.05),clamp(kk/.5),c,.15,o)};
   vt(0,0,al,1);for(const[e,up,o]of[[.62,al*.8,1],[1.05,-.003,.72]])for(let s=0;s<S;s++){const w=s/S*PI2,z=sz*e*(.8+.4*Math.sin(am2+s*2.4));vt(Math.cos(w)*z,Math.sin(w)*z*st,up,o)}
   for(let s=0;s<S;s++){const p=(s+1)%S;I.push(b0,b0+1+p,b0+1+s);I.push(b0+1+s,b0+1+p,b0+1+S+s,b0+1+p,b0+1+S+p,b0+1+S+s)}}}
 return fi();

 // peu de rata: soca gruixuda que es ramifica moltes vegades, amb les puntes vinoses
 function corall(){const pt=[.96,.91,.82],ro=mix([.80,.40,.42],[.84,.60,.42],[0,.1,.35,.7][ed]),MX=[5,4,3][det],S=[8,5,3][det],H=[.62,.72,.78,.78][ed],v3=(x,y,z)=>new THREE.Vector3(x,y,z);
  const anell=(c,d,R,t,ao)=>{const e=Math.abs(d.y)<.95?v3(0,1,0):v3(1,0,0),u=v3().crossVectors(d,e).normalize(),w=v3().crossVectors(d,u).normalize(),b=P.length/3,q=mix(mix(pt,[.92,.72,.62],sm(.25,.7,t)),ro,sm(.80,1,t));for(let i=0;i<S;i++){const a=i/S*PI2,m=R*(1+.10*Math.sin(a*3+c.y*31));P.push(c.x+(u.x*Math.cos(a)+w.x*Math.sin(a))*m,c.y+(u.y*Math.cos(a)+w.y*Math.sin(a))*m,c.z+(u.z*Math.cos(a)+w.z*Math.sin(a))*m);C.push(...q,.25+.4*t,ao,...E0,0)}return b};
  const uneix=(a,b)=>{for(let i=0;i<S;i++){const j=(i+1)%S;I.push(a+i,b+i,a+j,a+j,b+i,b+j)}};
  const tapa=(b,c,d,R)=>{const k=P.length/3;P.push(c.x+d.x*R*1.1,c.y+d.y*R*1.1,c.z+d.z*R*1.1);C.push(...ro,.6,1,...E0,0);for(let i=0;i<S;i++)I.push(b+i,k,b+(i+1)%S)};
  const L=[0,.20,.17,.13,.10,.065].map(x=>x*H/.78),gr=[0,.080,.050,.034,.023,.016].map(x=>x*(det==2?1.7:det==1?1.25:1));
  const branca=(c,d,n)=>{const q=n/5,l=L[n]*(.8+.4*r()),e=c.clone().addScaledVector(d,l*.55),d2=d.clone().add(v3((r()-.5)*.3,.18,(r()-.5)*.3)).normalize(),f2=e.clone().addScaledVector(d2,l*.5),fi_=n==MX,ex=clamp(Math.hypot(f2.x,f2.z)*1.5+f2.y*.5),ao=t=>clamp(.32+.75*ex*t+.12*q);const a=anell(c,d,gr[n]*1.1,q*.8,ao(.6)),b=anell(e,d,gr[n]*.9,q*.92,ao(.8)),g=anell(f2,d2,gr[n]*(fi_?.75:1.05),fi_?1:q,ao(1));uneix(a,b);uneix(b,g);if(fi_||n>2)tapa(g,f2,d2,gr[n]);if(fi_)return;const m=n<3?3:2+(r()<.5?1:0),o=r()*6.28,ob=[0,.62,.55,.55,.6][n];for(let i=0;i<m;i++){const t=o+i/m*PI2+(r()-.5)*.6,x=v3(Math.cos(t),0,Math.sin(t)),y=x.addScaledVector(d2,-x.dot(d2)).normalize();branca(f2,d2.clone().addScaledVector(y,ob*(.75+.5*r())).normalize(),n+1)}};
  let u=null;for(const[y,R]of[[-.05,.10],[.02,.17],[.12,.21],[.22,.20],[.27,.10]]){const b=P.length/3;for(let i=0;i<S;i++){const a=i/S*PI2,m=R*(1+.08*Math.sin(a*3+ph[1]));P.push(Math.cos(a)*m,y,Math.sin(a)*m);C.push(...mix(pt,[.86,.76,.60],sm(.08,-.03,y)*.7),.15,.5+.3*sm(0,.15,y),...E0,0)}if(u!==null)uneix(u,b);u=b}
  const N=[9,8,7][det];for(let i=0;i<N;i++){const a=i*2.39996+ph[2],q=Math.sqrt((i+.4)/N),t=q*1.05;branca(v3(Math.cos(a)*q*.15,.17+.05*(1-q),Math.sin(a)*q*.15),v3(Math.cos(a)*Math.sin(t),Math.cos(t),Math.sin(a)*Math.sin(t)),1)}
  let M=0;for(let i=0;i<P.length;i+=3)M=Math.max(M,Math.hypot(P[i],P[i+2]));const k=.5/M;for(let i=0;i<P.length;i++)P[i]*=k;return fi()}
 function fi(){const g=new THREE.BufferGeometry(),D=new THREE.InterleavedBuffer(new Float32Array(C),8);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('col',new THREE.InterleavedBufferAttribute(D,3,0));g.setAttribute('tra',new THREE.InterleavedBufferAttribute(D,2,3));g.setAttribute('esp',new THREE.InterleavedBufferAttribute(D,3,5));g.setIndex(I);g.computeVertexNormals();return g}}
