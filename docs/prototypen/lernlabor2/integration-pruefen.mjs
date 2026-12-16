// Checks the real integrated surface. Initial-layout coverage is kept distinct from action cases.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {chromium} from '/workspace/work/big-quest-ev13/node_modules/playwright/index.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),out=path.join(here,'belege-r2');await fs.mkdir(out,{recursive:true});
const html=await fs.readFile(path.join(here,'../lernlabor2.html'),'utf8'),manifest=JSON.parse(await fs.readFile(path.join(here,'build-manifest.json'),'utf8'));
const report={task:'BQ-LL-G3-MOCK-20261216-04-R2',reviewer:'Actual technical Codex owner, own integration checks',htmlSha256:createHash('sha256').update(html).digest('hex'),manifest,initialViews:[],cases:[],screenshots:[],fileOpen:'BLOCKED by managed file: policy',ci:'NOT_RUN',limits:['Initial views do not prove semantic completeness or solve every route','No independent approval','No child/Safari/iPad/screen-reader test']};
if(process.argv.includes('--reuse-initial')){
 const previous=JSON.parse(await fs.readFile(path.join(out,'integration-initialansichten.json'),'utf8'));
 assert.equal(previous.htmlSha256,report.htmlSha256);assert.equal(previous.initialViews.length,1032);
 report.initialViews=previous.initialViews;report.initialViewsFrom='integration-initialansichten.json: completed layouts; later action run stopped on test-adapter field lookup';
 report.screenshots=previous.screenshots;
}
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const current=p=>p.evaluate(()=>window.LERNLABOR2.current());
async function start(width=1280,language='de'){
 const ctx=await browser.newContext({viewport:{width,height:width===390?844:1000},offline:true,acceptDownloads:true}),p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));await p.setContent(html,{waitUntil:'load'});await p.waitForFunction(()=>window.LERNLABOR2);await p.evaluate(()=>document.fonts.ready);
 if(language==='en')await p.locator('[data-action=language][data-language=en]').click();return {ctx,p,errors};
}
async function screenshot(p,name){await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:path.join(out,name),fullPage:true});report.screenshots.push(name);}
async function action(p,type,props={},route){
 const selector=route?`[data-way='${route}'] [data-model]`:'[data-model]',buttons=p.locator(selector),values=await buttons.evaluateAll(es=>es.map(e=>({json:e.dataset.model,disabled:e.disabled})));
 const index=values.findIndex(({json,disabled})=>{const a=JSON.parse(json);return !disabled&&a.type===type&&Object.entries(props).every(([k,v])=>a[k]===v);});
 assert(index>=0,'No enabled DOM action '+JSON.stringify({type,props,route}));await buttons.nth(index).click();
}
async function extraField(p,key,value,route){
 const selector=route?`[data-way='${route}'] [data-extra]`:'[data-extra]',fields=p.locator(selector),values=await fields.evaluateAll(es=>es.map(e=>({extra:JSON.parse(e.dataset.extra),tag:e.tagName})));
 const i=values.findIndex(x=>x.extra.key===key);
 if(i<0){const input=p.locator(route?`[data-way='${route}'] [data-input='${key}']`:`[data-input='${key}']`);assert.equal(await input.count(),1,'Missing field '+key);await input.fill(String(value));return;}
 if(values[i].tag==='SELECT')await fields.nth(i).selectOption(String(value));else await fields.nth(i).fill(String(value));
}
async function check(p,route,status){await p.locator(`[data-way='${route}'] [data-action=check]`).click();assert.equal(await p.locator(`[id='feedback-${route}']`).getAttribute('data-status'),status);}
async function select(p,id){await p.evaluate(id=>window.LERNLABOR2.select(id),id);assert.equal((await current(p)).task.typeId,id);}
try{
 assert.deepEqual(manifest.pendingPackages,[]);
 if(process.argv.includes('--all')){
  for(const [width,language]of [[390,'de'],[820,'de'],[1280,'en']]){
   const {ctx,p,errors}=await start(width,language),catalog=await p.evaluate(()=>window.LERNLABOR2.catalog);
   assert.equal(catalog.length,309);assert(catalog.every(t=>t.available));assert.equal(catalog.filter(t=>t.kind==='curriculum'&&t.origins.includes('BQ')).length,0);
   const types=catalog.filter(t=>t.kind==='curriculum');assert.equal(types.length,129);
   for(const t of types){
    await select(p,t.id);const original=(await current(p)).task;
    for(const route of original.routes){
     await p.locator(`[data-action=route][data-route='${route}']`).click();
     const observed=await p.locator('.ll2-task').evaluate(el=>({overflow:document.documentElement.scrollWidth>innerWidth,placeholder:/\bundefined\b|\bNaN\b|\[object Object\]/.test(el.innerHTML),controls:el.querySelectorAll('[data-way] button,[data-way] input,[data-way] textarea,[data-way] select').length}));
     assert(!observed.overflow,t.id+'/'+route+' overflow '+width);assert(!observed.placeholder,t.id+'/'+route+' unbound output');assert(observed.controls>0,t.id+'/'+route+' placeholder only');
     assert.deepEqual((await current(p)).task,original);
     report.initialViews.push({id:t.id,route,width,language,status:'PASS: real initial DOM/layout; same task'});
    }
   }
   assert.deepEqual(errors,[]);await select(p,'G3-GEO-NET');await screenshot(p,`integrated-net-${width}-${language}.png`);await ctx.close();console.log('Integrated initial views: '+report.initialViews.length);
  }
 }
 const {ctx,p,errors}=await start();
 // Actual hierarchy rather than direct navigation for the first numeric task.
 await p.locator('#subject-choice').selectOption('maths');await p.locator('#origin-choice').selectOption('all');await p.locator('#area-choice').selectOption('source:Numerik/Zahlen');await p.locator('#type-choice').selectOption('G3-NUM-READ');
 let r=await current(p),number=r.task.seed.number,digits=[Math.floor(number/100),Math.floor(number/10)%10,number%10];assert.equal(r.task.modelKind,'place');
 assert(!(await p.locator('#task-prompt').innerText()).includes(String(number)),'Read-number prompt must not reveal requested numeral');
 await check(p,'material','incomplete');
 for(let i=0;i<3;i++)for(let n=0;n<digits[i];n++)await action(p,'piece',{board:0,index:i,delta:1},'material');
 await p.locator('[data-way=material] [data-input=answer]').fill(String(number));await check(p,'material','match');
 const material=(await current(p)).ways.material;await p.locator('#route-switch-chart').click();
 for(const [key,value]of Object.entries({h:digits[0],z:digits[1],e:digits[2]}))await extraField(p,key,value,'chart');
 assert.equal((await current(p)).ways.chart.answer,'');await p.locator('[data-way=chart] [data-input=answer]').fill(String(number));await check(p,'chart','match');
 await p.locator('#route-switch-material').click();assert.deepEqual((await current(p)).ways.material,material);
 const border=await p.locator('.nmg-board').first().evaluate(el=>getComputedStyle(el).borderTopWidth);assert.equal(border,'1px');
 await screenshot(p,'integrated-number-read-1280.png');report.cases.push({id:'NUM-READ',status:'PASS',observed:{number,digits,boardZeroPreserved:true,separateChart:true,sameTask:true,boardBorder:border}});
 await select(p,'G3-OPS-COMPENSATE');r=await current(p);const route=r.task.routes.find(x=>x==='jumps');assert(route);const {a,b}=r.task.seed,total=a+b,rounded=Math.ceil(b/10)*10;
 await p.locator('[data-input=jump-draft]').fill('0');await action(p,'jump',{index:0},route);assert.equal((await current(p)).ways[route].paths[0].length,0);
 for(const n of [rounded,b-rounded]){await p.locator('[data-input=jump-draft]').fill(String(n));await action(p,'jump',{index:0},route);}
 await p.locator(`[data-way='${route}'] [data-input=answer]`).fill(String(total));await check(p,route,'match');
 await p.locator('#show-hint').click();assert(!(await p.locator('#support-panel').innerText()).includes(String(total)));await p.locator('#show-parallel').click();assert.equal((await current(p)).ways[route].answer,String(total));
 await p.locator('#show-solution').click();assert((await current(p)).support.solutionShown);await screenshot(p,'integrated-compensation-support-1280.png');report.cases.push({id:'NUM-COMPENSATE',status:'PASS',observed:{a,b,path:[rounded,b-rounded],invalidZeroRejected:true,solutionExplicit:true,parallelNoAnswerTransfer:true}});
 await select(p,'G3-DATA-CODE-TRACE'.replace('DATA-',''));r=await current(p);let value=r.task.seed.start;
 for(let i=0;i<r.task.seed.ops.length;i++){const [op,n]=r.task.seed.ops[i];value=op==='add'?value+n:value*n;await p.locator('[data-input=trace-value]').nth(i).fill(String(value));await action(p,'step',{},r.route);}
 await p.locator(`[data-way='${r.route}'] [data-input=note]`).fill('I followed one instruction at a time.');await check(p,r.route,'discuss');report.cases.push({id:'CODE-TRACE',status:'PASS',observed:{recordedIntermediateValues:true,executedSteps:true,explanationUnassessed:true}});
 await select(p,'G3-DATA-VENN');r=await current(p);const cards=r.task.seed.numbers||r.task.seed.cards,placements=cards.map(c=>(r.task.seed.numbers?c%2===0:c[1]==='red')*2+(r.task.seed.numbers?c%3===0:c[0]==='circle'));
 for(let i=0;i<cards.length;i++){await action(p,'select-card',{index:i},r.route);await action(p,'place',{region:placements[i]},r.route);}
 await p.locator(`[data-way='${r.route}'] [data-input=answer]`).fill(String(placements.filter(x=>x===3).length));await p.locator(`[data-way='${r.route}'] [data-input=note]`).fill('I checked both properties for each card.');await check(p,r.route,'discuss');
 const venn=(await current(p)).ways[r.route];await p.locator(`[data-action=route][data-route='${r.task.routes[1]}']`).click();assert((await current(p)).ways[r.task.routes[1]].placements.every(x=>x===-1));await p.locator(`[data-action=route][data-route='${r.route}']`).click();assert.deepEqual((await current(p)).ways[r.route],venn);
 await p.locator('#open-paper').click();await p.locator('#paper-note').fill('The same cards on paper.');await p.locator('[data-action=close-paper]').click();assert.deepEqual((await current(p)).ways[r.route],venn);report.cases.push({id:'VENN-STATE-PAPER',status:'PASS',observed:{placements,discussion:true,separateOtherRoute:true,retainedOnPaperReturn:true}});
 await select(p,'G3-DATA-POPULATION');r=await current(p);assert(!(await p.locator('.ll2-task').innerText()).includes(r.task.seed.b.join(', ')));
 await p.locator('#show-hint').click();assert(await p.locator('#show-solution').isDisabled());await action(p,'lock-prediction',{},r.route);assert.equal((await current(p)).ways[r.route].locked,false);
 const waiting=p.waitForEvent('download');await p.locator('.ll2-footer [data-action=download-evidence]').click();const download=await waiting,tmp=await fs.mkdtemp(path.join(os.tmpdir(),'ll2-gate-json-')),file=path.join(tmp,'ways.json');await download.saveAs(file);const exported=JSON.parse(await fs.readFile(file,'utf8')).records['G3-DATA-POPULATION@0'];assert(!('seed' in exported.task));assert.equal(exported.ways[r.route].bCounts,null);assert(!JSON.stringify(exported.task).includes(r.task.seed.b.join(', ')));await fs.rm(tmp,{recursive:true,force:true});
 for(const [key,val]of Object.entries({meanLikelihood:'likely',meanReason:'Both groups could balance to the same level.',modeLikelihood:'unlikely',modeReason:'The most frequent values can be different.'}))await extraField(p,key,val,r.route);
 await action(p,'lock-prediction',{},r.route);assert((await current(p)).ways[r.route].locked);assert(!(await p.locator('#show-solution').isDisabled()));await action(p,'reveal',{},r.route);assert.deepEqual((await current(p)).ways[r.route].bCounts,r.task.seed.b);
 assert(await p.locator('select[id$=predict-mean-likelihood]').isDisabled());await screenshot(p,'integrated-population-revealed-1280.png');report.cases.push({id:'POPULATION-GATES',status:'PASS',observed:{partialPredictionRejected:true,workedBlockedBeforePredictions:true,privateSeedNotExported:true,completePredictionsUnlock:true,b:r.task.seed.b,predictionsLocked:true}});
 await select(p,'G3-TIME-SET');r=await current(p);await p.locator('#route-switch-time-fields').click();const target=r.task.seed.time%720;
 await extraField(p,'hour',Math.floor(target/60)||12,'time-fields');await extraField(p,'minute',99,'time-fields');await action(p,'set-fields',{},'time-fields');assert.notEqual((await current(p)).ways['time-fields'].model.minutes,target);
 await extraField(p,'minute',target%60,'time-fields');await action(p,'set-fields',{},'time-fields');await check(p,'time-fields','match');const clockState=(await current(p)).ways['time-fields'];await p.locator(`[data-action=route][data-route='${r.task.routes[0]}']`).click();await p.locator('#route-switch-time-fields').click();assert.deepEqual((await current(p)).ways['time-fields'],clockState);report.cases.push({id:'CLOCK-INPUT-RETURN',status:'PASS',observed:{target,invalidMinuteRejected:true,statePreserved:true}});
 await select(p,'G3-TIME-TIMER');r=await current(p);await extraField(p,'estimate',1,r.route);await action(p,'timer-start',{},r.route);await action(p,'timer-stop',{},r.route);await p.locator(`[data-way='${r.route}'] [data-input=note]`).fill('Observed monotone browser time in this synthetic check.');await check(p,r.route,'discuss');assert((await current(p)).ways[r.route].model.elapsed>0);
 await p.locator('#show-hint').click();await p.locator('#show-solution').click();const timer=await current(p);assert(timer.support.discussionShown);assert(!timer.support.solutionShown);report.cases.push({id:'TIMER-REAL-CLOCK',status:'PASS',observed:{elapsedMs:timer.ways[r.route].model.elapsed,discussionShown:true,noModelAnswerClaim:true}});
 await select(p,'G3-GEO-NET');r=await current(p);for(const [index,value]of ['r3','r4','r5','tri','tri'].entries()){await action(p,'net-piece',{value},r.route);await action(p,'net-slot',{index},r.route);}for(let index=0;index<4;index++)await action(p,'fold-edge',{index},r.route);for(let i=0;i<3;i++)await action(p,'fold',{},r.route);await check(p,r.route,'match');await action(p,'undo',{},r.route);await check(p,r.route,'revise');await action(p,'fold',{},r.route);await check(p,r.route,'match');await screenshot(p,'integrated-net-worked-1280.png');report.cases.push({id:'NET-NORMAL-UNDO',status:'PASS',observed:{allPiecesAndEdges:true,threeFolds:true,undoRejectedThenCorrected:true}});
 await p.locator('[data-action=language][data-language=en]').click();assert.equal(await p.locator('h1').innerText(),'Lernlabor 2');await p.locator('[data-action=language][data-language=de]').click();
 const allButton=p.locator('[data-action=all-types]');await allButton.click();assert.equal(await p.locator('.ll2-catalog-row').count(),309);report.cases.push({id:'GLOBAL-CATALOG',status:'PASS',observed:{entries:309,allSubjectsVisible:true,brandRetainedOnLanguageChange:true}});
 assert.deepEqual(errors,[]);report.pageErrors=errors;await ctx.close();report.status='LOCALLY_PASSED for declared integration cases; independent semantic/UI/text/E2E reviews pending';
 await fs.writeFile(path.join(out,'integration-pruefergebnis.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({status:report.status,initialViews:report.initialViews.length,cases:report.cases.length,screenshots:report.screenshots.length,htmlSha256:report.htmlSha256},null,2));
}catch(error){report.status='FAIL';report.error=error.stack;await fs.writeFile(path.join(out,'integration-pruefergebnis.json'),JSON.stringify(report,null,2)+'\n');throw error;}
finally{await browser.close();}
