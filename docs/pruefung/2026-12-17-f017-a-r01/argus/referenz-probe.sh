#!/bin/sh
# #467 · Argus · 11 Zustände mit den synthetischen Konten von Atlas.
# Ausführbar aus dem App-Stammverzeichnis mit Playwright und Chromium.
# F017_FIXTURE kann auf die archivierte f017-fixture.mjs gesetzt werden.
set -eu
node --input-type=module <<'JS'
import {resolve} from 'node:path';
const {cases,input,openFixture}=await import(resolve(process.env.F017_FIXTURE||'../atlas/f017-fixture.mjs'));
import assert from 'node:assert/strict';
const keys=['numbers','round','combos','wordprob','detective'];
const labels=['M','C','M','M','C','–','–','M','M','C','M'];
const lang='de';let i=0;
for(const [id,bits] of Object.entries(cases)){
 const {page,show,seed,close,errors,data}=await openFixture({id});
 try{
 const snapshot=async locator=>await locator.evaluateAll(ms=>ms.map(m=>[m.textContent,m.classList.contains('school-base'),m.getAttribute('aria-label')]));
 const where=await show({lang});
 const from=await snapshot(where.locator('button[data-psubj=maths] .pmark'));
 assert.deepEqual(from.map(x=>x[0]),[labels[i],'E','RS','C','–']);
 assert.deepEqual(from.map(x=>x[1]),[id==='Z10',false,false,false,false]);
 const status=await page.evaluate(()=>window.__f17.assessQuest('numbers'));
 assert.equal(status.old,['Z04','Z05'].includes(id));
 assert.equal(status.evidenceN,bits.length);
 const card=await show({lang,view:'open'});
 const topics=page.locator('.pquests [data-parent-quest]');
 const to=await snapshot(topics.locator(':scope > summary .pmark'));
 assert.deepEqual(from,to);
 assert.deepEqual(await topics.evaluateAll(xs=>xs.map(t=>t.dataset.parentQuest)),keys);
 assert.ok(await card.locator('.pquest-body').isVisible());
 const back=await show({lang,view:'overview'});
 assert.deepEqual(await snapshot(back.locator('button[data-psubj=maths] .pmark')),from);
 assert.deepEqual(errors,[]);
 console.log(id,bits.length,from[0][0],status.schoolBase?'School':'Practice/NA',status.old?'old':'other','OK');
 i++;
 } finally {await close()}
}
JS
