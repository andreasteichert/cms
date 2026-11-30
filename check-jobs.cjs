const fs=require('fs'),os=require('os'),path=require('path'),assert=require('assert/strict'),{execFileSync}=require('child_process');
const dist=path.resolve(__dirname,'../dist'),fixture=fs.mkdtempSync(path.join(os.tmpdir(),'cms-job-check-'));
const jobs=JSON.parse(fs.readFileSync(path.join(dist,'jobs-data.json'),'utf8'));
for(const j of jobs){const html=fs.readFileSync(path.join(dist,'jobs',j.id+'.html'),'utf8');assert(html.includes('noindex,follow'));assert(!html.includes('application/ld+json'));assert(html.includes('src="/assets/cms-logo.jpg"'));}
const seed=JSON.parse(JSON.stringify(jobs));seed[0].demo=false;seed[0].validThrough='2099-12-31';seed[1].demo=false;seed[1].validThrough='2000-01-01';seed[2].status='archived';seed[4].demo=false;seed[4].validThrough='2099-12-31';
fs.writeFileSync(path.join(fixture,'jobs-data.json'),JSON.stringify(seed));fs.copyFileSync(path.join(dist,'index.html'),path.join(fixture,'index.html'));
execFileSync(process.execPath,[path.join(__dirname,'build-jobs.cjs')],{env:{...process.env,JOBS_DIST_ROOT:fixture}});
const read=id=>fs.readFileSync(path.join(fixture,'jobs',id+'.html'),'utf8');
const schema=id=>JSON.parse(read(id).match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
assert.equal(schema(seed[0].id)['@type'],'JobPosting');assert.equal(schema(seed[0].id).baseSalary.value.minValue,seed[0].salaryMin);assert.equal(schema(seed[4].id).jobLocationType,'TELECOMMUTE');assert.equal(schema(seed[4].id).applicantLocationRequirements.name,'Deutschland');assert(!read(seed[1].id).includes('application/ld+json'));assert(!read(seed[2].id).includes('application/ld+json'));
const list=fs.readFileSync(path.join(fixture,'jobs.html'),'utf8');assert(!list.includes('application/ld+json'));assert(!list.includes('/jobs/elektroniker.html'));assert(!list.includes('/jobs/sachbearbeitung.html'));
for(const name of ['jobs.html','initiativbewerbung.html',...jobs.map(j=>'jobs/'+j.id+'.html')]){const html=fs.readFileSync(path.join(dist,name),'utf8');assert.equal((html.match(/<h1[ >]/g)||[]).length,1);for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]+)(?:[?#][^"]*)?"/g)){assert(fs.existsSync(path.join(dist,match[1])),name+': missing '+match[1]);}}
console.log('PASS: internal links, one H1 per page, demo noindex, real-job schema, remote schema, expired and archived exclusions.');
