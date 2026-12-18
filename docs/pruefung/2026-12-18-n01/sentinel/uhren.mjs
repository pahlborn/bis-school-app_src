import fs from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {cwd,sha,load} from './qa.mjs';
export async function make(){
 const {appSandbox}=await load('tests/app-sandbox.mjs');
 const bank=JSON.parse(fs.readFileSync(join(cwd,'tests/fixtures/ueh-r02.json')));
 const {holen:get}=appSandbox({seed:477,bauart:'live'});
 const groups=[];
 const add=(name,q,h,m,grid=false,absent=false)=>groups.push({name,q,h,m,grid,absent});
 const digits=new Map(),words=new Map();
 const read=get('clockRead');
 for(let i=0;i<5000&&(digits.size<144||words.size<48);i++){
   const q=read(),[h,m]=q.explain.match(/\d+/g).map(Number),key=h+':'+m;
   (q.options[q.answer].includes(':')?digits:words).set(key,{q,h,m});
 }
 assert.equal(digits.size,144);assert.equal(words.size,48);
 for(const [id,mapping] of [['digits',digits],['words',words]])for(const {q,h,m} of mapping.values())add(id+'-'+h+'-'+m,q,h,m);
 for(let h=1;h<=12;h++)for(const m of [0,30]){
   const q=get('numbersBaseQ')(1,{draw:()=>h-1,variant:{minute:m}});
   add('foundation-'+h+'-'+m,q,h,m,h===12);
 }
 const from=(id,f)=>bank.find(x=>x.id===id)[f];
 for(const [id,f,h,m] of [['01.1','q',10,5],['01.1','q2',2,30],['01.2','q',10,45],['01.2','q2',2,45],
                         ['33.1','q',10,5],['33.1','q2',6,0],['33.2','q',3,55],['33.2','q2',7,10]]){
   add('R02-'+id+'-'+f,from(id,f),h,m,true);
 }
 for(let i=0;i<3;i++)add('neuland-'+i,get('neulandEntry')('elapsed',i),2+i,0,true);
 for(const [label,call,options] of [['elapsed','elapsedQ',[10,15,20,25,30]],['later','laterQ',[10,15,20,30,45]]]){
   const missing=new Set(options);
   for(let j=0;j<100&&missing.size;j++){
     const q=get(call)(),[h,m,d,e]=q.prompt.match(/\d+/g).map(Number);
     const increment=label==='elapsed'?e-m:d;
     if(!missing.has(increment))continue;
     missing.delete(increment);add(label+'-'+increment,q,h,m);
   }
   assert.equal(missing.size,0);
 }
 const valid=groups.slice();
 for(const target of ['R02-01.1-q','R02-01.2-q2','R02-33.1-q','R02-33.2-q','foundation-12-30','neuland-1']){
   const {q}=valid.find(r=>r.name===target);
   add('missing-'+target,{...q,visual:''},null,null,true,true);
   add('altered-'+target,{...q,visual:q.visual.replace('stroke-width="7"','stroke-width="8"')},null,null,true,true);
 }
 add('image-options',get('clockPick')(),null,null,true,true);
 return groups.map(({name,q,h,m,grid,absent})=>{
   const answer=q.kind==='mc'?q.options[q.answer]:q.answer;
   const first=q.kind==='mc'?q.options[(q.answer+1)%q.options.length]:'1';
   assert.notEqual(first,answer);
   const id=q.prompt+'|'+(q.visual||'')+'|'+(q.options?q.options.slice().sort().join('/'):'')+'||'+answer;
   assert.equal(id,get('qId')(q));
   return {name,q,first,answer,id,h,m,grid,absent,digest:sha(JSON.stringify(q))};
 });
}
