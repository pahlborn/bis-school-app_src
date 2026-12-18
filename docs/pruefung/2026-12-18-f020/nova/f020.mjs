// Nova · BQ:477:F020:UX:01 · nur synthetische Eingaben. Keinerlei Repository-Schreibzugriff.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const [phase,src,dest]=process.argv.slice(2);
const source=resolve(src),dir=resolve(dest,phase),ref=phase==='R07.21';
const hash=v=>createHash('sha256').update(v).digest('hex');
const now=()=>new Date().toISOString();
const pins={
  vor:['a124646f0365ec9583cce97c939cec94d606fab6','482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7'],
  nach:['6df312dbe9647e3386e82bf0e23d77c9850cd862','fb081b205599162858c15acf9af311bbd153369b28156c5302588640398a6ca8'],
  'R07.21':['2e5af3d1442f42890b132bea399b055ca586a355','e2b9fa8c02c2d35d6cfea326ccb099bcb264fbfa89a828c119bf644340a21742']
};
const git=(...args)=>execFileSync('git',['--no-optional-locks','-C',source,...args],{encoding:'utf8'}).trim();
function check(){
 const [sha,digest]=pins[phase];
 assert.equal(hash(read(ref?source:join(source,'index.html'))),digest);
 if(!ref){
  assert.equal(git('rev-parse','HEAD'),sha);
  assert.equal(git('status','--porcelain','--untracked-files=no'),'');
 }
}
check();mkdirSync(dir,{recursive:true});
const run={phase,pin:pins[phase],synthetic:true,started:now(),node:process.version,script:hash(read(process.argv[1])),input:{},errors:[]};
const cases=[
 ['D0','Z03',2,[]],['D1','Z01',0,['odd']],['D2','Z02',null,['odd','place']],
 ['D3','Z02',1,['more','odd','place']],['X1','Z01',0,['odd']]
];
const tasks={
  odd:['Which number is <b>odd</b>?',['8,150','8,148','8,149','8,152'],2],
  place:['What is the value of the <b>6</b> in <b>4,605</b>?',['60','600','6','6,000'],1],
  more:['What is 100 more than 4,052?',['4,053','4,062','5,052','4,152'],3]
};
// Gleiche synthetische Aufgaben und falsche Erstversuche wie in R07.21. Die Zuordnung fehlt absichtlich bei X1.
function seed(input,[tag,fixture,,list]){
 const {tasks:school,data}=input(fixture);
 const errors=data.attempts.filter(a=>a.attempt===1&&!a.ok);
 data.due=list.map((t,i)=>{
   const [prompt,options,answer]=tasks[t];
   const q={world:'numbers',kind:'mc',prompt,options,answer},id=[prompt,'',[...options].sort().join('/'),'',options[answer]].join('|');
   const attempt=errors.at(i-list.length);
   if(tag!=='X1')attempt.qid=id;
   attempt.response=options[0];
   return {id,q,box:0,at:attempt.day};
 });
 for(const attempt of data.attempts.filter(a=>a.attempt===1).slice(0,2))data.attempts.push({...attempt,attempt:2,solutionShown:true,help:true});
 return {tasks:school,data};
}
const widths=[320,390,820,1280],langs=['en','de'],themes=['light','dark'];
const viewport=width=>({width,height:5400});
const rows=[],texts=new Map();
const stamp=text=>{const key=hash(text).slice(0,16);if(texts.has(key))assert.equal(texts.get(key),text);texts.set(key,text);return key};
const shots=['D0-320-de-light-100','D1-390-de-light-100','D2-820-en-light-150','D3-1280-en-dark-100','D3-320-de-dark-150','X1-390-en-dark-100'];
function scaleText(card,factor){
 const all=[card,...card.querySelectorAll('*')];
 if(factor===1)for(const e of all){if(e.__old==null)e.removeAttribute('style');else e.setAttribute('style',e.__old);delete e.__old}
 else{
  const sizes=all.map(e=>parseFloat(getComputedStyle(e).fontSize));
  all.forEach((e,i)=>{e.__old=e.getAttribute('style');e.style.setProperty('font-size',sizes[i]*factor+'px','important')});
 }
}
function observe(card,ref){
 const $=s=>card.querySelector(s),box=e=>e.getBoundingClientRect(),css=e=>getComputedStyle(e),round=x=>Math.round(x*1000)/1000;
 const data=$('[data-part=data]'),guide=$('[data-part=guide]'),help=$(ref?'[data-part=support]':'.phelpq');
 const header=e=>e.querySelector(':scope > summary'),body=e=>e.querySelector(':scope > div');
 const text=e=>e?.innerText.trim().replace(/\s+/g,' ')||'';
 const visible=e=>!!e&&box(e).height>0&&box(e).width>0&&css(e).visibility==='visible';
 const due=ref?$('.due077'):[...body(data).children].find(e=>e.tagName==='P'&&/^(Reviews|Wiederholungen) · /.test(text(e)));
 const last=body(data).lastElementChild,table=data.querySelector('table');
 const examples=data.querySelectorAll('.pstuck li'),after=due?[...body(data).children].slice([...body(data).children].indexOf(due)+1):[];
 const countStart=due||last;
 const summary=[header(data),header(guide),header(help)];
 const geometry=e=>{const c=css(e);return [round(box(e).width),round(box(e).height),c.fontFamily,c.fontSize,c.fontWeight,c.lineHeight,c.color,c.borderTop].join('/')};
 const overflow=e=>Math.max(0,...[e,...e.querySelectorAll('*')].filter(n=>visible(n)&&n.clientWidth>0).map(n=>Math.max(n.scrollWidth-n.clientWidth,box(n).right-box(e).right,box(e).left-box(n).left)));
 const cardCopy=card.cloneNode(true);
 // Detached copy only. Remove the old list and its own heading, normalize the opaque child key of the evaluation link.
 for(const ul of cardCopy.querySelectorAll('[data-part=data] .pstuck')){
   if(ul.previousElementSibling?.tagName==='H3')ul.previousElementSibling.remove();ul.remove();
 }
 for(const a of cardCopy.querySelectorAll('a[data-pevaluation]'))a.setAttribute('href',a.getAttribute('href').replace(/\?kind=p_[A-Z0-9]+$/,'?kind=synthetic'));
 const splitWords=container=>{
  if(!container)return '-';
  const range=document.createRange(),nodes=document.createTreeWalker(container,NodeFilter.SHOW_TEXT),words=[];
  while(nodes.nextNode()){
   const node=nodes.currentNode;
   for(const hit of node.data.matchAll(/[\p{L}\p{N}]+/gu)){
    range.setStart(node,hit.index);range.setEnd(node,hit.index+hit[0].length);
    if(new Set([...range.getClientRects()].filter(r=>r.height>0).map(r=>r.top)).size>1)words.push(hit[0]);
   }
  }
  return words.join(',')||'-';
 };
 return {
  lang:(ref?document.documentElement:card.closest('details')).lang,theme:document.documentElement.dataset.theme,
  open:+(data.open&&help.open&&!guide.open&&visible(body(data))&&visible(body(help))),
  width:round(box(data).width),details:round(box(data).height),guide:round(box(guide).height),help:round(box(help).height),
  title:text(header(data)),count:visible(due)?text(due):'-',examples:examples.length,after:after.map(n=>n.tagName).join(',')||'-',
  splitDue:splitWords(due),splitTable:splitWords(data.querySelector('.pcounts')),gap:round(box(guide).top-box(last).bottom),space:round(box(guide).top-box(countStart).bottom),
  next:round(box(help).top-box(guide).bottom),overD:round(overflow(data)),overG:round(overflow(guide)),overH:round(overflow(help)),
  pageOverflow:document.documentElement.scrollWidth-innerWidth,minSummary:Math.min(...summary.map(e=>Math.floor(box(e).height))),
  statusFont:css(countStart).fontSize,settings:summary.map(geometry).join('|'),tables:text(table),
  lesson:text(data),advice:text(help),rest:cardCopy.outerHTML,extra:card.querySelectorAll('.phead .pqmilestone,.phead .focus,.phead .pqchips').length,
  dev:+visible($('.supportDev0710')),support:help.querySelectorAll('.example077').length,
  lines:[...data.querySelectorAll('p,li')].filter(e=>e===due||e.matches('.pstuck li')).map(text).join(' | ')
 };
}
async function shot(page,card,key){
 // Echte Bildausschnitte. Oben das Ende der Tabelle, unten die geöffnete Hilfe.
 const point=await card.evaluate((card,ref)=>{
  const data=card.querySelector('[data-part=data] > div'),help=card.querySelector(ref?'[data-part=support]':'.phelpq');
  const due=[...data.children].find(n=>n.matches('.due077')||/^(Wiederholungen|Reviews) · /.test(n.innerText.trim()));
  const bounds=card.getBoundingClientRect();
  const after=help.querySelector(ref?'h3':'.bq-mini-title').getBoundingClientRect();
  const tables=[...data.querySelectorAll('table')],row=tables.at(-1)?.getBoundingClientRect();
  const from=ref?(due?.previousElementSibling||data.lastElementChild).getBoundingClientRect().y-3:row.y-4;
  return {x:bounds.x,y:from-bounds.y,width:bounds.width,height:after.bottom-from+4};
 },ref);
 await card.evaluate(c=>c.scrollIntoView({block:'start',behavior:'instant'}));
 const box=await card.boundingBox(),clip={x:Math.floor(box.x),y:Math.floor(box.y+point.y),width:Math.ceil(point.width),height:Math.ceil(point.height)};
 assert(clip.x>=0&&clip.y>=0&&clip.y+clip.height<=page.viewportSize().height,JSON.stringify({key,clip}));
 return hash(await page.screenshot({path:join(dir,key+'.png'),clip,animations:'disabled'}));
}
async function collect(page,card,tag,width,lang,theme){
 await card.evaluate(()=>document.fonts.ready);
 for(const pct of [100,150]){
  const key=[tag,width,lang,theme,pct].join('-');
  if(pct===150)await card.evaluate(scaleText,1.5);
  const m=await card.evaluate(observe,ref);
  assert.equal(m.open,1,key);assert.equal(m.theme,theme,key);assert.equal(m.lang,lang==='de'?'de':'en-US',key);
  for(const field of ['lesson','advice','settings','tables','lines'])m[field]=stamp(m[field]);
  m.rest=hash(m.rest);
  m.png=shots.includes(key)?await shot(page,card,key):'-';
  rows.push({key,...m});
  if(pct===150)await card.evaluate(scaleText,1);
 }
}
async function app(){
 const {input}=await import(join(source,'docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'));
 const {evidenceFixture}=await import(join(source,'tests/eltern-styleguide-teil1-hilfen.mjs'));
 const {elternMenueAktion}=await import(join(source,'tests/app-hilfen.mjs'));
 const cleanup=[];
 try{
  const school=seed(input,cases[0]).tasks;
  const {page:p,errors,gapsKey}=await evidenceFixture({after:f=>cleanup.push(f)},820,{tasks:school});
  run.chromium=p.context().browser().version();
  await p.clock.setFixedTime(new Date('2026-12-13T12:00Z'));
  const prefix=gapsKey.slice(0,-4),quest=p.locator('#parent-quest-numbers'),card=quest.locator('.pquest-body');
  for(const c of cases){
   const fixture=seed(input,c),{data}=fixture;assert.deepEqual(fixture.tasks,school);
   run.input[c[0]]=hash(JSON.stringify(fixture));
   await p.evaluate(({prefix,data})=>{for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v))},{prefix,data});
   await p.locator('[data-psubj=maths]').click();
   for(const lang of langs){
    await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
    for(const d of [quest,card.locator('.pbasis'),card.locator('.phelpq')])if(!await d.evaluate(e=>e.open)){
       const summary=d.locator(':scope > summary');
       if(lang==='de')await summary.tap();else await summary.press('Enter');
    }
    await card.locator('.phelpq-body').waitFor();
    for(const theme of themes){
     await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
     for(const width of widths){await p.setViewportSize(viewport(width));await collect(p,card,c[0],width,lang,theme)}
    }
   }
   await p.locator('#pBack').click();run.errors=errors;assert.deepEqual(errors,[]);
   console.log(phase,c[0],rows.length,rows.at(-1).count,rows.at(-1).examples,rows.at(-1).space);
  }
 }finally{while(cleanup.length)await cleanup.pop()()}
}
async function guide(){
 const browser=await chromium.launch();run.chromium=browser.version();
 try{
  for(const lang of langs)for(const theme of themes)for(const width of widths){
    const p=await browser.newPage({viewport:viewport(width),hasTouch:true});
    p.on('pageerror',e=>run.errors.push(e.message));p.setDefaultTimeout(9000);
    try{
     await p.route(/^https?:/,r=>r.abort());
     await p.goto(pathToFileURL(source).href+'#seite-1');
     await p.locator('button.f17tile').waitFor();
     if(theme==='dark'){
      await p.locator('#sg-controls-toggle').click();
      await p.locator('select[name=theme]').selectOption('dark',{force:true});
      await p.locator('#sg-controls-toggle').click();
     }
     if(lang==='en')await p.locator('[data-gl6]').first().selectOption('us');
     await p.locator('button.f17tile').press('Enter');await p.locator('[data-time17]').press('Enter');
     const f=p.frameLocator('#topic17 iframe'),card=f.locator('#cards .card');
     for(const [id,,index] of cases){
      if(index===null)continue;
      await f.locator('[data-i="'+index+'"]').evaluate(e=>e.click());
      await f.locator('#switcher [aria-pressed=true][data-i="'+index+'"]').waitFor();
      if(id==='X1')await f.locator('#supportCase').selectOption('missing');
      for(const part of ['data','support']){
       const d=card.locator('[data-part='+part+']');if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').press('Enter');
      }
      await collect(p,card,id,width,lang,theme);
     }
     assert.deepEqual(run.errors,[]);console.log(phase,lang,theme,width,rows.length);
    }finally{await p.close()}
  }
 }finally{await browser.close()}
}
try{
 if(ref)await guide();else await app();
 check();assert.equal(rows.length,ref?128:160);
 run.complete=true;
}finally{
 run.ended=now();run.count=rows.length;
 write(join(dir,'run.json'),JSON.stringify(run,null,2)+'\n');
 write(join(dir,'text.tsv'),[...texts].map(r=>r.join('\t')).join('\n')+'\n');
 const keys=Object.keys(rows[0]||{});
 write(join(dir,'matrix.tsv'),[keys.join('\t'),...rows.map(r=>keys.map(k=>r[k]).join('\t'))].join('\n')+'\n');
}
