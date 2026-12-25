// Bounded acceptance of Peter's twelve-type rework. Real offline Chromium, no server.
import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {chromium} from '/workspace/work/node_modules/playwright/index.mjs';

const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'../../..');
const base='bb8966e24d5ae9968b39987077d81ed8b4dd8abb';
const selected=['G3-TIME-READ','G3-TIME-SET','G3-TIME-TRANSLATE','G3-NUM-READ','G3-OPS-COMPENSATE','G3-OPS-COLUMN-SUB','G3-FRAC-READ','G3-MONEY-CHANGE','G3-MEASURE-SCALE','G3-DATA-GRAPH-READ','G3-DATA-VENN','G3-DATA-POPULATION'];
const english=new Set(['G3-TIME-TRANSLATE','G3-OPS-COLUMN-SUB','G3-DATA-GRAPH-READ','G3-DATA-VENN']);
const startedAt=new Date().toISOString(),runId='lauf-'+startedAt.replace(/[-:.]/g,'');
const out=path.join(here,'belege-r2-teil-a',runId);await fs.mkdir(out,{recursive:true});
const hash=s=>createHash('sha256').update(s).digest('hex');
const old=p=>execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8',maxBuffer:12e6});
const html=await fs.readFile(path.join(here,'../lernlabor2.html'),'utf8');
const run={task:'Gemeinsam 18.12.2026 / A gegenüber PR 476',executor:'Atlas / native Codex; actual local Chromium acceptance, not Claude or iPad',runId,startedAt,command:'node docs/prototypen/lernlabor2/auswahl12-pruefen.mjs',sourceCommit:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),worktreeChangesAtStart:execFileSync('git',['status','--porcelain'],{cwd:root,encoding:'utf8'}).trim().split('\n').filter(Boolean),base,htmlSha256:hash(html),node:process.version,cases:[],checks:[],screenshots:[],limits:['iPad, Touch and Safari NOT_TESTED: R2 requires Peter feedback; this run uses mouse only','No learning-effect evidence','Automated leak checks cover explicit complete answers; the recorded hint text also requires editorial/semantic review','Nonselected model regression is not a full visual or interaction re-test of all catalog entries','No CI, merge, publishing, or external Claude review claimed']};
const record=(id,observed)=>run.checks.push({id,status:'LOCALLY_PASSED',observed});
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});run.browser=browser.version();
async function pageAt(width=1280,touch=false,source=html){
 const context=await browser.newContext({viewport:{width,height:900},hasTouch:touch,isMobile:touch,offline:true});
 await context.route(/^https?:/,r=>r.abort());const page=await context.newPage(),errors=[],requests=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});
 await page.setContent(source);await page.waitForFunction(()=>window.LERNLABOR2);await page.evaluate(()=>document.fonts.ready);
 return {page,context,errors,requests};
}
async function choose(page,id,variant=0,language='de'){
 if((await page.evaluate(()=>LERNLABOR2.snapshot().language))!==language)await page.locator(`[data-action=language][data-language=${language}]`).click();
 await page.evaluate(id=>LERNLABOR2.select(id),id);
 if(!await page.locator('#task-chooser').evaluate(e=>e.open))await page.locator('#task-chooser>summary').click();
 await page.locator('#example-choice').selectOption(String(variant));
}
const current=page=>page.evaluate(()=>LERNLABOR2.current());
async function picture(page,name,selector='#support-panel'){
 // Capture the complete element at the tested width without a sticky prompt
 // covering its first lines. Interaction/overflow checks retain 900 px height.
 const original=page.viewportSize(),height=await page.evaluate(()=>document.documentElement.scrollHeight);
 await page.setViewportSize({width:original.width,height:Math.max(original.height,height+16)});await page.evaluate(()=>scrollTo(0,0));
 const file=name+'.png';try{await page.locator(selector).screenshot({path:path.join(out,file)});run.screenshots.push(file);(run.captureMetadata??=[]).push({file,width:original.width,captureViewportHeight:Math.max(original.height,height+16),method:'Unmodified browser element; temporary tall viewport, no CSS or image edits'});}finally{await page.setViewportSize(original);await page.evaluate(()=>scrollTo(0,0));}return file;
}
async function fits(page){const size=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth}));assert(size.document<=size.viewport,JSON.stringify(size));return size;}
async function supportText(page){return page.locator('#support-panel').evaluate(e=>{const x=e.cloneNode(true);x.querySelectorAll('h3,button').forEach(n=>n.remove());return x.textContent.trim();});}
function numericTokens(s){return String(s).replace(/(\d),(\d)/g,'$1.$2').match(/-?\d+(?:\.\d+)?/g)?.map(Number)||[];}
function dataNumbers(task){
 const values=[];function walk(x){if(typeof x==='number')values.push(x);else if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object')Object.values(x).forEach(walk);}walk(task.seed);
 const s=task.seed;if(Number.isFinite(s.time))values.push(Math.floor(s.time/60),Math.floor(s.time/60)%12,s.time%60);
 // The word-time seed encodes e.g. 19:40 as "twenty to eight".
 // Its given data are 20 and 8, not just the already translated 19 and 40.
 if(task.typeId==='G3-TIME-TRANSLATE'){const minute=s.time%60,hour=Math.floor(s.time/60);values.push(minute>30?60-minute:minute,((hour+(minute>30?1:0))%12)||12);}
 if(task.typeId==='G3-NUM-READ')values.push(...String(s.number).split('').map(Number));
 // A subtraction hint refers to the given ones/tens/hundreds, not necessarily
 // to the full written operands (4 ones and 8 ones in 604 minus 278).
 if(task.typeId==='G3-OPS-COLUMN-SUB')for(const n of [s.a,s.b])values.push(Math.floor(n/100),Math.floor(n/10)%10,n%10);
 return values;
}
function assertNoCompleteAnswer(task,text){
 const s=task.seed,id=task.typeId;let answer;
 if(id.startsWith('G3-TIME-')){const t=s.time;answer=`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;assert(!text.includes(answer),'Full time in hint: '+text);return;}
 if(id==='G3-NUM-READ')answer=s.number;
 if(id==='G3-OPS-COMPENSATE')answer=s.a+s.b;
 if(id==='G3-OPS-COLUMN-SUB')answer=s.a-s.b;
 if(id==='G3-MONEY-CHANGE')answer=s.paid-s.price;
 if(id==='G3-MEASURE-SCALE')answer=s.maximum/s.divisions*s.pointer;
 if(id==='G3-DATA-GRAPH-READ')answer=s.key*s.pictures;
 if(id==='G3-DATA-VENN')answer=s.numbers.filter(n=>n%2===0&&n%3===0).length;
 if(answer!==undefined)assert(!numericTokens(text).includes(answer),'Complete numeric answer in hint: '+text);
 if(id==='G3-FRAC-READ')assert(!new RegExp(`\\b${s.n}\\s*(?:/|von|out of)\\s*${s.d}\\b`,'i').test(text),'Complete fraction in hint');
 if(id==='G3-DATA-POPULATION'){
  assert(!/beide.{0,30}(?:Mittelwert|Durchschnitt)|both.{0,30}(?:mean|average)|Gruppe B (?:streut|hat mehr)|group B (?:has more|is more)/i.test(text),'Comparison result disclosed');
  const hidden=s.b.filter(n=>!s.a.includes(n));assert(!numericTokens(text).some(n=>hidden.includes(n)),'Unrevealed B value in hint');
 }
}
function assertSameStructure(a,b){
 const x=a.seed,y=b.seed,id=a.typeId;assert.equal(a.typeId,b.typeId);assert.equal(a.modelKind||a.kind,b.modelKind||b.kind);
 if(id.startsWith('G3-TIME-')){assert.notEqual(y.time%60,x.time%60,'Parallel minutes disclose own clock');assert.notEqual(Math.floor(y.time/60)%12,Math.floor(x.time/60)%12,'Parallel hour unchanged');if(id==='G3-TIME-TRANSLATE'){assert.equal(y.time%60>30,x.time%60>30,'Before/past structure changed');assert.equal(y.time>=720,x.time>=720,'Morning/evening changed');}}
 if(id==='G3-NUM-READ'){assert.equal(Math.floor(y.number/10)%10,0);assert.equal(String(y.number).length,String(x.number).length);}
 if(id==='G3-OPS-COMPENSATE'){assert.equal(y.mode,x.mode);assert.equal(y.b%10,9);assert(y.a>=10&&y.a<100);}
 if(id==='G3-OPS-COLUMN-SUB'){assert.equal(y.op,'sub');assert.equal(Math.floor(y.a/10)%10,0);assert(y.a%10<y.b%10);assert(y.a>=100&&y.a<=999&&y.b>=100&&y.b<y.a);}
 if(id==='G3-FRAC-READ'){assert.equal(y.d,x.d);assert(y.n>0&&y.n<y.d);}
 if(id==='G3-MONEY-CHANGE'){assert.deepEqual(y.denoms,x.denoms);assert(y.price>0&&y.paid>y.price&&y.paid<100);}
 if(id==='G3-MEASURE-SCALE'){assert.equal(y.unit,x.unit);assert(y.pointer>0&&y.pointer<y.divisions);assert.notEqual(y.maximum/y.divisions,x.maximum/x.divisions,'Parallel exposes own interval value');assert.notEqual(y.pointer/y.divisions,x.pointer/x.divisions,'Pointer in same physical position');assert.notEqual(y.maximum/y.divisions*y.pointer,x.maximum/x.divisions*x.pointer,'Parallel repeats own final mass');}
 if(id==='G3-DATA-GRAPH-READ'){assert.equal(y.pictures%1,x.pictures%1);assert.notEqual(y.key,x.key,'Parallel repeats legend');assert(Number.isInteger(y.key/2),'Half picture must represent whole plants');}
 if(id==='G3-DATA-VENN'){const region=n=>(n%2===0?2:0)+(n%3===0?1:0);assert.deepEqual(y.rules,x.rules);assert.equal(y.numbers.length,x.numbers.length);assert.equal(new Set(y.numbers).size,y.numbers.length);assert(y.numbers.every(n=>!x.numbers.includes(n)),'Own Venn card reused');assert(y.numbers.every((n,i)=>region(n)!==region(x.numbers[i])),'Venn repeats a corresponding card region');}
 if(id==='G3-DATA-POPULATION'){const sum=a=>a.reduce((s,n)=>s+n,0);assert.equal(y.a.length,x.a.length);assert.equal(y.b.length,x.b.length);assert.equal(sum(x.a)===sum(x.b),sum(y.a)===sum(y.b));}
}
async function scopeRegression(){
 const p='docs/prototypen/lernlabor2/';
 const unchanged=[...execFileSync('git',['ls-tree','-r','--name-only',base,'docs/quellen/lernlabor'],{cwd:root,encoding:'utf8'}).trim().split('\n'),p+'bq-inventar.mjs',p+'bq-bestand-main793b95c.json',p+'bq-hinweis-freigaben.json',p+'bq-studios-main793b95c.json','docs/konzept/lernlabor2-grade3-quellenmatrix.json','docs/konzept/lernlabor2-grade3-quellenmatrix.md','docs/prototypen/lernaufgaben-ui-agnostisch.html'];
 for(const f of unchanged){const bytes=await fs.readFile(path.join(root,f)),before=execFileSync('git',['show',base+':'+f],{cwd:root,maxBuffer:40e6});assert.equal(hash(bytes),hash(before),'Out-of-scope file changed: '+f);}
 // The BQ renderer and audit note changed. Preserve every byte outside the hint and audit text.
 for(const [file,start,end] of [['bq-module.mjs',' function hint(task)',' const hintCount='],['bq-hinweisbindung.mjs','boundary:',null]]){
  const keep=x=>{assert(x.includes(start)&&(!end||x.includes(end)));return x.slice(0,x.indexOf(start))+(end?x.slice(x.indexOf(end)):'');};
  assert.equal(keep(await fs.readFile(path.join(here,file),'utf8')),keep(old(p+file)));
 }
 const parse=h=>JSON.parse(h.match(/<script type="application\/json" id="ll2-data">([\s\S]*?)<\/script>/)[1]);
 const oldHtml=old('docs/prototypen/lernlabor2.html'),before=parse(oldHtml),after=parse(html);assert.deepEqual(after.inventory,before.inventory);assert.deepEqual(after.matrix,before.matrix);assert.deepEqual(after.studioData,before.studioData);
 const oldPage=await pageAt(1280,false,oldHtml),newPage=await pageAt();
 const capture=page=>page.evaluate(exclude=>{
  const M=LERNLABOR2.model,cases=[];for(const c of LERNLABOR2.catalog.filter(t=>!exclude.includes(t.id)))for(let v=0;v<(c.examples||1);v++){
   const task=M.generate(c.id,v),result={id:c.id,v,task,solution:M.solution(task),routes:[]};for(const route of task.routes){const state=M.initial(task,route);result.routes.push({route,state,evaluation:M.evaluate(task,route,state)});}result.parallel=M.parallel(task);cases.push(result);
  }return cases;
 },selected);
 const a=await capture(oldPage.page),b=await capture(newPage.page);
 // The sole new initial field outside the 12 types is an empty retry history in B.
 for(const item of a.filter(x=>x.id==='G3-CODE-CONCURRENT'))item.routes.find(x=>x.route==='code-build').state.attempts=[];
 assert.equal(new Set(a.map(x=>x.id)).size,297);assert.deepEqual(b,a,'Nonselected generated/model behavior changed');
 record('SCOPE: PDFs/V12/matrix/BQ inventory unchanged. 297 initial/model/solution/parallel entries vs #476 including expected new empty retry history',{bytewiseFiles:unchanged.length,nonselectedEntries:297,instances:a.length,digest:hash(JSON.stringify(a)),embeddedBqAndMatrixUnchanged:true});
 assert.deepEqual(oldPage.errors,[]);assert.deepEqual(newPage.errors,[]);await oldPage.context.close();await newPage.context.close();
}
async function selectedCases(){
 for(const id of selected)for(const variant of [0,1])for(const language of (english.has(id)?['de','en']:['de']))for(const width of (language==='de'?[1280,390]:[390])){
  const {page,context,errors,requests}=await pageAt(width);const entry={id,variant,language,width,images:{},emptyChecks:[]};
  const shot=async label=>{if(id==='G3-DATA-VENN'||width===1280||language==='en')entry.images[label]=await picture(page,`${id}-v${variant}-${language}-${width}-${label}`);};
  try{
   await choose(page,id,variant,language);const before=await current(page);entry.seed=before.task.seed;entry.prompt=await page.locator('#task-prompt').innerText();
   for(const route of before.task.routes){
    await page.locator(`#route-switch-${route}`).click();const check=page.locator(`[data-way="${route}"] [data-action=check]`);if(await check.count()===0)throw Error('Missing check button for '+route);
    if(id==='G3-DATA-VENN'){
     const de=language==='de',rule=de?'durch 3 teilbar':'divisible by 3',first=de?'gerade':'even';
     const active=page.locator(`[data-way="${route}"]`);
     const visible=(await active.innerText()).replace(/\s+/g,' ');assert(visible.includes(rule));assert(!/∩|Vielfache|multiple of 3/i.test(visible));
     assert.deepEqual((await active.locator('.dlc-region strong').allTextContents()).sort(),(de?['weder gerade noch durch 3 teilbar','nur durch 3 teilbar','nur gerade','gerade und durch 3 teilbar']:['neither even nor divisible by 3','divisible by 3 only','even only','even and divisible by 3']).sort());
     if(route==='venn'){
      const svg=active.locator('.dlc-venn svg');assert.equal(await svg.locator('circle').count(),2);
      assert.deepEqual((await svg.locator('text').allTextContents()).map(t=>t.trim().replace(/\s+/g,' ')),[first,rule]);
      assert((await svg.getAttribute('aria-label')).includes(rule));entry.images.kreise=await picture(page,`${id}-v${variant}-${language}-${width}-kreise`,'.dlc-venn');
     }
    }
    await check.click();const text=await page.locator(`#feedback-${route}`).innerText();assert(language==='de'?/^Ergänze\b/.test(text):/^(?:Add|Enter|Complete|Fill)\b/.test(text),`Empty ${route}: ${text}`);entry.emptyChecks.push({route,text});
   }
   await page.locator(`#route-switch-${before.task.defaultRoute||before.task.routes[0]}`).click();
   await page.locator('#show-hint').click();const one=await supportText(page);await shot('tip1');assertNoCompleteAnswer(before.task,one);await fits(page);
   assert(await page.locator('#next-hint').count()===1,'Missing second hint');await page.locator('#next-hint').click();const two=await supportText(page);await shot('tip2');assertNoCompleteAnswer(before.task,two);assert.notEqual(one,two,'Identical tips');entry.hints=[one,two];
   const given=dataNumbers(before.task);if(id==='G3-DATA-GRAPH-READ'){assert(/Legende|key|legend/i.test(one)&&one.includes('?'),'Graph hint must ask the child to read');assert(!numericTokens(one).includes(before.task.seed.key),'Graph hint supplies legend');}else assert(numericTokens(one+' '+two).some(n=>given.includes(n)),'No task-data numeral in tips');
   const other=await page.evaluate(()=>{const r=LERNLABOR2.current(),M=LERNLABOR2.model;return {a:M.generate(r.task.typeId,0),b:M.generate(r.task.typeId,1),other:M.parallel(r.task)};});entry.otherSeed=other.other.seed;assert.notDeepEqual(other.other.seed,other.a.seed);assert.notDeepEqual(other.other.seed,other.b.seed);assertSameStructure(before.task,other.other);
   if(id==='G3-MONEY-CHANGE'){entry.coinSolutions=await page.evaluate(()=>{const r=LERNLABOR2.current(),M=LERNLABOR2.model;return [r.task,M.parallel(r.task)].map(t=>({seed:t.seed,combos:M.solution(t).visual.combos,lines:M.solution(t).lines}));});for(const c of entry.coinSolutions){assert(c.combos.length>=2);for(const coins of c.combos){assert(coins.every(n=>c.seed.denoms.includes(n)),'Invalid coin denomination');assert.equal(coins.reduce((a,b)=>a+b,0),c.seed.paid-c.seed.price);}assert.notDeepEqual([...c.combos[0]].sort((a,b)=>a-b),[...c.combos[1]].sort((a,b)=>a-b),'Coin rows only reorder same coins');for(const line of c.lines)for(const text of Object.values(line))for(const sum of text.match(/(?:\b\d+\s*\+\s*)+\d+/g)||[])assert(numericTokens(sum).every(n=>c.seed.denoms.includes(n)),'Invalid denomination in verbal coin row');}}
   await page.locator('#show-parallel').click();entry.otherText=await supportText(page);await shot('other');await fits(page);
   if(id==='G3-MONEY-CHANGE'){const coins=await page.locator('#support-panel .nmg-coin').allTextContents();assert(coins.length>0);assert(coins.every(n=>before.task.seed.denoms.includes(Number(n.trim()))),'Rendered parallel coin outside set');}
   assert.deepEqual((await current(page)).ways,before.ways,'Hints/example altered own work');
   let ownBeforeSolution=before.ways;
   if(id==='G3-DATA-POPULATION'){
    assert(await page.locator('#show-solution').isDisabled(),'Prediction gate absent before own forecasts');const route=before.task.defaultRoute||before.task.routes[0];
    for(const [key,value]of [['meanLikelihood','unknown'],['meanReason','Synthetische Prüfvorhersage: B ist noch verdeckt.'],['modeLikelihood','unknown'],['modeReason','Synthetische Prüfvorhersage: Ich kenne bisher nur A.']]){
     const fields=page.locator(`[data-way="${route}"] [data-input=prediction-value]`),i=await fields.evaluateAll((ns,key)=>ns.findIndex(n=>JSON.parse(n.dataset.extra||'{}').key===key),key);assert(i>=0,'Missing prediction field '+key);
     if(await fields.nth(i).evaluate(e=>e.tagName)==='SELECT')await fields.nth(i).selectOption(value);else await fields.nth(i).fill(value);
    }
    await page.locator(`[data-way="${route}"] [data-model='{"type":"lock-prediction"}']`).click();await page.locator(`[data-way="${route}"] [data-model='{"type":"reveal"}']`).click();
    const r=await current(page);assert(r.ways[route].locked&&r.ways[route].revealed);entry.prerequisite={twoOwnForecastsAndReasonsBeforeReveal:true,synthetic:true,automaticJudgment:false};ownBeforeSolution=r.ways;
   }
   await page.locator('#show-solution').click();entry.solution=await supportText(page);await shot('solution');await fits(page);
   if(id==='G3-MONEY-CHANGE'){const coins=await page.locator('#support-panel .nmg-coin').allTextContents();assert(coins.length>0);assert(coins.every(n=>before.task.seed.denoms.includes(Number(n.trim()))),'Rendered own-solution coin outside set');}
   if(id==='G3-DATA-VENN'){
    const rule=language==='de'?'durch 3 teilbar':'divisible by 3';
    for(const text of [entry.prompt,two,before.task.paper[language],entry.otherText,entry.solution]){assert(text.includes(rule),text);assert(!/∩|Vielfache|multiple of 3/i.test(text),text);}
   }
   assert(!/Nicht rot umfasst auch andere Farben|Not red includes|Am Balken liest|5\s*\/\s*9\s*\/\s*14/i.test(entry.solution),'Old B1/B2 defect remains');
   if(id==='G3-DATA-GRAPH-READ'&&variant===0)assert(language==='de'?entry.solution.includes('3,5')&&!entry.solution.includes('3.5'):entry.solution.includes('3.5'),'Graph number not formatted for language');
   assert.deepEqual((await current(page)).ways,ownBeforeSolution,'Solution altered own work');
   if(before.task.routes.includes('paper'))await page.locator('#route-switch-paper').click();await page.locator('#open-paper').click();entry.paper=await page.evaluate(({id,variant})=>LERNLABOR2.evidence().records[id+'@'+variant].paper.instruction,{id,variant});assert((await page.locator('#paper-panel').innerText()).includes(entry.paper),'Paper display/export mismatch');assert(!/Bündel\w*|gleichwertige Plättchen|Flächendarstellung|Modellfiguren|equivalent counters|area representation|model figures/i.test(entry.hints.join(' ')+' '+entry.solution+' '+entry.paper),'Adult jargon in selected help');const steps=entry.paper.match(/(?:^|\s)[1-9][.)]\s/g)||[];assert(steps.length>0&&steps.length<=5,'Expected up to five short numbered paper steps');await fits(page);
   assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);entry.status='LOCALLY_PASSED';entry.errors=errors;entry.requests=requests;run.cases.push(entry);
  }catch(e){entry.status='FAIL';entry.error=e.stack;run.cases.push(entry);throw e;}finally{await context.close();}
 }
 record('A/B and acceptance1/2: selected seeds, two data-bound hints, distinct structural example, explicit solution, empty input, unchanged own work',{cases:run.cases.length,englishTypes:[...english],screenshots:run.screenshots.length});
}

// Dedicated interaction cases are kept below; they exercise actual browser input.
async function specialInteractions(){
 async function modelAction(page,route,type,extra={}){
  const buttons=page.locator(`[data-way="${route}"] [data-model]`),i=await buttons.evaluateAll((nodes,{type,extra})=>nodes.findIndex(n=>{const a=JSON.parse(n.dataset.model);return a.type===type&&Object.entries(extra).every(([k,v])=>a[k]===v);}),{type,extra});
  assert(i>=0,'Missing model control '+route+'/'+type);await buttons.nth(i).click();
 }
 const field=(page,route,name)=>page.locator(`[data-way="${route}"] [data-input="${name}"]`);
 for(const width of [1280,390]){
  const {page,context,errors,requests}=await pageAt(width);
  try{
   await choose(page,'G3-OPS-COMPENSATE');await page.locator('#route-switch-equations').click();
   await field(page,'equations','step-arg').fill('30');await field(page,'equations','step-result').fill('89');await modelAction(page,'equations','step-append');
   await field(page,'equations','step-op').selectOption('−');await field(page,'equations','step-arg').fill('1');await field(page,'equations','step-result').fill('88');await modelAction(page,'equations','step-append');await field(page,'equations','answer').fill('88');
   await page.locator('[data-way=equations] [data-action=check]').click();const feedback=await page.locator('#feedback-equations').innerText();assert(/58\s*\+\s*30/.test(feedback),'First false equation not identified: '+feedback);assert(!numericTokens(feedback).includes(87),'Feedback supplied answer');
   const equationCheck=await page.locator('[data-way=equations] [data-action=check]').innerText();assert.equal(equationCheck,'Meine Antwort prüfen');const resetName=route=>page.locator(`[data-way="${route}"] [data-model]`).evaluateAll(ns=>ns.find(n=>JSON.parse(n.dataset.model).type==='reset').textContent.trim());assert.equal(await resetName('equations'),'Diesen Weg neu beginnen');await picture(page,`COMPENSATE-erster-falscher-schritt-${width}`,'[data-way=equations]');
   await page.locator('#route-switch-jumps').click();assert.equal(await resetName('jumps'),'Diesen Weg neu beginnen');await field(page,'jumps','jump-draft').fill('abc');await modelAction(page,'jumps','jump');assert((await page.locator('[data-way=jumps] .nmg-error').innerText()).trim(),'Invalid jump silently discarded');
   await modelAction(page,'jumps','reset');await field(page,'jumps','jump-draft').fill('30');assert.equal(await field(page,'jumps','jump-landing').inputValue(),'','Landing point calculated automatically');await field(page,'jumps','jump-landing').fill('88');await modelAction(page,'jumps','jump');assert.equal(await field(page,'jumps','jump-landing').inputValue(),'','Next landing point prefilled');
   await field(page,'jumps','jump-draft').fill('-1');await field(page,'jumps','jump-landing').fill('87');await modelAction(page,'jumps','jump');await field(page,'jumps','answer').fill('87');assert.equal(await page.locator('[data-way=jumps] [data-action=check]').innerText(),equationCheck);await page.locator('[data-way=jumps] [data-action=check]').click();assert.equal((await current(page)).checks.jumps.status,'match');
   const chart=await page.locator('[data-way=jumps] svg').evaluate(svg=>({labels:[...svg.querySelectorAll('text')].map(e=>({text:e.textContent,box:{x:e.getBBox().x,y:e.getBBox().y,width:e.getBBox().width,height:e.getBBox().height}})),viewBox:svg.getAttribute('viewBox')}));assert(chart.labels.some(l=>l.text.includes('−1')||l.text.includes('-1')),'Return jump missing');
   for(let i=0;i<chart.labels.length;i++)for(let j=i+1;j<chart.labels.length;j++){const a=chart.labels[i].box,b=chart.labels[j].box;assert(!(a.x<b.x+b.width&&b.x<a.x+a.width&&a.y<b.y+b.height&&b.y<a.y+a.height),'Overlapping SVG labels: '+JSON.stringify([chart.labels[i],chart.labels[j]]));}
   await picture(page,`COMPENSATE-eigene-spruenge-${width}`,'[data-way=jumps]');await fits(page);assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);record('C1-'+width,{feedback,chart,enteredLandings:[88,87],final:87,invalidInputVisible:true,ownLandingRequired:true});
  }finally{await context.close();}
 }
 async function drag(page,delta,touch){
  const svg=page.locator('svg[data-clock-drag]');await svg.scrollIntoViewIfNeeded();
  const geometry=await svg.evaluate(el=>{const v=el.viewBox.baseVal,cx=v.x+v.width/2,cy=v.y+v.height/2,h=el.querySelector('circle[data-clock-handle]'),m=el.getScreenCTM();return {cx,cy,r:Math.hypot(Number(h.getAttribute('cx'))-cx,Number(h.getAttribute('cy'))-cy),matrix:{a:m.a,b:m.b,c:m.c,d:m.d,e:m.e,f:m.f},minutes:Number(el.dataset.minutes)};});
  const point=minutes=>{const a=minutes*Math.PI/30,x=geometry.cx+Math.sin(a)*geometry.r,y=geometry.cy-Math.cos(a)*geometry.r,m=geometry.matrix;return {x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f};};
  const start=geometry.minutes%60,steps=Math.max(2,Math.ceil(Math.abs(delta)/2));
  const client=touch?await page.context().newCDPSession(page):null;
  const send=async(type,p)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{...p,id:1,radiusX:5,radiusY:5,force:1}]});
  if(touch)await send('touchStart',point(start));else{await page.mouse.move(...Object.values(point(start)));await page.mouse.down();}
  for(let i=1;i<=steps;i++){const p=point(start+delta*i/steps);if(touch)await send('touchMove',p);else await page.mouse.move(p.x,p.y);}
  if(touch){await send('touchEnd');await client.detach();}else await page.mouse.up();
  await page.evaluate(()=>new Promise(requestAnimationFrame));
 }
 for(const [width,touch]of [[1280,false],[390,false]]){
  const {page,context,errors,requests}=await pageAt(width,touch);
  try{
   await choose(page,'G3-TIME-SET');await page.locator('#route-switch-clock-drag').click();
   if(touch)await picture(page,`TIME-SET-start-${width}`,'[data-way=clock-drag]');
   const twelve=await page.locator('svg[data-clock-drag]').evaluate(svg=>{const t=[...svg.querySelectorAll('text')].find(t=>t.textContent==='12').getBBox(),line=svg.querySelector('line[stroke-width="5"]');return {labelBottom:t.y+t.height,minuteEndY:Number(line.getAttribute('y2'))};});assert(twelve.minuteEndY>twelve.labelBottom+3,'Minute hand covers 12');
   for(let i=0;i<5;i++)await modelAction(page,'clock-drag','clock-step',{minutes:60});
   await drag(page,47,touch);assert.equal((await current(page)).ways['clock-drag'].model.minutes,347,'Drag to 5:47 failed');
   const hand=await page.locator('svg[data-clock-drag] line[stroke-width="9"]').evaluate(el=>({x:Number(el.getAttribute('x2')),y:Number(el.getAttribute('y2'))})),angle=(5+47/60)*Math.PI/6;assert(Math.abs(hand.x-(180+65*Math.sin(angle)))<.02&&Math.abs(hand.y-(180-65*Math.cos(angle)))<.02,'Hour hand not coupled');
   await drag(page,15,touch);assert.equal((await current(page)).ways['clock-drag'].model.minutes,362,'Clockwise crossing of 12 lost hour');await drag(page,-15,touch);assert.equal((await current(page)).ways['clock-drag'].model.minutes,347,'Counterclockwise crossing of 12 lost hour');
   await modelAction(page,'clock-drag','clock-step',{minutes:1});assert.equal((await current(page)).ways['clock-drag'].model.minutes,348);await modelAction(page,'clock-drag','clock-step',{minutes:-1});
   await page.locator('[data-way=clock-drag] [data-action=check]').click();assert.equal((await current(page)).checks['clock-drag'].status,'match');const clockFeedback=await page.locator('#feedback-clock-drag').innerText();assert(!/Erklärung|explanation/i.test(clockFeedback),'Clock asks for nonexistent explanation field');
   if(touch)await picture(page,`TIME-SET-touch-5-47-${width}`,'[data-way=clock-drag]');await fits(page);assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);record(`C2-${width}-${touch?'touch':'mouse'}`,{gesture:'Five +60 controls, actual pointer drag +47; then +15/-15 across 12, +1/-1 fine adjustment',minutes:347,hourHand:hand,twelve,errors,requests});
  }finally{await context.close();}
 }
}

// G-1 from #487: use the visible fields and buttons, including both independent ways.
async function vennFeedback(){
 const id='G3-DATA-VENN';
 for(const width of [390,1280])for(const language of ['de','en'])for(const variant of [0,1]){
  const {context,page,errors,requests}=await pageAt(width);
  const de=language==='de',regions=variant?[2,3,0,3]:[3,1,2,1],correct=String(variant+1),wrong=String(2-variant);
  const explain=de?'Schreibe noch einen Satz zu einer Karte.':'Write one sentence about a card.';
  const count=de?'Zähle die Karten in der Mitte noch einmal.':'Count the cards in the overlap again.';
  try {
   await choose(page,id,variant,language);
   for(const route of ['venn','two-way-table']){
    await page.locator('#route-switch-'+route).click();
    const area=page.locator(`[data-way="${route}"]`),feedback=page.locator('#feedback-'+route);
    const card=async(index,region)=>{
     for(const a of [{type:'select-card',index},{type:'place',region}])await area.locator(`[data-model='${JSON.stringify(a)}']`).click();
    };
    const entry={id,variant,width,language,route,steps:[]};run.cases.push(entry);
    async function check(code,status,expected,image){
     const before=(await current(page)).ways[route];
     await area.locator('[data-action=check]').click();
     const after=await current(page),message=(await feedback.innerText()).trim();
     assert.deepEqual(after.ways[route],before,'Checking changed the child’s work');
     assert.equal(after.checks[route].code,code);assert.equal(await feedback.getAttribute('data-status'),status);
     assert(await feedback.isVisible());assert(message);if(expected)assert.equal(message,expected);
     await fits(page);
     const step={code,status,message};entry.steps.push(step);
     if(image&&width===390&&variant===0&&route==='venn'&&de)step.image=await picture(page,'G1-'+image,`[data-way="${route}"]`);
     return message;
    }
    const answer=area.locator('[data-input=answer]'),note=area.locator('[data-input=note]');
    await card(0,regions[0]);
    await check('dlc-sort-needed','incomplete',de?'Lege die übrigen Karten ab.':'Place the remaining cards.');
    for(let i=1;i<regions.length;i++)await card(i,regions[i]);
    await check('dlc-answer-needed','incomplete',de?'Trage die Zahl der Karten in der Mitte ein.':'Enter the number of cards in the overlap.');
    await answer.fill(correct);
    await check('dlc-explain','incomplete',explain,'erklaerung');
    await answer.fill(wrong);
    await check('dlc-revise-result','revise',count,'anzahl');
    await note.fill(de?'6 ist gerade und durch 3 teilbar.':'6 is even and divisible by 3.');
    await check('dlc-revise-result','revise',count);
    await answer.fill(correct);await check('dlc-discuss','discuss');
    await card(3,0);
    const bad=await check('auswahl12-revise','revise');
    assert(bad.includes((de?'Prüfe die Karte ':'Check card ')+(variant?12:15)));
    await card(3,regions[3]);await check('dlc-discuss','discuss');
   }
   assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
  } finally {await context.close();}
 }
 assert.equal(run.cases.length,16);
 record('G-1: Venn feedback in both routes and languages',{contexts:run.cases.length,steps:run.cases.reduce((n,x)=>n+x.steps.length,0)});
}

try{
 if(process.argv.includes('--venn-feedback')){
  run.task='G-1 / #487';run.command+=' --venn-feedback';run.base='5c6bf27585b814099b7a68fdb5d2c33366e95184';
  await vennFeedback();
  run.status='LOCALLY_PASSED: G-1 only, offline Chromium with mouse';
 }else{
  await scopeRegression();
  await selectedCases();await specialInteractions();
  run.status='LOCALLY_PASSED: R2 Part A full bounded Chromium mouse acceptance; Touch/iPad and external Claude not tested';
 }
}catch(error){run.status='FAIL';run.error=error.stack;process.exitCode=1;}
finally{run.finishedAt=new Date().toISOString();await fs.writeFile(path.join(out,'pruefergebnis.json'),JSON.stringify(run,null,2)+'\n');await browser.close();console.log(JSON.stringify({status:run.status,runDirectory:path.relative(root,out),checks:run.checks.length,cases:run.cases.length,screenshots:run.screenshots.length,htmlSha256:run.htmlSha256,error:run.error},null,2));}
