// Bounded follow-up after the desktop disclosure fix; does not repeat the full suite.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {chromium} from '/workspace/work/big-quest-ev13/node_modules/playwright/index.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),out=path.join(here,'belege');
const html=await fs.readFile(path.join(here,'../lernlabor2.html'),'utf8');
const report={task:'BQ-LL-G3-MOCK-20261216-04',version:'R1a-probe',reviewer:'Technical Codex owner, own checks',htmlSha256:createHash('sha256').update(html).digest('hex'),priorFunctionalReport:'pruefergebnis.json',priorFunctionalHtmlSha256:'193b9942b527b5902a33f5ea334475ad362b5d78635dedc04d6700cc73b9bdaf',change:'Only desktop chooser open state and prevention of its hidden toggle. All task models, help, copy, renderer and assessment bytes unchanged.',checks:[],screenshots:[],fileOpen:'BLOCKED by existing managed file: URL policy',independentApproval:'NOT_RUN',ci:'NOT_RUN: bounded documentation mock'};
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 for(const [width,height]of [[390,844],[820,1050],[1280,900]]){
  const context=await browser.newContext({viewport:{width,height},offline:true,acceptDownloads:true});const page=await context.newPage(),errors=[],requests=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
  await page.setContent(html,{waitUntil:'load'});await page.waitForFunction(()=>window.LERNLABOR2);await page.evaluate(()=>document.fonts.ready);
  const open=await page.locator('#task-chooser').evaluate(el=>el.open);assert.equal(open,width>=1000);
  assert.equal(await page.locator('#adult-details').evaluate(el=>el.open),false);
  assert(!/\b243\b|\b42\b/.test(await page.locator('.ll2-task').innerText()));
  const box=await page.locator('[data-action=exchange][data-operation=group][data-index="2"]').boundingBox();assert(box.y+box.height<=height);
  const capture=async name=>{await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.join(out,name),fullPage:true});report.screenshots.push(name);};
  await capture(`material-start-${width}-r1a.png`);
  report.checks.push({id:'LAYOUT-FIX',viewport:width,expected:'Chooser open on desktop, collapsed on narrow screens; primary material action in first viewport; adults closed; no answer giveaway',observed:{open,materialActionY:box.y,adultsClosed:true,initialAnswerHidden:true},status:'PASS'});
  if(width===1280){
   await page.locator('#task-chooser>summary').click();assert.equal(await page.locator('#task-chooser').evaluate(el=>el.open),true);
   await page.locator('#area-choice').selectOption('own-jumps');
   const initial=await page.locator('.ll2-number-line').evaluate(el=>({texts:[...el.querySelectorAll('text')].map(e=>e.textContent),circles:el.querySelectorAll('circle').length,label:el.getAttribute('aria-label')}));
   assert.deepEqual(initial.texts,['10','20','30','40','50','60','70','24']);assert.equal(initial.circles,1);assert(!initial.label.includes('42'));
   await capture('jumps-start-1280-r1a.png');
   report.checks.push({id:'D3-NO-GIVEAWAY',viewport:1280,expected:'Initial empty line highlights only start 24 and normal tens; no 42 marker or special endpoint; room for 44',observed:initial,status:'PASS'});
   await page.locator('#jump-draft').fill('20');await page.locator('#add-jump').click();await page.locator('#jump-draft').fill('−2');await page.locator('#add-jump').click();
   await page.locator('#answer-jumps').fill('42');await page.locator('[data-way=jumps] [data-action=check]').click();
   const state=await page.evaluate(()=>window.LERNLABOR2.snapshot().records['own-jumps']);assert.equal(state.checks.jumps.status,'match');assert.deepEqual(state.ways.jumps.path,[20,-2]);
   await page.locator('#compare-ways').click();assert.equal(await page.locator('#answer-write').inputValue(),'');assert.equal(await page.locator('#task-chooser').evaluate(el=>el.open),true);
   await capture('ways-compare-1280-r1a.png');report.checks.push({id:'DESKTOP-SELECTION-RETURN',viewport:1280,expected:'Open chooser survives selection and model actions; self-set 44/42 allowed; other way stays blank',observed:{model:state.ways.jumps,chooserOpen:true,otherWayBlank:true},status:'PASS'});
   const downloading=page.waitForEvent('download');await page.locator('[data-action=download-html]').click();const download=await downloading;
   const scratch=await fs.mkdtemp(path.join(os.tmpdir(),'ll2-final-download-')),file=path.join(scratch,'lernlabor2.html');await download.saveAs(file);const bytes=await fs.readFile(file);
   report.nativeDownload={status:'PASS for browser generation/save only',name:download.suggestedFilename(),bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),reopen:'BLOCKED'};await fs.rm(scratch,{recursive:true,force:true});
  }
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);await context.close();
 }
 report.status='LOCALLY_PASSED bounded display fix and semantic countercheck; file reopening BLOCKED';
 await fs.writeFile(path.join(out,'nachpruefung.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,checks:report.checks.length,screenshots:report.screenshots.length,htmlSha256:report.htmlSha256,nativeDownload:report.nativeDownload},null,2));
}finally{await browser.close();}
