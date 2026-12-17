// Author checks for the bounded B geometry/program models. Independent UI QA is separate.
import assert from 'node:assert/strict';
import {createR2BAdapters} from './r2-teil-b.mjs';
import {createRaumMessenModule} from './familie-raum-messen.mjs';import {RAUM_MESSEN_TYPES} from './arten-raum-messen.mjs';
import {createDatenLogikModule} from './familie-daten-logik.mjs';import {DATEN_LOGIK_TYPES} from './arten-daten-logik.mjs';
const B=createR2BAdapters(),R=B.wrapModel(createRaumMessenModule(RAUM_MESSEN_TYPES)),baseD=createDatenLogikModule(DATEN_LOGIK_TYPES),D=B.wrapModel(baseD);
const NET='G3-GEO-NET',CODE='G3-CODE-CONCURRENT',observations=[];
for(let v=0;v<2;v++){
 const t=R.generate(NET,v),proofs=t.seed.candidates.map(c=>R.netProof(t,c));assert.equal(proofs.filter(p=>p.valid).length,1);assert(proofs.some(p=>p.reasons.includes('same-end')));assert(proofs.some(p=>p.reasons.includes('side-edges')));
 const valid=proofs.findIndex(p=>p.valid),bad=proofs.findIndex(p=>!p.valid),initial=R.initial(t,'net');
 assert.equal(R.evaluate(t,'net',initial).status,'incomplete');assert.equal(R.evaluate(t,'net',R.reduce(t,'net',initial,{type:'net-choice',index:99})).status,'revise');
 assert.equal(R.evaluate(t,'net',R.reduce(t,'net',initial,{type:'net-choice',index:bad})).status,'revise');assert.equal(R.evaluate(t,'net',R.reduce(t,'net',initial,{type:'net-choice',index:valid})).status,'match');
 const badLength=structuredClone(t.seed.candidates[valid]);badLength.rectangles[1].length+=1;assert.equal(R.netProof(t,badLength).valid,false);
 const sameCap=structuredClone(t.seed.candidates[valid]);sameCap.triangles[1].end=sameCap.triangles[0].end;assert.equal(R.netProof(t,sameCap).valid,false);
 const p=R.parallel(t),otherValid=p.seed.candidates.findIndex(c=>R.netProof(p,c).valid);assert.notEqual(otherValid,valid);assert.notDeepEqual(p.seed.widths,t.seed.widths);assert.notEqual(p.seed.length,t.seed.length);
 observations.push({type:NET,variant:v,valid,wrongReasons:proofs.filter(p=>!p.valid).map(p=>p.reasons),validCapPlanes:proofs[valid].capPlanes,otherValid,otherSides:p.seed.widths});
}
function plan(t){let s=D.initial(t,'code-build');for(const[lane,steps]of [['A',1],['B',2]])for(let i=0;i<t.seed.cardsPerStrip;i++){s=D.reduce(t,'code-build',s,{type:'code-select',lane,index:i});s=D.reduce(t,'code-build',s,{type:'code-card',steps});}return s;}
function run(t,s,mode){s=D.reduce(t,'code-build',s,{type:'code-start',mode});const n=mode==='together'?t.seed.cardsPerStrip:t.seed.cardsPerStrip*2;for(let i=0;i<n;i++)s=D.reduce(t,'code-build',s,{type:'code-next'});return s;}
function revised(t,correct){let s=plan(t);s=run(t,s,'together');s=run(t,s,'serial');s=D.reduce(t,'code-build',s,{type:'code-select',lane:'A',index:0});s=D.reduce(t,'code-build',s,{type:'code-card',steps:2});assert(s.predictionRequired&&!s.predictionLocked);for(const[lane,value]of [['A',String(t.seed.cardsPerStrip+(correct?1:0))],['B',String(t.seed.cardsPerStrip*2)]])s=D.reduce(t,'code-build',s,{type:'code-prediction',lane,value});s=D.reduce(t,'code-build',s,{type:'code-lock'});return run(t,s,'together');}
for(let v=0;v<2;v++){
 const t=D.generate(CODE,v),n=t.seed.cardsPerStrip;assert(n===3||n===4);
 const missing=D.reduce(t,'code-build',D.initial(t,'code-build'),{type:'code-start',mode:'together'});assert.equal(D.evaluate(t,'code-build',missing).status,'revise');
 let s=plan(t);assert.equal(s.run,null,'Planning must not precompute the displayed run.');s=run(t,s,'together');s=run(t,s,'serial');assert.equal(s.stage,'compare');assert.deepEqual(s.completed.together.rows.at(-1),[n,2*n]);assert.deepEqual(s.completed.serial.rows.at(-1),[n,2*n]);assert.equal(s.completed.together.beat,n);assert.equal(s.completed.serial.beat,2*n);assert.deepEqual(s.completed.together.rows[1],[1,2]);assert.deepEqual(s.completed.serial.rows[1],[1,0]);
 s=D.reduce(t,'code-build',s,{type:'code-select',lane:'A',index:0});s=D.reduce(t,'code-build',s,{type:'code-card',steps:2});
 assert.deepEqual(s.oldPrograms.A,Array(n).fill(1));assert(s.predictionRequired&&!s.predictionLocked);const unchanged=structuredClone(s.programs);s=D.reduce(t,'code-build',s,{type:'code-card',steps:3});assert.deepEqual(s.programs,unchanged,'Only one change per saved prediction.');
 s=D.reduce(t,'code-build',s,{type:'code-prediction',lane:'A',value:'abc'});s=D.reduce(t,'code-build',s,{type:'code-lock'});assert.equal(s.predictionLocked,false);assert.equal(s.error,'prediction-number');
 const wrong=revised(t,false),right=revised(t,true);assert.equal(D.evaluate(t,'code-build',wrong).status,'revise');assert.match(D.evaluate(t,'code-build',wrong).message.de,/für A/);assert.equal(D.evaluate(t,'code-build',right).status,'match');
 const p=D.parallel(t,'code-build',right);assert(p.seed.demoPrograms.A.reduce((a,b)=>a+b,0)!==n+1);assert(p.seed.demoPrograms.B.reduce((a,b)=>a+b,0)!==2*n);assert.equal(p.seed.cardsPerStrip,n);
 const original=baseD.generate(CODE,v);for(const r of original.routes)assert.deepEqual(D.initial(t,r),baseD.initial(original,r));assert.equal(t.paper.de,original.paper.de);assert.equal(t.paper.en,original.paper.en);assert.deepEqual(D.solution(t),baseD.solution(original));
 observations.push({type:CODE,variant:v,cards:n,togetherBeats:n,serialBeats:2*n,oldFinal:[n,2*n],changedFinal:right.revisionRun.rows.at(-1),otherPrograms:p.seed.demoPrograms,legacyAndPaperPreserved:true});
}
console.log(JSON.stringify({status:'PASS',observations,limits:'Bounded author model checks only; no universal net solver, UI acceptance, touch, iPad, child or learning-effect proof.'},null,2));
