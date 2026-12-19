import {chromium} from 'playwright';
import fs from 'node:fs';
import {randomBytes,createHash} from 'node:crypto';
import {elternMenueAktion} from './app/tests/app-hilfen.mjs';
const stage=process.argv[2]||'alt',lang=process.argv[3]||'de',short=process.argv.includes('quick');
const historical=stage==='historie';
const root=stage==='alt'?'nova-original':'app';
const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await import('./'+root+'/tests/konten-hilfen.mjs');
const {gestaltungEinsetzen}=await import('./'+root+'/werkzeug/gestaltung.mjs');
const {schriftenEinsetzen,schriftenLesen}=await import('./'+root+'/werkzeug/schriften.mjs');
const hash=x=>createHash('sha256').update(x).digest('hex');
const source=()=>hash(fs.readFileSync(root+'/index.html'));
const sha=source();
const reference='<svg width="22" height="22" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="26" r="20" fill="#db3546"/><circle cx="22" cy="26" r="15.7" fill="#fffdf4"/><circle cx="22" cy="26" r="11.4" fill="#db3546"/><circle cx="22" cy="26" r="7.1" fill="#fffdf4"/><circle cx="22" cy="26" r="3.3" fill="#db3546"/><path d="M22 26L40 8" stroke="#fffdf4" stroke-width="5.6" stroke-linecap="round"/><path d="M22 26L41 7" stroke="#153964" stroke-width="3.8" stroke-linecap="round"/><path d="M32 15V8L40 0L41 7L48 8L40 16Z" fill="#2169bb"/><path d="M33 15L41 7L48 8L40 16Z" fill="#12396b"/></svg>';
const kid='nova-test-kind',parent='nova-test-adult',teacher='nova-test-school';
const secret=()=>randomBytes(16).toString('hex');
const codes=[secret(),secret(),secret()];
const users=await Promise.all([konto(kid,'student',codes[0]),konto(parent,'parent',codes[1],{kinder:[kid]}),konto(teacher,'teacher',codes[2])]);
const day='2026-10-27',reached='2026-11-28',held='2026-12-04',rule='independent-first.v1';
const tasks=[{day,area:'math',title:'Synthetic evaluation',std:{'M-N1':'C','M-N2':'M','M-N3':'C','M-N4':'C'},quests:['numbers','detective','round','wordprob'],focusNext:['numbers']}];
if(historical)Object.assign(tasks[0].std,{'M-N3':'E','M-N4':'M'});
const schule={version:1,kinder:{[kid]:{asOf:day,tasks}}};
const server=await kontenServer({users},{schule,anpassen:html=>schriftenEinsetzen(gestaltungEinsetzen(html),schriftenLesen(root)).toString()});
const id=x=>server.konten.users.find(u=>u.user===x).id;
const trace=done=>{
 const first=Array.from({length:6},(_,i)=>({ok:i!==5,level:2,independent:i!==5}));
 return {rule,total:done?12:6,complete:true,first,recent:first,groups:[],checks:done?first:[],reached:{day:reached,kind:'reached'},...(done?{held:{day:held,rule}}:{})};
};
const gaps={active:'M-N1',hold:{},closed:{'M-N3':{at:held,by:'app',schoolDay:day,quest:'round'}},journey:{'M-N3':{schoolDay:day,quests:{round:trace(true)}},'M-N4':{schoolDay:day,usedAfter:'',quests:{wordprob:trace(false)}}}};
if(historical)gaps.closed['M-N4']={at:held,by:'parents',schoolDay:day,quest:'wordprob'};
const ev=Object.fromEntries(['round','wordprob'].map(k=>[k,Array.from({length:k==='round'?12:6},(_,i)=>[i<6?reached:held,2,+(i%6!==5),i%6!==5])]));
const attempts=Object.entries(ev).flatMap(([skill,x])=>x.map(([day,level,ok],i)=>({day,level,ok:!!ok,skill,attempt:1,qid:'synthetic-'+skill+i,help:false})));
const fixture={name:'Mia',unlocked:['numbers','round','combos','wordprob','detective'],gaps,ev,attempts,due:[],grants:[{id:'nova-grant',by:id(parent),grantee:id(teacher),scope:['learning','school'],from:'2026-11-15',until:'2027-01-03'}]};
const browser=await chromium.launch();
const {ctx,page:p,fehler}=await oeffnen(browser,server,{viewport:{width:820,height:980},reducedMotion:'reduce'});
await p.clock.setFixedTime(new Date('2026-12-13T12:00:00Z'));
p.setDefaultTimeout(30000);
const data={sha,stage,lang,browser:browser.version(),fixture:hash(JSON.stringify({tasks,ev,gaps,attempts})),rows:[]};
const dir='nova-'+stage+(short?'-quick':'');fs.mkdirSync(dir,{recursive:true});
const key=async l=>{await l.focus();await l.press('Enter')};
const switchLanguage=async()=>await elternMenueAktion(p,'[data-plang="'+lang+'"]');
const mode=async(width,zoom,theme)=>{
 await p.setViewportSize({width,height:width===390?844:980});
 await p.emulateMedia({colorScheme:theme});
 await p.evaluate(async z=>{let s=document.documentElement.style;s.removeProperty('--bq-font-size');s.removeProperty('font-size');
 const base=parseFloat(getComputedStyle(document.body).fontSize);
 if(z===150){s.setProperty('--bq-font-size',base*1.5+'px');s.fontSize='150%'}
 await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},zoom);
};
const shot=async(role,locator,width,z,t)=>{
 const id=[lang,width,z,t,role].join('-');
 await locator.waitFor({state:'visible'});
 const info=await locator.evaluate((e,ref)=>{
  const desired=new DOMParser().parseFromString(ref,'image/svg+xml').documentElement;
  const shape=x=>[x.tagName,...Array.from(x.attributes).map(a=>a.name+'='+a.value).sort()].join('|');
  const icons=[...e.querySelectorAll('svg[data-goal-status]')].filter(s=>s.getBoundingClientRect().width>0).map(s=>{
   const state=s.dataset.goalStatus,r=s.getBoundingClientRect(),parts=[...desired.children].filter(x=>state==='held'||x.tagName==='circle');
   return {state,match:JSON.stringify(parts.map(shape))===JSON.stringify([...s.children].map(shape))&&s.getAttribute('viewBox')==='0 0 48 48',size:[r.width,r.height],label:s.getAttribute('aria-label'),role:s.getAttribute('role'),hidden:!!s.closest('[aria-hidden=true]')};
  });
  const nodes=[e,...e.querySelectorAll('*')].filter(x=>x instanceof HTMLElement&&x.clientWidth&&x.scrollWidth>x.clientWidth+1&&x.getBoundingClientRect().width);
  return {size:[e.offsetWidth,e.offsetHeight],icons,overflow:nodes.map(x=>[x.tagName,String(x.className).slice(0,42),x.scrollWidth-x.clientWidth]),font:getComputedStyle(document.body).fontSize,theme:document.documentElement.dataset.theme,text:e.innerText};
 },reference);
 if(stage!=='alt'){
   if(role==='glance')info.spacing=await locator.evaluate(e=>{
    const v=e.querySelector('svg[data-goal-status]'),s=v.parentElement,r=v.getBoundingClientRect(),b=s.getBoundingClientRect(),n=s.nextElementSibling.getBoundingClientRect(),o=s.parentElement.getBoundingClientRect();
    return {svg:r.width,wrapper:b.width,gap:n.left-r.right,left:r.left-o.left,overflow:getComputedStyle(s).overflow}
   });
   const ax=await locator.ariaSnapshot();
   info.ax=ax.split('\n').filter(x=>x.includes('img ')||x.includes('button ')).join(' ');
   info.line=await locator.locator('.goal-line').evaluateAll(nodes=>nodes.filter(x=>x.offsetWidth).map(x=>[x.innerText,getComputedStyle(x).marginTop,getComputedStyle(x).lineHeight,!!x.querySelector('strong')]));
 }
 const file=id+'.png';
 const bytes=await locator.screenshot({path:dir+'/'+file,animations:'disabled'});
 data.rows.push({id,file,role,width,z,t,hash:hash(bytes),...info});
 if(short||info.overflow.length||info.icons.some(i=>!i.match))console.log(id,info.size,info.font,info.icons.map(i=>i.state+(i.match?'+':'-')),JSON.stringify(info.overflow),info.text.slice(0,60));
};
async function matrix(items){
 if(historical||stage==='faq'&&items[0][0]!=='faq')return;
 for(const width of (short?[390]:[390,820,1280]))for(const z of (short?[150]:[100,150]))for(const t of (short?['dark']:['light','dark'])){
  await mode(width,z,t);
  for(const [role,selector] of items)await shot(role,p.locator(selector),width,z,t);
 }
 await mode(820,100,'light');
}
try{
 await anmelden(p,'student',kid,codes[0]);await passwortSetzen(p,secret());await p.locator('#home:not([hidden])').waitFor();
 await p.evaluate(({prefix,fixture})=>{for(const [k,v]of Object.entries(fixture))localStorage.setItem(prefix+k,JSON.stringify(v))},{prefix:'bq2_'+id(kid)+'__',fixture});
 await key(p.locator('#subjects .subject').filter({hasText:'Maths'}).first());
 await matrix([['child','#subjectBody [data-item=numbers]'],['child-held','#subjectBody [data-item=round]']]);
 await p.locator('#subjectBack').click();
 const focus=async mode=>p.evaluate(({prefix,mode})=>{localStorage.setItem(prefix+'focusManual',JSON.stringify(['detective']));localStorage.setItem(prefix+'focusMode',JSON.stringify(mode))},{prefix:'bq2_'+id(kid)+'__',mode});
 await focus('manual');
 await key(p.locator('#subjects .subject').filter({hasText:'Maths'}).first());
 await matrix([['focus','#subjectBody [data-item=detective]']]);
 await focus('auto');
 await p.locator('#subjectBack').click();
 await p.locator('#adultBtn').click();await anmelden(p,'adult',parent,codes[1]);await passwortSetzen(p,secret());await p.locator('#pMenu').waitFor();await switchLanguage();
 await matrix([['glance','#pGlance'],['subject','[data-psubj=maths]'],['legend','#pWhere .plegend']]);
 await key(p.locator('[data-psubj=maths]'));
 await matrix([['topics','.plegend:visible']]);
 if(historical){
  for(const [rating,k] of [['M','wordprob'],['E','round']]){
   const card=p.locator('#parent-quest-'+k);await key(card.locator(':scope > summary'));
   const record=card.locator('[data-part=history]');
   if(await record.count()!==1 || await record.evaluate(e=>e.open) || await card.locator('[data-part=proof],svg[data-goal-status],.goal-line').count())throw Error('history mismatch '+rating);
   await key(record.locator('summary'));
   await mode(390,150,'dark');
   await shot('history-'+rating,card,390,150,'dark');
   await record.locator('summary').press('Space');
   if(!await record.evaluate(e=>!e.open&&document.activeElement===e.querySelector('summary'))) throw Error('history focus '+k);
   await card.locator(':scope > summary').press('Space');
  }
  await elternMenueAktion(p,'#pHelp');
  await key(p.locator('#pQuickAnswers > summary'));await key(p.locator('[data-faq=goal] > summary'));
  const anchor=p.locator('[data-faq=goal] p > #pGoalManual');
  if(!await anchor.evaluate(a=>a.previousSibling?.textContent.trim().length>20))throw Error('link outside paragraph');
  await key(anchor);
  await p.locator('[data-manual-chapter=practice-focus]').waitFor({state:'visible'});
  data.link=true;
 }else{
 const cards=[['none','detective'],['open','numbers'],['reached','wordprob'],['held','round']];
 for(const [role,k] of cards){
  const card=p.locator('#parent-quest-'+k);await key(card.locator(':scope > summary'));
  const detail=card.locator('[data-part=proof]');
  console.log(role,await detail.count(),await detail.evaluateAll(es=>es.map(e=>e.open)));
  if(await detail.count()!==Number(role!=='none')||await detail.evaluateAll(es=>es.some(e=>e.open)))throw Error('default '+k);
  await matrix([[role,'#parent-quest-'+k]]);
  if(await detail.count()){
   await key(detail.locator('summary'));await matrix([[role+'-proof','#parent-quest-'+k+' [data-part=proof]']]);
   await detail.locator('summary').press('Space');
   if(!await detail.evaluate(e=>!e.open&&document.activeElement===e.querySelector('summary'))) throw Error('focus '+k);
  }
  await card.locator(':scope > summary').press('Space');
 }
 await elternMenueAktion(p,'#pPractice');
 await matrix([['practice','[data-practice-panel]']]);
 await elternMenueAktion(p,'#pHelp');
 await key(p.locator('#pQuickAnswers > summary'));await key(p.locator('[data-faq=goal] > summary'));
 await matrix([['faq','[data-faq=goal]']]);
 await p.evaluate(()=>{location.hash='#eltern/handbuch/practice-focus'});
 const chapter=p.locator('[data-manual-chapter=practice-focus]');
 await chapter.waitFor({state:'visible'});
 const target=chapter.locator('[data-learning-goals] details:first-of-type');
 if(await target.count()&&!await target.evaluate(e=>e.open))await key(target.locator(':scope > summary'));
 if(stage!=='alt'&&!await target.evaluate(e=>e.open))throw Error('manual');
 await matrix([['manual','[data-manual-chapter=practice-focus]']]);
 await elternMenueAktion(p,'#parentClose');
 await p.locator('#home:not([hidden])').waitFor();
 await p.locator('#adultBtn').click();await anmelden(p,'adult',teacher,codes[2]);await passwortSetzen(p,secret());await p.locator('#pMenu').waitFor();await switchLanguage();
 await p.evaluate(key=>{location.hash='#eltern/fach/maths/round?kind='+encodeURIComponent(key)},id(kid));
 await matrix([['teacher','#parent-quest-round[open]']]);
 }
} catch(e){console.error(e.message,await p.evaluate(()=>location.hash+' '+document.body.innerText.slice(0,260)));process.exitCode=1}
finally{console.log('end',data.rows.length,fehler);data.errors=fehler;data.end=source();fs.writeFileSync(dir+'/'+lang+'.json',JSON.stringify(data,null,2));await browser.close();server.close()}
