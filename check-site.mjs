import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {addAttachments,MAX_BYTES} from '../dist/attachments.mjs';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
let links=0,pages=0;
function checkRef(ref,file){
 if(!ref||/^(?:[a-z]+:|\/\/)/i.test(ref))return;
 const url=new URL(ref,'https://local.test/'+path.relative(root,file).replaceAll('\\','/'));
 let target=path.join(root,decodeURIComponent(url.pathname));
 if(url.pathname.endsWith('/'))target=path.join(target,'index.html');
 assert(fs.existsSync(target),`${file}: missing ${ref}`);links++;
 if(url.hash&&target.endsWith('.html')){
  const id=decodeURIComponent(url.hash.slice(1));
  assert(fs.readFileSync(target,'utf8').includes(`id="${id}"`),`${file}: missing anchor ${ref}`);
 }
}
for(const file of walk(root)){
 const ext=path.extname(file);
 if(['.js','.mjs'].includes(ext))execFileSync(process.execPath,['--check',file]);
 if(!['.html','.css','.js','.mjs'].includes(ext))continue;
 const text=fs.readFileSync(file,'utf8');
 if(ext==='.html'){
  pages++; assert.equal((text.match(/<h1[ >]/g)||[]).length,1,file+' H1');
  const ids=[...text.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,file+' duplicate ID');
  for(const m of text.matchAll(/(?:href|src)="([^"]*)"/g))checkRef(m[1].replaceAll('&amp;','&'),file);
  for(const m of text.matchAll(/<img\b[^>]*>/g))assert(/\balt=/.test(m[0]),file+' missing alt');
 }
 if(ext==='.css')for(const m of text.matchAll(/url\(['"]?([^)'"\s]+)['"]?\)/g))checkRef(m[1],file);
 if(ext==='.mjs')for(const m of text.matchAll(/from\s+['"](\.[^'"]+)['"]/g))checkRef(m[1],file);
}
const file=(name,size=100,lastModified=1)=>({name,size,lastModified});
assert.equal(addAttachments([],[file('a.pdf'),file('b.docx'),file('c.PNG')]).files.length,3);
assert.equal(addAttachments([],[file('a.exe')]).errors.length,1);
assert.equal(addAttachments([],[file('a.pdf',0)]).files.length,0);
assert.equal(addAttachments([],[file('a.pdf',MAX_BYTES)]).files.length,1);
assert.equal(addAttachments([],[file('a.pdf',MAX_BYTES+1)]).errors.length,1);
assert.equal(addAttachments([file('a.pdf')],[file('a.pdf')]).files.length,1);
assert.equal(addAttachments([file('a.pdf'),file('b.pdf'),file('c.pdf')],[file('d.pdf')]).errors.length,1);
assert.equal(addAttachments([file('a.pdf',MAX_BYTES)],[file('b.pdf')]).files.length,1);
const images=JSON.parse(fs.readFileSync(path.join(root,'industry-images.json'),'utf8'));
for(const image of Object.values(images))assert(fs.existsSync(path.join(root,image.src)));
console.log(`PASS: ${pages} HTML pages, ${links} local references, anchors, unique IDs, image alt attributes, JavaScript syntax, three industry images, eight attachment cases.`);
