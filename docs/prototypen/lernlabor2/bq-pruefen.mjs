// Real Chromium checks of the current BQ response surface, not curriculum validation.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {createBqModule,currentBqHint} from './bq-module.mjs';
import {chromium} from '/workspace/work/big-quest-ev13/node_modules/playwright/index.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),out=path.join(here,'belege-r2');await fs.mkdir(out,{recursive:true});
const html=await fs.readFile(path.join(here,'../lernlabor2.html'),'utf8'),stock=JSON.parse(await fs.readFile(path.join(here,'bq-bestand-main793b95c.json'),'utf8')),studios=JSON.parse(await fs.readFile(path.join(here,'bq-studios-main793b95c.json'),'utf8'));
const M=createBqModule(stock,studios),sha=s=>createHash('sha256').update(s).digest('hex');
const report={task:'BQ-LL-G3-MOCK-20261216-04-R2',reviewer:'Technical Codex owner, own checks',surface:'Actual Chromium, exact HTML bytes via setContent, offline context',htmlSha256:sha(html),bqModuleSha256:sha(await fs.readFile(path.join(here,'bq-module.mjs'),'utf8')),bqSource:stock.source,scope:'177 technical BQ groups / 708 original response examples / 3 activities. Does not test the 129 curriculum modules or independently validate source answers.',checks:[],examples:[],screenshots:[],fileOpening:'BLOCKED by managed file: policy',ci:'NOT_RUN'};
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 const context=await browser.newContext({viewport:{width:1280,height:900},offline:true,acceptDownloads:true}),page=await context.newPage(),errors=[],requests=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
 await page.setContent(html,{waitUntil:'load'});await page.waitForFunction(()=>window.LERNLABOR2);await page.evaluate(()=>document.fonts.ready);
 const catalog=await page.evaluate(()=>window.LERNLABOR2.catalog);
 assert.equal(catalog.filter(t=>t.kind==='curriculum').length,129);assert(catalog.filter(t=>t.kind==='curriculum').every(t=>!t.origins.includes('BQ')));assert.equal(catalog.filter(t=>t.kind==='bq').length,177);assert.equal(catalog.filter(t=>t.kind==='studio').length,3);
 report.checks.push({id:'CATALOG-ORIGINS',status:'PASS',observed:{sourceTaskTypes:129,bqGroups:177,studios:3,sourceTypesInBqFilter:0}});
 await page.locator('#subject-choice').selectOption('science');await page.locator('#origin-choice').selectOption('BQ');
 const scienceOptions=await page.locator('#type-choice option').evaluateAll(es=>es.map(e=>e.value));assert.equal(scienceOptions.length,31);assert(scienceOptions.every(id=>id.startsWith('BQ:')));
 await page.locator('#subject-choice').selectOption('maths');await page.locator('#origin-choice').selectOption('Oxford');await page.locator('#task-search').fill('G3-GEO-NET');
 assert.deepEqual(await page.locator('#type-choice option').evaluateAll(es=>es.map(e=>e.value)),['G3-GEO-NET']);
 await page.locator('#task-search').fill('');await page.locator('#origin-choice').selectOption('all');
 report.checks.push({id:'REAL-SELECTION',status:'PASS',observed:{scienceBqGroups:31,sourceIdSearch:'G3-GEO-NET'}});
 const badSeen=new Set();
 for(const family of stock.families){
  const id='BQ:'+family.id;await page.evaluate(id=>window.LERNLABOR2.select(id),id);
  for(let variant=0;variant<family.samples.length;variant++){
   const q=family.samples[variant];await page.locator('#example-choice').selectOption(String(variant));
   if(!badSeen.has(q.kind)){
    await page.locator('[data-way=bq-answer] [data-action=check]').click();assert.equal(await page.locator('#feedback-bq-answer').getAttribute('data-status'),'incomplete');badSeen.add(q.kind);
   }
   if(q.kind==='mc')await page.locator('.bqs-option').nth(q.answer).click();
   if(q.kind==='type')await page.locator('#bq-number').fill(String(q.answer));
   if(q.kind==='order')for(const index of q.correct)await page.locator('[data-way=bq-answer] [data-model]').nth(index).click();
   await page.locator('[data-way=bq-answer] [data-action=check]').click();
   assert.equal(await page.locator('#feedback-bq-answer').getAttribute('data-status'),'match',id+'@'+variant);
   report.examples.push({id,variant,kind:q.kind,status:'PASS: DOM controls -> reducer -> visible match'});
  }
  if(report.examples.length%80<family.samples.length)console.log('BQ examples exercised: '+report.examples.length);
 }
 assert.equal(report.examples.length,708);assert.deepEqual([...badSeen].sort(),['mc','order','type']);
 const single=stock.families.filter(f=>f.samples.length===1).length,withoutParallel=stock.families.filter(f=>!M.parallel(M.generate('BQ:'+f.id,0))).length;
 const hintCount=stock.families.flatMap(f=>f.samples).filter(q=>currentBqHint(q)).length;
 report.sourceHelp={textReference:'main793b95c index.html:2205–2244, text only, exact-answer guard; no new mental method claimed',singleFixtureGroups:single,groupsWithoutDifferentFixture:withoutParallel,examplesWithOpenSourceHint:hintCount,totalExamples:708,boundary:'Exact-answer guard is not complete independent semantic validation. No fabricated alternative fixtures.'};
 for(const key of ['grow','read','stage']){
  await page.evaluate(id=>window.LERNLABOR2.select(id),'BQ-STUDIO:'+key);const before=await page.evaluate(()=>window.LERNLABOR2.snapshot());
  await page.locator('[data-way=bq-real] [data-model]').first().click();await page.locator('#bq-real-note').fill('Synthetic test observation');await page.locator('[data-way=bq-real] [data-action=check]').click();assert.equal(await page.locator('#feedback-bq-real').getAttribute('data-status'),'discuss');
  await page.locator('#route-switch-bq-plan').click();await page.locator('#bq-plan-note').fill('A concrete next step');await page.locator('#route-switch-bq-real').click();assert.equal(await page.locator('#bq-real-note').inputValue(),'Synthetic test observation');
  await page.locator('#open-paper').click();await page.locator('#paper-note').fill('Real activity to discuss');await page.locator('[data-action=close-paper]').click();assert.equal(await page.locator('#bq-real-note').inputValue(),'Synthetic test observation');
  report.checks.push({id:'STUDIO-'+key,status:'PASS',observed:{sameTask:before.selected,activityTick:true,separatePlan:true,keptOnPaperReturn:true,noAutomaticCorrectness:true}});
 }
 for(const width of [390,820,1280]){
  await page.setViewportSize({width,height:width===390?844:1000});await page.evaluate(()=>window.LERNLABOR2.select('BQ:graphs:generator:barReadQ'));await page.evaluate(()=>window.scrollTo(0,0));
  const overflow=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth}));assert(overflow.document<=width,JSON.stringify(overflow));
  const name='bq-graph-'+width+'.png';await page.screenshot({path:path.join(out,name),fullPage:true});report.screenshots.push(name);report.checks.push({id:'BQ-VIEW',viewport:width,status:'PASS',observed:overflow});
 }
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);report.pageErrors=errors;report.externalRequests=requests;report.status='LOCALLY_PASSED for current BQ surface; curriculum package verification separate';
 await fs.writeFile(path.join(out,'bq-pruefergebnis.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,examples:report.examples.length,checks:report.checks.length,sourceHelp:report.sourceHelp,htmlSha256:report.htmlSha256},null,2));
}catch(error){report.status='FAIL';report.error=error.stack;await fs.writeFile(path.join(out,'bq-pruefergebnis.json'),JSON.stringify(report,null,2)+'\n');throw error;}
finally{await browser.close();}
