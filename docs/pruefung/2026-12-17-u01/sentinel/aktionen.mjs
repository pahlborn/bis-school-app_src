// Externe Sentinel-Prüfung. Synthetische Eltern-, Kinder- und Lehrkraftkonten.
import {resolve} from 'node:path';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {createHash,randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const [base,expected,pin,folder,mode='matrix']=process.argv.slice(2),root=resolve(base),out=resolve(folder);
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const sha=f=>createHash('sha256').update(readFileSync(f)).digest('hex');
const status=()=>({head:git('rev-parse','HEAD'),sha:sha(resolve(root,'index.html')),css:sha(resolve(root,'styleguide/bausteine.css')),tracked:git('status','--porcelain','--untracked-files=no')});
const start=Date.now(),meta={start:new Date(start).toISOString(),node:process.version,script:sha(process.argv[1]),mode,before:status(),rows:[]};
assert.equal(meta.before.sha,pin);assert.equal(meta.before.head,expected);assert.equal(meta.before.tracked,'');mkdirSync(out);
const H=await import(resolve(root,'tests/konten-hilfen.mjs')), A=await import(resolve(root,'tests/app-hilfen.mjs'));
const fixture=resolve(root,'docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs');
meta.fixture=sha(fixture);
const {input,cases}=await import(fixture);
meta.playwright=createRequire(resolve(root,'tests/app-hilfen.mjs'))('playwright/package.json').version;
const parent='synth-parent',teacher='synth-teacher',ids=mode==='pilot'?['Z01','Z12']:Object.keys(cases),kid=k=>'synth-'+k.toLowerCase(),secret=()=>randomBytes(16).toString('hex');
const secrets=Object.fromEntries([...ids.map(kid),parent,teacher].map(k=>[k,secret()]));
const users=await Promise.all([...ids.map(k=>H.konto(kid(k),'student',secrets[kid(k)])),
 H.konto(parent,'parent',secrets[parent],{kinder:ids.map(kid)}),H.konto(teacher,'teacher',secrets[teacher])]);
const schule={version:1,kinder:{}};
for(const k of ids){const {tasks}=input(k);if(tasks.length)schule.kinder[kid(k)]={asOf:tasks[0].day,tasks}}
const server=await H.kontenServer({users},{schule}),browser=await A.browserStarten();meta.browser=browser.version();
const uid=name=>server.konten.users.find(x=>x.user===name).id;
const data=ids.map(k=>{
 const {data:v}=input(k);
 if(Number(k.slice(1))<=5){
   for(const i of [1,2])v.attempts.push({...v.attempts[0],attempt:i,help:true,solutionShown:true,beforeTry:false});
 }else if(v.attempts.length)v.attempts.push({...v.attempts[0],attempt:2,help:true,hintShown:true});
 v.grants=[{id:'g-'+k,by:uid(parent),grantee:uid(teacher),scope:['learning','school'],from:'2026-11-01',until:'2026-12-31'}];
 return {prefix:'bq2_'+uid(kid(k))+'__',values:v};
});
const card='#parent-quest-numbers',sheet=card+' [data-psheetq=numbers]',preview=card+' [data-ppreview=numbers]';
let phase;
async function run(){
 const {page:p,ctx,fehler}=await H.oeffnen(browser,server,{viewport:{width:390,height:900},timezoneId:'UTC',hasTouch:true,isMobile:true});
 p.setDefaultTimeout(12000);
 const L=x=>p.locator(x),frame=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 const login=async(name,role='adult')=>{
   if(role==='adult')await L('#adultBtn').click();
   await H.anmelden(p,role,name,secrets[name]);await H.passwortSetzen(p,secret());
   await L(role==='adult'?'#pMenu':'#home:not([hidden])').waitFor();
 };
 const snap=async()=>p.evaluate(prefixes=>prefixes.map(prefix=>['ev','attempts','due','gaps'].map(k=>localStorage.getItem(prefix+k))),data.map(x=>x.prefix));
 const activate=async(sel,touch)=>touch?L(sel).tap():L(sel).press('Enter');
 const center=async(sel,touch)=>{await L(sel).evaluate((el,touch)=>{el.scrollIntoView({block:'center'});if(!touch)el.focus({preventScroll:true})},touch);await frame()};
 const sample=sel=>L(sel).evaluate(el=>({focused:el===document.activeElement,active:document.activeElement.tagName,top:el.getBoundingClientRect().top,y:scrollY}));
 const history=()=>L(card+' .qh-history').evaluate(el=>el.innerText.replace(/\s+/g,' '));
 try{
   phase='login';await p.clock.setFixedTime(new Date('2026-12-13T12:00Z'));await login(kid(ids[0]),'student');
   await p.evaluate(data=>{for(const {prefix,values} of data)for(const [k,v] of Object.entries(values))localStorage.setItem(prefix+k,JSON.stringify(v))},data);
   const before=await snap();meta.noHover=await p.evaluate(()=>matchMedia('(hover: none)').matches);
   for(const role of ['parent','teacher']){
    await login(role==='parent'?parent:teacher);
    for(const lang of ['de','en']){
     const de=lang==='de',touch=!de;
     await p.setViewportSize({width:de?390:1280,height:910});await p.emulateMedia({colorScheme:de?'light':'dark'});
     await A.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
     for(const [i,k] of ids.entries()){
      phase=[role,lang,k];
      const fail=[],check=(v,n)=>{if(!v)fail.push(n)};
      await p.evaluate(id=>{location.hash='#eltern/fach/maths/numbers?kind='+encodeURIComponent(id)},uid(kid(k)));
      await p.waitForFunction(name=>document.querySelector('[data-selected-child]')?.dataset.selectedChild===name,kid(k));
      await L(card+'[open]').waitFor();await frame();
      const original=await history(),detail=card+' [data-part=data]';
      const hasData=await L(detail).count();
      if(hasData&&!await L(detail+'[open]').count())await activate(detail+' > summary',touch);
      check(k==='Z07'||hasData,'missing practice detail');
      const detailText=hasData?await L(detail).innerText():'';
      const controls=await L(detail+' tr').evaluateAll(nodes=>nodes.map(e=>({label:e.querySelector('th')?.innerText,value:e.querySelector('td')?.innerText})));
      const real=controls.filter(c=>c.value!==undefined),right=cases[k].replaceAll('0','').length;
      if(k!=='Z07'&&k!=='Z12'){
       check(real[0]?.label.includes(de?'Beim ersten Versuch richtig beantwortet':'Correct on the first try')&&Number(real[0]?.value)===right,'grade correct');
       check(real[1]?.label.includes(de?'Beim ersten Versuch nicht richtig beantwortet':'Incorrect on the first try')&&Number(real[1]?.value)===cases[k].length-right,'grade incorrect');
       const expected=Number(k.slice(1))<=5?['1×','1×','2×']:['1×',de?'Keine Angabe':'Unknown',de?'Keine Angabe':'Unknown'];
       for(const [j,label] of ['Show me how','Show me an example','Show me the answer'].entries()){
        const row=real.find(c=>c.label.includes(label));check(row&&row.value===expected[j],'control '+j);
       }
       check((de?/nach einer falschen Antwort automatisch/:/automatically after an incorrect answer/).test(detailText),'automatic solution');
       check((de?/Automatische Tipps/:/Automatic hints/).test(detailText),'automatic hints');
      }else check(!/\b0\s*×/.test(detailText),'unknown zero');
      check(await L(preview).isVisible()&&await L(sheet).count()===Number(role==='parent'),'actions');
      const row={role,lang,touch,k,original,controls,detailText,fail};meta.rows.push(row);
      if(mode==='pilot')console.log(k,lang,detailText.replace(/\s+/g,' '));
      await center(preview,touch);row.from=await sample(preview);await activate(preview,touch);
      await L('#play:not([hidden]) [data-parent-task-preview]').waitFor();
      check((await L('#parentPreviewNote').innerText()).includes('Mia'),'preview child');
      if(i%2)await activate('#quitBtn',touch);else await p.goBack();
      await L(card+'[open]').waitFor();await frame();await p.waitForTimeout(100);row.to=await sample(preview);
      check(Math.abs(row.from.top-row.to.top)<2&&Math.abs(row.from.y-row.to.y)<2,'preview position');
      check(row.to.focused,'preview focus');
      check(!hasData||await L(detail+'[open]').isVisible(),'detail closed');
      check(original===await history(),'history changed');
      check((await L('[data-selected-child]').getAttribute('data-selected-child'))===kid(k),'child');
      if(role==='parent'){
       await center(sheet,touch);row.sheetFrom=await sample(sheet);await activate(sheet,touch);
       await L('#sheetDlg[open]').waitFor();
       row.paper=await p.evaluate(prefix=>{
        const made=JSON.parse(localStorage.getItem(prefix+'sheets')||'[]').at(-1);
        return {count:made?.items.length,subject:made?.items.every(it=>it.q.world==='numbers'),pages:document.querySelectorAll('#printArea .sheet').length,
         writing:!!document.querySelector('#printArea .sheet .task:nth-last-child(2) b'),print:!!document.querySelector('#sheetPrint:not([hidden])')};
       },data[i].prefix);
       check(row.paper.count===6&&row.paper.subject&&row.paper.pages===2&&row.paper.writing&&row.paper.print,'worksheet');
       await activate('#sheetClose',touch);await L('#sheetDlg[open]').waitFor({state:'hidden'});await frame();
       row.sheetTo=await sample(sheet);
       check(await L(card+'[open]').count()===1&&original===await history(),'worksheet context');
      }
      console.log(k,role,lang,fail.join(',')||'ok',row.sheetTo?.active);
     }
    }
    await A.elternMenueAktion(p,'#parentClose');await L('#home:not([hidden])').waitFor();
   }
   meta.stable=JSON.stringify(before)===JSON.stringify(await snap());meta.errors=fehler.length;
 }finally{await ctx.close()}
}
try{await run()}catch(e){meta.blocked={phase,error:e.message.split('\n')[0]};console.error(meta.blocked,e.stack.split('\n').slice(-5).join('\n'))}
finally{
 await browser.close();await new Promise(r=>server.close(r));
 meta.after=status();meta.durationMs=Date.now()-start;meta.failures=meta.rows.filter(x=>x.fail.length).length;
 process.exitCode=meta.blocked?2:(meta.errors!==0||meta.failures||!meta.stable||JSON.stringify(meta.before)!==JSON.stringify(meta.after))?1:0;
 meta.exit=process.exitCode;writeFileSync(resolve(out,'aktionen.json'),JSON.stringify(meta)+'\n');console.log({n:meta.rows.length,fail:meta.failures,storage:meta.stable,errors:meta.errors,duration:meta.durationMs});
}
