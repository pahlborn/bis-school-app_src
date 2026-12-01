import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeEvaluationSource, createEvaluationConsent } from '../../src/module/evaluation-consent.mjs';
const profiles = [{name:'Avery',lastName:'Stone'},{name:'Jamie',lastName:'Vale'}];
const raw = 'Avery Stone and Jamie Vale\nMr. Birch, Ms Reed, Mrs. Pine and Miss Brook\nTeacher: Casey North\nExplain the diagram C';
test('synthetic family and teacher names are replaced locally, criterion and grade retained', () => {
  const clean = sanitizeEvaluationSource(raw, profiles);
  for (const name of ['Avery','Stone','Jamie','Vale','Birch','Reed','Pine','Brook','Casey','North']) assert.ok(!clean.includes(name), name);
  assert.ok(clean.includes('Explain the diagram C'));
  assert.ok(clean.includes('[Name]'));
  assert.equal(sanitizeEvaluationSource('stonework and a Vales',profiles), 'stonework and a Vales');
});
test('review/edit sends nothing; fresh permission sends exact reviewed text once', async () => {
  const calls = []; let consent;
  const bridge={async postMessage(body){ calls.push(body); if(body.action==='prepare'){ assert.equal(consent.authorized(body.context,body.evaluation,body.source),true); return {ticket:'synthetic-ticket'}; } return {synthetic:true}; }};
  consent=createEvaluationConsent({bridge,context:'synthetic-context',evaluation:'synthetic-evaluation',profiles,catalog:[]});
  consent.review(raw); consent.edit('Jamie Vale\nExplain the diagram C'); assert.deepEqual(calls,[]);
  assert.deepEqual(await consent.confirm(),{synthetic:true}); assert.deepEqual(calls.map(x=>x.action),['prepare','send']);
  assert.equal(calls[0].source,'[Name] [Name]\nExplain the diagram C');
  await assert.rejects(consent.confirm()); assert.equal(calls.length,2);
});
test('cancel and stale context between native prepare and send suppress the source request', async () => {
  for(const cancelled of [true,false]){
    const calls=[];let release,current=true; const bridge={postMessage(body){calls.push(body);return body.action==='prepare'?new Promise(r=>release=r):Promise.resolve('cancelled');}};
    const consent=createEvaluationConsent({bridge,context:'synthetic-context',evaluation:'synthetic-evaluation',profiles,catalog:[],isCurrent:()=>current});
    consent.review(raw); const attempt=consent.confirm(); if(cancelled)consent.cancel();else current=false; release({ticket:'synthetic-ticket'});
    await assert.rejects(attempt); assert.equal(calls.filter(x=>x.action==='send').length,0);
  }
});
