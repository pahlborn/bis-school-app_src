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
const today='2027-01-03',a='2026-12-10',b='2026-12-11',parent='synth-parent';
const scores=(n,day=today,l=2)=>Array.from({length:n},()=>[day,l,1,true]);
const strength={round:scores(6,a),units:scores(6,b).concat(scores(4,b,3))};
const kdata={
 holding:{name:'Mia',ev:{...strength,numbers:[[today,2,0,false],[today,2,0,false],...scores(4)]},n:8},
 secure:{name:'Tom',ev:{...strength,numbers:scores(6)},n:1},
 locked:{name:'Ian',ev:strength,n:6,locked:['units']},
 same:{name:'Lea',ev:{units:scores(6),round:scores(6)},n:0},
 plain:{name:'',ev:{round:scores(6)},n:0},
 absent:{name:'Jana',ev:{},n:0,extras:{explain:false}},
 undated:{name:'Tina',ev:{numbers:scores(1,null)},n:0},
 parentheses:{name:'Emil (Lesen)',ev:{round:scores(6)},n:0},
 technical:{name:'synth-technical',ev:{round:scores(6)},n:0},
 professor:{name:'Tommy',rankSeen:'Professor',ev:{round:scores(6)},n:0},
 highest:{name:'Evi',rankSeen:'Legend',ev:{round:scores(6)},n:0},
 goal:{name:'Mika',ev:{numbers:scores(5)},n:8}
};
const ids=Object.keys(kdata),kid=k=>'synth-'+k,secret=()=>randomBytes(16).toString('hex');
const secrets=Object.fromEntries([...ids.map(kid),parent].map(k=>[k,secret()]));
const users=await Promise.all([...ids.map(k=>H.konto(kid(k),'student',secrets[kid(k)])),
 H.konto(parent,'parent',secrets[parent],{kinder:ids.map(kid)})]);
const schule={version:1,kinder:{[kid('goal')]:{asOf:a,tasks:[{day:a,area:'math',std:{'M-N1':'C'},quests:['numbers'],title:'Synthetic only',focusNext:[],good:{de:'',en:''},next:{de:'',en:''}}]}}};
const {JOKE_LIST}=await import(resolve(root,'src/module/witze.mjs'));
const jokes=JOKE_LIST.filter(j=>j.lang==='en').sort((x,y)=>y.q.length-x.q.length);
const list=Array.from({length:8},(_,i)=>i%2?jokes[(i-1)/2]:jokes.at(-1-i/2));
const questions=JSON.parse(readFileSync(resolve(root,'docs/inhalte/explain-it-daily-365.json'))).items;
const server=await H.kontenServer({users},{schule}),browser=await A.browserStarten();meta.browser=browser.version();
const uid=name=>server.konten.users.find(x=>x.user===name).id;
const data=ids.map(k=>{
 const {n,...values}=kdata[k];values.focusMode='manual';values.focusManual=[];
 values.contentFeedback=Object.fromEntries(list.slice(0,n).map(({id},i)=>['joke:'+id,{kind:'joke',item:id,value:i%2?'down':'up'}]));
 values.attempts=Object.entries(values.ev).flatMap(([skill,v])=>v.map(([day,level,ok],i)=>({day,level,ok:!!ok,skill,attempt:1,qid:'synthetic-'+skill+i,help:false,example:false})));
 return {prefix:'bq2_'+uid(kid(k))+'__',values};
});
let phase;
async function run(){
 const {page:p,ctx,fehler}=await H.oeffnen(browser,server,{viewport:{width:390,height:900},timezoneId:'UTC',hasTouch:true,isMobile:true});
 p.setDefaultTimeout(9000);
 const L=x=>p.locator(x),frame=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 const login=async(name,role='adult')=>{
   if(role==='adult')await L('#adultBtn').click();
   await H.anmelden(p,role,name,secrets[name]);await H.passwortSetzen(p,secret());
   await L(role==='adult'?'#pMenu':'#home:not([hidden])').waitFor();
 };
 const snap=async()=>p.evaluate(prefixes=>prefixes.map(prefix=>['ev','attempts','name','rankSeen','extras','contentFeedback'].map(k=>localStorage.getItem(prefix+k))),data.map(x=>x.prefix));
 try{
   phase='login';await p.clock.setFixedTime(new Date(today+'T12:00Z'));await login(kid(ids[0]),'student');
   await p.evaluate(data=>{for(const {prefix,values} of data)for(const [k,v] of Object.entries(values))localStorage.setItem(prefix+k,JSON.stringify(v))},data);
   await login(parent);const before=await snap();
   for(const lang of ['de','en']){
     const de=lang==='de';await p.setViewportSize({width:de?390:1280,height:910});await p.emulateMedia({colorScheme:de?'light':'dark'});
     await A.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
     for(const k of [...ids,'absent','holding','secure','absent']){
      phase=[lang,k];
      const fail=[],check=(v,n)=>{if(!v)fail.push(n)};
      await A.elternKindWaehlen(p,kid(k));await frame();
      await L('#pGlance').waitFor();
      const item=await p.evaluate(()=>{
        const card=document.querySelector('#pGlance'),t=x=>x?.innerText.replace(/\s+/g,' ').trim(),rect=x=>{const box=x.getBoundingClientRect();return [box.x,box.y,box.width,box.height]};
        const lines=Array.from(card.querySelectorAll('.gl6row'));
        return {head:t(document.querySelector('#pKidTrigger')),selected:document.querySelector('[data-selected-child]').dataset.selectedChild,
          card:t(card),icons:lines.map(e=>t(e.firstElementChild)),
          topics:lines.filter(e=>t(e).includes('⭐')).flatMap(e=>Array.from(e.querySelectorAll('[data-pquest]'),x=>x.dataset.pquest)),
          bars:card.querySelectorAll('.pgapbar,progress,[role="progressbar"]').length,
          stats:Array.from(card.querySelectorAll('th,td'),e=>({id:e.id,headers:e.headers,text:t(e),align:getComputedStyle(e).textAlign,box:rect(e)})),
          votes:Array.from(document.querySelectorAll('#pContentFeedback .bq-interest'),e=>({text:t(e),box:rect(e)})),day:t(document.querySelector('#pDailyExplain'))};
      });
      const {n,extras}=kdata[k];
      check(item.selected===kid(k),'child');
      if(k==='holding')check(item.topics.join(',')==='units,round','C displaced M/E');
      if(k==='secure')check(item.topics.join(',')==='numbers,units','M not visible');
      if(k==='locked')check(item.topics.join(',')==='round','locked visible');
      if(k==='same')check(item.topics.slice().sort().join(',')==='round,units'&&item.icons.filter(v=>v==='⭐').length===1,'same day');
      if(k==='plain')check(!item.card.includes(kid(k))&&item.card.includes(de?'Ihr Kind':'Your child'),'missing name');
      if(k==='absent')check(item.card.includes(de?'Noch kein Übungsdatum verfügbar':'No practice date available')&&!item.icons.length&&!item.stats.length,'empty');
      if(k==='undated')check(!/Invalid Date|0 der letzten|0 of the last/.test(item.card)&&!item.topics.length,'undated');
      if(k==='parentheses')check(item.head.includes(kdata[k].name)&&(item.head.match(/\(/g)||[]).length===1,'parentheses');
      if(k==='professor')check(item.stats.length===6&&item.card.includes('Professor')&&item.stats.filter(e=>e.headers).every(e=>item.stats.some(h=>h.id===e.headers)),'rank headers');
      if(k==='highest')check(!item.stats.length&&item.card.includes('Legend'),'highest rank');
      if(k==='goal')check(item.icons.includes('🎯')&&item.card.includes(de?'im ersten Versuch ohne Hilfe':'on the first try without help'),'forecast');
      check(item.bars===0,'unexpected progress bar');
      check(item.votes.length===Math.min(n,6)&&list.slice(0,n).reverse().slice(0,6).every((j,i)=>item.votes[i]?.text.includes(j.q.replace(/\s+/g,' '))),'six most recent');
      check(extras?.explain===false?!item.day:item.day?.includes(questions[2].question),'question per child');
      meta.rows.push({k,lang,fail,...item});console.log(lang,k,fail.join(',')||'ok',item.topics.join(','));
     }
   }
   meta.stable=JSON.stringify(before)===JSON.stringify(await snap());meta.errors=fehler.length;
 }finally{await ctx.close()}
}
try{await run()}catch(e){meta.blocked={phase,error:e.message.split('\n')[0]};console.error(meta.blocked,e.stack.split('\n').slice(-5).join('\n'))}
finally{
 await browser.close();await new Promise(r=>server.close(r));
 meta.after=status();meta.durationMs=Date.now()-start;meta.failures=meta.rows.filter(x=>x.fail.length).length;
 process.exitCode=meta.blocked?2:(meta.errors!==0||meta.failures||!meta.stable||JSON.stringify(meta.before)!==JSON.stringify(meta.after))?1:0;
 meta.exit=process.exitCode;writeFileSync(resolve(out,'uebersicht.json'),JSON.stringify(meta)+'\n');console.log({n:meta.rows.length,fail:meta.failures,storage:meta.stable,errors:meta.errors,duration:meta.durationMs});
}
