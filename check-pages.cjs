const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../docs');
const config=JSON.parse(fs.readFileSync(path.join(root,'build-config.json'),'utf8'));
const base=config.basePath,origin=new URL(config.siteUrl).origin;
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
let count=0;
function check(ref,file){
 if(!ref||/^(?:[a-z]+:|\/\/)/i.test(ref))return;
 const url=new URL(ref,origin+base+path.relative(root,file).replaceAll('\\','/'));
 assert(url.pathname.startsWith(base),'Escapes base path: '+ref);
 let target=path.join(root,decodeURIComponent(url.pathname.slice(base.length)));
 if(url.pathname.endsWith('/'))target=path.join(target,'index.html');
 assert(fs.existsSync(target),'Missing '+target);count++;
 if(url.hash&&target.endsWith('.html'))assert(fs.readFileSync(target,'utf8').includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),'Missing anchor '+ref);
}
for(const file of walk(root)){
 const text=/\.(?:html|js|mjs|json|css)$/.test(file)?fs.readFileSync(file,'utf8'):'';
 if(file.endsWith('.html'))for(const m of text.matchAll(/(?:href|src)="([^"]+)"/g))check(m[1].replaceAll('&amp;','&'),file);
 // Includes editor fetch targets, image-map JSON and script-local resource URLs.
 for(const m of text.matchAll(/["'`]((?:\/cms)?\/(?:assets\/|jobs\/)[^"'`]+|(?:\/cms)?\/[a-z-]+\.(?:json|mjs|js|css|html))["'`]/g))check(m[1],file);
 if(file.endsWith('.html'))for(const m of text.matchAll(/<link rel="canonical" href="([^"]+)"/g))assert(m[1].startsWith(config.siteUrl+'/'),'Wrong canonical');
}
assert(fs.existsSync(path.join(root,'.nojekyll')));
console.log('PASS: '+count+' references under '+base+', editor data/images, canonicals and .nojekyll');
