// From repo root pass this script's path to node. Output goes to $TMPDIR if passed via SENTINEL_OUT, otherwise beside this script.
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {chromium} from '/workspace/work/node_modules/playwright/index.mjs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:12e6});
const out=process.env.SENTINEL_OUT||fileURLToPath(new URL(".",import.meta.url));
await fs.mkdir(out,{recursive:true});
const sha=s=>createHash('sha256').update(s).digest('hex');
const target='b05d03b8720467cc4545e272dc95ea3cbc308be3',base='39d848313688636eb1fae61090194d2d989d4022';
const report={envelope:'[BQ-LL-G3:LL2-S3+S4:QA:QA_REPORT:V2]',agent:'Sentinel / native Codex',spec:'V2, R2 V1, joint follow-up of 2026-12-18 #3',target,base,sha256:'a09b5f8270f31c54b2f759d6ff4309bbfe02ba824934cbdadb5c39eb5d18294f',startedAt:new Date().toISOString(),command:'node /tmp/ll2-gemeinsam-sentinel/final/qa.mjs from repository root',environment:{node:process.version,playwright:JSON.parse(await fs.readFile('/workspace/work/node_modules/playwright/package.json','utf8')).version,viewport:{width:1280,height:900},hasTouch:false,offline:true},before:git('status','--porcelain','-uno'),trackedHead:git('rev-parse','HEAD').trim(),cases:[],labelRegression:[],errors:[],requests:[],screenshots:[],limits:'EN, CODE-CONCURRENT, variant 2, mouse, offline. No real data, child, iPad, Touch, Claude or live BQ. History in one session, before explicit reset only.',prior:'On 95b55c0 replay remained possible while inputs were locked. Recheck both before and after each prediction check. Prior separate qa run established original position labels after an initial invalid baseline check.',synthetic:'A = [3,0,2,1], B = [1,2,2,0]. Initially 6,5. B4 becomes 3 -> 6,8. A3 becomes 1 -> 5,8. B2 becomes 0 -> 5,6.'};
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
report.environment.browser=browser.version();
let p,context,currentCase='setup';
const check=(name,observed,expected)=>{currentCase=name;assert.deepEqual(observed,expected,name);report.cases.push({name,observed,expected,status:'passed'})};
const l=sel=>p.locator('[data-way=code-build] '+sel);
const click=sel=>l(sel).click();
const slots='[data-code-slot]';
const strip=()=>l(slots).allInnerTexts();
const choose=async (lane,place,n)=>{currentCase='click '+lane+place+' then '+n;await click(`[data-code-lane=${lane}][data-code-slot="${place-1}"]`);await l('.r2b-card-bank').getByRole('button',{name:n?'+'+n+(n===1?' space':' spaces'):'Wait',exact:true}).click()};
const pair='[data-input=code-prediction]';
const forecast=async(a,b)=>{await l(pair).nth(0).fill(String(a));await l(pair).nth(1).fill(String(b))};
const save=()=>l('.r2b-prediction').getByRole('button',{name:'Save my prediction'}).click();
const inputs=()=>l(pair).evaluateAll(ns=>ns.map(n=>n.value));
const locked=async(name,a,b)=>{
 check(name+' locked',[await l(pair).count(),await l(slots+':enabled').count(),...(await l('.r2b-prediction p').allInnerTexts()).slice(0,2)],[0,0,'A: '+a,'B: '+b]);
};
const start=async(serial=false)=>p.getByRole('button',{name:serial?'All of A, then all of B':'Both on the same beat',exact:true}).click();
async function run(serial,a,b,name){
 currentCase=name;await start(serial);for(let i=0;i<(serial?8:4);i++)await p.getByRole('button',{name:'Next beat',exact:true}).click();
 check(name,await l('.r2b-run p').innerText(),'Observed position: A '+a+', B '+b);
}
const history=()=>l('.r2b-attempt').allInnerTexts();
const oldAttempts=[];
const verifyHistory=async name=>{
 check(name+' retained',await history(),oldAttempts);
 check(name+' read only',await l('.r2b-attempt :is(button,input,textarea,select,[contenteditable])').count(),0);
 for(let i=0;i<oldAttempts.length;i++)check(name+' visible '+i,await l('.r2b-attempt').nth(i).isVisible(),true);
};
const closedRun=async (label,a,b)=>{
 const controls=await p.getByRole('button',{name:/^(Both on the same beat|All of A, then all of B|Next beat)$/}).count();
 const codeCommands=await l('[data-model]').evaluateAll(nodes=>nodes.map(n=>JSON.parse(n.dataset.model).type).filter(t=>t==='code-start'||t==='code-next'));
 check(label+' no replay controls',[controls,codeCommands],[0,[]]);
 check(label+' visible result',[await l('.r2b-run p').isVisible(),await l('.r2b-run p').innerText()],[true,'Observed position: A '+a+', B '+b]);
 check(label+' direct start ignored in model',await p.evaluate(()=>{
   const r=LERNLABOR2.current(),state=r.ways['code-build'];return ['serial','together'].map(mode=>JSON.stringify(state)===JSON.stringify(LERNLABOR2.model.reduce(r.task,'code-build',structuredClone(state),{type:'code-start',mode})));
 }),[true,true]);
};
const checkResult=async(name,a,b)=>{
 await closedRun(name+' before checking',a,b);
 await click('[data-action=check]');
 await closedRun(name+' checked',a,b);
};
async function retry(i,place,change,a,b,actualA,actualB){
 const cards=await strip();
 check('New prediction control '+i,await l('[data-code-retry]').innerText(),'New prediction');
 await click('[data-code-retry]');
 check('Same eight cards '+i,await strip(),cards);
 check('No forecast or run controls '+i,[await l(pair).count(),await l('.r2b-run').count(),await p.getByRole('button',{name:/^(Both on the same beat|All of A, then all of B|Next beat)$/}).count()],[0,0,0]);
 const lines=(await l('.r2b-attempt').last().innerText()).split(/\n+/);
 check('Historical values '+i,lines,['Attempt '+i,place+': '+change,'My prediction: A '+a+', B '+b,'At the end of the run: A '+actualA+', B '+actualB]);
 oldAttempts.push(await l('.r2b-attempt').last().innerText());await verifyHistory('retry '+i);
}
try {
 for(const ref of [target]){
  const html=git('show',ref+':docs/prototypen/lernlabor2.html');
  if(ref===target)assert.equal(sha(html),report.sha256);
  context=await browser.newContext({viewport:report.environment.viewport,hasTouch:false,offline:true});p=await context.newPage();p.setDefaultTimeout(4500);
  p.on('pageerror',e=>report.errors.push(e.message));p.on('console',e=>{if(e.type()==='error')report.errors.push(e.text())});p.on('request',r=>report.requests.push(r.url().split('?')[0]));
  await p.setContent(html);
  await p.click('[data-language=en]');await p.evaluate(()=>LERNLABOR2.select('G3-CODE-CONCURRENT'));await p.selectOption('#example-choice','1');
  const labels=await strip(),expected=Array.from({length:8},(_,i)=>'Place '+(i%4+1)+': …');
  report.labelRegression.push({ref,sha256:sha(html),labels,expected,status:JSON.stringify(labels)===JSON.stringify(expected)?'passed':'failed'});
  check('Positions on '+ref,labels,expected);
  if(ref!==target)await context.close()
 }
 for(const [lane,ns] of [['A',[3,0,2,1]],['B',[1,2,2,0]]])for(const [i,n] of ns.entries())await choose(lane,i+1,n);
 await run(false,6,5,'initial together');await run(true,6,5,'initial serial');
 await choose('B',4,3);
 await forecast(6,7);await save();await run(true,6,8,'first saved mismatch B');await checkResult('B4',6,8);await locked('first seen',6,7);
 await retry(1,'B · Place 4','Wait → +3 spaces',6,7,6,8);
 const unchanged=await strip();await choose('A',3,2);
 check('Identical replacement rejected',[await strip(),await inputs(),await l('.r2b-run').count(),await p.getByRole('button',{name:/^(Both on the same beat|All of A, then all of B|Next beat)$/}).count()],[unchanged,[],0,0]);
 await verifyHistory('same card');
 await choose('A',3,1);check('Fresh empty pair',await inputs(),['','']);
 await start(true);check('Empty prediction no run',await l('.r2b-run').count(),0);
 await forecast(13,8);await save();await start(false);check('Out of range no run',[await inputs(),await l('.r2b-run').count()],[['13','8'],0]);
 await forecast(4,8);await start(false);check('Unsaved no run',await l('.r2b-run').count(),0);
 await verifyHistory('while next editable');await save();await run(false,5,8,'second saved mismatch A');await checkResult('A3',5,8);await locked('second seen',4,8);
 await retry(2,'A · Place 3','+2 spaces → +1 space',4,8,5,8);
 await choose('B',2,0);check('Fresh empty pair after second',await inputs(),['','']);
 await forecast(5,6);await save();await run(false,5,6,'third correct');await checkResult('B2',5,6);await locked('third seen',5,6);
 check('Correct feedback', (await p.locator('#feedback-code-build').innerText()).includes('Your prediction matches this run.'),true);
 check('No retry after match',await l('[data-code-retry]').count(),0);await verifyHistory('after success');
 check('Page/key errors',[report.errors,report.requests],[[],[]]);
 await p.setViewportSize({width:1280,height:4000});await p.evaluate(()=>scrollTo(0,0));
 await p.locator('[data-way=code-build]').screenshot({path:join(out,'three-attempts.png')});report.screenshots.push('three-attempts.png');
 report.verdict='PASS';report.next='Atlas, external Claude review of combined lab. No release approval.';
} catch(e) {report.verdict=e.code==='ERR_ASSERTION'?'FAIL':'BLOCKED';report.failure={case:currentCase,stack:e.stack};if(p&&!p.isClosed())report.lastView=await p.locator('[data-way=code-build]').innerText({timeout:500}).catch(()=>null)}
finally {
 await browser.close();report.after=git('status','--porcelain','-uno');report.finishedAt=new Date().toISOString();
 report.durationMs=Date.parse(report.finishedAt)-Date.parse(report.startedAt);report.exitStatus=process.exitCode=report.verdict==='PASS'?0:1;
 console.log({verdict:report.verdict,tests:report.cases.length,failure:report.failure,view:report.lastView});await fs.writeFile(join(out,'qa.json'),JSON.stringify(report,null,2)+'\n');
}
