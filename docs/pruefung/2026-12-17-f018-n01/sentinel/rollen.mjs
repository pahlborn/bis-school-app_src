// Externe Sentinel-Prüfung mit lokalen, synthetischen Konten, Schulaufgaben und Übungseinträgen.
import {resolve} from 'node:path';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {createHash,randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const [base,pin,folder,mode='full']=process.argv.slice(2),root=resolve(base),out=resolve(folder);
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const sha=f=>createHash('sha256').update(readFileSync(f)).digest('hex');
const status=()=>({head:git('rev-parse','HEAD'),sha:sha(resolve(root,'index.html')),css:sha(resolve(root,'styleguide/bausteine.css')),tracked:git('status','--porcelain','--untracked-files=no')});
const start=Date.now(),meta={start:new Date(start).toISOString(),node:process.version,script:sha(process.argv[1]),mode,before:status(),rows:[]};
assert.equal(meta.before.sha,pin);mkdirSync(out);
const H=await import(resolve(root,'tests/konten-hilfen.mjs')), A=await import(resolve(root,'tests/app-hilfen.mjs'));
meta.playwright=createRequire(resolve(root,'tests/app-hilfen.mjs'))('playwright/package.json').version;
const school='2026-12-12', stamp='2026-12-10', parent='synthetic-parent', teacher='synthetic-teacher';
const inputs={
 A1:{name:'Nola',grant:'learning'},
 A2:{name:'Bert',day:'2026-11-25',grant:'full'},
 A3:{name:'Nilo',day:'2026-11-24',grant:'revoked'},
 Same:{name:'Tim',day:school,grant:'expired'},
 Later:{name:'Jana',day:'2026-12-13'},
 Unknown:{name:'Bo',day:null},
 Other:{name:'Alex',foreign:true},
 Partial:{name:'Sofi'},
 Hint:{name:'Pia'},
 Example:{name:'Lea',day:'2026-11-24'},
 SchoolOnly:{name:'Mo',grade:'RS',grant:'school'},
 Neutral:{name:''},
 CM:{name:'Lou',grade:'M',right:4,own:'C'},
 RSE:{name:'Jan',grade:'E',right:2,own:'RS'},
 NoSchoolDay:{name:'Cara',schoolDay:''},
 FutureSchool:{name:'Kian',schoolDay:'2026-12-17'},
 Stranger:{name:'Una'}
};
const ids=Object.keys(inputs),child=k=>'synth-'+k.toLowerCase(),secret=()=>randomBytes(16).toString('hex');
const secrets=Object.fromEntries([...ids.map(child),parent,teacher].map(k=>[k,secret()]));
const users=await Promise.all([...ids.map(k=>H.konto(child(k),'student',secrets[child(k)])),
 H.konto(parent,'parent',secrets[parent],{kinder:ids.filter(k=>k!=='Stranger').map(child)}),H.konto(teacher,'teacher',secrets[teacher])]);
const marker=k=>'Synthetic evidence '+k+'.';
const schule={version:1,kinder:{}};
for(const [k,{foreign,grade='C',schoolDay=school}] of Object.entries(inputs)){
 schule.kinder[child(k)]={asOf:school,tasks:[{day:schoolDay,area:'math',std:{[foreign?'M-N3':'M-N1']:grade},
  quests:[foreign?'round':'numbers'],title:'Synthetic grade '+k,good:{de:marker(k),en:marker(k)}}]};
}
const server=await H.kontenServer({users},{schule}),browser=await A.browserStarten();meta.browser=browser.version();
const uid=name=>server.konten.users.find(x=>x.user===name).id;
const data=Object.entries(inputs).map(([k,{name,day=stamp,grant,right=6}])=>{
 const ev={numbers:Array.from({length:6},(_,i)=>[day,2,+(i<right),i<right])};
 const attempts=day?ev.numbers.map(([day,level,ok],i)=>({day,level,ok:!!ok,skill:'numbers',attempt:1,qid:'synthetic-'+i,help:false})):[];
 if(k==='Hint'||k==='Example')attempts.push({skill:'numbers',level:2,qid:'synthetic-help',day:k==='Hint'?'2026-12-11':'2026-12-14',attempt:0,help:true,ok:false,[k==='Hint'?'hintShown':'exampleShown']:true});
 if(k==='Partial'){ev.numbers[5][0]=null;attempts[5].day=null}
 const grants=grant?[{id:'g-'+k,by:uid(parent),grantee:uid(teacher),scope:grant==='learning'||grant==='school'?[grant]:['learning','school'],
  from:'2026-11-01',until:grant==='expired'?'2026-12-15':'2026-12-31',...(grant==='revoked'?{revokedAt:'2026-12-15T10:00:00Z'}:{})}]:[];
 return {prefix:'bq2_'+uid(child(k))+'__',values:{name,ev,attempts,grants,due:[],gaps:{closed:{},hold:{},active:null,journey:{}}}};
});
const card='#parent-quest-numbers',source=card+' [data-pevaluation]',tile='[data-psubj=maths]';
const clock='2026-12-16T12:00Z';
const dayText=(day,lang)=>new Intl.DateTimeFormat(lang==='de'?'de-DE':'en-US',{day:lang==='de'?'2-digit':'numeric',month:lang==='de'?'2-digit':'short',year:'numeric',timeZone:'UTC'}).format(new Date(day));
const rows=meta.rows;
const save=()=>writeFileSync(resolve(out,'rollen.json'),JSON.stringify(meta)+'\n');
let phase;
async function run(){
 const {page:p,ctx,fehler}=await H.oeffnen(browser,server,{viewport:{width:390,height:900},timezoneId:'UTC',hasTouch:true,isMobile:true});
 p.setDefaultTimeout(15000);
 const L=x=>p.locator(x),frame=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 const photo=async(sel,name)=>L(sel).screenshot({path:resolve(out,name+'.png'),animations:'disabled',scale:'css'});
 const selected=async()=>L('[data-selected-child]').getAttribute('data-selected-child');
 const login=async(name,role='adult')=>{
   if(role==='adult')await L('#adultBtn').click();
   await H.anmelden(p,role,name,secrets[name]);await H.passwortSetzen(p,secret());
   await L(role==='adult'?'#pMenu':'#home:not([hidden])').waitFor();
 };
 const route=async(k,path='fach/maths/numbers')=>{
   await p.evaluate(({path,id})=>{location.hash='#eltern/'+path+'?kind='+encodeURIComponent(id)},{path,id:uid(child(k))});
   await frame();
 };
 const snap=async()=>p.evaluate(prefixes=>prefixes.map(prefix=>['ev','attempts','due','gaps'].map(k=>localStorage.getItem(prefix+k))),data.map(x=>x.prefix));
 let lang,width,theme,font,role,config;
 async function configure([newLang,w,t,f=1]){
   lang=newLang;width=w;theme=t;font=f;
   config=[role,lang,width,theme,font].join('-');phase=config;
   await p.setViewportSize({width,height:900});await p.emulateMedia({colorScheme:theme});
   await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
   await A.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await frame();
 }
 function record(id,seen,fail){
   rows.push({config,id,seen,fail});
   if(fail.length)console.log(config,id,fail.join(','));
 }
 async function denied(k,path){
   phase=[config,k,path];await route(k,path);await L('#pRouteUnavailable').waitFor();
   const seen=await L('#aboutBody').evaluate(e=>({cards:e.querySelectorAll('[data-parent-quest],[data-psdetrow]').length,
    hasSource:e.textContent.includes('Synthetic evidence'),focused:!!e.querySelector('#pRouteUnavailable:focus')}));
   record(k+'-blocked-'+path,seen,!seen.cards&&!seen.hasSource&&seen.focused?[]:['access']);
 }
 async function probe(k,keyboard=false,viaTile=false){
   phase=[config,k];const checks=[],check=(v,msg)=>{if(!v)checks.push(msg)};
   const de=lang==='de',{day=stamp,grade='C',own='M',right=6,name,foreign,schoolDay=school}=inputs[k];
   const restricted=role==='teacher'&&k==='A1',hasSchool=!restricted&&!foreign;
   const earlier=k!=='Partial'&&hasSchool&&day&&schoolDay===school&&day<school;
   const seen={};
   if(viaTile){
     await L(tile).waitFor();
     seen.tile=await L(tile).evaluate(e=>e.querySelector('.bq-quest-mark')?.innerText||null);
     await L(tile).press('Enter');await L(card+' > summary').press('Space');
   }else await route(k);
   await L(card+'[open]').waitFor();await frame();
   check(await selected()===child(k),'wrong child');
   if(font!==1)await L(card).evaluate((e,f)=>{
     const nodes=[e,...e.querySelectorAll('*')],sizes=nodes.map(n=>parseFloat(getComputedStyle(n).fontSize));
     nodes.forEach((n,i)=>n.style.setProperty('font-size',sizes[i]*f+'px','important'));
   },font);
   const v=await L(card).evaluate(e=>{
    const all=s=>[...e.querySelectorAll(s)],hist=e.querySelector('.qh-history');
    const order=[...hist.querySelector('ol').childNodes].filter(n=>n.nodeType!==3||n.textContent.trim()).map(n=>n.nodeName).join();
    const station=all('.qh-history li').map(n=>{
     const mark=n.querySelector('.qh-level'),css=getComputedStyle(mark),after=getComputedStyle(n,'::after');
     const line=after.display!=='none'&&after.visibility!=='hidden'&&after.content!=='none'&&parseFloat(after.width)>0&&after.opacity!=='0';
     return {id:n.dataset.milestone,iso:n.querySelector('time')?.dateTime,text:n.innerText.replace(/\s+/g,' '),line,
       fill:css.backgroundColor!=='rgba(0, 0, 0, 0)',border:parseFloat(css.borderTopWidth),y:Math.round(n.getBoundingClientRect().top)};
    });
    const dates=all('[data-part=data] > summary').map(n=>n.innerText);
    return {station,order,dates,moons:all('[data-moon]').map(x=>x.dataset.moon),score:hist.querySelector('[data-grade-score]')?.innerText,pct:hist.querySelector('[data-grade-percent]')?.innerText,
     parts:all('details[data-part]').map(n=>n.dataset.part),expanded:all('details[open]').length,links:all('[data-pevaluation]').length,
     overflow:e.scrollWidth-e.clientWidth,theme:document.documentElement.dataset.theme,lang:e.lang,raw:e.textContent};
   });
   const {station:s,raw,score,pct,parts,links}=v;delete v.raw;
   const before=/Vor der Evaluation|Before the evaluation/i.test(score),ratio=Math.round(right/6*100);
   const levels=s.map(x=>x.text.match(/\((RS|M|C|E)\)/)?.[1]);
   check(v.theme===theme&&v.lang===(de?'de':'en-US'),'appearance');
   check(v.overflow<2,'overflow');check(v.expanded===0,'initial details');
   check(parseInt(pct,10)===ratio&&(/alle? 6/.test(score)||score.includes(right+(de?' von ':' of ')+'6')),'score');
   check(name?score.includes(name):!/Mia|synthetic-|Nola/.test(score),'name');
   check(v.moons.join()===(['A3','Example'].includes(k)?'moon':''),'pause');
   check(!/Mia|Stichtag|Freigabe offen|Pending approval/.test(raw),'demo text');
   const markers=raw.match(/Synthetic evidence [a-z0-9]+\./gi)||[];
   check(hasSchool?markers.includes(marker(k))&&markers.every(x=>x===marker(k)):!markers.length,'source child');
   check(hasSchool?links===1&&parts.includes('school'):links===0&&!parts.includes('school')&&!parts.includes('proof'),'source scope');
   if(earlier){
     check(s.length===2&&v.order==='LI,LI'&&levels.join()===own+','+grade,'order and levels');
     check(s[0]?.iso===day&&s[1]?.iso===school&&s[0]?.text.includes('Big Quest')&&s[0]?.text.includes(dayText(day,lang))&&s[1]?.text.includes(dayText(school,lang))&&s[1]?.text.includes(de?'Evaluation der Schule':'School evaluation'),'labels and dates');
     check(s[0]?.fill&&!s[0]?.border&&!s[1]?.fill&&s[1]?.border>0&&s[0]?.y<s[1]?.y,'badge geometry');
     check(!s.some(x=>x.line),'line');
     check(before&&v.dates[0]?.includes(dayText(day,lang)),'attribution');
     check(!/Lernziel bestätigt|Learning goal confirmed|Reached in Big Quest|In Big Quest erreicht/.test(raw),'no invented goals');
     // R02 §2 requires authorized details to remain accessible. Report the visible extra separately.
     v.extraProof=parts.includes('proof');
     check(parts.join()===(['RS','C'].includes(grade)?'school,proof,data,guide':'school,data,guide'),'authorized details');
   }else{
     check(!before,'false chronology');
     check(hasSchool?levels[0]===grade&&levels.at(-1)===own:levels.join()===own,'regular chronology');
     if(k==='Unknown')check(/nicht bekannt|unavailable/.test(s.at(-1)?.text),'unknown date');
     if(k==='FutureSchool')check(!s.some(x=>x.text.includes(dayText(schoolDay,lang))),'future date');
   }
   Object.assign(seen,v);
   if(mode==='smoke')console.log(k,JSON.stringify(v));
   if(viaTile&&mode==='integration'){
     const badge=await L(card+' > summary .bq-quest-mark').first().innerText();
     check(seen.tile===own&&badge===own,'integrated rating');seen.topic=badge;
   }
   if(keyboard){
     const result=[];
     for(const part of parts){
       const d=L(card+' details[data-part='+part+']'),summary=d.locator(':scope > summary');
       await summary.focus();const states=[];
       for(const key of ['Enter','Space','Space','Enter']){
         await p.keyboard.press(key);
         const state=await summary.evaluate(n=>({open:n.parentElement.open,focus:n.matches(':focus'),content:n.parentElement.innerText.length>n.innerText.length,
          single:n.closest('[data-parent-quest]').querySelectorAll('details[data-part][open]').length}));
         const opened=states.length%2===0;
         check(state.focus&&state.open===opened&&state.single===Number(opened)&&(!opened||state.content),'key '+part+' '+key);
         if(part==='proof'&&state.open&&earlier)seen.proof=(await d.innerText()).replace(/\s+/g,' ');
         states.push(state.open?1:0);
       }
       result.push(part+'='+states.join(''));
     }
     seen.keys=result;
     if(hasSchool&&links===1){
       const control=L(card+' [data-part=school] > summary');
       await control.press('Space');await p.keyboard.press('Tab');
       seen.tab=await L(source+':focus').count();check(seen.tab===1,'source tab');
       if(!seen.tab)await L(source).focus();
       await p.keyboard.press('Enter');const target=L('[data-psdetrow]:not([hidden])');await target.waitFor();
       seen.source=(await target.innerText()).includes(marker(k));check(seen.source,'source destination');
       await p.goBack();await L(card+'[open]').waitFor();await frame();
       seen.returned=await L(source+':focus').count()===1&&await selected()===child(k)&&await L(card+' [data-part=school][open]').isVisible();
       seen.focusVisible=await L(source).evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight});
       check(seen.focusVisible,'return outside viewport');
       check(seen.returned,'return context');
       if(mode==='full'&&width===390&&lang==='de'&&k==='A2'&&role==='teacher')await photo(card,'Quelle-'+config);
     }
   if(mode==='full'&&restricted&&lang==='de'&&width===390)await photo(card,'Lernen-'+config);
     if(restricted){
       await route(k,'evaluation/M-N1');await L('#pEvaluations').waitFor();
       seen.directAbsent=await L('[data-psdetrow]').count()===0&&!(await L('#aboutBody').textContent()).includes('Synthetic evidence');
       check(seen.directAbsent,'direct source rights');
     }
   }
   if(mode==='integration'&&width===1280&&lang==='en'&&k==='CM'&&role==='parent'&&theme==='dark')await photo(card,'CM-'+config);
   record(k,seen,checks);
   if(mode!=='smoke'&&k==='A1'&&role==='parent'&&width===390&&lang==='de'&&theme==='light'){
     // Disposable browser-only mutations. No product file or storage change.
     const list=L(card+' .qh-history ol');
     const state=()=>list.evaluate(el=>{
       const a=el.firstElementChild,css=getComputedStyle(a,'::after');
       return {extra:[...el.childNodes].filter(n=>n.nodeType===3?n.textContent.trim():n.tagName!=='LI').length,
        line:css.display!=='none'&&css.visibility!=='hidden'&&css.content!=='none'&&parseFloat(css.width)>0&&css.opacity!=='0'};
     });
     const original=await state();
     await list.evaluate(el=>el.firstElementChild.after('Synthetic interruption'));
     const inserted=await state();
     await list.evaluate(el=>el.firstElementChild.nextSibling.remove());
     const style=await p.addStyleTag({content:'#parent-quest-numbers .qh-history li:first-child::after{display:block!important;content:""!important;border:2px solid red!important;}'});
     const connected=await state();await style.evaluate(e=>e.remove());const restored=await state();
     record('mutation',{original,inserted,connected,restored},
       !original.extra&&!original.line&&inserted.extra===1&&connected.line&&!restored.extra&&!restored.line?[]:['mutation control']);
   }
 }
 try{
   phase='login';await p.clock.setFixedTime(new Date(clock));await login(child('A1'),'student');
   await p.evaluate(data=>{for(const {prefix,values} of data)for(const [k,v] of Object.entries(values))localStorage.setItem(prefix+k,JSON.stringify(v))},data);
   role='parent';await login(parent);const before=await snap();
   const configs=mode==='smoke'?[['de',390,'light']]:['de','en'].flatMap(lang=>[390,820,1280].flatMap(w=>['light','dark'].map(t=>[lang,w,t,w===820?1.5:1])));
   for(const cfg of configs){
     await configure(cfg);
     for(const k of ids.filter(k=>k!=='Stranger')){
       const keyboard=['A1','A2','A3'].includes(k)&&font===1;
       if(keyboard){
         await A.elternKindWaehlen(p,child(k));await frame();
         const stale=await L('#aboutBody').evaluate(e=>e.querySelectorAll('[data-parent-quest],[data-psdetrow]').length);
         record('switch-'+k,{stale},stale===0&&await selected()===child(k)?[]:['stale card or child']);
       }
       await probe(k,keyboard,keyboard&&k==='A1');
     }
     await L('#pBack').press('Enter');await L(tile).waitFor();
     record('overview',{},await selected()===child('FutureSchool')?[]:['wrong child']);
   }
   await denied('Stranger','fach/maths/numbers');await denied('Stranger','evaluation/M-N1');
   await route('A1','');await L('#pMenu').waitFor();
   await A.elternMenueAktion(p,'#parentClose');await L('#home:not([hidden])').waitFor();
   role='teacher';await login(teacher);
   for(const cfg of configs.filter(([,w,t])=>w===390&&t==='light'||w===1280&&t==='dark')){
     await configure(cfg);
     await route('SchoolOnly');await L('#pBack').waitFor();
     const restrictedSchool=await L('#aboutBody').evaluate(e=>e.querySelectorAll('[data-parent-quest],[data-grade-score]').length);
     record('SchoolOnly-no-learning',{cards:restrictedSchool},restrictedSchool===0?[]:['learning without scope']);
     await probe('A2',true);
     await A.elternKindWaehlen(p,child('A1'));await probe('A1',true);
     for(const k of ['A3','Same','Later'])for(const path of ['fach/maths/numbers','evaluation/M-N1'])await denied(k,path);
     await route('A2','fach/maths');await L(card).waitFor();
   }
   const after=await snap();
   meta.storageChanges=after.flatMap((v,i)=>v.flatMap((x,j)=>x!==before[i][j]?[ids[i]+'-'+['ev','attempts','due','gaps'][j]]:[]));
   meta.errors=fehler.length;
 }finally{await ctx.close()}
}
try{await run()}catch(e){meta.blocked={phase,error:e.message.split('\n')[0]};console.error(meta.blocked,e.stack.split('\n').slice(-5).join('\n'))}
finally{
 await browser.close();await new Promise(r=>server.close(r));
 meta.after=status();meta.durationMs=Date.now()-start;meta.failures=rows.filter(x=>x.fail.length).length;
 process.exitCode=(meta.blocked||meta.errors!==0||meta.failures||meta.storageChanges.length||meta.before.sha!==meta.after.sha||meta.before.css!==meta.after.css)?1:0;
 meta.exit=process.exitCode;save();console.log({n:rows.length,fail:meta.failures,storage:meta.storageChanges,errors:meta.errors,duration:meta.durationMs});
}
