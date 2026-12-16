// Actual Chromium acceptance surface. No fake DOM, HTTP server or installation.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {chromium} from '/workspace/work/big-quest-ev13/node_modules/playwright/index.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),output=path.join(here,'belege');
await fs.mkdir(output,{recursive:true});
const html=await fs.readFile(path.join(here,'../lernlabor2.html'),'utf8');
const report={task:'BQ-LL-G3-MOCK-20261216-04',version:'R1-probe',reviewer:'Technical Codex owner, own checks; no independent approval',base:'15a18394e37d24d6adcecf6ec0d1e30b6d5cecf2',bqSource:'793b95c5291056023b617595c33992253082731e',htmlSha256:createHash('sha256').update(html).digest('hex'),surface:'Exact generated HTML bytes via page.setContent in /usr/bin/chromium, fresh offline contexts',fileOpen:'BLOCKED: managed Chromium URLBlocklist[*] does not allow file:; actual ERR_BLOCKED_BY_ADMINISTRATOR observed during preflight. No policy changes.',checks:[],screenshots:[],limits:['No child test','Safari/iPad not tested','Screen reader not tested','No curriculum or product integration claim','No independent copy/design/QA approval']};
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const check=(id,w,expected,observed)=>report.checks.push({id,viewport:w,expected,observed,status:'PASS'});
async function newPage(width,height=900){
 const context=await browser.newContext({viewport:{width,height},offline:true,acceptDownloads:true});
 await context.route(/^https?:/,route=>route.abort());
 const page=await context.newPage(),errors=[],requests=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
 await page.setContent(html,{waitUntil:'load'});await page.waitForFunction(()=>!!window.LERNLABOR2);await page.evaluate(()=>document.fonts.ready);
 return {page,context,errors,requests};
}
const snapshot=page=>page.evaluate(()=>window.LERNLABOR2.snapshot());
const rec=async(page,id)=>(await snapshot(page)).records[id];
async function select(page,id){
 if(!await page.locator('#task-chooser').evaluate(el=>el.open))await page.locator('#task-chooser>summary').click();
 await page.locator('#area-choice').selectOption(id);
}
async function screenshot(page,name){await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.join(output,name),fullPage:true});report.screenshots.push(name);}
async function noOverflow(page){return page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth}));}
async function jump(page,n){await page.locator('#jump-draft').fill(String(n));await page.locator('#add-jump').click();}
try{
 for(const [width,height]of [[390,844],[820,1050],[1280,900]]){
  const {page,context,errors,requests}=await newPage(width,height);
  assert.equal(await page.locator('#adult-details').evaluate(el=>el.open),false);
  assert(!/\b243\b|\b42\b/.test(await page.locator('.ll2-task').innerText()));
  assert.equal(await page.locator('#answer-material').inputValue(),'');
  const firstAction=await page.locator('[data-action=exchange][data-operation=group][data-index="2"]').boundingBox();
  await screenshot(page,`material-start-${width}.png`);
  assert(firstAction&&firstAction.y+firstAction.height<=height,`First material action must be in first viewport: ${JSON.stringify(firstAction)}`);
  check('START-01',width,'Immediate task, no requested result, adults closed, first material control visible',{noResultLeak:true,adultsClosed:true,firstActionY:firstAction.y});
  const original=(await rec(page,'place-exchange')).task;
  await page.locator('[data-action=exchange][data-operation=group][data-index="2"]').click();
  assert.deepEqual((await rec(page,'place-exchange')).ways.material.model.counts,[2,4,3]);
  await page.locator('#route-switch-table').click();
  for(const [i,n]of [2,4,3].entries())await page.locator(`#table-${i}`).fill(String(n));
  await page.locator('#answer-table').fill('243');await page.locator('[data-way=table] [data-action=check]').click();
  assert.equal((await rec(page,'place-exchange')).checks.table.status,'match');
  await page.locator('#route-switch-material').click();
  assert.equal(await page.locator('#answer-material').inputValue(),'');
  assert.deepEqual((await rec(page,'place-exchange')).task,original);
  assert.deepEqual((await rec(page,'place-exchange')).ways.material.model.counts,[2,4,3]);
  await page.locator('#answer-material').fill('243');await page.locator('[data-way=material] [data-action=check]').click();
  assert.equal((await rec(page,'place-exchange')).checks.material.status,'match');
  check('MATERIAL-NORMAL',width,'Value-preserving exchange; same instance on table route; independent answers',await rec(page,'place-exchange'));
  await page.locator('#undo-material').click();await page.locator('[data-way=material] [data-action=check]').click();
  assert.equal((await rec(page,'place-exchange')).checks.material.code,'regroup-ones');
  await screenshot(page,`material-return-${width}.png`);
  check('MATERIAL-RETURN',width,'Undo restores 13 ones; concrete regroup feedback',{counts:(await rec(page,'place-exchange')).ways.material.model.counts,feedback:await page.locator('#feedback-material').innerText()});
  await select(page,'own-jumps');
  assert(!/\b42\b/.test(await page.locator('.ll2-task').innerText()));
  const jumpOriginal=(await rec(page,'own-jumps')).task;
  await jump(page,0);assert.equal((await rec(page,'own-jumps')).ways.jumps.error,'jump-number');
  assert.deepEqual((await rec(page,'own-jumps')).ways.jumps.path,[]);
  await jump(page,18);await page.locator('#answer-jumps').fill('42');await page.locator('[data-way=jumps] [data-action=check]').click();
  assert.equal((await rec(page,'own-jumps')).checks.jumps.code,'two-jumps-18');
  await screenshot(page,`jumps-one-step-${width}.png`);
  await page.locator('#undo-jumps').click();await jump(page,20);await jump(page,'−2');
  await page.locator('[data-way=jumps] [data-action=check]').click();
  assert.equal((await rec(page,'own-jumps')).checks.jumps.status,'match');
  assert.deepEqual((await rec(page,'own-jumps')).ways.jumps.path,[20,-2]);
  check('JUMPS-RETURN',width,'Reject zero and single +18, undo and accept +20 −2',await rec(page,'own-jumps'));
  await page.locator('#route-switch-write').click();
  assert.equal(await page.locator('#answer-write').inputValue(),'');assert.equal(await page.locator('#written-method').inputValue(),'');
  await page.locator('#answer-write').fill('42');await page.locator('#written-method').fill('24 + 20 − 2');
  await page.locator('[data-way=write] [data-action=check]').click();assert.equal((await rec(page,'own-jumps')).checks.write.status,'discuss');
  await page.locator('#route-switch-jumps').click();assert.deepEqual((await rec(page,'own-jumps')).task,jumpOriginal);
  assert.deepEqual((await rec(page,'own-jumps')).ways.jumps.path,[20,-2]);
  await page.locator('#compare-ways').click();assert.equal(await page.locator('.ll2-way').count(),2);assert.equal(await page.locator('#task-prompt').count(),1);
  await screenshot(page,`ways-compare-${width}.png`);
  check('WAYS-01',width,'Same task, retained models, two visible own ways, written method not auto-assessed',await rec(page,'own-jumps'));
  const overflow=await noOverflow(page);assert(overflow.document<=overflow.viewport,JSON.stringify(overflow));
  const smallButtons=await page.locator('button:visible').evaluateAll(elements=>elements.map(e=>({label:e.textContent.trim(),box:e.getBoundingClientRect()})).filter(x=>x.box.width<43.5||x.box.height<43.5).map(x=>x.label));
  assert.deepEqual(smallButtons,[]);
  check('VIEW-01',width,'No horizontal overflow; buttons at least 44 px',{...overflow,smallButtons});
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);check('BROWSER-01',width,'No JS errors or external requests',{errors,externalRequests:requests});
  await context.close();
 }
 for(const id of ['place-exchange','own-jumps']){
  const {page,context,errors,requests}=await newPage(1280);
  if(id==='own-jumps')await select(page,id);
  const route=id==='place-exchange'?'material':'jumps',answer=id==='place-exchange'?'243':'42',parallelAnswer=id==='place-exchange'?'131':'23';
  await page.locator('#show-hint').click();assert(!(await page.locator('#support-panel').innerText()).includes(answer));
  await page.getByRole('button',{name:'Nächster Schritt',exact:true}).click();assert(!(await page.locator('#support-panel').innerText()).includes(answer));
  await page.locator('#show-parallel').click();assert((await page.locator('#support-panel').innerText()).includes(parallelAnswer));assert(!(await page.locator('#support-panel').innerText()).includes(answer));
  assert.equal(await page.locator(`#answer-${route}`).inputValue(),'');
  await page.locator('#show-solution').click();assert((await page.locator('#support-panel').innerText()).includes(answer));assert.equal(await page.locator(`#answer-${route}`).inputValue(),'');
  const state=await rec(page,id);assert.deepEqual(state.support,{kind:'solution',hintIndex:1,hintUsed:true,exampleShown:true,solutionShown:true});
  await screenshot(page,`${id}-support-1280.png`);
  check('SUPPORT-01',1280,`${id}: two open hints, other seed, explicit solution, no answer transfer`,state);
  await page.locator('#adult-details>summary').click();await screenshot(page,`${id}-adults-1280.png`);
  await page.locator('[data-action=language][data-language=en]').click();assert.equal(await page.locator('h1').innerText(),'Lernlabor 2');
  assert.equal(await page.locator('#show-hint').innerText(),'Show me how');assert.equal(await page.locator(`#answer-${route}`).inputValue(),'');
  check('LANGUAGE-01',1280,'Brand retained; task, ways and blank responses survive EN switch',{id,task:(await rec(page,id)).task,title:await page.locator('h1').innerText()});
  if(id==='own-jumps'){
   const waiting=page.waitForEvent('download');await page.locator('[data-action=download-html]').click();const download=await waiting;
   const scratch=await fs.mkdtemp(path.join(os.tmpdir(),'ll2-download-')),file=path.join(scratch,'lernlabor2.html');await download.saveAs(file);
   const bytes=await fs.readFile(file,'utf8');assert(bytes.includes('LERNLABOR2'));assert(bytes.includes('font-src data:'));assert(!/<(?:script|link)\b[^>]*(?:src|href)=["']https?:/i.test(bytes));
   report.nativeDownload={status:'PASS: browser generated and saved HTML',filename:download.suggestedFilename(),bytes:Buffer.byteLength(bytes),sha256:createHash('sha256').update(bytes).digest('hex'),reopen:'BLOCKED by file: policy; not claimed as passed'};
   await fs.rm(scratch,{recursive:true,force:true});
  }
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);await context.close();
 }
 report.status='PASS for bounded Chromium display/interaction probe; file reopening BLOCKED';
 await fs.writeFile(path.join(output,'pruefergebnis.json'),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({status:report.status,checks:report.checks.length,screenshots:report.screenshots.length,htmlSha256:report.htmlSha256,nativeDownload:report.nativeDownload},null,2));
}catch(error){report.status='FAIL';report.error=error.stack;await fs.writeFile(path.join(output,'pruefergebnis.json'),JSON.stringify(report,null,2)+'\n');throw error;}
finally{await browser.close();}
