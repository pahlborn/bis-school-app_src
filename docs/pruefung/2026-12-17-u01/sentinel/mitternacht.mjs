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
const questions=JSON.parse(readFileSync(resolve(root,'docs/inhalte/explain-it-daily-365.json'))).items;
const server=await A.appServer({bauart:'live'}),browser=await A.browserStarten();meta.browser=browser.version();
const cases=[
 ['America/Los_Angeles','2028-03-01T07:59:58Z','de',60,61],
 ['Pacific/Kiritimati','2026-12-31T09:59:58Z','en',365,1],
 ['Europe/Berlin','2026-10-25T22:59:58Z','en',298,299]
];
let phase;
async function run(){
 meta.stable=true;meta.errors=0;
 for(const [timezoneId,utc,lang,n,m] of cases)for(const child of [true,false]){
   phase=[timezoneId,lang,child];
   const {page:p,ctx,fehler}=await A.appOeffnen(browser,server.url,{viewport:{width:390,height:844},timezoneId,hasTouch:true,isMobile:true,reducedMotion:'reduce'});
   try{
    p.setDefaultTimeout(7500);
    const card=p.locator(child?'#dailyExplain':'#pDailyExplain');
    const storage=async()=>createHash('sha256').update(JSON.stringify(await p.evaluate(()=>[localStorage,sessionStorage].map(s=>Object.keys(s).sort().map(k=>[k,s.getItem(k)]))))).digest('hex');
    await p.clock.install({time:new Date(Date.parse(utc)-10000)});await p.clock.pauseAt(new Date(utc));
    await p.evaluate(l=>localStorage.setItem('bq2_kidLang',JSON.stringify(l)),lang);await p.reload();
    await p.locator('#home:not([hidden])').waitFor();
    if(!child){
     await A.elternOeffnen(p);await A.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await p.locator('#pWhere').waitFor();
    }
    const fail=[],check=(v,n)=>{if(!v)fail.push(n)};
    const inspect=async idx=>{
      if(!await card.isVisible()){check(false,'missing '+idx);return null}
      const item=await card.evaluate(e=>({label:e.innerText.replace(/\s+/g,' '),day:e.dataset.day,lang:e.getAttribute('lang'),
       q:e.querySelector('strong[lang=en]')?.innerText,status:e.querySelector('.daily-explain-status')?.innerText,
       open:e.querySelector('details')?.open,interactive:e.querySelectorAll('a,button,input,textarea,select,form,[contenteditable],[data-content-vote]').length}));
      check(item.q===questions[idx-1].question,'question '+idx);
      check(item.status===(lang==='de'?'In Entwicklung':'In development'),'status '+idx);
      check(!item.interactive,'interaction '+idx);
      if(child)check(item.open===false&&item.label.includes('🧭'),'closed '+idx);
      else check(item.label.includes(lang==='de'?'Was fällt dir dazu ein?':'What comes to mind?'),'open-ended '+idx);
      return item;
    };
    const before=await storage(),first=await inspect(n);
    if(child&&first&&await card.locator('summary').count()){
      await card.locator('summary').press('Space');
      check(await card.locator('details[open] p').isVisible(),'tip');
    }
    await p.clock.fastForward(2500);const second=await inspect(m);
    const stable=before===await storage();
    meta.stable=meta.stable&&stable;meta.errors+=fehler.length;
    meta.rows.push({timezoneId,utc,lang,child,n,m,first,second,stable,fail});console.log(phase,fail.join(',')||'ok');
   }finally{await ctx.close()}
 }
}
try{await run()}catch(e){meta.blocked={phase,error:e.message.split('\n')[0]};console.error(meta.blocked,e.stack.split('\n').slice(-5).join('\n'))}
finally{
 await browser.close();await new Promise(r=>server.close(r));
 meta.after=status();meta.durationMs=Date.now()-start;meta.failures=meta.rows.filter(x=>x.fail.length).length;
 process.exitCode=meta.blocked?2:(meta.errors!==0||meta.failures||!meta.stable||JSON.stringify(meta.before)!==JSON.stringify(meta.after))?1:0;
 meta.exit=process.exitCode;writeFileSync(resolve(out,'mitternacht.json'),JSON.stringify(meta)+'\n');console.log({n:meta.rows.length,fail:meta.failures,storage:meta.stable,errors:meta.errors,duration:meta.durationMs});
}
