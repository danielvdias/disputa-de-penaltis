// Gera docs/ (publicado pelo GitHub Pages) e dist/penaltis.html (arquivo único). A versão muda sozinha quando o código muda.
const fs=require('fs'),crypto=require('crypto'),dir=__dirname+'/';
const FILES=['index.html','sw.js','peerjs.min.js','manifest.webmanifest','icon-192.png','icon-512.png'],VOICES=fs.readdirSync(dir).filter(f=>/^narr-.*\.mp3$/.test(f)).sort();
const hash=crypto.createHash('sha256');[...FILES,...VOICES].forEach(f=>hash.update(fs.readFileSync(dir+f)));
const version=hash.digest('hex').slice(0,7),voices=JSON.stringify(Object.fromEntries(VOICES.map(f=>[f.slice(5,-4),'data:audio/mpeg;base64,'+fs.readFileSync(dir+f,'base64')])));
const stamp=f=>fs.readFileSync(dir+f,'utf8').replaceAll('__VERSION__',version).replace('__VOICES__',()=>voices);
fs.mkdirSync(dir+'docs',{recursive:true});fs.mkdirSync(dir+'dist',{recursive:true});fs.writeFileSync(dir+'docs/.nojekyll','');
for(const f of FILES)if(f==='index.html'||f==='sw.js')fs.writeFileSync(dir+'docs/'+f,stamp(f));else fs.copyFileSync(dir+f,dir+'docs/'+f);
const lib=fs.readFileSync(dir+'peerjs.min.js','utf8').replace(/<\/script/gi,'<\\/script').replace(/\n\/\/# sourceMappingURL=.*$/m,'');
fs.writeFileSync(dir+'dist/penaltis.html',stamp('index.html').replace(/<link rel="(manifest|apple-touch-icon)"[^>]*>\n/g,'').replace('<script src="peerjs.min.js"></script>',()=>'<script>'+lib+'</script>'));
console.log('versão',version);
