// CODE only. Synthetic cards, model actions and rendering, no browser or device.
import assert from 'node:assert/strict';
import {createR2BAdapters} from './r2-teil-b.mjs';
import {createDatenLogikModule} from './familie-daten-logik.mjs';
import {DATEN_LOGIK_TYPES} from './arten-daten-logik.mjs';
import {createHtmlHelpers} from './html-helfer.mjs';

const B=createR2BAdapters(), M=B.wrapModel(createDatenLogikModule(DATEN_LOGIK_TYPES));
const route='code-build';
for(const variant of [0,1]){
 const t=M.generate('G3-CODE-CONCURRENT',variant), n=3+variant;
 let s=M.initial(t,route);
 const step=(type,data={})=>{s=M.reduce(t,route,s,{type,...data});};
 const check=()=>M.evaluate(t,route,s);
 const view=(lang='de',checked)=>B.wrapRenderer({},M,createHtmlHelpers({},lang),{}).route(t,route,s,checked);
 const ownSolution=()=>B.wrapRenderer({},M,createHtmlHelpers({},'de'),{}).worked(t,route,s);
 const set=(lane,index,steps)=>{
  step('code-select',{lane,index});
  step('code-card',{steps});
 };
 const run=mode=>{
  step('code-start',{mode});
  for(let i=0;i<(mode==='serial'?2*n:n);i++)step('code-next');
  assert.equal(s.run.done,true);
 };
 const lock=(a,b)=>{
  for(const [lane,value]of [['A',a],['B',b]])step('code-prediction',{lane,value:String(value)});
  step('code-lock');
  assert.equal(s.predictionLocked,true);
  assert.doesNotMatch(view(),/data-input="code-prediction"/);
 };
 const nextAttempt=lane=>{
  const checked=check();
  assert.equal(checked.code,'r2b-prediction-'+lane);
  assert.doesNotMatch(view(),/data-code-retry/);
  assert.match(view('de',checked),/data-code-retry[^>]*>Neue Vorhersage</);
  assert.match(view('en',checked),/data-code-retry[^>]*>New prediction</);
  const old=structuredClone(s);
  for(const mode of ['serial','together'])assert.deepEqual(M.reduce(t,route,s,{type:'code-start',mode}),old);
  assert.doesNotMatch(view('de',checked),/code-start|Schreibe beide Zahlen/);
  step('code-retry');
  assert.deepEqual(s.programs,old.programs);
  assert.deepEqual(s.attempts.at(-1),{programs:old.programs,changed:old.changed,prediction:old.prediction,actual:old.revisionRun.rows.at(-1),mode:old.revisionRun.mode});
  assert.equal(s.stage,'change-again');
  assert.equal(s.run,null);
  assert.equal(s.revisionRun,null);
  assert.equal(s.predictionRequired,true);
  assert.equal(s.predictionLocked,false);
  assert.deepEqual(s.prediction,{A:'',B:''});
  assert.match(view(),/Ändere jetzt genau eine Karte/);
  assert.doesNotMatch(view(),/data-input="code-prediction"|code-start|data-code-retry|r2b-run-picture/);
  assert.match(view(),/Vergleich mit den ersten Karten/);
  assert.match(view('en'),/Comparison with the original cards/);
  step('code-retry');
  assert.equal(s.attempts.length,old.attempts.length+1);
  step('code-lock');
  step('code-start',{mode:'together'});
  assert.equal(s.run,null);
  assert.equal(s.predictionLocked,false);
  set('A',0,s.programs.A[0]);
  assert.equal(s.error,'change-one');
  assert.equal(s.stage,'change-again');
  assert.match(view('en'),/Choose a different command/);
 };
 for(let i=0;i<n;i++){set('A',i,1);set('B',i,2);}
 run('together');
 run('serial');
 const baseline=structuredClone(s.completed);
 assert.match(ownSolution(),/r2b-trace/);
 set('A',0,3);
 lock(n,2*n);
 step('code-retry');
 assert.equal(s.attempts.length,0);
 run('together');
 assert.deepEqual(s.run.rows.at(-1),[n+2,2*n]);
 // Direct edits after the run cannot change the prediction or the saved cards.
 const locked=structuredClone(s);
 for(const action of [{type:'code-prediction',lane:'A',value:String(n+2)},{type:'code-card',steps:0}]){
  const tested=M.reduce(t,route,locked,action);
  assert.deepEqual(tested.programs,locked.programs);
  assert.deepEqual(tested.prediction,locked.prediction);
 }
 nextAttempt('A');
 const first=structuredClone(s.attempts[0]);
 set('B',1,0);
 assert.deepEqual(s.oldPrograms,first.programs);
 assert.deepEqual(s.programs.A,first.programs.A);
 assert.equal(s.stage,'predict');
 assert.equal(view().match(/data-input="code-prediction"[^>]*value=""/g)?.length,2);
 const second=structuredClone(s.programs);
 set('A',2,2);
 assert.deepEqual(s.programs,second);
 step('code-start',{mode:'serial'});
 assert.equal(s.error,'prediction-first');
 assert.equal(s.run,null);
 assert.doesNotMatch(view(),/r2b-run-picture/);
 step('code-prediction',{lane:'A',value:String(n+2)});
 step('code-lock');
 assert.equal(s.error,'prediction-number');
 assert.equal(s.predictionLocked,false);
 assert.doesNotMatch(ownSolution(),/r2b-trace/);
 lock(n+2,2*n);
 assert.doesNotMatch(ownSolution(),/r2b-trace/);
 run('serial');
 assert.deepEqual(s.run.rows.at(-1),[n+2,2*n-2]);
 nextAttempt('B');
 set('A',1,2);
 assert.deepEqual(s.oldPrograms,second);
 lock(n+3,2*n-2);
 run('together');
 assert.equal(check().status,'match');
 assert.match(ownSolution(),/r2b-trace/);
 assert.doesNotMatch(view('de',check()),/data-code-retry/);
 step('code-retry');
 assert.equal(s.attempts.length,2);
 assert.deepEqual(s.completed,baseline);
 assert.deepEqual(s.attempts[0],first);
 for(const lang of ['de','en']){
  const html=view(lang,check());
  const rows=[...html.matchAll(/<section class="r2b-attempt[^>]*>([\s\S]+?)<\/section>/g)];
  assert.equal(rows.length,2);
  rows.forEach(([,row],index)=>{
   assert.doesNotMatch(row,/<button|<input/);
   assert.ok(row.includes((lang==='de'?'Versuch ':'Attempt ')+(index+1)));
   const {actual,prediction}=s.attempts[index];
   assert.ok(row.includes(`A ${prediction.A}, B ${prediction.B}`));
   assert.ok(row.includes(`A ${actual[0]}, B ${actual[1]}`));
  });
 }
 step('reset');
 assert.deepEqual(s,M.initial(t,route));
}
console.log('CODE model/render OK | DE + EN | 3 and 4 cards | wrong A, wrong B, match, reset');
