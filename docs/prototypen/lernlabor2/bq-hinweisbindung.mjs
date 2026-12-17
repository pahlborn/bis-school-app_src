// Build-time binding only. Editorial decisions come from the finite external review.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {candidateBqHint} from './bq-module.mjs';
const hash=x=>createHash('sha256').update(x).digest('hex');
export function bindBqOpenHints(stockBytes,review,sourceRef){
 const stock=JSON.parse(stockBytes);assert.equal(stock.source,sourceRef);
 const cases=new Map(stock.families.flatMap(f=>f.samples.map((q,variant)=>['BQ:'+f.id+'@'+variant,{q,hint:candidateBqHint(q)}]))),decisions=new Map();
 if(review){
  assert.equal(review.sourceCommit,sourceRef);assert.equal(review.inventorySha256,hash(stockBytes));assert(review.reviewRef,'Editorial evidence reference required');
  for(const d of review.cases){
   const actual=cases.get(d.caseId);assert(actual,'Unknown editorial case '+d.caseId);assert(!decisions.has(d.caseId),'Duplicate editorial case');assert(['open-safe','withhold'].includes(d.decision));
   assert.equal(d.questionSha256,hash(JSON.stringify(actual.q)),d.caseId+' changed or missing question fingerprint');assert.equal(d.hintSha256,actual.hint?hash(actual.hint):null,d.caseId+' changed or missing candidate fingerprint');assert(d.reason,'Editorial reason required');
   if(d.decision==='open-safe')assert(actual.hint,'Previously withheld candidate cannot be approved implicitly');decisions.set(d.caseId,d);
  }
 }
 const inventory={...stock,families:stock.families.map(f=>({...f,samples:f.samples.map((q,variant)=>{const id='BQ:'+f.id+'@'+variant,copy={...q};delete copy.mockOpenHint;return decisions.get(id)?.decision==='open-safe'?{...copy,mockOpenHint:cases.get(id).hint}:copy;})}))};
 const openSafe=[...decisions.values()].filter(d=>d.decision==='open-safe').length;
 return {inventory,audit:{inventorySha256:hash(stockBytes),openSafe,withheldOrMissing:cases.size-openSafe,boundary:'Only finite exact editorial open-safe decisions are displayed. Missing decisions stay closed.'}};
}
