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
const server=await A.appServer({bauart:'live'}),browser=await A.browserStarten();meta.browser=browser.version();
const {input}=await import(resolve(root,'docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'));
let phase;
async function run(){
 meta.stable=true;meta.errors=0;
 const {page:p,ctx,fehler}=await A.appOeffnen(browser,server.url,{viewport:{width:320,height:900},timezoneId:'UTC',hasTouch:true,isMobile:true,reducedMotion:'reduce',zeit:'2026-12-13T12:00Z'});
 try{
  p.setDefaultTimeout(15000);
  const frame=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
  const {data:v}=input('Z08');v.attempts.push({...v.attempts[0],attempt:2,help:true,hintShown:true});
  await p.evaluate(v=>{for(const [k,val] of Object.entries(v))localStorage.setItem('bq2_'+k,JSON.stringify(val))},v);
  const snapshot=()=>p.evaluate(()=>['attempts','ev','gaps','due'].map(k=>localStorage.getItem('bq2_'+k)));const before=await snapshot();
  const card=p.locator('#parent-quest-numbers');
  await A.elternOeffnen(p);
  for(const lang of ['de','en']){
   phase=lang;
   await A.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
   await p.locator('#pWhere [data-psubj=maths]').press('Enter');
   if(!await card.evaluate(e=>e.open))await card.locator(':scope > summary').press('Enter');
   const part=card.locator('[data-part=data]');if(!await part.evaluate(e=>e.open))await part.locator(':scope > summary').press('Space');
   for(const width of [320,360,390,820])for(const zoom of [100,150]){
    phase=[lang,width,zoom];
    await p.setViewportSize({width,height:900});
    await p.evaluate(f=>document.documentElement.style.setProperty('font-size',f+'%','important'),zoom);await frame();
    const seen=await card.evaluate(e=>{
      const css=getComputedStyle(e),w=e.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight);
      const cells=[...e.querySelectorAll('.pcount-help tr[data-practice-count]')].map(tr=>{
        const th=tr.querySelector('th'),td=tr.querySelector('td'),st=getComputedStyle(th),sv=getComputedStyle(td);
        const box=td.getBoundingClientRect();
        return {key:tr.dataset.practiceCount,word:td.innerText,pad:[st.paddingLeft,st.paddingRight,sv.paddingLeft,sv.paddingRight],
          overflow:Math.max(th.scrollWidth-th.clientWidth,td.scrollWidth-td.clientWidth),inside:box.right<=innerWidth+1};
      });
      return {container:w,cells,rootSize:getComputedStyle(document.documentElement).fontSize,overflow:Math.max(document.documentElement.scrollWidth-innerWidth,e.scrollWidth-e.clientWidth)};
    });
    const fail=[];
    if(seen.cells.length!==3||seen.cells.some((c,i)=>c.word!==(i===0?'1×':lang==='de'?'Keine Angabe':'Unknown')))fail.push('values');
    if(seen.cells.some(c=>!c.inside||c.overflow>1)||seen.overflow>1)fail.push('overflow');
    if(seen.container<=300&&seen.cells.some(c=>c.pad.join()!=='6px,2px,2px,6px'))fail.push('narrow rule');
    if(seen.container>300&&seen.cells.some(c=>c.pad.join()==='6px,2px,2px,6px'))fail.push('wide rule');
    meta.rows.push({lang,width,zoom,seen,fail});console.log(lang,width,zoom,seen.container,seen.overflow,fail.join()||'ok');
   }
   await p.locator('#pBack').press('Enter');await p.locator('#pWhere').waitFor();
  }
  meta.stable=JSON.stringify(before)===JSON.stringify(await snapshot());meta.errors=fehler.length;
 }finally{await ctx.close()}
}
try{await run()}catch(e){meta.blocked={phase,error:e.message.split('\n')[0]};console.error(meta.blocked,e.stack.split('\n').slice(-5).join('\n'))}
finally{
 await browser.close();await new Promise(r=>server.close(r));
 meta.after=status();meta.durationMs=Date.now()-start;meta.failures=meta.rows.filter(x=>x.fail.length).length;
 process.exitCode=meta.blocked?2:(meta.errors!==0||meta.failures||!meta.stable||JSON.stringify(meta.before)!==JSON.stringify(meta.after))?1:0;
 meta.exit=process.exitCode;writeFileSync(resolve(out,'schmal.json'),JSON.stringify(meta)+'\n');console.log({n:meta.rows.length,fail:meta.failures,storage:meta.stable,errors:meta.errors,duration:meta.durationMs});
}
