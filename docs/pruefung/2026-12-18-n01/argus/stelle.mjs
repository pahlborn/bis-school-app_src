// T01 · deliberately moved digit, wrong assignment controls and other tables.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
const roots=process.argv.slice(2);
assert.equal(roots.length,2);
const cases=JSON.parse(read(resolve(roots[1],'tests/fixtures/ueh-r02.json')));
const base=cases.find(x=>x.id==='04.1').q;
const samples=[];
for(const root of roots){
 const {appSandbox,stellbareUhr}=await import(pathToFileURL(resolve(root,'tests/app-sandbox.mjs')));
 const {holen:g}=appSandbox({bauart:'live',seed:478,uhr:stellbareUhr(Date.parse('2026-12-18T12:00Z'))});
 samples.push((q,de)=>{
   const id=g('qId')(q),d={id,q,box:0,at:'2026-12-21'};
   const first=q.kind==='mc'?q.options[(q.answer+1)%q.options.length]:
      q.kind==='order'?q.correct.map(i=>q.items[i]).reverse():String(+q.answer+1);
   return g('parentPracticeExample')(d,[{qid:id,skill:q.world,attempt:1,ok:false,response:first}],de);
 });
}
console.log(new Date().toISOString());
for(const de of [true,false]){
 const [old,after]=samples;
 let tables=0,others=0;
 for(const x of cases)for(const slot of ['q','q2']){
  const q=x[slot];if(!q)continue;
  const before=old(q,de),now=after(q,de);
  if(before.includes('<table')){
   tables++;
   if(!now.includes(' data-ueh-place'))others++;
   else assert.equal(x.id,'04.1');
   assert.equal(now.replace(' data-ueh-place',''),before);
  }else assert(!now.includes(' data-ueh-place'));
 }
 console.log('fixture',de,{tables,others});
 for(const [n,pos,options,answer] of [[4605,1,['60','600','6','6,000'],1],[4065,2,['600','60','6','10'],1]]){
  const q={...base,prompt:'What is the value of the <b>6</b> in <b>'+n.toLocaleString('en-US')+'</b>?',options,answer,
    explain:'The 6 is in the '+(pos===1?'hundreds':'tens')+' place, so it is worth '+options[answer]+'.',coach:{family:'place-value',n,pos}};
  const out=after(q,de);
  assert(out.includes(' data-ueh-place'));
  assert.equal(out.replace(' data-ueh-place',''),old(q,de));
  const table=out.match(/<table[\s\S]*?<\/table>/)[0];
  const cells=Array.from(table.matchAll(/<t[hd]\b[^>]*>(.*?)<\/t[hd]>/g),m=>m[1]);
  assert.deepEqual(cells,[de?'1.000':'1,000','100','10','1',...String(n)]);
  assert.equal(+cells[pos]*+cells[pos+4],Number(options[answer]));
  assert.equal(after({...q,coach:{...q.coach,pos:3-pos}},de),'');
  assert.equal(after({...q,answer:0},de),'');
  console.log(de,n,cells.join('/'),options[answer]);
 }
}
console.log('PASS',new Date().toISOString());
