// Bounded countercheck for the six diagnostics observed in R2B acceptance run2.
// It preserves the source fixtures; it does not repair or suppress their SVG.
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {chromium} from '/workspace/work/node_modules/playwright/index.mjs';
const root=new URL('../../../',import.meta.url),file='docs/prototypen/lernlabor2.html';
const base='be4a9cb7640a7f1e4fab470b281cbdb7ad94c0b3',current=await fs.readFile(new URL('../lernlabor2.html',import.meta.url),'utf8');
const before=execFileSync('git',['show',base+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6}),sha=s=>createHash('sha256').update(s).digest('hex');
const result={startedAt:new Date().toISOString(),kind:'Bounded diagnostic countercheck, not acceptance',base,currentHtmlSha256:sha(current),baseHtmlSha256:sha(before),cases:[]};
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 for(const [stand,html]of [['base',before],['R2B',current]]){
  const context=await browser.newContext({hasTouch:false,offline:true,viewport:{width:1280,height:900}}),page=await context.newPage(),errors=[];page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('pageerror',e=>errors.push(e.message));await page.setContent(html);await page.waitForFunction(()=>window.LERNLABOR2);assert.deepEqual(errors,[]);
  for(const variant of [0,1,2]){const n=errors.length,observed=await page.evaluate(v=>{const t=LERNLABOR2.model.generate('BQ:elapsed:foundation:neuland',v),el=document.createElement('div');el.innerHTML=registry.makeRenderer('de').given(t);return {id:t.typeId,variant:v,visual:t.seed.question.visual};},variant);result.cases.push({stand,...observed,errors:errors.slice(n)});}
  await context.close();
 }
 for(const variant of [0,1,2]){const a=result.cases.find(x=>x.stand==='base'&&x.variant===variant),b=result.cases.find(x=>x.stand==='R2B'&&x.variant===variant);assert.equal(a.visual,b.visual);assert.equal(a.errors.length,2);assert.deepEqual(b.errors,a.errors);assert(a.errors.every(e=>/svg.*attribute (width|height).*undefined/.test(e)));}
 result.status='CONFIRMED_PREEXISTING: same source SVG and two diagnostics per fixture in base and R2B';
}catch(e){result.status='FAIL';result.error=e.stack;process.exitCode=1;}finally{result.finishedAt=new Date().toISOString();await browser.close();await fs.mkdir(new URL('./belege-r2-teil-b/',import.meta.url),{recursive:true});await fs.writeFile(new URL('./belege-r2-teil-b/bq-bestandsdiagnose.json',import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({status:result.status,cases:result.cases.length,error:result.error},null,2));}
