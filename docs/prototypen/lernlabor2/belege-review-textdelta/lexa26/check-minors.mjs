import {execFileSync} from 'node:child_process';import {createHash} from 'node:crypto';import {writeFileSync} from 'node:fs';
import {chromium} from '/workspace/work/big-quest-ev13/node_modules/playwright/index.mjs';
const repo='/workspace/work/bq-ui-mock-20261128',before='61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9',ref='411533255ea4ae2c1c93da5d4ff53181321e0c7c',out='/tmp/lexa-ll2-minor26-411533',base='docs/prototypen/lernlabor2/';
const read=(p,r=ref)=>execFileSync('git',['-C',repo,'show',r+':'+p],{maxBuffer:6000000});const sha=b=>createHash('sha256').update(b).digest('hex');
const html=read('docs/prototypen/lernlabor2.html');if(html.length!==3393919||sha(html)!=='b222fbdc25b010699a5f6341a785fa62f4c38c470fc32214396863eccf983d28')throw Error('Freeze mismatch');
const files=['renderer-daten-logik.mjs','arten-numerik-geld.mjs','texte-numerik-geld.mjs'];const diff=execFileSync('git',['-C',repo,'diff','--unified=4',before,ref,'--',...files.map(f=>base+f)],{encoding:'utf8'});writeFileSync(out+'/three-file-delta.txt',diff);
const result={task:'BQ-LL-G3-MOCK-20261216-26',ref,before,html:{bytes:html.length,sha256:sha(html)},started:new Date().toISOString(),files:files.map(file=>({file,beforeSha256:sha(read(base+file,before)),afterSha256:sha(read(base+file))})),cases:[],requests:[],pageErrors:[],actions:[]};
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
for(const typeId of ['G3-CODE-CONCURRENT','G3-PAT-FUNCTION']){
 for(const variant of typeId==='G3-CODE-CONCURRENT'?[0,1]:[0])for(const language of ['de','en']){
  const label=(typeId==='G3-CODE-CONCURRENT'?'F01':'F02')+'-v'+variant+'-'+language;
  const context=await browser.newContext({viewport:{width:1180,height:900},offline:true,serviceWorkers:'block'}),page=await context.newPage();page.setDefaultTimeout(6000);
  page.on('pageerror',e=>result.pageErrors.push({label,error:String(e)}));await page.route('**/*',r=>{result.requests.push({label,url:r.request().url()});return r.abort();});
  await page.setContent(html.toString(),{waitUntil:'load'});await page.locator('#task-card').waitFor();await page.evaluate(id=>window.LERNLABOR2.select(id),typeId);
  if(variant)await page.locator('#example-choice').selectOption(String(variant));if(language==='en')await page.locator('[data-action="language"][data-language="en"]').click();
  const task=await page.evaluate(()=>{const r=window.LERNLABOR2.current();return {taskId:r.task.id,typeId:r.task.typeId,variant:r.task.variant,rates:r.task.seed.rates??null,beats:r.task.seed.beats??null,prompt:document.querySelector('#task-prompt').innerText,language:document.documentElement.lang,taskText:document.querySelector('#task-card').innerText};});
  if(task.typeId!==typeId||task.variant!==variant||task.language!==language)throw Error('Selection mismatch '+label);
  if(typeId==='G3-PAT-FUNCTION')await page.locator('#route-switch-paper').click();await page.locator('#open-paper').click();
  const paper=await page.locator('#paper-panel').innerText();const exported=await page.evaluate(()=>{const r=window.LERNLABOR2.current(),all=window.LERNLABOR2.evidence();const key=Object.keys(all.records).find(k=>all.records[k].task.id===r.task.id);const e=all.records[key];return {format:all.format,taskId:e.task.id,typeId:e.task.typeId,variant:e.task.variant,prompt:e.task.prompt,paperInstruction:e.paper.instruction,paperDone:e.paper.done,adultBoundary:document.querySelector('#paper-panel > .bq-muted')?.innerText};});
  const expectations=typeId==='G3-CODE-CONCURRENT'?(language==='de'?[variant?'A geht je Takt 2 Felder, B geht 3 Felder.':'A geht je Takt 1 Feld, B geht 2 Felder.','gleichzeitig bei 0',variant?'2 gemeinsamen Takten':'3 gemeinsamen Takten']:[variant?'A moves 2 cells per beat and B moves 3 cells.':'A moves 1 cell per beat and B moves 2 cells.','together at 0',variant?'2 shared beats':'3 shared beats']):[language==='de'?'Eingabe-Ausgabe-Tabelle':'input–output table'];
  const c={label,...task,paper,exported,expectations,checks:{exportPromptMatches:exported.prompt===task.prompt,visiblePaperContainsPrompt:paper.includes(task.prompt),correctParameters:expectations.every(s=>typeId==='G3-CODE-CONCURRENT'?task.prompt.includes(s):paper.includes(s)),noBracketPlural:!/(Feld\(er\)|cell\(s\))/.test(task.prompt+'\n'+paper+'\n'+exported.prompt),noDoubleSpaces:!/[ \t]{2,}/.test(task.prompt),paperTaskMatches:exported.taskId===task.taskId&&exported.variant===variant}};
  const image=label+'-paper.png';await page.screenshot({path:out+'/'+image});c.image=image;writeFileSync(out+'/'+label+'.json',JSON.stringify(c,null,2)+'\n');result.cases.push(c);console.log(JSON.stringify({label,prompt:task.prompt,checks:c.checks,paperFirst:paper.slice(0,320),exportPrompt:exported.prompt}));await context.close();
 }
}
result.ended=new Date().toISOString();result.allChecksPass=result.cases.every(c=>Object.values(c.checks).every(Boolean));
}finally{await browser.close();result.browserClosed=true;writeFileSync(out+'/minor26-observations.json',JSON.stringify(result,null,2)+'\n');}
console.log(JSON.stringify({cases:result.cases.length,allChecksPass:result.allChecksPass,requests:result.requests.length,pageErrors:result.pageErrors.length,ended:result.ended,browserClosed:result.browserClosed}));
