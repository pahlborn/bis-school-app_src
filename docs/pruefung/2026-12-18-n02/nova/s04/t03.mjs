import {resolve,join} from 'node:path';
import {readFileSync as read} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import {execFileSync as run} from 'node:child_process';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]),sha='7f35de65d8d64ca7f614283eef71fc69f88b3221';
const previous='8ceb8e0747b58b23d9ce3e508ae632ff5c196e34';
const imp=p=>import(join(root,p)),hash=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>run('git',['--no-optional-locks','-C',root,...args],{maxBuffer:8000000});
const start=new Date().toISOString();
const reference=JSON.parse(read('../abgabe/ende/sicht.json'));
const code=read('../abgabe/sicht.mjs','utf8');
assert.equal(hash(code),reference.script);
const lines=(a,b)=>code.split('\n').slice(a-1,b).join('\n');
function check(){
 const changed=git('diff','--name-only',previous,sha,'--','index.html','src/module','styleguide/bausteine.css').toString().trim().split('\n');
 assert.deepEqual(changed,['index.html','src/module/ableitung.mjs','src/module/lesen.mjs']);
 for(const path of ['index.html','src/module/lesen.mjs','src/module/ableitung.mjs','src/module/ereignisse.mjs','styleguide/bausteine.css']){
  assert.equal(hash(read(join(root,path))),hash(git('show',sha+':'+path)));
 }
 const html=id=>git('show',id+':index.html').toString();
 const before=html(previous),after=html(sha);
 const outside=s=>{const a=s.indexOf('function sheetHistory(){'),b=s.indexOf('function parentPractice(k,de){',a);assert(a>0&&b>a);return hash(s.slice(0,a)+s.slice(b))};
 assert.equal(outside(before),outside(after));
}
check();
const {appServer,browserStarten,appOeffnen,elternOeffnen,detailsOeffnen}=await imp('tests/app-hilfen.mjs');
const {appSandbox,stellbareUhr}=await imp('tests/app-sandbox.mjs');
const {mergeLog}=await imp('src/module/ereignisse.mjs');
const data={inputs:{},help:[],images:{}},base=Date.parse('2026-12-18T12:00Z'),old=false;
const shot=async(loc,key)=>{
 const file=key+'.png',bytes=await loc.screenshot({animations:'disabled',timeout:9000});
 assert.equal(hash(read('../abgabe/ende/'+file)),reference.images[file]);
 assert.equal(hash(bytes),reference.images[file]);
 data.images[file]=hash(bytes);
};
const browser=await browserStarten();
const part=[lines(25,51),lines(132,133),lines(137,138),
 'assert.deepEqual(data.inputs.test,reference.inputs.test);',
 lines(139,140),'try {',lines(212,243),'} finally {server.close()}','}'].join('\n');
try{
 const test=eval('(async()=>{'+part+';await checkBuild("test")})');
 await test();
 check();
 assert.deepEqual(data.help,reference.help);
 assert.equal(Object.keys(data.images).length,2);
 console.log(JSON.stringify({start,end:new Date().toISOString(),chromium:browser.version(),...data},null,2));
}finally{await browser.close()}
