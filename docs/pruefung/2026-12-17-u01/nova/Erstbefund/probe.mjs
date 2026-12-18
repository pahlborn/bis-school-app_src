// Temporary styles in the test browser only, before the final source change.
import {resolve} from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]),out=resolve(process.argv[3]);
assert.equal(execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),'d837b838803395cc0a1678465649fa75a6deac1d');
const {openFixture,input}=await import(resolve(root,'docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'));
process.chdir(root);
for(const id of ['Z08','Z01']){
 const {page,show,close}=await openFixture({root,id});
 try{
  const {data}=input(id);data.attempts=data.attempts.filter(x=>x.attempt===1);
  for(const flag of (id==='Z01'?['hintShown','exampleShown','solutionShown','solutionShown']:['hintShown']))
   data.attempts.splice(1,0,{...data.attempts[0],attempt:2,help:true,[flag]:true});
  await page.evaluate(rows=>{const key=Object.keys(localStorage).find(k=>k.endsWith('__attempts'));if(!key)throw Error('Missing attempts');localStorage.setItem(key,JSON.stringify(rows))},data.attempts);
  for(const lang of ['en','de']){
   const card=await show({lang,theme:'dark',fontScale:1.5,viewport:{width:320,height:1900}});
   await card.locator('[data-part=data]').evaluate(e=>e.open=true);
   for(const [name,style] of [
    ['normal',''],
    ['atlas','th[scope=row]{padding-inline:6px 2px} #aboutBody .pcounts .pcount-help td{padding-inline:2px 6px}'],
    ['nova','th[scope=row]{padding-inline:5px 2px} #aboutBody .pcounts .pcount-help td{padding-inline:2px 4px}'],
   ]){
    const tag=await page.addStyleTag({content:'@container(max-width:300px){#aboutBody .pcounts .pcount-help '+style+'}'});
    const loc=card.locator('.pcount-help');
    const data=await loc.evaluate(root=>[...root.querySelectorAll('th[scope=row],td')].map(e=>{
     const lines=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),range=document.createRange(),splits=[],b=e.getBoundingClientRect();
     let left=b.right,right=b.left;
     while(lines.nextNode())for(const x of lines.currentNode.data.matchAll(/[\p{L}\p{N}]+/gu)){
      range.setStart(lines.currentNode,x.index);range.setEnd(lines.currentNode,x.index+x[0].length);
      const rects=[...range.getClientRects()];
      if(new Set(rects.map(r=>r.y)).size>1)splits.push(x[0]);
      for(const r of rects){left=Math.min(left,r.left);right=Math.max(right,r.right)}
     }
     return [Math.round(b.width),getComputedStyle(e).paddingInline,Math.round(left-b.left),Math.round(b.right-right),splits.join(',')].join('|');
    }));
    console.log(id,lang,name,data.join(' '));
    if(name==='atlas')await loc.screenshot({path:out+'/versuch-'+id+'-'+lang+'.png',animations:'disabled'});
    await tag.evaluate(e=>e.remove());
   }
  }
 }finally{await close()}
}
