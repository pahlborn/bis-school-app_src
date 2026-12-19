// Nova · F-019 S01. Lokal, ausschließlich synthetische Lernverläufe.
// node vergleich.mjs <R07.21|vor|nach> <HTML oder Checkout> <Ausgabe> <Commit>
import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs';
import {resolve, join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const [phase,source,target,commit]=process.argv.slice(2);
const ref=phase==='R07.21', root=resolve(source), out=resolve(target,phase);
const digest=x=>createHash('sha256').update(x).digest('hex');
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const stamp=()=>ref?digest(read(root)):[git('rev-parse','HEAD'),digest(read(join(root,'index.html'))),git('status','--porcelain','--untracked-files=no')];
const start=stamp(), now=()=>new Date().toISOString();
if(ref){
  assert.equal(commit,'2e5af3d1442f42890b132bea399b055ca586a355');
  assert.equal(start,'e2b9fa8c02c2d35d6cfea326ccb099bcb264fbfa89a828c119bf644340a21742');
}else{
  assert(['vor','nach'].includes(phase));
  if(phase==='vor')assert.equal(commit,'da1e834205db4a29328c2df27512e5c9053d151f');
  assert.equal(start[0],commit);
  assert.equal(start[2],'');
}
mkdirSync(out,{recursive:true});
const run={phase,commit,synthetic:true,start:now(),node:process.version,script:digest(read(process.argv[1])),sha256:ref?start:start[1],data:{}};
const rows=[],texts=new Map();
const norm=t=>t.trim().replace(/\s+/g,' ');
const textKey=t=>{const key=digest(t).slice(0,16);if(texts.has(key))assert.equal(texts.get(key),t);texts.set(key,t);return key};
const images=['MC-390-de-light-100','MC-820-de-light-150','MM-1280-en-dark-100','EC-320-en-dark-150','EE-1280-de-light-100',
 'E0-390-en-light-100','M0-320-de-dark-100','Pause-390-de-dark-100','MC-320-en-dark-150'];
const samples=['MC','MM','Pause','M0','C0','Anfang','Leer','EC','EE','E0'];
const guideCases={MC:1,MM:0,Pause:3,M0:10,C0:9,Anfang:6,Leer:5};
const langs=['de','en'],themes=['light','dark'],widths=[320,390,820,1280],viewport=width=>({width,height:2400});
function measure(card,{scale,ref}){
 const one=s=>card.querySelector(s),box=e=>e.getBoundingClientRect(),css=e=>getComputedStyle(e);
 if(scale===150){
   const all=[card,...card.querySelectorAll('*')],sizes=all.map(e=>parseFloat(css(e).fontSize));
   all.forEach((e,i)=>{e.__orig=e.getAttribute('style');e.style.setProperty('font-size',sizes[i]*1.5+'px','important')});
 }
 const sub=one(ref?'.title .muted':'.phead .small'),head=one(ref?'.title':'.phead'),journey=one(ref?'.history':'.qh-history');
 const label=one('.pqmilestone'), marker=ref?null:card.closest('details').querySelector(':scope > summary .bq-quest-mark');
 const clean=e=>e?.innerText.trim().replace(/\s+/g,' ')||'';
 const visible=e=>e&&box(e).width&&box(e).height&&css(e).visibility==='visible';
 const n=x=>+x.toFixed(3);
 const words=[],range=document.createRange(),node=sub.firstChild;
 for (const match of node.data.matchAll(/[\p{L}\p{N}]+/gu)){
   range.setStart(node,match.index);range.setEnd(node,match.index+match[0].length);
   if(new Set([...range.getClientRects()].map(r=>r.y)).size>1)words.push(match[0]);
 }
 const exceeds=e=>Math.max(0,e.scrollWidth-e.clientWidth,box(e).right-box(card).right,box(card).left-box(e).left);
 const q=css(sub),k=journey.querySelector('.kicker,.qh-kicker');
 return {lang:ref?document.documentElement.lang:card.closest('details').lang,theme:document.documentElement.dataset.theme,
  head:clean(head),subtitle:clean(sub),badge:visible(label)?clean(label):'-',chips:head.querySelectorAll('.pqchips,.pqmilestone,.focus').length,
  mark:clean(marker),markHTML:marker?.outerHTML||'',journey:clean(journey),historyHTML:journey.outerHTML,
  levels:[...journey.querySelectorAll('.level,.qh-level')].map(clean).join('|'),
  w:n(box(card).width),subW:n(box(sub).width),subH:n(box(sub).height),lines:Math.round(box(sub).height/parseFloat(q.lineHeight)),split:words.join(','),
  style:[q.fontFamily,q.fontSize,q.fontWeight,q.lineHeight,q.color].join('/'),line:css(journey).borderTop,
  gap:n(box(journey).top-box(sub).bottom),offset:n(box(journey).top-box(head).bottom),
  extra:n(box(head).height-box(sub).height),kicker:n(box(k).top-box(journey).top),journeyH:n(box(journey).height),
  excess:n(Math.max(...[head,sub,journey].map(exceeds))),horiz:document.documentElement.scrollWidth-innerWidth};
}
async function photograph(p,card,key){
 // Capture only the rendered heading and history at the original width, no retouching.
 await card.evaluate(c=>c.scrollIntoView({block:'start'}));
 await p.waitForTimeout(100);
 const box=await card.boundingBox(),h=await card.locator(ref?'.history':'.qh-history').boundingBox();
 const bounds={x:Math.max(0,box.x),y:Math.max(0,box.y),width:box.width,height:h.y+h.height-box.y};
 assert(bounds.y>=0&&box.y>=-1&&bounds.y+bounds.height<=p.viewportSize().height,JSON.stringify({box,h,key}));
 await p.screenshot({path:join(out,key+'.png'),clip:bounds,animations:'disabled'});
}
async function series(p,card,id,width,lang,theme){
 await card.evaluate(()=>document.fonts.ready);
 for(const scale of [100,150]){
   const key=[id,width,lang,theme,scale].join('-');
   const m=await card.evaluate(measure,{scale,ref});
   assert.equal(m.lang,lang==='de'?'de':'en-US',key);
   assert.equal(m.theme,theme,key);
   assert(m.subtitle&&m.journey&&m.subH>0&&m.journeyH>0,key);
   m.historyDOM=digest(m.historyHTML);delete m.historyHTML;
   m.markerDOM=digest(m.markHTML);delete m.markHTML;
   m.journey=textKey(norm(m.journey));m.subtitle=textKey(m.subtitle);m.head=textKey(m.head);
   rows.push({key,...m});
   if(images.includes(key))await photograph(p,card,key);
 }
 await card.evaluate(c=>{for(const e of [c,...c.querySelectorAll('*')]){
   if(e.__orig==null)e.removeAttribute('style');else e.setAttribute('style',e.__orig);delete e.__orig;
 }});
}
async function guide(){
 const browser=await chromium.launch();run.chromium=browser.version();
 try{
  for(const lang of langs)for(const theme of themes)for(const width of widths){
   const p=await browser.newPage({viewport:viewport(width),hasTouch:true});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(9000);
   try{
    await p.route(/^https?:/,r=>r.abort());
    await p.goto(pathToFileURL(root).href+'#seite-1');
    await p.locator('button.f17tile').waitFor();
    if(theme==='dark'){
      await p.locator('#sg-controls-toggle').click();
      await p.locator('select[name=theme]').selectOption('dark',{force:true});
      await p.locator('#sg-controls-toggle').click();
    }
    if(lang==='en')await p.locator('[data-gl6]').first().selectOption('us');
    await p.locator('button.f17tile').press('Enter');await p.locator('[data-time17]').press('Enter');
    const f=p.frameLocator('#topic17 iframe');
    for(const [id,index] of Object.entries(guideCases)){
      await f.locator('#caseGroup').selectOption(index<5?'0':index<8?'1':'2');
      await f.locator('[data-i="'+index+'"]').evaluate(e=>e.click());
      await f.locator('#switcher [aria-pressed=true][data-i="'+index+'"]').waitFor();
      const card=f.locator('#cards .card');
      await series(p,card,id,width,lang,theme);
    }
    assert.deepEqual(errors,[]);
    console.log(phase,lang,theme,width,rows.length);
   }finally{await p.close()}
  }
 }finally{await browser.close()}
}
async function app(){
 const {input}=await import(join(root,'docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'));
 const {evidenceFixture}=await import(join(root,'tests/eltern-styleguide-teil1-hilfen.mjs'));
 const {elternMenueAktion}=await import(join(root,'tests/app-hilfen.mjs'));
 const groups=new Map();
 for(const id of samples){
   const {tasks,data}=input(({MC:'Z02',MM:'Z01',Pause:'Z04',M0:'Z12',C0:'Z11',Anfang:'Z08',Leer:'Z07'})[id]||'Z09');
   const e=id.startsWith('E'),day=id==='Pause'?'2026-08-28':e?'2026-12-09':'2026-11-28';
   if(e){
     data.ev.numbers.forEach(row=>row[0]=day);
     data.ev.numbers.push(...Array.from({length:4},()=>['2026-12-10',3,1,true]));
     if(id!=='EE')data.ev.numbers.push(['2026-12-12',2,0,false]);
     data.attempts=id==='E0'?[]:data.ev.numbers.map(([day,level,ok],i)=>({day,level,ok:!!ok,skill:'numbers',attempt:1,qid:'synthetic-'+i,help:false}));
   }
   const secure=!['Anfang','Leer'].includes(id),dated=secure&&!id.endsWith('0');
   data.treeLedger={version:1,secure:secure?['numbers']:[],extending:e?['numbers']:[],
      ...(dated?{secureSince:{numbers:day}}:{}),...(dated&&e?{extendingSince:{numbers:'2026-12-10'}}:{})};
   const group=JSON.stringify(tasks);
   run.data[id]=digest(JSON.stringify({tasks,data}));
   if(!groups.has(group))groups.set(group,[]);
   groups.get(group).push([id,data]);
 }
 for(const [json,cases] of groups){
   const cleanup=[];
   try{
     const {page:p,errors,gapsKey}=await evidenceFixture({after:f=>cleanup.push(f)},390,{tasks:JSON.parse(json)});
     run.chromium=p.context().browser().version();
     await p.clock.setFixedTime(new Date('2026-12-13T12:00Z'));
     const prefix=gapsKey.slice(0,-4),quest=p.locator('#parent-quest-numbers'),card=quest.locator('.pquest-body');
     for(const [id,data] of cases){
       await p.evaluate(({prefix,data})=>{
          for(const [name,value] of Object.entries(data))localStorage.setItem(prefix+name,JSON.stringify(value));
       },{prefix,data});
       await p.locator('[data-psubj=maths]').click();
       for(const lang of langs){
         await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
         if(!await quest.evaluate(c=>c.open))await quest.locator(':scope > summary').press('Enter');
         await card.waitFor();
         for(const theme of themes){
           await p.emulateMedia({colorScheme:theme});
           await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme,{timeout:5000});
           for(const width of widths){
             await p.setViewportSize(viewport(width));
             await series(p,card,id,width,lang,theme);
           }
         }
       }
       await p.locator('#pBack').click();
       assert.deepEqual(errors,[]);
       console.log(phase,id,rows.length,rows.at(-1).badge,rows.at(-1).mark);
     }
   }finally{while(cleanup.length)await cleanup.pop()()}
 }
}
try{
 if(ref)await guide();else await app();
 assert.deepEqual(stamp(),start);
 assert.equal(rows.length,(ref?Object.keys(guideCases):samples).length*32);
 run.complete=true;
}finally{
 run.end=now();run.count=rows.length;
 write(join(out,'run.json'),JSON.stringify(run,null,2)+'\n');
 write(join(out,'texts.tsv'),[...texts].map(r=>r.join('\t')).join('\n')+'\n');
 const keys=Object.keys(rows[0]||{});
 write(join(out,'rows.tsv'),[keys.join('\t'),...rows.map(r=>keys.map(k=>r[k]).join('\t'))].join('\n')+'\n');
}
