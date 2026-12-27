import{build}from'esbuild';import fs from'fs';const e=process.argv[2]||'main';
// adreça on es publicarà, per a les metadades: WEB=https://exemple.cat/bolets/ LLOC='Nom del web' npm run build
const WEB=process.env.WEB||'https://danieljulia.github.io/cacador-de-bolets/',LLOC=process.env.LLOC||'Caçador de bolets';
const r=await build({entryPoints:[`src/${e}.js`],bundle:true,minify:true,format:'esm',target:'es2022',write:false,legalComments:'inline',loader:{'.jpg':'base64','.mp3':'base64'}});const js=r.outputFiles[0].text.replaceAll('</script','<\\/script');fs.mkdirSync('dist',{recursive:true});const o=e=='main'?'index':e;fs.writeFileSync(`dist/${o}.html`,fs.readFileSync('src/index.html','utf8').replaceAll('{{WEB}}',WEB).replaceAll('{{LLOC}}',LLOC).replace('/*BUNDLE*/',()=>js));console.log(`dist/${o}.html`,(fs.statSync(`dist/${o}.html`).size/1024|0)+' KB');
if(e=='main')fs.cpSync('public','dist',{recursive:true});
