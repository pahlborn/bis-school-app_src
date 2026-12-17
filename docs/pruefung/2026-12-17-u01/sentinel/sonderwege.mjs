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
const data=[{prefix:firstKey,values:setup},{prefix:secondKey,values:{name:'Bea'}}];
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
 const glance='#pGlance [data-pquest=numbers]',card='#parent-quest-numbers',trigger=card+' [data-ppreview=numbers]',preview='#play:not([hidden]) [data-parent-task-preview]';
 const record=(k,v,ok)=>{meta.rows.push({k,...v,fail:ok?[]:[k]});console.log(k,ok,JSON.stringify(v))};
 const sample=sel=>sel.evaluate(e=>({focus:document.activeElement===e,y:scrollY,top:e.getBoundingClientRect().top,text:e.innerText.slice(0,42)}));
 const returned=async(name,sel,from)=>{
   await sel.waitFor();await frame();await p.waitForTimeout(140);const to=await sample(sel);
   record(name,{from,to},to.focus&&Math.abs(from.y-to.y)<2&&Math.abs(from.top-to.top)<2);
 };
 const clock=day=>p.clock.setFixedTime(new Date(day+'T11:00Z'));
 const invalid=async name=>{
   await p.waitForTimeout(360);
   const v={card:await L(card).isVisible(),preview:await L(preview).isVisible(),unavailable:await L('#pRouteUnavailable').isVisible(),focus:await p.evaluate(()=>document.activeElement.tagName),stale:await L('#aboutBody').evaluate(e=>e.innerText.includes('Nora'))};
   record(name,v,!v.card&&!v.preview&&v.unavailable&&!v.stale);
 };
 try{
   phase='login';await clock('2026-12-13');await login(first,'student');
   await p.evaluate(data=>{for(const {prefix,values} of data)for(const [k,v] of Object.entries(values))localStorage.setItem(prefix+k,JSON.stringify(v))},data);
   await login(parent);const before=await snap();
   await A.elternKindWaehlen(p,first);await L('#pGlance').waitFor();
   await p.addStyleTag({content:'html {font-size:150% !important}'});
   const links=await L(glance).count();meta.rootPx=await p.evaluate(()=>getComputedStyle(document.documentElement).fontSize);
   record('links',{links},links===2);
   for(let i=0;i<links;i++){
    phase='double'+i;
    const sel=L(glance).nth(i);
    await sel.evaluate(e=>{e.scrollIntoView({block:'center'});e.focus({preventScroll:true})});await frame();
    const from=await sample(sel);
    if(i)await sel.tap();else await sel.press('Enter');
    await L(card+'[open]').waitFor();await p.goBack();await returned(phase,sel,from);
   }
   phase='history';
   await L('#pWhere [data-psubj=maths]').press('Enter');await L(card+' > summary').press('Enter');
   const sel=L(trigger);await sel.waitFor();
   await sel.evaluate(e=>{e.scrollIntoView({block:'end'});e.focus({preventScroll:true})});await frame();
   const from=await sample(sel);
   await sel.press('Space');await L(preview).waitFor();await p.goBack();await returned('back',sel,from);
   await p.goForward();await L(preview).waitFor();await L('#quitBtn').press('Space');await returned('forward-quit',sel,from);
   await A.elternMenueAktion(p,'#parentClose');await L('#home:not([hidden])').waitFor();
   phase='teacher';await login(teacher);
   const route=async(k,path)=>{await p.evaluate(({id,path})=>{location.hash='#eltern/'+path+'?kind='+encodeURIComponent(id)},{id:uid(k),path});await p.waitForTimeout(200)};
   await route(other,'vorschau/numbers');await invalid('direct-other');
   await route(first,'fach/maths/numbers');await L(trigger).waitFor();await clock('2026-12-15');await L(trigger).tap();await invalid('stale-grant-start');
   if(await L(preview).isVisible()){await L('#quitBtn').tap();await p.waitForTimeout(240)}
   await clock('2026-12-13');await route(first,'fach/maths');await route(first,'fach/maths/numbers');
   await L(trigger).tap();await L(preview).waitFor();await clock('2026-12-15');await L('#quitBtn').tap();await invalid('stale-grant-end');
   meta.stable=JSON.stringify(before)===JSON.stringify(await snap());meta.errors=fehler.length;
 }finally{await ctx.close()}
}
try{await run()}catch(e){meta.blocked={phase,error:e.message.split('\n')[0]};console.error(meta.blocked,e.stack.split('\n').slice(-5).join('\n'))}
finally{
 await browser.close();await new Promise(r=>server.close(r));
 meta.after=status();meta.durationMs=Date.now()-start;meta.failures=meta.rows.filter(x=>x.fail.length).length;
 process.exitCode=meta.blocked?2:(meta.errors!==0||meta.failures||!meta.stable||JSON.stringify(meta.before)!==JSON.stringify(meta.after))?1:0;
 meta.exit=process.exitCode;writeFileSync(resolve(out,'sonderwege.json'),JSON.stringify(meta)+'\n');console.log({n:meta.rows.length,fail:meta.failures,storage:meta.stable,errors:meta.errors,duration:meta.durationMs});
}
