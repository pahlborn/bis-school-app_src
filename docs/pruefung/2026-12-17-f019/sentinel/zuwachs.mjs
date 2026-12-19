// [BQ:477:F019:QA:01] Nur synthetische Daten. Aufgabe aus tests/showme.test.mjs, keine Änderung der App.
import {resolve} from 'node:path';
import {writeFileSync,readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const [base='..',out='neu']=process.argv.slice(2);
const digest=b=>createHash('sha256').update(b).digest('hex');
const now=()=>new Date().toISOString();
const run={start:now(),node:process.version,script:digest(readFileSync(new URL(import.meta.url))),cases:[]};
const browser=await (await import(resolve(base,'vor/tests/app-hilfen.mjs'))).browserStarten();
run.chromium=browser.version();
const question={ kind: 'mc', world: 'round', label: 'Rounding Road', level: 2, prompt: 'Round 470 to the nearest hundred.', options: ['400', '500', '470', '600'], answer: 1, explain: '470 is 70 from 400 and 30 from 500.', coach: { family: 'round', n: 470, step: 100 } };
const good=n=>Array.from({length:n},()=>['2026-11-29',2,1,true]);
try{
 for(const [id,commit] of [['vor','da1e834205db4a29328c2df27512e5c9053d151f'],['final','f999dc247747cf19a751ff27fac7a0e8d792b085']]){
  const dir=resolve(base,id);
  const check=()=>{const git=(...args)=>execFileSync('git',['--no-optional-locks','-C',dir,...args],{encoding:'utf8'}).trim();assert.equal(git('rev-parse','HEAD'),commit);assert.equal(git('status','--porcelain'),'');};
  check();
  const helper=await import(resolve(dir,'tests/konten-hilfen.mjs'));
  const child='p_'+'0'.repeat(22)+'F019',adult='p_'+'0'.repeat(22)+'AD17',user='synthetic.qa',code='TREE-2345',prefix='bq2_'+child+'__';
  const accounts={version:2,users:[{id:child,user,kind:'child',start:(await helper.konto(user,'student',code)).start},{id:adult,user:'synthetic.adult',kind:'adult',start:(await helper.konto('synthetic.adult','parent','ABCD-8765')).start}],guardians:[{child,adult,since:'2026-11-01'}]};
  for(const build of ['live','test']){
   const server=await helper.kontenServer(accounts,{bauart:build});
   try{
    for(const lang of ['en','de']){
     const {page,ctx,fehler}=await helper.oeffnen(browser,server,{locale:lang==='de'?'de-DE':'en-US',timezoneId:'UTC',viewport:{width:768,height:1024},reducedMotion:'reduce'});
     try{
      page.setDefaultTimeout(5000);
      await page.clock.setFixedTime(new Date('2026-11-30T12:00:00Z'));
      const read=()=>page.evaluate(p=>JSON.parse(localStorage.getItem(p+'treeLedger')),prefix);
      const click=s=>page.locator(s).click();
      const home=async()=>{await page.locator('#home:not([hidden])').waitFor();if(await page.locator('#greetDlg[open]').count())await click('#greetSkip');};
      await page.evaluate(({prefix,data})=>{for(const[k,v] of Object.entries(data))Storage.prototype.setItem.call(localStorage,prefix+k,JSON.stringify(v));},{prefix,data:{kidLang:lang,bridgeNext:[question],ev:{numbers:good(6),round:good(5)}}});
      await helper.anmelden(page,'student',user,code);await helper.passwortSetzen(page,'Tree-Quest-Growth-2357');await home();
      const before=await read();assert.deepEqual(before.secure,['numbers']);assert.deepEqual(before.claims,[]);
      assert.equal(await page.locator('#tree [data-tree-mark=leaf]').count(),0);
      await page.locator('#subjects .subject').first().click();await click('[data-item=round]');
      const answer=page.locator('#qAnswers .opt').filter({hasText:'500'});
      assert.equal(await page.getByText(question.prompt,{exact:false}).isVisible(),true);await answer.click();
      await page.locator('#nextBtn:visible').waitFor();
      const after=await read();assert.deepEqual(after.secure,['numbers','round']);assert.deepEqual(after.secureSince,{round:'2026-11-30'});assert.deepEqual(after.claims,['leaf:maths:2']);
      await page.reload();await home();await click('#treeOpen');await click('[data-tree-subject=maths]');
      assert.deepEqual(await read(),after);assert.equal(await page.locator('#treeWhole [data-tree-mark=leaf]').count(),1);
      const detail=await page.locator('#treeDetail').innerText();assert.match(detail,/Time & Numbers, Rounding Road/);assert.match(await page.locator('#treeSurpriseOpen').innerText(),/1$/);
      assert.deepEqual(fehler,[]);const result={lang,build,before,after,detail};
      if(id==='final')assert.deepEqual(result,run.cases.find(x=>x.result.lang===lang&&x.result.build===build).result);
      run.cases.push({commit,time:now(),result});console.log(id,lang,build,'ok');
     }finally{await ctx.close();}
    }
   }finally{server.close();}
  }
  check();
 }
} catch(e){process.exitCode=1;console.error(e);}
finally{await browser.close();run.end=now();run.exit=process.exitCode||0;writeFileSync(resolve(out,'zuwachs.json'),JSON.stringify(run)+'\n');}
