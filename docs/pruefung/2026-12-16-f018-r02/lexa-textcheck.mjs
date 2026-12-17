// #440 F-018-US01 R02. Run with Node, the app root and the original R07.2 HTML.
// All accounts, dates, source content and answers are synthetic. No external traffic.
import {chromium} from 'playwright';
import {resolve,join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const [appArg,guideArg,fixtureArg]=process.argv.slice(2);
assert(appArg&&guideArg,'node lexa-textcheck.mjs APP_ROOT R07.2.html [f018-fixture.mjs]');
const root=resolve(appArg),guide=resolve(guideArg);
const fixture=fixtureArg?resolve(fixtureArg):fileURLToPath(new URL('./f018-fixture.mjs',import.meta.url));
const sha=file=>createHash('sha256').update(readFileSync(file)).digest('hex');
const fingerprint=()=>({index:sha(join(root,'index.html')),fixture:sha(fixture),guide:sha(guide)});
const version=fingerprint();
assert.equal(version.guide,'d359759254f789220e7c543daefd2a3eb869a5c5c4d7bf684b550e9305d1cca2');
console.log(process.version,version);
const {cases,input,openFixture}=await import(pathToFileURL(fixture));
const {expand}=await import(pathToFileURL(join(root,'tests/paket-s-teil3-schritt1-hilfen.mjs')));
const clean=s=>s.trim().replace(/\s+/gu,' ');
const languages=['en-US','de'],viewport={width:820,height:1200};
const ids=['Z01','Z02','Z03','Z04','Z05','Z07','Z08','Z09','Z10','Z11','Z12'];
assert.deepEqual(Object.keys(cases),ids);

async function readReference(){
 const browser=await chromium.launch();
 try{
  console.log('Chromium',browser.version());
  const page=await browser.newPage({viewport,locale:'de-DE',timezoneId:'UTC'});
  const url=pathToFileURL(guide).href;
  await page.route('**/*',r=>r.request().url()===url?r.continue():r.abort());
  await page.goto(url+'#seite-2');
  const frame=page.frameLocator('iframe[data-seven]').first();
  const card=frame.locator('#cards > article.card'),all={};
  await card.waitFor();
  for(const lang of languages){
   if(await frame.locator('html').getAttribute('lang')!==lang)await frame.locator('#lang').click();
   assert.equal(await frame.locator('html').getAttribute('lang'),lang);
   for(const [index,id] of ids.entries()){
    const group=index<5?'0':index<8?'1':'2';
    if(await frame.locator('#caseGroup').inputValue()!==group)await frame.locator('#caseGroup').selectOption(group);
    await frame.locator('#switcher [data-i="'+index+'"]').click();
    assert.equal(await card.locator('details[open]').count(),0);
    const rec={closed:clean(await card.innerText()),details:{}};
    for(const entry of await card.locator('details').all()){
     const part=await entry.getAttribute('data-part'),summary=entry.locator('summary');
     await summary.click();
     rec.details[part]=(await entry.innerText()).split(/\n+/gu).map(clean);
     if(part==='school'){
      await entry.locator('button').click();
      await frame.locator('dialog[open] button').click();
     }
     await summary.click();
    }
    all[id+' '+lang]=rec;
   }
  }
  return all;
 }finally{await browser.close()}
}
const reference=await readReference();
async function capture(card,probeSource=false){
 const lang=await card.getAttribute('lang');
 const header=clean(await card.locator(':scope > summary').first().innerText());
 const closed=clean(await card.innerText());
 const summaries=await card.locator('details > summary').all();
 const details=[];
 for(const text of summaries){
  if(!await text.isVisible())continue;
  const entry=text.locator('..');
  const label=clean(await text.innerText());
  await text.evaluate(e=>e.click());
  assert.equal(await entry.evaluate(e=>e.open),true);
  const detail={part:(await entry.getAttribute('data-part'))||await entry.getAttribute('class'),label,text:clean(await entry.innerText())};
  for(const s of await entry.locator('details > summary').all()){
   if(!await s.isVisible())continue;
   const node=s.locator('..');
   if(await node.evaluate(e=>e.open))continue;
   await s.evaluate(e=>e.click());
   (detail.extra??=[]).push(clean(await node.innerText()));
   await s.evaluate(e=>e.click());
  }
  if(probeSource&&detail.part==='school'){
    const page=card.page();
    const source=entry.locator('[data-pevaluation]').first();
    await source.click();
    const view=page.locator('[data-psdetrow]:not([hidden])').first();
    await view.waitFor();
    detail.source=clean(await view.innerText());
    await page.goBack();
    await card.locator('[data-pevaluation]:focus').waitFor();
    assert.equal(await entry.evaluate(e=>e.open),true);
  }
  await text.evaluate(e=>e.click());
  assert.equal(await entry.evaluate(e=>e.open),false);
  details.push(detail);
 }
 return {lang,header,closed,details};
}
const variants={
 inProgress:data=>{
    const v=data.gaps.journey['M-N1'].quests.numbers;
    data.gaps.closed={};delete v.held;delete v.later;
    v.total=8;
    data.ev.numbers=data.ev.numbers.slice(0,8);
    data.ev.numbers[7][2]=0;data.ev.numbers[7][3]=false;
    data.attempts=data.attempts.filter(a=>Number(a.qid.split('-')[1])<8);
    data.attempts.find(a=>a.qid==='synthetic-7').ok=false;
    v.checks=[{level:2,ok:true,independent:true},{level:2,ok:false,independent:false}];
    v.recent=v.first.slice(2).concat(v.checks);
 },
 noName:d=>{d.name=''},
 noNameMixed:d=>{d.name='';d.ev.numbers[1][1]=d.attempts[1].level=1},
 noNameWrong:d=>{d.name='';d.ev.numbers=d.ev.numbers.slice(-1);d.attempts=d.attempts.slice(-1)},
 unknownHelp:d=>{d.attempts=[...d.attempts,{...d.attempts[0],attempt:2,ok:false,help:true,solutionShown:true}]},
 fiveOfSix:d=>{d.gaps.journey['M-N1'].quests.numbers.checks[0]={level:2,ok:false,independent:false};d.ev.numbers[6][2]=0;d.ev.numbers[6][3]=false;d.attempts.find(a=>a.qid==='synthetic-6').ok=false;d.gaps.journey['M-N1'].quests.numbers.recent[0]={level:2,ok:false,independent:false}},
 schoolOnly:d=>{d.ev.numbers=[];d.attempts=[]},
 specialName:d=>{d.name='Max'},
 longName:d=>{d.name='Test & <B> „Alex“'},
 single:d=>{d.ev.numbers=d.ev.numbers.slice(0,1);d.attempts=d.attempts.slice(0,1)},
 singleWrong:d=>{d.ev.numbers=d.ev.numbers.slice(-1);d.attempts=d.attempts.slice(-1)},
 mixed:d=>{for(let i=3;i<6;i++)d.ev.numbers[i][1]=d.attempts[i].level=1},
 noneAtGrade:d=>{for(let i=0;i<6;i++)d.ev.numbers[i][1]=d.attempts[i].level=1},
 shownBefore:d=>{d.ev.numbers=[['2026-12-12',1,0,false]];d.attempts=[{...d.attempts[0],attempt:0,help:true,ok:false,solutionShown:true,beforeTry:true}]},
 unknownStamp:d=>{d.ev.numbers.forEach(r=>r[0]=null);d.attempts.forEach(r=>r.day=null)},
 partial:d=>{d.attempts=d.attempts.slice(-2)},
};
const extraCases={
 Z01:['noName','fiveOfSix','inProgress'],
 Z04:['noName'],
 Z08:['noName','noNameWrong','noNameMixed','single','singleWrong','shownBefore','unknownStamp'],
 Z09:['noName','specialName','longName','mixed','noneAtGrade','unknownStamp','partial','unknownHelp'],
 Z10:['schoolOnly','single','singleWrong']
};
let compared=0,sources=0,probes=0;
function verifyReference(id,lang,c){
 const expected=reference[id+' '+lang];
 assert.equal(c.lang,lang);
 // The remaining actions and help section belong only to the actual product.
 assert.ok(c.closed.startsWith(expected.closed),id+' '+lang+' '+c.closed);
 const parts=Object.keys(expected.details);
 assert.deepEqual(c.details.slice(0,parts.length).map(d=>d.part),parts);
 for(const part of parts){
  const detail=c.details.find(d=>d.part===part),lines=expected.details[part];
  assert.equal(detail.label,lines[0]);
  if(part==='guide')assert.equal(detail.text,lines.join(' '));
  if(part==='school'){
   assert.ok(detail.source.includes(lines[2])&&detail.text.includes(lines[2]));
   sources++;
  }
  if(part==='proof')assert.ok(detail.text.startsWith(lines.join(' ')));
  if(part==='data'){
   // The synthetic inputs don't record availability/non-use of solutions
   // or a matching review task. Compare the scored section up to the help rows.
   for(const line of lines){
    if(/^(Aufgerufene Hilfen|Help requested)/u.test(line))break;
    assert.ok(detail.text.includes(line),id+' '+lang+' '+line);
   }
   if(id==='Z12')assert.equal(detail.text,lines.join(' '));
  }
 }
 if(id==='Z05'){
  const proof=c.details.find(d=>d.part==='proof').text;
  assert.ok(proof.includes(lang==='de'?'0 von 6 bearbeitet':'0 of 6 completed'));
  assert.doesNotMatch(proof,/0 von 6 beim ersten|0 of 6 correct/u);
 }
 compared++;
}
function verifyAdditional(id,lang,item){
 const de=lang==='de',text=item.closed;
 const details=item.details.map(x=>[x.text,...(x.extra||[])].join(' ')).join(' ');
 const mode=id.split(' ')[1];
 const all=text+' '+details,tests={};
 if(mode==='inProgress'){
  assert.ok(details.includes(de?'2 von 6 bearbeitet · 1 von 2 beim ersten Versuch':'2 of 6 completed · 1 of 2 correct on the first try'));
  return;
 }
  tests.literal=!/(undefined|NaN|\[Name\]|\[object Object\]|Invalid Date|1970-01-01)/.test(all);
  if(mode.startsWith('noName')){
    tests.neutral=!/(Mia|synthetic-proof|Synthetic Child)/.test(text);
    tests.help=text.includes(de?'So können Sie Ihrem Kind helfen':'How you can help your child');
  }
  switch(mode){
   case 'noNameMixed':
    tests.window=text.includes(de?'3 von 6':'3 of 6')&&text.includes(de?'1 von 2':'1 of 2')&&/Klassenniveau|grade.level/i.test(text);
    break;
   case 'specialName':tests.inflection=text.includes(de?'Aus Max’ Übungen':'Based on Max’s practice');break;
   case 'longName':tests.escaping=text.includes('Test & <B> „Alex“');break;
   case 'single':case 'singleWrong':
    tests.singular=de?/1 Aufgabe(?!n)/.test(text):/1 grade-level question(?!s)/.test(text);
    tests.premature=!text.includes('%');break;
   case 'mixed':
    tests.window=/100 ?%/.test(text)&&text.includes(de?'3 von 3':'3 of 3');
    tests.m=de?text.includes('6 gewertete Antworten auf Klassenniveau'):text.includes('6 scored grade-level answers');
    tests.c=text.includes('Consolidating (C)');break;
   case 'noneAtGrade':tests.window=!text.includes('%')&&/Klassenniveau|grade.level/i.test(text);
    tests.c=text.includes('Consolidating (C)');break;
   case 'shownBefore':tests.count=text.includes(de?'1 von 6':'1 of 6')&&!text.includes('%');
    tests.erroneousAttribution=!/Mia (answered|hat)|Mia (requested|rief)/.test(text);
    tests.available=details.includes(de?'vor dem ersten Versuch angezeigte Lösung':'Viewing an answer before trying');break;
   case 'unknownStamp':tests.timestamp=/nicht bekannt|unavailable/.test(text)&&!/12\.12\.2026|Dec 12, 2026/.test(text);break;
   case 'partial':tests.limited=/200|unvollständig|incomplete/.test(details);break;
   case 'unknownHelp':tests.intent=/Lösung angezeigt|Answer shown/.test(details)&&/automatisch|automatically/.test(details);break;
   case 'fiveOfSix':tests.proof=!/Alle 6 Folgeaufgaben|All 6 follow-up/.test(details)&&/5 (von|out of) 6/.test(details);break;
   case 'schoolOnly':tests.empty=!/(0 (von|of) 6|%|Lernziel bestätigt|Learning goal confirmed)/.test(text);break;
  }
 for(const [name,value] of Object.entries(tests))assert.ok(value,id+' '+lang+' '+name);
}
function verifyWording(id,lang,card){
 const de=lang==='de',proof=card.details.find(d=>d.part==='proof'),school=card.details.find(d=>d.part==='school');
 assert.equal(card.lang,lang);
 if(proof){
  assert.doesNotMatch(proof.text,/selbstständig|selbst im ersten|independently|independent success|Evaluation Evaluation/i);
  assert.ok(proof.text.includes(de?'beim ersten Versuch ohne erfasste Hilfe richtig':'correct on the first try with no recorded help'));
  if(id==='Z05'){
   assert.ok(proof.text.includes(de?'M erreichen':'Reach M'));
   assert.ok(proof.text.includes(de?'Lernziel bestätigen':'Confirm goal'));
   assert.doesNotMatch(proof.text,/Gehalten|\bHeld\b/u);
  }
 }
 if(school)assert.ok(school.text.includes('Strengths')&&!school.text.includes('Stärken'));
 if(id==='Z09 longName'&&de)assert.ok(card.closed.includes('Aus Übungen von Test & <B> „Alex“ in Big Quest'));
}
for(const id of ids){
 const env=await openFixture({root,id});
 try{
  const {page,show}=env;
  for(const lang of languages){
   const fig=await show({lang,viewport});
   // The common comparison helper closes groups. Re-render from the app
   // and check the native initial state before opening the groups individually.
   await page.evaluate(()=>window.__renderF018());
   await expand(page,'#parent-quest-numbers');
   assert.equal(await fig.locator('details[open]').count(),0);
   const item=await capture(fig,true);
   verifyReference(id,lang,item);
   verifyWording(id,lang,item);
  }
  for(const name of extraCases[id]||[]){
   const {data}=input(id);
   variants[name](data);
   await page.evaluate(data=>{
    const key=Object.keys(localStorage).find(k=>k.endsWith('__gaps')&&k.startsWith('bq2_'));
    if(!key)throw new Error('No synthetic storage key');
    for(const [k,v] of Object.entries(data))localStorage.setItem(key.slice(0,-4)+k,JSON.stringify(v));
   },data);
   for(const lang of languages){
    const c=await capture(await show({lang,viewport:{width:390,height:1100}}));
    verifyAdditional(id+' '+name,lang,c);
    verifyWording(id+' '+name,lang,c);
    probes++;
   }
  }
  assert.deepEqual(env.errors,[]);
  console.log(id,'OK');
 }finally{await env.close()}
}
assert.deepEqual(fingerprint(),version);
assert.deepEqual({compared,sources,probes},{compared:22,sources:14,probes:44});
console.log({compared,sources,probes});
