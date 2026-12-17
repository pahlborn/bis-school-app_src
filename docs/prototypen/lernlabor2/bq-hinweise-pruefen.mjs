// Verifies exact finite editorial binding, not a second semantic review or answer series.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {bindBqOpenHints} from './bq-hinweisbindung.mjs';
import {candidateBqHint,currentBqHint,createBqRenderer} from './bq-module.mjs';
import {chromium} from '/workspace/work/big-quest-ev13/node_modules/playwright/index.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),out=path.join(here,'belege-r3');await fs.mkdir(out,{recursive:true});
const stockBytes=await fs.readFile(path.join(here,'bq-bestand-main793b95c.json'),'utf8'),reviewBytes=await fs.readFile(path.join(here,'bq-hinweis-freigaben.json'),'utf8'),review=JSON.parse(reviewBytes),stock=JSON.parse(stockBytes),ref='793b95c5291056023b617595c33992253082731e',hash=x=>createHash('sha256').update(x).digest('hex'),copy=x=>structuredClone(x);
const html=await fs.readFile(path.join(here,'../lernlabor2.html'),'utf8'),report={task:'BQ-LL-G3-MOCK-20261216-04-R3',reviewer:'Actual technical Codex owner; technical editorial-binding checks',htmlSha256:hash(html),inventorySha256:hash(stockBytes),reviewSha256:hash(reviewBytes),checks:[],cases:[],limits:['Editorial semantics remain the separate LEXA decision','No repeated original response or learning-effect checks'],ci:'NOT_RUN'};
const count=s=>s.families.flatMap(f=>f.samples).filter(q=>typeof q.mockOpenHint==='string').length;
const bound=bindBqOpenHints(stockBytes,review,ref);assert.equal(count(bound.inventory),307);assert.equal(bound.audit.withheldOrMissing,401);report.checks.push({id:'EXACT-307-401',status:'PASS'});
const safeIndex=review.cases.findIndex(x=>x.decision==='open-safe');
assert.equal(count(bindBqOpenHints(stockBytes,null,ref).inventory),0);report.checks.push({id:'MISSING-REVIEW-CLOSED',status:'PASS'});
const missing=copy(review);missing.cases.splice(safeIndex,1);assert.equal(count(bindBqOpenHints(stockBytes,missing,ref).inventory),306);report.checks.push({id:'MISSING-CASE-CLOSED',status:'PASS'});
for(const key of ['questionSha256','hintSha256'])for(const mode of ['missing','stale']){const changed=copy(review);if(mode==='missing')delete changed.cases[safeIndex][key];else changed.cases[safeIndex][key]='0'.repeat(64);assert.throws(()=>bindBqOpenHints(stockBytes,changed,ref));report.checks.push({id:mode.toUpperCase()+'-'+key,status:'PASS: rejected'});}
for(const key of ['sourceCommit','inventorySha256']){const changed=copy(review);changed[key]='0'.repeat(40);assert.throws(()=>bindBqOpenHints(stockBytes,changed,ref));report.checks.push({id:'STALE-'+key,status:'PASS: rejected'});}
const nullApproved=copy(review);nullApproved.cases.find(x=>x.hintSha256===null).decision='open-safe';assert.throws(()=>bindBqOpenHints(stockBytes,nullApproved,ref));report.checks.push({id:'NULL-CANDIDATE-REJECTED',status:'PASS'});
if(process.argv.includes('--data-only')){
 const data=JSON.parse(html.match(/<script type="application\/json" id="ll2-data">([\s\S]*?)<\/script>/)[1]);assert.deepEqual(data.inventory,bound.inventory);assert(html.includes(currentBqHint.toString()));assert(html.includes(createBqRenderer.toString()));
 report.mode='COMPILED_BINDING_ONLY_NO_REPEATED_UI_RUN';report.actualCompiledCases=data.inventory.families.reduce((n,f)=>n+f.samples.length,0);report.openSafe=count(data.inventory);report.withheld=report.actualCompiledCases-report.openSafe;report.readerAndRendererSerializedExactly=true;report.status='LOCALLY_PASSED: final artifact contains exact 307/401 bindings and serialized gated renderer';
 await fs.writeFile(path.join(out,'finaler-hinweisabgleich.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,htmlSha256:report.htmlSha256,cases:report.actualCompiledCases,openSafe:report.openSafe,withheld:report.withheld}));process.exit(0);
}
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
report.browserVersion=browser.version();report.nodeVersion=process.version;
try{
 const c=await browser.newContext({viewport:{width:1280,height:1000},offline:true}),p=await c.newPage(),errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});await p.setContent(html);await p.waitForFunction(()=>window.LERNLABOR2);
 const decisions=new Map(review.cases.map(d=>[d.caseId,d]));
 for(const family of stock.families){await p.evaluate(id=>LERNLABOR2.select(id),'BQ:'+family.id);for(const [variant,q]of family.samples.entries()){
  await p.locator('#example-choice').selectOption(String(variant));const caseId='BQ:'+family.id+'@'+variant,d=decisions.get(caseId),safe=d?.decision==='open-safe';assert.equal(await p.locator('#show-hint').isDisabled(),!safe,caseId);
  if(safe){await p.locator('#show-hint').click();assert.equal(await p.locator('#support-panel>p').first().textContent(),candidateBqHint(q));assert.equal(await p.evaluate(()=>LERNLABOR2.current().support.solutionShown),false);await p.locator('[data-action=close-support]').click();}
  else assert.equal(await p.locator('#support-panel').count(),0);
  report.cases.push({caseId,decision:d?.decision||'missing',status:safe?'PASS: exact approved hint displayed':'PASS: open hint disabled'});
 }}
 assert.equal(report.cases.filter(c=>c.decision==='open-safe').length,307);assert.equal(report.cases.filter(c=>c.decision!=='open-safe').length,401);
 for(const [id,variant,name]of [['BQ:forces:foundation:GRUNDLAGE:6',0,'fair-test'],['BQ:poetry:foundation:neuland',1,'poem-lines']]){await p.evaluate(id=>LERNLABOR2.select(id),id);await p.locator('#example-choice').selectOption(String(variant));assert(await p.locator('#show-hint').isDisabled());await p.screenshot({path:path.join(out,'bq-blocked-'+name+'-1280.png')});}
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);report.pageErrors=errors;report.externalRequests=requests;report.status='LOCALLY_PASSED: 307 displayed exact approvals, 401 withheld, missing/stale bindings rejected';await c.close();await fs.writeFile(path.join(out,'bq-hinweisbindung-pruefergebnis.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,htmlSha256:report.htmlSha256,cases:report.cases.length,bindingChecks:report.checks.length}));
}catch(error){report.status='FAIL';report.error=error.stack;await fs.writeFile(path.join(out,'bq-hinweisbindung-pruefergebnis.json'),JSON.stringify(report,null,2)+'\n');throw error;}finally{await browser.close();}
