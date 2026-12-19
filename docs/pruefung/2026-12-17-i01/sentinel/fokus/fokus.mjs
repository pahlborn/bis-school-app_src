// Sentinel. Isolated synthetic parent with two linked learners plus an unlinked learner.
import {resolve} from 'node:path';
import {mkdirSync, writeFileSync,readFileSync} from 'node:fs';
import {createHash,randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
// node fokus.mjs <checkout> <commit> <new output directory>
const [base,expected,folder]=process.argv.slice(2),root=resolve(base),out=resolve(folder),mode='glance';
const pin={'793b95c5291056023b617595c33992253082731e':'c8aa775b87de281b4a584f64d2bc75efa38d0f174fe74c3c1236173577d39ba8',
 '6866027d6dc9a67aae8f28e65b76a01ef5720c14':'4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d'}[expected];
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const digest=f=>createHash('sha256').update(readFileSync(f)).digest('hex');
const app=resolve(root,'index.html'),start=Date.now(),sha=digest(app),head=git('rev-parse','HEAD');
assert.equal(sha,pin,'Different input version');const pre=git('status','--porcelain','--untracked-files=no');
assert.equal(pre,'');assert.equal(head,expected);
const H=await import(resolve(root,'tests/konten-hilfen.mjs')), A=await import(resolve(root,'tests/app-hilfen.mjs'));
const stamp='2026-12-10',kids=['synthetic-alfa','synthetic-beta','synthetic-unrelated'],parent='synthetic-grown';
const codes=[...kids,parent].map(()=>randomBytes(8).toString('hex')),pw=randomBytes(16).toString('hex');
const users=await Promise.all([...kids.map((k,i)=>H.konto(k,'student',codes[i])),H.konto(parent,'parent',codes[3],{kinder:kids.slice(0,2)})]);
const schule={version:1,kinder:{[kids[0]]:{asOf:stamp,tasks:[{day:stamp,area:'math',std:{'M-N1':'M','M-N3':'E','M-N4':'C'},quests:['numbers','round','combos','wordprob'],title:'Synthetic only',focusNext:['wordprob']}]}}};
const server=await H.kontenServer({users},{schule}),browser=await A.browserStarten(),ids=kids.map(name=>server.konten.users.find(x=>x.user===name).id);
const rows=[],meta={timeUTC:new Date(start).toISOString(),head,sha,mode,pre,node:process.version,
  browser:browser.version(),playwright:createRequire(import.meta.url)('playwright/package.json').version};
const card=k=>'#parent-quest-'+k, sum=k=>card(k)+' > summary', tile=s=>'#pWhere [data-psubj="'+s+'"]';
const setA={numbers:'11110',combos:'000000',wordprob:'11111100',detective:'110'};
const mkEv=data=>Object.fromEntries(Object.entries(data).map(([skill,v])=>[skill,[...v].map(bit=>[stamp,2,+bit,bit==='1'])]));
const makeData=(name,ev,locked=[],unlocked=[])=>({name,ev,attempts:Object.entries(ev).flatMap(([skill,v])=>v.map(([day,level,ok],i)=>({day,level,ok:!!ok,skill,attempt:1,qid:'synthetic-'+skill+i,help:false}))),locked,unlocked});
const data=[makeData('Synthetic Alpha',mkEv(setA),['library','poetry']),makeData('Synthetic Beta',mkEv({numbers:'000000'}),['round'],['times','fractions','area','elapsed','mass']),makeData('Synthetic Restricted',mkEv({numbers:'111111'}))];
const configs=[{width:390,height:850,lang:'de',theme:'light'},{width:1280,height:910,lang:'en',theme:'dark'}];
let conf;
async function check(cfg){
 const {width,height,lang,theme}=cfg;conf=width+'-'+lang+'-'+theme;
 const {page:p,ctx,fehler}=await H.oeffnen(browser,server,{viewport:{width,height},colorScheme:theme,timezoneId:'UTC',hasTouch:true,isMobile:width<500});
 p.setDefaultTimeout(15000);
 const L=sel=>p.locator(sel),frame=()=>p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
 const snap=sel=>L(sel).evaluate(el=>({focused:document.activeElement===el,active:document.activeElement.tagName,top:el.getBoundingClientRect().top,y:scrollY,height:el.getBoundingClientRect().height,open:!!el.closest('details')?.open,left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right,width:innerWidth,header:document.querySelector('.phdr')?.getBoundingClientRect().bottom}));
 const center=async sel=>{await L(sel).evaluate(el=>{el.scrollIntoView({block:'center'});el.focus({preventScroll:true})});await frame();return snap(sel)};
 const wait=async sel=>{await L(sel).waitFor();await frame()};
 try{
  await p.clock.setFixedTime(new Date('2026-12-13T12:00Z'));
  await H.anmelden(p,'student',kids[0],codes[0]);await H.passwortSetzen(p,pw);await wait('#home:not([hidden])');
  await p.evaluate(({ids,data})=>data.forEach((v,i)=>Object.entries(v).forEach(([k,x])=>localStorage.setItem('bq2_'+ids[i]+'__'+k,JSON.stringify(x)))),{ids,data});
  await L('#adultBtn').click();await H.anmelden(p,'adult',parent,codes[3]);await H.passwortSetzen(p,pw);await wait('#pMenu');
  await A.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');await wait(tile('maths'));
  // Match the source control from the navigation run, then collect focus independently of scroll.
  const link=L('#pGlance [data-pquest]:visible').first();
  const [k,s]=await link.evaluate(e=>[e.dataset.pquest,e.dataset.pquestSubject]);
  const selector='#pGlance [data-pquest="'+k+'"]:visible';
  const before=await center(selector);assert(before.focused);
  await p.keyboard.press('Enter');await wait(card(k)+'[open]');
  assert(p.url().includes('#eltern/fach/'+s+'/'+k));
  await p.goBack();await wait(selector);const after=await snap(selector);
  await p.waitForTimeout(300);const settled=await snap(selector);
  const position=[after,settled].every(v=>Math.abs(before.y-v.y)<2&&Math.abs(before.top-v.top)<2);
  const focus=after.focused&&settled.focused;
  rows.push({conf,k,s,before,after,settled,position,focus,errors:fehler.length});
  console.log(conf,k,s,before.y,after.y,settled.y,before.active,after.active,settled.active,position,focus);
 }finally{await ctx.close()}
}
try{
 mkdirSync(out);for(const cfg of configs)await check(cfg);
} catch(error){meta.invalid=error.message.split('\n')[0];console.error(meta.invalid);process.exitCode=2}
finally{
 await browser.close();await new Promise(r=>server.close(r));
 meta.ms=Date.now()-start;meta.post=git('status','--porcelain','--untracked-files=no');
 meta.endSha=digest(app);meta.endHead=git('rev-parse','HEAD');meta.script=digest(process.argv[1]);
 assert.equal(meta.post,pre);assert.equal(meta.endSha,sha);assert.equal(meta.endHead,head);
 if(!process.exitCode&&rows.some(r=>!r.focus||!r.position||r.errors))process.exitCode=1;
 meta.exit=process.exitCode||0;
 writeFileSync(out+'/fokus.json',JSON.stringify({meta,rows},null,2)+'\n');
}
