// From repo root, set SENTINEL_OUT to a fresh temporary directory to keep the original evidence.
import {chromium} from '/workspace/work/node_modules/playwright/index.mjs';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:12e6});
const out=process.env.SENTINEL_OUT||fileURLToPath(new URL('.',import.meta.url));
await fs.mkdir(out,{recursive:true});
const target='1fdc718b465c2b388ef35a2113f6321cbabd79c7',file='docs/prototypen/lernlabor2.html';
const html=git('show',target+':'+file);
const r={envelope:'[BQ-LL-G3:G-1:QA:QA_REPORT:V1]',agent:'Sentinel / native Codex',spec:'V2, R2 V1, Peter G-1 after #487',target,file,sha256:createHash('sha256').update(html).digest('hex'),startedAt:new Date().toISOString(),command:'node /tmp/ll2-g1-sentinel/g1.mjs from repository root',environment:{node:process.version,playwright:JSON.parse(await fs.readFile('/workspace/work/node_modules/playwright/package.json','utf8')).version,viewport:{width:1280,height:900},hasTouch:false,offline:true},before:git('status','--porcelain','-uno'),trackedHead:git('rev-parse','HEAD').trim(),cases:[],errors:[],requests:[],limits:'DE only, G3-DATA-VENN, example 2, two-way table. Mouse, offline. No real data, child, iPad, Touch, Claude or live BQ. No other tasks.',synthetic:'4 even only, 6 both, 7 neither, 12 both. Thus 2 cards in the intersection. Wrong input 1, right input 2. Empty explanation or three spaces.'};
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
r.environment.browser=browser.version();
const context=await browser.newContext({viewport:r.environment.viewport,hasTouch:false,offline:true}),p=await context.newPage();p.setDefaultTimeout(4500);
p.on('pageerror',e=>r.errors.push(e.message));p.on('console',e=>{if(e.type()==='error')r.errors.push(e.text())});p.on('request',req=>r.requests.push(req.url().split('?')[0]));
const table=p.locator('[data-way=two-way-table]'),answer=table.locator('[data-input=answer]'),note=table.locator('[data-input=note]'),feedback=p.locator('#feedback-two-way-table');
const check=(id,observed,expected)=>{const a={id,observed,expected,status:'failed'};r.cases.push(a);assert.deepEqual(observed,expected,id);a.status='passed'};
const back=async()=>{await p.click('#route-switch-venn');assert(await p.locator('[data-way=venn]').isVisible());await p.click('#route-switch-two-way-table')};
const verify=async(id,a,n,expected)=>{check(id,[await answer.inputValue(),await note.inputValue(),await feedback.isVisible(),await feedback.innerText()],[a,n,true,expected])};
const submit=()=>table.locator('[data-action=check]').click();
const wrong='Zähle die Karten in der Mitte noch einmal.',missing='Schreibe noch einen Satz zu einer Karte.';
try{
 assert.equal(r.sha256,'96871ae33dbb960e0a317d0097374aea938066d340e4d69b621d9b4ee75939e8');
 await p.setContent(html);await p.click('[data-language=de]');await p.evaluate(()=>LERNLABOR2.select('G3-DATA-VENN'));await p.selectOption('#example-choice','1');await p.click('#route-switch-two-way-table');
 r.prompt=await p.locator('#task-prompt').innerText();assert(r.prompt.includes('4, 6, 7, 12'));
 const bank=table.locator('.dlc-bank button');
 for (const [i,cell] of [2,3,0,3].entries()){await bank.nth(i).click();await table.locator(`.dlc-sort-table [data-model*='"region":${cell}']`).click()}
 r.placed=await table.locator('.dlc-sort-table .dlc-region p').allInnerTexts();
 await answer.fill('1');await submit();await verify('Wrong count before empty explanation','1','',wrong);
 await back();await verify('Wrong count preserved across route switch','1','',wrong);
 await answer.fill('2');await note.fill('   ');await submit();await verify('Whitespace counts as missing','2','   ',missing);
 await back();await verify('Missing explanation preserved across route switch','2','   ',missing);
 await submit();await verify('Repeated check after returning','2','   ',missing);
 await p.setViewportSize({width:1280,height:2500});await p.evaluate(()=>scrollTo(0,0));await table.screenshot({path:join(out,'whitespace.png')});
 check('No errors or requests',[r.errors,r.requests],[[],[]]);r.verdict='PASS';r.next='Atlas to assess the scoped G-1 evidence. No release approval.';
}catch(e){r.verdict=e.code==='ERR_ASSERTION'?'FAIL':'BLOCKED';r.stack=e.stack;r.visible=await table.innerText({timeout:500}).catch(()=>null)}
finally{await browser.close();r.after=git('status','--porcelain','-uno');r.finishedAt=new Date().toISOString();r.durationMs=Date.parse(r.finishedAt)-Date.parse(r.startedAt);r.exitStatus=process.exitCode=r.verdict==='PASS'?0:1;console.log(r);await fs.writeFile(join(out,'g1.json'),JSON.stringify(r,null,2)+'\n')}
