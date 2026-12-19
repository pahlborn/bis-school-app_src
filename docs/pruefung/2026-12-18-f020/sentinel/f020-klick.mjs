/** Synthetic upstream probe at 820px. Only the initial child task is seeded. */
import assert from 'node:assert/strict';
import {createHash,randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
const sha=x=>createHash('sha256').update(x).digest('hex');
const now=()=>new Date().toISOString();
const [before,after,out]=process.argv.slice(2).map(p=>resolve(p));
assert(before&&after&&out);
const pins=[
  [before,'a124646f0365ec9583cce97c939cec94d606fab6','482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7'],
  [after,'6df312dbe9647e3386e82bf0e23d77c9850cd862','fb081b205599162858c15acf9af311bbd153369b28156c5302588640398a6ca8']
];
function verify(){
  for(const [cwd,commit,index] of pins){
    const git=(...args)=>execFileSync('git',['--no-optional-locks',...args],{cwd,encoding:'utf8'}).trim();
    assert.equal(git('rev-parse','HEAD'),commit);assert.equal(git('status','--porcelain=v1'),'');
    assert.equal(sha(fs.readFileSync(join(cwd,'index.html'))),index);
  }
  return 'clean, pins match';
}
const file=fs.openSync(out,'wx',0o600),start=Date.now();
const write=v=>fs.writeSync(file,JSON.stringify(v)+'\n');
const appImports=(cwd,file)=>import(pathToFileURL(join(cwd,file)));
const stamp='2026-12-16T12:00:00Z',child='qa-gamma',parent='qa-family';
const q={world:'numbers',kind:'mc',prompt:'Which number is <b>odd</b>?',options:['7,312','7,309'],answer:1,level:2,
  label:'Synthetic parity',hint:'Check the last digit.',explain:'The last digit is 9.'};
const report=[];
async function run([cwd,commit,index],pre){
  const {browserStarten,elternMenueAktion}=await appImports(cwd,'tests/app-hilfen.mjs');
  const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await appImports(cwd,'tests/konten-hilfen.mjs');
  const {appLesen}=await appImports(cwd,'werkzeug/module.mjs');
  const version=createRequire(join(cwd,'package.json'))('playwright/package.json').version;
  const random=()=>randomBytes(16).toString('hex'),c=random(),p=random();
  const users=await Promise.all([konto(child,'student',c),konto(parent,'parent',p,{kinder:[child]})]);
  const server=await kontenServer({users},{bauart:'live'});
  let browser,ctx;
  try{
    browser=await browserStarten();
    const config={viewport:{width:820,height:1100},locale:'en-US',timezoneId:'UTC'};
    write({at:now(),commit,index,config,pwVersion:version,browser:browser.version(),bundle:sha(appLesen(null,{bauart:'live'}))});
    const {ctx:context,page,fehler}=await oeffnen(browser,server,config);
    ctx=context;page.setDefaultTimeout(5000);await page.clock.setFixedTime(new Date(stamp));
    const key='bq2_'+server.konten.users.find(x=>x.user===child).id+'__',el=s=>page.locator(s);
    const read=()=>page.evaluate(k=>['ev','attempts','due'].map(name=>JSON.parse(localStorage.getItem(k+name)||'null')),key);
    await anmelden(page,'student',child,c);await passwortSetzen(page,random());await el('#home:not([hidden])').waitFor();
    await page.evaluate(({key,q})=>{
      localStorage.setItem(key+'name',JSON.stringify('Gamma'));
      localStorage.setItem(key+'bridgeNext',JSON.stringify([q]));
    },{key,q});
    const untouched=await read();assert.equal(untouched[1]?.length||0,0);assert.equal(untouched[2]?.length||0,0);
    await el('#subjects button.subject').filter({hasText:'Maths'}).first().click();
    await el('#subjectBody [data-item=numbers]').click();await el('#play:not([hidden])').waitFor();
    assert.equal(await el('#qPrompt').innerText(),'Which number is odd?');
    assert.deepEqual(await el('#qAnswers .opt').allInnerTexts(),q.options);
    await el('#qAnswers .opt').filter({hasText:'7,312'}).click();
    const [ev,attempts,due]=await read();
    // The two-option wrong click also automatically shows and records the solution.
    assert.equal(attempts.length,2);assert.equal(due.length,1);
    assert.equal(attempts[1].solutionShown,true);assert.equal(attempts[1].qid,attempts[0].qid);
    assert.equal(attempts[1].response,undefined);assert.equal(attempts[1].attempt,1);
    assert.ok((await el('#feedback .worked').innerText()).includes('7,309'));
    assert.equal(attempts[0].response,'7,312');assert.equal(attempts[0].ok,false);assert.equal(attempts[0].attempt,1);
    assert.equal(due[0].id,attempts[0].qid);assert.equal(due[0].at,'2026-12-17');assert.equal(due[0].q.options[due[0].q.answer],'7,309');
    assert.equal(ev.numbers.length,1);assert.equal(ev.numbers[0][2],0);
    const protectedHash=sha(JSON.stringify([ev,attempts,due]));
    await el('#quitBtn').click();await el('#subjectBack').click();await el('#adultBtn').click();
    await anmelden(page,'adult',parent,p);await passwortSetzen(page,random());await el('#pMenu').waitFor();
    const results=[];
    for(const lang of ['en','de']){
      const de=lang==='de';
      await elternMenueAktion(page,'[data-plang="'+lang+'"]');
      await page.evaluate(()=>{location.hash='#eltern/fach/maths/numbers';});
      const details=el('#parent-quest-numbers[open] [data-part=data]');await details.waitFor();
      if(!await details.evaluate(e=>e.open))await details.locator('summary').first().click();
      const text=await details.innerText(),line=de?'Wiederholungen · 1 Wiederholung offen':'Reviews · 1 review open';
      assert.ok(text.includes(line));assert.ok(await details.getByText(line,{exact:true}).isVisible());
      if(pre)assert.match(text,de?/ungerade Zahl.*7\.312.*7\.309/:/odd number.*7,312.*7,309/);
      else assert.doesNotMatch(await details.textContent(),/ungerade Zahl|odd number|7[.,]3(09|12)|Example for review|Beispiel zur Wiederholung/);
      assert.equal(await details.locator('.pstuck li').count(),+pre);
      const counts=await details.locator('[data-practice-count] td').allTextContents();
      assert.equal(await details.locator('[data-practice-count=solution] td').innerText(),'1×');
      assert.equal(await details.locator('[data-practice-count=answered] td').textContent(),de?'1 an 1 Tag':'1 on 1 day');
      results.push({lang,line,counts});
    }
    assert.equal(sha(JSON.stringify(await read())),protectedHash);
    assert.deepEqual(fehler,[]);
    const observation={protectedHash,results};
    if(!pre)assert.deepEqual(observation,report[0]);
    report.push(observation);write({at:now(),commit,...observation,child:{selected:attempts[0].response,correct:'7,309',ok:attempts[0].ok,due:due[0].at},example:!!pre,stored:'unchanged',status:'passed'});
  }finally{await ctx?.close();await browser?.close();server.close();}
}
try{
  write({at:now(),start:verify(),node:process.version,script:sha(fs.readFileSync(fileURLToPath(import.meta.url))),clock:stamp,synthetic:true,build:'live, local test account server'});
  for(const [i,pin] of pins.entries())await run(pin,i===0);
  write({at:now(),elapsedMs:Date.now()-start,end:verify(),exit:0});
}catch(e){
  console.error(e);write({at:now(),elapsedMs:Date.now()-start,error:e.message.slice(0,600),end:verify(),exit:1});process.exitCode=1;
}finally{fs.closeSync(file);}
