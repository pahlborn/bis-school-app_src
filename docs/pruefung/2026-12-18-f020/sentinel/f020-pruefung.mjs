/** F-020 F01, Z01. Local synthetic browser regression only. See QA-Bericht.md. */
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
assert(before&&after&&out,'node f020-pruefung.mjs BEFORE AFTER NEW-FILE.jsonl');
const pins={
  vor:['a124646f0365ec9583cce97c939cec94d606fab6','482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7'],
  nach:['6df312dbe9647e3386e82bf0e23d77c9850cd862','fb081b205599162858c15acf9af311bbd153369b28156c5302588640398a6ca8']
};
function integrity(cwd,key){
  const git=(...args)=>execFileSync('git',['--no-optional-locks',...args],{cwd,encoding:'utf8'}).trim();
  const actual=[git('rev-parse','HEAD'),sha(fs.readFileSync(join(cwd,'index.html')))];
  const status=git('status','--porcelain=v1');
  assert.deepEqual(actual,pins[key]);assert.equal(status,'');
  return {sha:actual[0],index:actual[1],status:'clean'};
}
const state=()=>({vor:integrity(before,'vor'),nach:integrity(after,'nach')});
const initial=state(),started=Date.now();
const file=fs.openSync(out,'wx',0o600);
const write=v=>fs.writeSync(file,JSON.stringify(v)+'\n');
const appImports=(cwd,file)=>import(pathToFileURL(join(cwd,file)));
const stamp='2026-12-16T12:00:00Z',day='2026-12-10',taskDay='2026-12-15';
const A='qa-alpha',B='qa-beta',P='qa-parent',T='qa-teacher';
const names={[A]:'Alpha',[B]:'Beta'};
const subject='#eltern/fach/maths/numbers',topic='#parent-quest-numbers[open]';
const preview='[data-ppreview=numbers]',sheet='[data-psheetq=numbers]',cardLink='#pGlance [data-pquest=numbers]';
const cases=[ // alternating child, number of reviews, known distinct examples in old UI
  ['ZERO',A,0,0],['ONE',B,1,1],['TWO',A,2,2],['FOUR',B,4,2],
  ['NO_RESPONSE',A,1,0],['CHANGED_TASK',B,1,0],['NO_LOG',A,1,0],
  ['MIXED',B,2,1],['DUE_ONLY',A,1,0],['EMPTY',B,0,0],['RETURN',A,2,2]
];
function fixture([test,k,n]){
  const nums=k===A?['8,150','8,212','8,326','8,470']:['6,802','6,928','6,746','6,560'];
  const right=k===A?['8,149','8,211','8,325','8,469']:['6,801','6,927','6,745','6,559'];
  const due=nums.slice(0,n).map((first,i)=>{
    const prompt='Which number is <b>odd</b>?';
    const id=prompt+'||'+right[i]+'/'+first+'||'+right[i];
    return {id,q:{world:'numbers',kind:'mc',prompt:test==='CHANGED_TASK'?'Pick the odd number.':prompt,
      options:[first,right[i]],answer:1,dueId:id},box:0,at:'2026-12-16'};
  });
  const noScores=['EMPTY','DUE_ONLY'].includes(test);
  const count=noScores?0:12,good=noScores?0:k===A?10:8;
  const rows=Array.from({length:count},(_,i)=>[taskDay,2,+(i<good),i<good]);
  const attempts=rows.map(([,level,ok],i)=>{
    const item=due[i-good];
    const recorded=item&&test!=='NO_RESPONSE'&&!(test==='MIXED'&&i===good+1);
    return {day:taskDay,level,skill:'numbers',attempt:1,ok:!!ok,help:false,
      qid:item?.id||'synthetic-'+i,...(recorded?{response:item.q.options[0]}:{})};
  });
  if(count&&test!=='NO_LOG'){
    attempts.push({day:taskDay,level:2,skill:'numbers',attempt:0,ok:false,help:true,hintShown:true},
      {day:taskDay,level:2,skill:'numbers',attempt:1,ok:false,help:true,solutionShown:true});
  }
  // Another topic must not contribute, including in ZERO.
  due.push({id:'Synthetic unrelated||5/7||7',q:{world:'fractions',kind:'mc',prompt:'Synthetic unrelated',options:['5','7'],answer:1},box:0,at:'2026-12-16'});
  const data={name:names[k],attempts:test==='NO_LOG'?[]:attempts,ev:{numbers:rows},due,
    treeLedger:{version:1,secure:['numbers'],extending:k===B?['numbers']:[],
      secureSince:k===A?{numbers:'2026-11-26'}:{},extendingSince:{}}};
  return {data,count,good,nums,right};
}
const base=new Map(),fixtureHash=sha(JSON.stringify(cases.map(fixture)));
const script=sha(fs.readFileSync(fileURLToPath(import.meta.url)));
write({at:now(),start:initial,script,fixtureHash,node:process.version,platform:process.platform,clock:stamp,synthetic:true,build:'live, local test account server'});
let step='setup',rows=0;
async function run(cwd,phase,width,lang){
  const from=Date.now(),touch=width===390,de=lang==='de';
  const env=width+'-'+lang,config={viewport:{width,height:touch?844:980},isMobile:touch,hasTouch:touch,locale:de?'de-DE':'en-US',timezoneId:'UTC',colorScheme:touch?'dark':'light'};
  const {browserStarten,elternMenueAktion,elternKindWaehlen}=await appImports(cwd,'tests/app-hilfen.mjs');
  const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await appImports(cwd,'tests/konten-hilfen.mjs');
  const {appLesen}=await appImports(cwd,'werkzeug/module.mjs');
  const version=createRequire(join(cwd,'package.json'))('playwright/package.json').version;
  const random=()=>randomBytes(16).toString('hex');
  const pw=Object.fromEntries([A,B,P,T].map(k=>[k,random()]));
  const users=await Promise.all([konto(A,'student',pw[A]),konto(B,'student',pw[B]),konto(P,'parent',pw[P],{kinder:[A,B]}),konto(T,'teacher',pw[T])]);
  const school={asOf:day,tasks:[{day,area:'math',title:'Synthetic grade',std:{'M-N1':'C'},
    quests:['numbers'],focusNext:['numbers'],good:{de:'Synthetische Rückmeldung.',en:'Synthetic feedback.'}}]};
  const server=await kontenServer({users},{bauart:'live',schule:{version:1,kinder:{[A]:school,[B]:school}}});
  let browser,ctx;
  try{
    browser=await browserStarten();
    write({at:now(),phase,env,config,pwVersion:version,browser:browser.version(),bundle:sha(appLesen(null,{bauart:'live'}))});
    const {ctx:context,page,fehler}=await oeffnen(browser,server,config);
    ctx=context;page.setDefaultTimeout(5000);
    const el=sel=>page.locator(sel),id=k=>server.konten.users.find(x=>x.user===k).id;
    const grant=k=>({id:'s-'+k,by:id(P),grantee:id(T),scope:['learning'],from:'2026-12-08',until:'2026-12-18'});
    const prefix=k=>'bq2_'+id(k)+'__';
    const seed=async(k,data)=>page.evaluate(({key,data})=>{
      for(const [name,value] of Object.entries(data))localStorage.setItem(key+name,JSON.stringify(value));
    },{key:prefix(k),data});
    const stored=()=>page.evaluate(keys=>keys.map(key=>['due','ev','attempts','treeLedger'].map(x=>localStorage.getItem(key+x))),[prefix(A),prefix(B)]);
    const route=hash=>page.evaluate(hash=>{location.hash=hash},hash);
    const activeChild=()=>el('[data-selected-child]').getAttribute('data-selected-child');
    const activate=async(sel,key='Enter')=>{
      const button=el(sel).first();
      await button.evaluate(e=>{e.scrollIntoView({block:'center',behavior:'instant'});e.focus({preventScroll:true});});
      const y=await page.evaluate(()=>scrollY);
      if(touch)await button.tap();else await page.keyboard.press(key);
      return y;
    };
    const restored=async(sel,y)=>{
      await page.waitForFunction(s=>document.activeElement===document.querySelector(s),sel);
      const delta=Math.abs(await page.evaluate(()=>scrollY)-y);
      assert.ok(delta<=2,sel+' return offset '+delta);assert.equal(await activeChild(),A);
      return delta;
    };
    await page.clock.setFixedTime(new Date(stamp));
    const login=async(k)=>{
      const student=k===A||k===B;
      await anmelden(page,student?'student':'adult',k,pw[k]);await passwortSetzen(page,random());
      await el(student?'#home:not([hidden])':'#pMenu').waitFor();
    };
    for(const k of [B,A]){
      step=env+' '+phase+' login '+k;
      await login(k);await seed(k,{...fixture(cases[k===A?0:1]).data,grants:[grant(k)]});
      if(k===B)await el('#logoutBtn').click();
    }
    for(const role of ['parent','teacher']){
      const teacher=role==='teacher';
      step=env+' '+phase+' login '+role;
      await el('#adultBtn').click();await login(teacher?T:P);await elternMenueAktion(page,'[data-plang="'+lang+'"]',{touch});
      await route('#eltern?kind='+encodeURIComponent(id(A)));
      await el('[data-selected-child="'+A+'"]').waitFor();await el('#pWhere').waitFor();
      const card=el(topic),details=card.locator('[data-part=data]'),help=card.locator('.phelpq');
      for(const c of cases){
        const [test,k,n,oldCount]=c,key=[env,role,test].join('/');
        step=phase+' '+key;
        const {data,count,good,nums,right}=fixture(c);
        await seed(k,data);const snapshot=sha(JSON.stringify(await stored()));
        if(test!=='ZERO'){
          assert.notEqual(await activeChild(),k);
          await elternKindWaehlen(page,k);await el('[data-selected-child="'+k+'"]').waitFor();await el('#pWhere').waitFor();
        }
        let homeY;
        if(test==='RETURN'&&!teacher){await el(cardLink).first().waitFor();homeY=await activate(cardLink);}
        else await route(subject);
        await card.waitFor();assert.equal(await activeChild(),k);
        assert.equal(await card.getAttribute('lang'),de?'de':'en-US');
        const head=card.locator('.phead');
        assert.equal(await card.locator('.phead .pqchips,.pqmilestone,.phead .focus').count(),0);
        const title=await head.innerText();assert.doesNotMatch(title+' '+await head.ariaSnapshot(),/🍎|🍃|Extending|sicher|secure/i);
        assert.equal(await card.locator(sheet).count(),+!teacher);
        if(teacher)assert.equal(await card.locator('[data-pevaluation]').count(),0);
        const grade=count?(k===A?'Meeting expectations (M)':'Consolidating (C)'):'';
        if(count){
          const score=await card.locator('[data-grade-score]').innerText();
          assert.ok(score.includes(names[k])&&score.includes(good+(de?' von ':' of ')+count),score);
          assert.ok((await card.locator('[data-milestone=current]').innerText()).includes(grade));
        }
        assert.equal(await details.count(),+(test!=='EMPTY'));
        const detailsSel=topic+' [data-part=data] > summary',helpSel=topic+' .phelpq > summary';
        if(test!=='EMPTY'&&!await details.evaluate(e=>e.open))await activate(detailsSel,'Space');
        if(!await help.evaluate(e=>e.open))await activate(helpSel);
        assert.ok(await help.locator('.phelpq-body').isVisible());
        const helpText=await help.innerText();
        assert.ok(helpText.includes(names[k]));
        assert.ok(!helpText.includes(names[k===A?B:A]));
        const rec={key,child:names[k],grade,n,details:test!=='EMPTY',sheet:!teacher,header:sha(title),help:sha(helpText)};
        const raw={};
        if(test!=='EMPTY'){
          assert.ok(await details.evaluate(e=>e.open));
          const words=await details.innerText(),all=(await details.textContent())+' '+(await details.ariaSnapshot());
          const line=de?'Wiederholungen · '+n+' Wiederholung'+(n===1?'':'en')+' offen':'Reviews · '+n+' review'+(n===1?'':'s')+' open';
          const visible=words.split('\n').map(s=>s.trim()).filter(x=>/^(Wiederholungen|Reviews) ·/.test(x));
          assert.deepEqual(visible,n?[line]:[]);rec.line=visible[0]||'';
          if(n){
            const row=details.getByText(line,{exact:true});assert.ok(await row.isVisible());
            await row.scrollIntoViewIfNeeded();
            assert.ok(await row.evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.width>0&&r.height>0;}));
          }
          rec.counts=await details.locator('[data-practice-count] td').allTextContents();
          const exp=count?[String(good),String(count-good)]:[];
          if(count&&test!=='NO_LOG')exp.push('1×',de?'Keine Angabe':'Unknown','1×',de?'12 an 1 Tag':'12 on 1 day',String(good));
          assert.deepEqual(rec.counts,exp);
          if(test==='NO_LOG'||test==='DUE_ONLY')assert.match(words,de?/keine Angaben zu Antworten/:/no details about answers/);
          const items=details.locator('.pstuck li'),examples=await items.allInnerTexts();
          const numExamples=phase==='vor'?oldCount:0;
          assert.equal(examples.length,numExamples);
          assert.equal(await details.locator('.pstuck').count(),+!!numExamples);
          if(numExamples){
            for(const [i,s] of examples.entries()){
              const index=(test==='FOUR'?2:0)+i;
              const answer=de?nums[index].replace(',','.'):nums[index],correct=de?right[index].replace(',','.'):right[index];
              assert.ok(s.includes(answer)&&s.includes(correct)&&s.includes(names[k]),s);
              assert.match(s,de?/ungerade Zahl/:/odd number/);
            }
          }else assert.doesNotMatch(all,/Beispiel zur Wiederholung|Example for review|ungerade Zahl|odd number|[68][,.]\d{3}|Synthetic unrelated|Pick the odd/);
          raw.examples=examples;
          rec.detailBody=sha(await details.evaluate(d=>{
            const clone=d.cloneNode(true),list=clone.querySelector('.pstuck');
            if(list){if(list.previousElementSibling?.tagName!=='H3')throw Error('Missing old heading');list.previousElementSibling.remove();list.remove();}
            return clone.innerHTML;
          }));
        }
        if(test==='RETURN'){
          const returns={};
          for(const method of ['quit','back']){
            step=phase+' '+key+' '+method;
            const y=await activate(preview);
            const view=el('#play [data-parent-task-preview]');await view.waitFor();
            assert.ok((await view.innerText()).includes(names[k]));
            assert.ok(await page.getByRole('button',{name:de?'Vorschau beenden':'Exit preview',exact:true}).isVisible());
            if(method==='back')await page.goBack();else await activate('#quitBtn');
            returns[method]=await restored(preview,y);
            assert.ok(await details.evaluate(e=>e.open));assert.ok(await help.evaluate(e=>e.open));
            assert.ok((await details.innerText()).includes(rec.line));
          }
          if(!teacher){
            step=phase+' '+key+' sheet';
            const y=await activate(sheet);await el('#sheetDlg[open] #sheetClose').click();
            returns.sheet=await restored(sheet,y);assert.ok(await details.evaluate(e=>e.open));
            step=phase+' '+key+' overview';
            await page.goBack();returns.link=await restored(cardLink,homeY);
          }
          raw.focusDelta=returns;
        }
        assert.equal(sha(JSON.stringify(await stored())),snapshot,'protected child data changed');assert.deepEqual(fehler,[]);
        if(phase==='vor')base.set(key,rec);else assert.deepEqual(rec,base.get(key));
        rows++;write({phase,...rec,...raw,stored:'unchanged',status:'passed'});
      }
      if(teacher){
        for(const guard of ['revoked','expired']){
          step=phase+' '+env+' '+guard;
          if(guard==='expired'){
            await seed(A,{grants:[grant(A)]});await route('#eltern?kind='+encodeURIComponent(id(A)));
            await el('#pWhere').waitFor();await route(subject);await card.waitFor();await activate(preview);await el('#play [data-parent-task-preview]').waitFor();
          }
          await seed(A,{grants:[{...grant(A),...(guard==='revoked'?{revokedAt:stamp}:{until:'2026-12-15'})}]});
          if(guard==='revoked')await activate(preview);else await page.goBack();
          await el('#pRouteUnavailable:focus').waitFor();
          assert.equal(await el('#play [data-parent-task-preview]').isVisible(),false);
          assert.equal(await el('#parent-quest-numbers').count(),0);
          write({phase,env,guard,route:'unavailable',status:'passed'});
        }
      }else await elternMenueAktion(page,'#parentClose',{touch});
    }
    assert.deepEqual(fehler,[]);
    write({at:now(),phase,env,elapsedMs:Date.now()-from,pageErrors:fehler.length});
  }finally{await ctx?.close();await browser?.close();server.close();}
}
try{
  for(const [phase,cwd] of [['vor',before],['nach',after]]){
    for(const [width,lang] of [[390,'de'],[1280,'en'],[390,'en'],[1280,'de']]){
      await run(cwd,phase,width,lang);
      console.log(now(),phase,width,lang,'ok');
    }
  }
  assert.equal(base.size,cases.length*2*4);assert.equal(rows,base.size*2);
  assert.deepEqual(state(),initial);write({at:now(),pairs:base.size,rows,elapsedMs:Date.now()-started,end:state(),exit:0});
}catch(e){
  console.error('Stopped at',step,e);
  write({at:now(),step,rows,elapsedMs:Date.now()-started,error:e.message.slice(0,600),end:state(),exit:1});process.exitCode=1;
}finally{fs.closeSync(file);}
