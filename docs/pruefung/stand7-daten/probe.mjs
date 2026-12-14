// Reine Beobachtung mit synthetischen Aufgaben. Kein Schreiben ins Repository.
import {appServer,browserStarten,appOeffnen} from '../../../tests/app-hilfen.mjs';
import assert from 'node:assert/strict';
const server=await appServer({anpassen:html=>html.replace('function assessQuest(k){',`
 window.measure=()=>{
  const evidence=store.get('ev',{}).round||[];
  const seed=Array.from({length:11},()=>['2026-01-01',2,1,true]);
  return {summary:assessQuest('round'),log:store.get('attempts',[]),
   evidence,level:yearLevelEv('round'),simulated:standOf('round',seed.concat(evidence))};
 };
 function assessQuest(k){`)});
const browser=await browserStarten();
const q={kind:'mc',world:'round',label:'Rounding Road',level:2,
 prompt:'Round 470 to the nearest hundred.',options:['400','500','470','600'],answer:1,
 explain:'470 is 70 from 400 and 30 from 500.',coach:{family:'round',n:470,step:100}};
const buttons={R:'#qAnswers .opt[data-i="1"]',F:'#qAnswers .opt[data-i="0"]',
 X:'#qAnswers .opt[data-i="2"]',T:'#helpBtn',B:'#helpBtn',L:'#answerBtn'};
const cases=['R','FR','TR','TBR','TL','FL','FBR','FBL','TBL','FX','TF','F-2-binary','TR-1'];
const results=[];
try{
 for(const name of cases){
  const [path,level='2',variant]=name.split('-');
  const task={...q,level:Number(level)};
  if(variant==='binary')task.options=task.options.slice(0,2);
  const {ctx,page,fehler}=await appOeffnen(browser,server.url,
   {fixture:{world:q.world,round:Array(8).fill(task)},reducedMotion:'reduce'});
  page.setDefaultTimeout(5000);
  try{
   for(const action of path){
    await page.locator(buttons[action]).click();
    if(action==='T')assert.equal(await page.isVisible('#helpBtn'),level==='2');
   }
   const {summary:a,log,level:year,evidence,simulated}=await page.evaluate(()=>window.measure());
   assert.equal(a.n,log.filter(r=>r.attempt===1).length,name);
   const rows=log.map(r=>[r.attempt,r.hintShown?'T':r.exampleShown?'B':r.solutionShown?'L':r.ok?'R':'F'].join('')).join(' ');
   const first=log.filter(r=>r.attempt===1&&!r.hintShown&&!r.exampleShown&&!r.solutionShown);
   assert.equal(first.length,/[RFX]/.test(path)?1:0,name);
   assert.equal(evidence.length,1,name);
   assert.equal(year.length,level==='2'&&/^[RF]/.test(path)?1:0,name);
   for(const [letter,flag] of [['T','hintShown'],['B','exampleShown'],['L','solutionShown']])
    assert.equal(log.filter(r=>r[flag]).length,Number(path.includes(letter)||(letter==='L'&&['FX','TF','F-2-binary'].includes(name))),name);
   assert.deepEqual(fehler,[]);
   results.push({name,rows,display:a.n,first:first.length,helped:a.hint,example:a.ex,
    year:year.length,evidence:evidence[0].slice(1,3),simulated});
  }finally{await ctx.close()}
 }
 console.table(results);
 for(const key of ['FR','FL','FBR','FBL','FX']){
  const base=results.find(r=>r.name==='FR'),row=results.find(r=>r.name===key);
  assert.deepEqual(row.evidence,base.evidence);
  assert.equal(row.simulated,base.simulated);
 }
}finally{await browser.close();server.close()}
