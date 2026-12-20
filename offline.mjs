// Package a portable copy for the student. Favourites and inputs stay in the browser.
import fs from 'node:fs';
import {join,extname} from 'node:path';
process.chdir(new URL('./dist/',import.meta.url).pathname);
const files = {};
const read=path=>fs.readFileSync(path,'utf8');
const mime={'.pdf':'application/pdf','.woff2':'font/woff2','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml'};
for(const folder of ['assets','profiles']){
 for (const name of fs.readdirSync(folder)){
  const path=join(folder,name),type=mime[extname(name)];
  if(type) files[path]='data:'+type+';base64,'+fs.readFileSync(path).toString('base64');
 }
}
const js='window.localFiles='+JSON.stringify(files)+';\n'+
'for (const [k,val] of Object.entries(window.localFiles)) {if(k.endsWith(".pdf")) { const bytes=Uint8Array.from(atob(val.split(",")[1]),c=>c.charCodeAt(0)); window.localFiles[k]=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"})); }}\n'+
['sources.js','jobs.js','app.js'].map(read).join('\n');
const css=read('style.css').replaceAll('assets/inter.woff2',files['assets/inter.woff2'])+'\n.offline{display:none!important}';
const html=read('index.html')
.replace(/<link rel="preload".*\n/,'')
.replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
.replaceAll('assets/logo.svg',files['assets/logo.svg'])
.replace(/<script src="sources.js">[\s\S]*?<\/body>/,()=>'<script>'+js.replaceAll('assets/logo.svg',files['assets/logo.svg']).replace(/<\/script/gi,'<\\/script')+'</script></body>');
fs.writeFileSync('Yaz-Rotasi-2027.html',html+'\n<!-- '+read('assets/OFL.txt')+' -->');
console.log("Built portable HTML:",html.length);

