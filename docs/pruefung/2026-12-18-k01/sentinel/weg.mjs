/** K01 R01 · F-019 + F-020 F01, Z01/Z02. Local synthetic browser regression only. See QA-Bericht.md. */
import assert from 'node:assert/strict';
import {createHash,randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
const sha=x=>createHash('sha256').update(x).digest('hex');
const now=()=>new Date().toISOString();
const [path,fixturePath,phase,out,pin,hash]=process.argv.slice(2);
const cwd=resolve(path),worker=resolve(fixturePath);
const pins={
  vor:['282e0082fd0ab9bcaf782610d32a7aa04af31bcb','fb081b205599162858c15acf9af311bbd153369b28156c5302588640398a6ca8'],
  worker:['4421d18c80e2c9c9aa6d558b1cf4a50b2b16ec6f','99fea206ff7da1ef81a5f854a5ab646144d0bbeea87edc30bcf65f5a7f81b94a'],
  nach:[pin,hash]
};
assert.ok(pins[phase]?.[0]?.length===40&&pins[phase]?.[1]?.length===64&&out);
const inputs=fs.readFileSync(join(worker,'tests/fixtures/ueh-r02.json'));
assert.equal(sha(inputs),'ea8cf932e476ca704bd78be6b9cd9125f737c13ff0e8e688092ed02ab6a48f52');
const bank=JSON.parse(inputs),entry=id=>bank.find(x=>x.id===id);
function integrity(cwd,key){
  const git=(...args)=>execFileSync('git',['--no-optional-locks',...args],{cwd,encoding:'utf8'}).trim();
  const actual=[git('rev-parse','HEAD'),sha(fs.readFileSync(join(cwd,'index.html')))];
  const status=git('status','--porcelain=v1');
  assert.deepEqual(actual,pins[key]);assert.equal(status,'');
  return {sha:actual[0],index:actual[1],status:'clean'};
}
const state=()=>({target:integrity(cwd,phase),input:integrity(worker,"worker")});
const initial=state(),started=Date.now();
const file=fs.openSync(out,'wx',0o600);
const write=v=>fs.writeSync(file,JSON.stringify(v)+'\n');
const appImports=(cwd,file)=>import(pathToFileURL(join(cwd,file)));
const stamp='2026-12-16T12:00:00Z',day='2026-12-10',taskDay='2026-12-15';
const child='qa-gamma',parent='qa-family';
const random=()=>randomBytes(16).toString('hex');
const scenarios=[
  ['08.1','q','89','90','08.1','wrong+solution',1],
  ['08.1','q',null,'90',null,'before',1],
  ['08.1','q','87','90','08.1','wrong',1],
  ['08.1','q','90','90',null,'correct',1],
  ['02.1','q','6:50 PM','6:50 AM',null,'time missing',2],
  ['02.1','q2','6:30 AM','6:30 PM','02.1','dinner',3],
  ['22.4','q','305 cm','305 stickers',null,'unit missing',1],
  ['16.1','q','425 + 530','375 + 530','16.1','unit given',2],
  ['16.2','q','450 + 450','650 + 350','16.1','another',1],
  ['16.2','q2','400 + 200 + 200','350 + 150 + 100','16.1','another-600',2]
];
const script=sha(fs.readFileSync(fileURLToPath(import.meta.url)));
write({at:now(),start:initial,script,fixtureHash:sha(JSON.stringify(scenarios)),node:process.version,platform:process.platform,clock:stamp,synthetic:true,build:'live, local test account server'});
let step='setup';
async function run(){
  const {browserStarten,elternMenueAktion}=await appImports(cwd,'tests/app-hilfen.mjs');
  const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await appImports(cwd,'tests/konten-hilfen.mjs');
  const {appLesen}=await appImports(cwd,'werkzeug/module.mjs');
  const version=createRequire(join(cwd,'package.json'))('playwright/package.json').version;
  const c=random(),p=random(),pw=random();
  const users=await Promise.all([konto(child,'student',c),konto(parent,'parent',p,{kinder:[child]})]);
  const server=await kontenServer({users},{bauart:'live'});
  let browser,ctx;
  try{
    browser=await browserStarten();
    const config={viewport:{width:820,height:1100},locale:'en-US',timezoneId:'UTC'};
    write({at:now(),phase,config,pwVersion:version,browser:browser.version(),bundle:sha(appLesen(null,{bauart:'live'}))});
    const {ctx:context,page,fehler}=await oeffnen(browser,server,config);
    ctx=context;page.setDefaultTimeout(5000);await page.clock.setFixedTime(new Date(stamp));
    const key='bq2_'+server.konten.users.find(x=>x.user===child).id+'__',el=s=>page.locator(s);
    const read=()=>page.evaluate(k=>['ev','attempts','due'].map(name=>JSON.parse(localStorage.getItem(k+name)||'null')),key);
    await anmelden(page,'student',child,c);await passwortSetzen(page,random());await el('#home:not([hidden])').waitFor();
    await page.evaluate(key=>localStorage.setItem(key+'name',JSON.stringify('Gamma')),key);
    const untouched=await read();assert.equal(untouched[1]?.length||0,0);assert.equal(untouched[2]?.length||0,0);
    for(const [i,[id,field,choice,correct,variant,mode,n]] of scenarios.entries()){
      step=mode+' child';
      const q=entry(id)[field],world=q.world;
      assert.equal(q.options[q.answer],correct);
      if(choice)assert.ok(q.options.includes(choice));
      const prev=(await read())[1]?.length||0;
      // Prepare only the incoming task. The UI writes due, attempts and ev.
      await page.evaluate(({key,q})=>localStorage.setItem(key+'bridgeNext',JSON.stringify([q])),{key,q});
      await el('#subjects button.subject').filter({hasText:'Maths'}).first().click();
      await el('#subjectBody [data-item="'+world+'"]').click();await el('#play:not([hidden])').waitFor();
      assert.equal(await el('#qPrompt').innerText(),q.prompt.replaceAll(/<\/?b>/g,''));
      assert.deepEqual(await el('#qAnswers .opt').allInnerTexts(),q.options);
      if(choice)await el('#qAnswers .opt').nth(q.options.indexOf(choice)).click();
      else await el('#helpBtn').click();
      if(mode==='wrong+solution'||mode==='before'){
        await el('#answerBtn').click();
        assert.ok((await el('#feedback .worked').innerText()).includes(correct));
      }
      const [ev,attempts,due]=await read(),recent=attempts.slice(prev);
      assert.equal(due.filter(x=>x.q.world===world).length,n);
      assert.equal(recent.length,mode==='before'||mode==='wrong+solution'?2:1);
      const currentDue=due.find(x=>x.id===recent[0].qid);
      assert.ok(currentDue);assert.equal(currentDue.q.options[currentDue.q.answer],correct);
      if(mode!=='correct')assert.equal(currentDue.at,'2026-12-17');
      if(choice){
        assert.equal(recent[0].response,choice);assert.equal(recent[0].ok,choice===correct);assert.equal(recent[0].attempt,1);
      }else{
        assert.equal(recent[0].hintShown,true);assert.equal(recent[1].beforeTry,true);
        assert.equal(recent[1].attempt,0);assert.equal(recent[1].response,undefined);
      }
      if(recent.length===2){
        assert.equal(recent[1].solutionShown,true);assert.equal(recent[1].qid,recent[0].qid);
        assert.equal(recent[1].attempt,choice?1:0);
      }
      assert.equal(ev[world].at(-1)[2],+(choice===correct));
      const protectedHash=sha(JSON.stringify([ev,attempts,due]));
      await el('#quitBtn').click();await el('#subjectBack').click();await el('#adultBtn').click();
      step=mode+' parent';
      await anmelden(page,'adult',parent,i?pw:p);if(!i)await passwortSetzen(page,pw);await el('#pMenu').waitFor();
      for(const lang of ['en','de']){
        step=mode+' '+lang;
        const de=lang==='de';
        await elternMenueAktion(page,'[data-plang="'+lang+'"]');
        await page.evaluate(k=>{location.hash='#eltern/fach/maths/'+k;},world);
        const card=el('#parent-quest-'+world+'[open]'),details=card.locator('[data-part=data]'),help=card.locator('.phelpq');
        await details.waitFor();
        for(const target of [details,help])if(!await target.evaluate(e=>e.open))await target.locator('summary').first().press('Enter');
        assert.ok(await details.evaluate(e=>e.open));assert.ok(await help.evaluate(e=>e.open));
        const line=de?'Wiederholungen · '+n+' Wiederholung'+(n===1?'':'en')+' offen':'Reviews · '+n+' review'+(n===1?'':'s')+' open';
        assert.ok(await details.getByText(line,{exact:true}).isVisible());
        if(phase!=='worker'){
          assert.equal(await details.locator('.pstuck,[data-ueh-example]').count(),0);
          assert.doesNotMatch(await details.textContent(),/Beispiel zur Wiederholung|Example for review|Which number|Erste Antwort:|First answer:/);
          if(i<=1){
            assert.equal(await details.locator('[data-practice-count=solution] td').innerText(),(i+1)+'×');
            assert.equal(await details.locator('[data-practice-count=answered] td').textContent(),de?'1 an 1 Tag':'1 on 1 day');
          }
        }
        const items=help.locator('[data-ueh-example]');
        const expected=phase==='vor'||!variant?0:mode==='another-600'?2:1;
        assert.equal(await items.count(),expected);
        if(phase!=='vor'){
          assert.ok(await help.locator('[data-ueh-status]').isVisible());
          assert.equal(await help.locator('[data-ueh-status]').innerText(),de?'In Entwicklung':'In development');
        }
        const pairs=[];
        for(const item of await items.all()){
          assert.ok(await item.isVisible());
          const first=await item.locator('[data-ueh-first] span').innerText(),right=await item.locator('[data-ueh-answer] span').innerText();
          pairs.push([first,right]);
        }
        if(expected){
          assert.deepEqual(pairs.at(-1),[choice,correct]);
          if(expected===2)assert.deepEqual(pairs[0],['450 + 450','650 + 350']);
          const last=items.last(),task=await last.locator('[data-ueh-task]').innerText();
          assert.equal(await last.locator('[data-ueh-text]').innerText(),entry(variant)[lang]);
          assert.equal(await last.locator('[data-ueh-task] + p').innerText(),q.options.join(' · '));
          if(id==='16.2'){
            assert.match(task,de?/andere/i:/another/i);assert.match(task,/km/);
            const goal=field==='q'?1000:600;
            const sum=x=>x.split(' + ').reduce((acc,v)=>acc+Number(v),0);
            assert.equal(sum(correct),goal);
            assert.equal(q.options.filter(x=>sum(x)===goal&&!task.includes(x)).length,1);
            assert.ok(!task.includes(correct));
          }
        }else{
          assert.ok(await help.locator('.phpart.home').isVisible());
          assert.equal(await help.locator('[data-ueh-first],[data-ueh-answer],[data-ueh-task]').count(),0);
          if(mode==='before'||mode==='correct')assert.doesNotMatch(await help.innerText(),/\b(87|89|90)\b/);
          if(mode==='unit missing')assert.doesNotMatch(await help.innerText(),/305/);
          if(mode==='time missing')assert.doesNotMatch(await help.innerText(),/6:50/);
        }
        assert.equal(sha(JSON.stringify(await read())),protectedHash);
        assert.deepEqual(fehler,[]);
        write({phase,key:mode+'/'+lang,world,id,choice,correct,n,events:recent.map(r=>r.response|| (r.solutionShown?'solution':'hint')),
          line,pairs,legacy:await details.locator('.pstuck li').count(),protectedHash,help:sha(await help.innerText()),detail:sha(await details.innerHTML()),status:'passed'});
      }
      await elternMenueAktion(page,'#parentClose');await el('#home:not([hidden])').waitFor();
    }
    assert.deepEqual(fehler,[]);
  }finally{await ctx?.close();await browser?.close();server.close();}
}
try{
  await run();
  assert.deepEqual(state(),initial);write({at:now(),elapsedMs:Date.now()-started,end:state(),exit:0});
}catch(e){
  console.error(step,e);write({at:now(),step,elapsedMs:Date.now()-started,error:e.message.slice(0,600),end:state(),exit:1});process.exitCode=1;
}finally{fs.closeSync(file);}
