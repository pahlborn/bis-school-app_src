// Reine Beobachtung mit synthetischen Aufgaben. Kein Schreiben ins Repository.
import {appServer,browserStarten,appOeffnen} from '../../../tests/app-hilfen.mjs';
import assert from 'node:assert/strict';
const server=await appServer({anpassen:html=>html.replace('function assessQuest(k){',`
 window.measure=()=>{
  const evidence=store.get('ev',{}).round||[];
  const seed=Array.from({length:11},()=>['2026-01-01',2,1,true]);
  const summary=assessQuest('round'),body=document.createElement('div');
  body.innerHTML=basisHTML(summary);
  const counts=Object.fromEntries([...body.querySelectorAll('[data-practice-count]')].map(tr=>[tr.dataset.practiceCount,tr.querySelector('td').firstChild.textContent.trim()]));
  return {summary,counts,log:store.get('attempts',[]),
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
// #438 on the unchanged application at e0ada47, in the same order as cases.
// [number shown, scored level, scored correctness]
const reference=[[1,2,1],[1,2,0],[1,1,1],[1,1,1],[0,1,0],[2,2,0],[2,2,0],
 [3,2,0],[0,1,0],[1,2,0],[2,1,0],[2,2,0],[1,1,1]];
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
   const {summary:a,counts,log,level:year,evidence,simulated}=await page.evaluate(()=>window.measure());
   const [original,scored,correct]=reference[cases.indexOf(name)];
   assert.equal(log.filter(r=>r.attempt===1).length,original,name+' original counting rule');
   assert.equal(simulated,'M',name);
   assert.deepEqual(evidence[0].slice(1,3),[scored,correct],name+' #438 score');
   const rows=log.map(r=>[r.attempt,r.hintShown?'T':r.exampleShown?'B':r.solutionShown?'L':r.ok?'R':'F'].join('')).join(' ');
   const first=log.filter(r=>r.attempt===1&&!r.hintShown&&!r.exampleShown&&!r.solutionShown);
   assert.equal(first.length,/[RFX]/.test(path)?1:0,name);
   assert.equal(a.n,first.length,name);
   assert.equal(counts.answered,String(first.length),name+' rendered');
   assert.equal(counts.firstRight,String(first.filter(r=>r.ok).length),name);
   for(const [key,flag] of [['hint','hintShown'],['example','exampleShown'],['solution','solutionShown']]){
    const count=log.filter(r=>r[flag]).length;
    if(count)assert.equal(counts[key],count+'×',name);
    else assert.match(counts[key],/^(Keine Angabe|Unknown)$/,name);
   }
   assert.equal(evidence.length,1,name);
   assert.equal(year.length,level==='2'&&/^[RF]/.test(path)?1:0,name);
   for(const [letter,flag] of [['T','hintShown'],['B','exampleShown'],['L','solutionShown']])
    assert.equal(log.filter(r=>r[flag]).length,Number(path.includes(letter)||(letter==='L'&&['FX','TF','F-2-binary'].includes(name))),name);
   assert.deepEqual(fehler,[]);
   results.push({name,rows,original,display:a.n,first:first.length,hint:a.hint,example:a.ex,solution:a.seen,
    year:year.length,evidence:evidence[0].slice(1,3),simulated});
  }finally{await ctx.close()}
 }
 assert.deepEqual(results.filter(r=>r.original!==r.display).map(r=>r.name),['FL','FBR','FBL','TF','F-2-binary']);
 console.table(results);
 for(const key of ['FR','FL','FBR','FBL','FX']){
  const base=results.find(r=>r.name==='FR'),row=results.find(r=>r.name===key);
  assert.deepEqual(row.evidence,base.evidence);
  assert.equal(row.simulated,base.simulated);
 }
}finally{await browser.close();server.close()}
