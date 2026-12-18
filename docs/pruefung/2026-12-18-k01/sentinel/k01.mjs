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
const A='qa-alpha',B='qa-beta',P='qa-parent',T='qa-teacher';
const names={[A]:'Alpha',[B]:'Beta'};
const subject='#eltern/fach/maths/numbers',topic='#parent-quest-numbers[open]';
const preview='[data-ppreview=numbers]',sheet='[data-psheetq=numbers]',cardLink='#pGlance [data-pquest=numbers]';
// Expected question indexes are independent of the product selection.
const cases=[
  ['ZERO',A,0,[]],['ONE',B,1,[0]],['TWO',A,2,[0,1]],['FOUR',B,4,[2,3]],
  ['NO_RESPONSE',A,1,[]],['CHANGED_TASK',B,1,[]],['NO_LOG',A,1,[]],
  ['MIXED',B,2,[0]],['DUE_ONLY',A,1,[]],['EMPTY',B,0,[]],
  ['PRIVACY',A,1,[]],['FILTER',B,4,[1,2]],
  ['SHEET_MISSING',A,1,[]],['SHEET_SAME',B,1,[]],['SHEET_OTHER',A,2,[0]],
  ['NEW_87',B,1,[0]],['RETURN',A,2,[0,1]]
];
function fixture([test,k,n]){
  const list=k===A?[['08.1','q','89','90'],['04.1','q','30','300']]:
    [['08.1','q2','1,269','1,268'],['04.1','q2','80','8'],['07.1','q','3,255','2,529'],['09.1','q','550','560']];
  if(test==='NEW_87')list[0]=['08.1','q','87','90'];
  const source=list.slice(0,n).map(([id,f,first,right])=>{
    const q=structuredClone(entry(id)[f]);
    assert.ok(q.options.includes(first));assert.equal(q.options[q.answer],right);
    const qid=q.prompt+'|'+q.visual+'|'+q.options.slice().sort().join('/')+'||'+right;
    return {q,qid,first,right,id};
  });
  const due=source.map(({q,qid:id})=>({id,q:{...q,dueId:id},box:0,at:'2026-12-16'}));
  if(test==='CHANGED_TASK')due[0].q.prompt='Changed synthetic task';
  const noScores=['EMPTY','DUE_ONLY'].includes(test);
  const count=noScores?0:12,good=noScores?0:k===A?10:8;
  const rows=Array.from({length:count},(_,i)=>[taskDay,2,+(i<good),i<good]);
  const attempts=rows.map(([,level,ok],i)=>{
    const item=source[i-good];
    const recorded=item&&test!=='NO_RESPONSE'&&!(test==='MIXED'&&i===good+1);
    return {day:taskDay,level,skill:'numbers',attempt:1,ok:!!ok,help:false,
      qid:item?.qid||'synthetic-'+i,...(recorded?{response:test==='PRIVACY'?'private-sentinel':item.first}:{})};
  });
  const sheets=[];
  if(test.startsWith('SHEET_')){
    const i=test==='SHEET_OTHER'?1:0;
    attempts.push({day:taskDay,level:2,skill:'numbers',attempt:1,sheet:'qa:0',ok:false,help:false});
    if(test!=='SHEET_MISSING')sheets.push({id:'qa',no:1,day:taskDay,writing:'en',
      items:[{q:source[i].q,res:'no',rec:{key:'qa:0',due:source[i].qid}}]});
  }
  if(test==='NEW_87'){
    const latest=attempts.splice(good,1)[0];
    attempts.push({...latest,response:'89'},{day:taskDay,level:2,skill:'numbers',attempt:1,sheet:'old:0',ok:false,help:false},latest);
  }
  if(test==='FILTER')attempts.push({day:taskDay,level:2,skill:'numbers',attempt:0,ok:false,qid:source[3].qid,help:true,solutionShown:true,beforeTry:true});
  if(count&&test!=='NO_LOG'){
    attempts.push({day:taskDay,level:2,skill:'numbers',attempt:0,ok:false,help:true,hintShown:true},
      {day:taskDay,level:2,skill:'numbers',attempt:1,ok:false,help:true,solutionShown:true});
  }
  // An unrelated review is present even in ZERO.
  due.push({id:'Synthetic unrelated||5/7||7',q:{world:'fractions',kind:'mc',prompt:'Synthetic unrelated',options:['5','7'],answer:1},box:0,at:'2026-12-16'});
  const data={name:names[k],attempts:test==='NO_LOG'?[]:attempts,ev:{numbers:rows},due,sheets,
    treeLedger:{version:1,secure:['numbers'],extending:k===B?['numbers']:[],
      secureSince:k===A?{numbers:'2026-11-26'}:{},extendingSince:{}}};
  return {data,count,good,source};
}
const fixtureHash=sha(JSON.stringify(cases.map(fixture)));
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
    assert.equal(await el('html').getAttribute('data-theme'),config.colorScheme);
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
        const [test,k,n,expected]=c,key=[env,role,test].join('/');
        step=phase+' '+key;
        const {data,count,good,source}=fixture(c);
        await seed(k,data);const snapshot=sha(JSON.stringify(await stored()));
        if(test!=='ZERO'){
          assert.notEqual(await activeChild(),k);
          await elternKindWaehlen(page,k);await el('[data-selected-child="'+k+'"]').waitFor();await el('#pWhere').waitFor();
        }
        let homeY;
        if(phase!=='worker'&&test==='RETURN'&&!teacher){await el(cardLink).first().waitFor();homeY=await activate(cardLink);}
        else await route(subject);
        await card.waitFor();assert.equal(await activeChild(),k);
        assert.equal(await card.getAttribute('lang'),de?'de':'en-US');
        const head=card.locator('.phead');
        if(phase!=='worker')assert.equal(await card.locator('.phead .pqchips,.pqmilestone,.phead .focus').count(),0);
        const title=await head.innerText();if(phase!=='worker')assert.doesNotMatch(title+' '+await head.ariaSnapshot(),/🍎|🍃|Extending|sicher|secure/i);
        assert.equal(await card.locator(sheet).count(),+!teacher);
        if(teacher)assert.equal(await card.locator('[data-pevaluation]').count(),0);
        const grade=count?(k===A?'Meeting expectations (M)':'Consolidating (C)'):'';
        if(phase!=='worker'&&count){
          const score=await card.locator('[data-grade-score]').innerText();
          assert.ok(score.includes(names[k])&&score.includes(good+(de?' von ':' of ')+count),score);
          assert.ok((await card.locator('[data-milestone=current]').innerText()).includes(grade));
        }
        assert.equal(await details.count(),+(test!=='EMPTY'));
        const detailsSel=topic+' [data-part=data] > summary',helpSel=topic+' .phelpq > summary';
        if(test!=='EMPTY'&&!await details.evaluate(e=>e.open))await activate(detailsSel,'Space');
        const checkStatus=async()=>{
          const marker=help.locator('[data-ueh-status]');
          assert.equal(await marker.count(),+(phase!=='vor'));
          if(phase!=='vor'){
            assert.equal(await marker.innerText(),de?'In Entwicklung':'In development');
            assert.ok(await marker.isVisible());
            assert.ok(await marker.evaluate(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1;}));
          }
        };
        await checkStatus();
        if(!await help.evaluate(e=>e.open))await activate(helpSel);
        await checkStatus();
        assert.ok(await help.locator('.phelpq-body').isVisible());
        const helpText=await help.innerText();
        assert.ok(helpText.includes(names[k]));
        assert.ok(!helpText.includes(names[k===A?B:A]));
        const rec={key,child:names[k],grade,n,details:test!=='EMPTY',sheet:!teacher,header:sha(title),help:sha(helpText)};
        const raw={statusText:await help.locator('[data-ueh-status]').allInnerTexts()};
        const items=help.locator('[data-ueh-example]'),ids=phase==='vor'?[]:expected;
        assert.equal(await items.count(),ids.length);
        assert.equal(await card.locator('[data-ueh-example]').count(),ids.length);
        assert.equal(await help.locator('[data-ueh-intro]').count(),+!!ids.length);
        assert.doesNotMatch(await help.textContent(),/private-sentinel|Changed synthetic task|Synthetic unrelated/);
        if(!ids.length)assert.ok(await help.locator('.phpart.home').isVisible());
        const display=x=>de?x.replace(',','.'):x;
        raw.examples=[];
        for(const [j,i] of ids.entries()){
          const item=items.nth(j),question=source[i];
          assert.ok(await item.isVisible());
          const first=await item.locator('[data-ueh-first] span').innerText(),right=await item.locator('[data-ueh-answer] span').innerText();
          assert.equal(first,display(question.first));assert.equal(right,display(question.right));
          const label=await item.locator('[data-ueh-task]').innerText();
          assert.ok(label.length>8);
          if(!de)assert.equal(label,question.q.prompt.replaceAll(/<\/?b>/g,''));
          assert.equal(await item.locator('[data-ueh-task] + p').innerText(),question.q.options.map(display).join(' · '));
          assert.equal(await item.locator('[data-ueh-text]').innerText(),entry(question.id)[lang]);
          raw.examples.push([question.id,first,right]);
        }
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
          if(phase!=='worker'){
            const exp=count?[String(good),String(count-good)]:[];
            const answers=count+(test.startsWith('SHEET_')?1:test==='NEW_87'?2:0);
            if(count&&test!=='NO_LOG')exp.push('1×',de?'Keine Angabe':'Unknown',test==='FILTER'?'2×':'1×',answers+(de?' an 1 Tag':' on 1 day'),String(good));
            assert.deepEqual(rec.counts,exp);
            if(test==='NO_LOG'||test==='DUE_ONLY')assert.match(words,de?/keine Angaben zu Antworten/:/no details about answers/);
            assert.equal(await details.locator('.pstuck,[data-ueh-example],[data-ueh-task],[data-ueh-answer],[data-ueh-first]').count(),0);
            assert.doesNotMatch(all,/Beispiel zur Wiederholung|Example for review|Welche dieser|Which number|Synthetic unrelated|private-sentinel|Changed synthetic task|Erste Antwort:|First answer:/);
          }
          raw.oldExamples=await details.locator('.pstuck li').count();
          rec.detailBody=sha(await details.innerHTML());
        }
        if(phase!=='worker'&&test==='RETURN'){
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
            assert.equal(sha(await help.innerText()),rec.help);
            await checkStatus();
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

        rows++;write({phase,...rec,...raw,stored:'unchanged',status:'passed'});
      }
      if(teacher&&phase!=='worker'){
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
          assert.equal(await el('#parent-quest-numbers,.phelpq,[data-ueh-example]').count(),0);
          write({phase,env,guard,route:'unavailable',status:'passed'});
        }
      }else await elternMenueAktion(page,'#parentClose',{touch});
    }
    assert.deepEqual(fehler,[]);
    write({at:now(),phase,env,elapsedMs:Date.now()-from,pageErrors:fehler.length});
  }finally{await ctx?.close();await browser?.close();server.close();}
}
try{
  for(const [width,lang] of [[390,'de'],[1280,'en'],[390,'en'],[1280,'de']]){
    await run(cwd,phase,width,lang);
    console.log(now(),phase,width,lang,'ok');
  }
  assert.equal(rows,cases.length*2*4);
  assert.deepEqual(state(),initial);write({at:now(),rows,elapsedMs:Date.now()-started,end:state(),exit:0});
}catch(e){
  console.error('Stopped at',step,e);
  write({at:now(),step,rows,elapsedMs:Date.now()-started,error:e.message.slice(0,600),end:state(),exit:1});process.exitCode=1;
}finally{fs.closeSync(file);}
