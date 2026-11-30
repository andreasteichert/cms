const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const project=path.resolve(__dirname,'..');
const config=JSON.parse(fs.readFileSync(path.join(project,'site.config.json'),'utf8'));
const raw=process.env.BASE_PATH??config.basePath;
if(!/^\/(?:[a-zA-Z0-9_-]+\/)*$/.test(raw))throw Error('basePath muss / oder beispielsweise /cms/ sein.');
const base=raw==='/'?'':raw.slice(0,-1);
const origin=(process.env.SITE_URL||config.siteUrl).replace(/\/$/,'');
const url=new URL(origin);
if(!['http:','https:'].includes(url.protocol)||url.pathname.replace(/\/$/,'')!==base)throw Error('siteUrl und basePath müssen denselben Unterordner enthalten.');
execFileSync(process.execPath,[path.join(__dirname,'build-jobs.cjs')],{env:{...process.env,SITE_URL:origin},stdio:'inherit'});
const source=path.join(project,'dist'),target=path.join(project,'docs');
fs.mkdirSync(target,{recursive:true});
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
// Only known local URL prefixes are rebased; external URLs, prose and regexes remain intact.
const local=/(["'`(])\/(?!\/)(?=(?:assets\/|jobs\/|[a-z][a-z0-9-]*\.(?:html|css|js|mjs|json)(?:["'`?#)])))/g;
for(const file of walk(source)){
 const relative=path.relative(source,file),dest=path.join(target,relative);
 fs.mkdirSync(path.dirname(dest),{recursive:true});
 if(/\.(?:html|css|js|mjs|json)$/.test(file))fs.writeFileSync(dest,fs.readFileSync(file,'utf8').replace(local,(_,quote)=>quote+base+'/'));
 else fs.copyFileSync(file,dest);
}
// Remove only obsolete generated job HTML files in this package's fixed output directory.
const current=new Set(fs.readdirSync(path.join(source,'jobs')));
for(const name of fs.readdirSync(path.join(target,'jobs')))if(name.endsWith('.html')&&!current.has(name))fs.unlinkSync(path.join(target,'jobs',name));
fs.writeFileSync(path.join(target,'.nojekyll'),'');
fs.writeFileSync(path.join(target,'build-config.json'),JSON.stringify({basePath:raw,siteUrl:origin},null,2));
console.log('Published files prepared in docs/ for '+origin+'/');
