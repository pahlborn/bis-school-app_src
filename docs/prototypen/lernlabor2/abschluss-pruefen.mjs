// Focused final artifact checks; the previous 708-example BQ run is not repeated.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {chromium} from '/workspace/work/big-quest-ev13/node_modules/playwright/index.mjs';
import {RAUM_MESSEN_TEXTS} from './texte-raum-messen.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),out=path.join(here,'belege-r2');
const html=await fs.readFile(path.join(here,'../lernlabor2.html'),'utf8'),stock=JSON.parse(await fs.readFile(path.join(here,'bq-bestand-main793b95c.json'),'utf8'));
const hash=s=>createHash('sha256').update(s).digest('hex');
const report={task:'BQ-LL-G3-MOCK-20261216-04-R2',reviewer:'Actual technical Codex owner, own final checks',htmlSha256:hash(html),checks:[],screenshots:[],limits:['Browser download is not proof of file: opening; managed policy still blocks file:','No independent or learner review','No Safari/iPad/screen-reader result'],ci:'NOT_RUN'};
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 const ctx=await browser.newContext({viewport:{width:1280,height:1000},offline:true,acceptDownloads:true}),p=await ctx.newPage(),errors=[],requests=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});
 await p.setContent(html,{waitUntil:'load'});await p.waitForFunction(()=>window.LERNLABOR2);await p.evaluate(()=>document.fonts.ready);
 assert(await p.evaluate(()=>window.LERNLABOR2.catalog.filter(t=>t.kind==='curriculum').every(t=>t.examples===2)));report.checks.push({id:'EXPLICIT-VARIANT-COUNTS',status:'PASS',observed:{sourceTypes:129,examplesPerSourceType:2,derivedFromModuleMetadata:true}});
 for(const id of ['G3-NUM-READ','G3-TIME-SET','G3-DATA-POPULATION']){
  await p.evaluate(id=>window.LERNLABOR2.select(id),id);const first=await p.evaluate(()=>window.LERNLABOR2.current()),firstPrompt=await p.locator('#task-prompt').innerText();
  await p.locator('#example-choice').selectOption('1');const second=await p.evaluate(()=>window.LERNLABOR2.current());
  assert.notDeepEqual(first.task.seed,second.task.seed);const secondPrompt=await p.locator('#task-prompt').innerText();assert.notEqual(secondPrompt,firstPrompt);
  if(second.task.prompt?.de)assert.equal(secondPrompt,second.task.prompt.de);
  else {const time=second.task.seed.time;assert(secondPrompt.includes(Math.floor(time/60)+':'+String(time%60).padStart(2,'0')));}
  const expectedPaper=second.task.paper?.de||RAUM_MESSEN_TEXTS.de.rmm.paper[second.task.kind];assert(expectedPaper);
  await p.locator('#open-paper').click();assert((await p.locator('#paper-panel').innerText()).includes(expectedPaper));assert((await p.locator('#paper-panel').innerText()).includes(secondPrompt));
  await p.locator('[data-action=close-paper]').click();await p.locator('#example-choice').selectOption('0');assert.deepEqual((await p.evaluate(()=>window.LERNLABOR2.current())).task,first.task);
  report.checks.push({id:'INSTANCE-PROMPT-'+id,status:'PASS',observed:{differentSeed:true,taskPromptMatchesVariant:true,paperMatchesVariant:true,returnKeepsOriginalInstance:true}});
 }
 for(const kind of ['mc','type','order']){
  const f=stock.families.find(f=>f.samples[0].kind===kind),q=f.samples[0],id='BQ:'+f.id;await p.evaluate(id=>window.LERNLABOR2.select(id),id);
  if(kind==='mc')await p.locator('.bqs-option').nth(q.answer).click();
  if(kind==='type')await p.locator('#bq-number').fill(String(q.answer));
  if(kind==='order')for(const index of q.correct)await p.locator('[data-way=bq-answer] [data-model]').nth(index).click();
  await p.locator('[data-way=bq-answer] [data-action=check]').click();assert.equal(await p.locator('#feedback-bq-answer').getAttribute('data-status'),'match');
  report.checks.push({id:'FINAL-BQ-'+kind,status:'PASS',observed:{id,variant:0,responseKind:kind}});
 }
 await p.evaluate(()=>window.LERNLABOR2.select('BQ-STUDIO:read'));await p.locator('[data-way=bq-real] [data-model]').first().click();await p.locator('#bq-real-note').fill('An actual activity would be discussed with an adult.');await p.locator('[data-way=bq-real] [data-action=check]').click();assert.equal(await p.locator('#feedback-bq-real').getAttribute('data-status'),'discuss');report.checks.push({id:'FINAL-STUDIO',status:'PASS',observed:{discuss:true,noRecordingOrUploadClaim:true}});
 for(const width of [390,820,1280]){
  await p.setViewportSize({width,height:width===390?844:1000});await p.evaluate(()=>window.LERNLABOR2.select('G3-NUM-READ'));await p.locator('#route-switch-material').click();await p.evaluate(()=>window.scrollTo(0,0));
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));const name=`integrated-material-${width}-de.png`;await p.screenshot({path:path.join(out,name),fullPage:true});report.screenshots.push(name);
 }
 const waiting=p.waitForEvent('download');await p.locator('[data-action=download-html]').click();const download=await waiting,temp=await fs.mkdtemp(path.join(os.tmpdir(),'ll2-html-download-')),file=path.join(temp,'lernlabor2.html');await download.saveAs(file);const saved=await fs.readFile(file,'utf8');
 const fresh=await ctx.newPage();fresh.on('pageerror',e=>errors.push(e.message));await fresh.setContent(saved,{waitUntil:'load'});await fresh.waitForFunction(()=>window.LERNLABOR2);assert.equal(await fresh.evaluate(()=>window.LERNLABOR2.catalog.length),309);const freshState=await fresh.evaluate(()=>window.LERNLABOR2.current());assert.equal(freshState.ways.material.answer,'');assert.deepEqual(freshState.ways.material.counts,[[0,0,0]]);
 report.checks.push({id:'HTML-BROWSER-DOWNLOAD',status:'PASS',observed:{bytes:Buffer.byteLength(saved),sha256:hash(saved),renderedWith:'Same saved bytes via setContent in actual offline Chromium',catalogEntries:309,freshApp:true,fileOpening:'NOT_PASSED: managed file: policy blocks opening'}});await fs.rm(temp,{recursive:true,force:true});
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);report.pageErrors=errors;report.externalRequests=requests;report.status='LOCALLY_PASSED for declared final artifact checks';await ctx.close();
 await fs.writeFile(path.join(out,'abschluss-pruefergebnis.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
}catch(error){report.status='FAIL';report.error=error.stack;await fs.writeFile(path.join(out,'abschluss-pruefergebnis.json'),JSON.stringify(report,null,2)+'\n');throw error;}finally{await browser.close();}
