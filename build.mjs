import{build}from'esbuild';import fs from'fs';import{createHash}from'crypto';import{meta,LLENGUES}from'./meta.mjs';const e=process.argv[2]||'main';
// adreça on es publicarà, per a les metadades: WEB=https://exemple.cat/bolets/ LLOC='Nom del web' npm run build
const WEB=process.env.WEB||'https://danieljulia.github.io/cacador-de-bolets/',LLOC=process.env.LLOC;
const r=await build({entryPoints:[`src/${e}.js`],bundle:true,minify:true,format:'esm',target:'es2022',write:false,legalComments:'inline',loader:{'.jpg':'base64','.mp3':'base64'}}),js=r.outputFiles[0].text,html=fs.readFileSync('src/index.html','utf8');fs.mkdirSync('dist',{recursive:true});
// script clàssic i no mòdul: així també funciona obrint el fitxer directament, sense servidor
const pag=(l,arrel,codi)=>html.replace('<html lang="ca">',`<html lang="${l}" data-arrel="${arrel}">`).replace('{{META}}',()=>meta(l,WEB,LLOC)).replace('{{JOC}}',()=>codi),mida=f=>console.log(f,(fs.statSync(f).size/1024|0)+' KB');
if(e!='main'){fs.writeFileSync(`dist/${e}.html`,pag('ca','',`<script type="module">${js.replaceAll('</script','<\\/script')}</script>`));mida(`dist/${e}.html`)}
else{const t=`(async()=>{'use strict';\n${js}\n})();`,v=createHash('sha256').update(t).digest('hex').slice(0,10);fs.writeFileSync('dist/bolets.js',t);fs.cpSync('public','dist',{recursive:true});
 // a l'arrel, l'idioma del navegador; a ca/, es/, en/ i sv/, el de cada carpeta
 const s=a=>`<script defer src="${a}bolets.js?v=${v}"></script>`;fs.writeFileSync('dist/index.html',pag('ca','',s('')));for(const l of LLENGUES){fs.mkdirSync('dist/'+l,{recursive:true});fs.writeFileSync(`dist/${l}/index.html`,pag(l,'../',s('../')))}mida('dist/index.html');mida('dist/bolets.js')}
