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
const usersList=['synth-parent','synth-teacher','synth-first','synth-other'],[parent,teacher,first,other]=usersList;
const secret=()=>randomBytes(16).toString('hex'),codes=Object.fromEntries(usersList.map(k=>[k,secret()]));
const users=await Promise.all([H.konto(parent,'parent',codes[parent],{kinder:[first,other]}),H.konto(teacher,'teacher',codes[teacher]),H.konto(first,'student',codes[first]),H.konto(other,'student',codes[other])]);
const server=await H.kontenServer({users}),browser=await A.browserStarten();meta.browser=browser.version();
const uid=name=>server.konten.users.find(x=>x.user===name).id;
const day='2026-12-10',firstKey='bq2_'+uid(first)+'__',secondKey='bq2_'+uid(other)+'__';
const grant={id:'g-one',by:uid(parent),grantee:uid(teacher),scope:['learning'],from:day,until:'2026-12-14'};
const setup={name:'Nora',grants:[grant],focusMode:'manual',focusManual:['numbers'],
 ev:{numbers:Array.from({length:6},()=>[day,2,1,true])},attempts:Array.from({length:6},(_,i)=>({day,level:2,ok:true,skill:'numbers',attempt:1,qid:'synthetic-'+i,help:false,example:false}))};
const data=[{prefix:firstKey,values:setup},{prefix:secondKey,values:{name:'Bea',grants:[{...grant,id:'g-two'}],ev:{numbers:Array.from({length:6},()=>[day,2,0,false])}}}];
let phase;
async function run(){
 const {page:p,ctx,fehler}=await H.oeffnen(browser,server,{viewport:{width:320,height:760},timezoneId:'UTC',hasTouch:true,isMobile:true});
 p.setDefaultTimeout(7500);
 const L=x=>p.locator(x),frame=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 const login=async(name,role='adult')=>{
   if(role==='adult')await L('#adultBtn').click();
   await H.anmelden(p,role,name,codes[name]);await H.passwortSetzen(p,secret());
   await L(role==='adult'?'#pMenu':'#home:not([hidden])').waitFor();
 };
 const snap=async()=>p.evaluate(prefixes=>prefixes.map(prefix=>['ev','attempts','name','rankSeen','extras','contentFeedback'].map(k=>localStorage.getItem(prefix+k))),data.map(x=>x.prefix));
 const topic='#parent-quest-numbers',trigger=topic+' [data-ppreview=numbers]',preview='#play:not([hidden]) [data-parent-task-preview]';
 const record=(k,v,ok)=>{meta.rows.push({k,...v,fail:ok?[]:[k]});console.log(k,ok,JSON.stringify(v))};
 const wait=async sel=>{await L(sel).waitFor();await frame()};
 const access=async revoked=>p.evaluate(({key,grant,revoked})=>localStorage.setItem(key,JSON.stringify([revoked?{...grant,revokedAt:'2026-12-13T10:00:00Z'}:grant])),{key:firstKey+'grants',grant,revoked});
 const route=async (hash,id)=>{await p.evaluate(({hash,id})=>{location.hash=hash+(id?'?kind='+encodeURIComponent(id):'')},{hash,id});await p.waitForTimeout(330);await frame()};
 const read=async()=>p.evaluate(()=>{
   const visible=s=>document.querySelector(s)?.getClientRects().length>0;
   const body=document.querySelector('#aboutBody');
   const score=visible('#parent-quest-numbers[open] .qh-history')?document.querySelector('#parent-quest-numbers .qh-history').innerText.replace(/\s+/g,' '):null;
   const selected=document.querySelector('[data-selected-child]')?.dataset.selectedChild;
   return {score,selected,hash:location.hash.split('?')[0],qualified:location.hash.includes('?kind='),denied:visible('#pRouteUnavailable'),
    active:document.activeElement?.tagName,trigger:visible('#parent-quest-numbers [data-ppreview]'),
    preview:visible('[data-parent-task-preview]'),detail:visible('#parent-quest-numbers[open] .qh-history'),
    nameA:body.getClientRects().length>0&&body.innerText.includes('Nora'),nameB:body.getClientRects().length>0&&body.innerText.includes('Bea'),
    notice:visible('#parentPreviewNote')?document.querySelector('#parentPreviewNote').innerText:''};
 });
 const legacy=async()=>{
   await access(false);await route('#eltern',uid(first));await wait('#pWhere');
   await route('#eltern/fach/maths/numbers');await wait(trigger);
   const v=await read();record(phase+'-open',v,!v.qualified&&v.nameA&&!v.nameB&&v.trigger&&!await L(topic+' [data-psheetq]').count());
 };
 const recover=async()=>{
   if(await L(preview).isVisible()){await L('#quitBtn').press('Enter');await p.waitForTimeout(500)}
   await route('#eltern/fach/maths/numbers',uid(other));await wait(trigger);
   await L(trigger).press('Enter');await wait(preview);
   const v=await read();record(phase+'-allowed',v,v.preview&&v.notice.includes('Bea')&&!v.notice.includes('Nora'));
   await L('#quitBtn').press('Enter');await wait(trigger);
 };
 try{
   phase='login';await p.clock.setFixedTime(new Date('2026-12-13T11:00Z'));await login(first,'student');
   await p.evaluate(data=>{for(const {prefix,values} of data)for(const [k,v] of Object.entries(values))localStorage.setItem(prefix+k,JSON.stringify(v))},data);
   await login(teacher);const before=await snap();
   for(const action of ['start','quit','back']){
    phase=action;await legacy();
    if(action!=='start'){
      await L(trigger).tap();await wait(preview);
      const v=await read();record(action+'-before',v,v.preview&&v.notice.includes('Nora')&&!v.notice.includes('Bea'));
    }
    await access(true);
    if(action==='start')await L(trigger).tap();
    if(action==='quit')await L('#quitBtn').press('Enter');
    if(action==='back')await p.goBack();
    await frame();const immediate=await read();await p.waitForTimeout(550);const settled=await read();
    record(action+'-revoked',{immediate,settled},[immediate,settled].every(v=>!v.nameA&&!v.preview&&!v.notice&&!v.detail&&!v.trigger&&v.denied));
    await recover();
   }
   meta.stable=JSON.stringify(before)===JSON.stringify(await snap());meta.errors=fehler.length;
 }finally{await ctx.close()}
}
try{await run()}catch(e){meta.blocked={phase,error:e.message.split('\n')[0]};console.error(meta.blocked,e.stack.split('\n').slice(-5).join('\n'))}
finally{
 await browser.close();await new Promise(r=>server.close(r));
 meta.after=status();meta.durationMs=Date.now()-start;meta.failures=meta.rows.filter(x=>x.fail.length).length;
 process.exitCode=meta.blocked?2:(meta.errors!==0||meta.failures||!meta.stable||JSON.stringify(meta.before)!==JSON.stringify(meta.after))?1:0;
 meta.exit=process.exitCode;writeFileSync(resolve(out,'widerruf2.json'),JSON.stringify(meta)+'\n');console.log({n:meta.rows.length,fail:meta.failures,storage:meta.stable,errors:meta.errors,duration:meta.durationMs});
}
