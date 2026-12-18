// N01 R01 · Nova · lokale Messungen mit synthetischen Daten. Orientiert an K01.
import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const [name,src,dest,sha,want]=process.argv.slice(2);
const ref=name.startsWith('R07.'),source=resolve(src),dir=resolve(dest,name);
const hash=v=>createHash('sha256').update(v).digest('hex');
const now=()=>new Date().toISOString();
const check=()=>{
 const file=ref?source:join(source,'index.html');
 assert.equal(hash(read(file)),want);
 if(!ref){
  const git=(...args)=>execFileSync('git',['--no-optional-locks','-C',source,...args],{encoding:'utf8'}).trim();
  assert.equal(git('rev-parse',sha+':index.html'),git('hash-object',file));
  assert.equal(git('status','--porcelain','--untracked-files=no','--','index.html','src','styleguide/bausteine.css'),'');
 }
};
check();mkdirSync(dir,{recursive:true});
const run={name,sha,html:want,synthetic:true,started:now(),node:process.version,script:hash(read(process.argv[1])),errors:[],images:{}};
const rows=[],widths=[320,330,340,390,820,1280],langs=['en','de'],themes=['light','dark'];
const viewport=width=>({width,height:9000});
function scale(card,factor){
 const all=[card,...card.querySelectorAll('*')].filter(e=>!e.closest('svg'));
 if(factor===1)for(const e of all){if(e.__old==null)e.removeAttribute('style');else e.setAttribute('style',e.__old);delete e.__old}
 else{
  const sizes=all.map(e=>parseFloat(getComputedStyle(e).fontSize));
  all.forEach((e,i)=>{e.__old=e.getAttribute('style');e.style.setProperty('font-size',sizes[i]*factor+'px','important')});
 }
}
function observe(card,mode){
 const ref=mode==='guide',box=e=>e.getBoundingClientRect(),css=e=>getComputedStyle(e),round=v=>Math.round(v*100)/100;
 const text=e=>(e?.innerText||'').trim().replace(/\s+/g,' '),all=(n,s)=>[...n.querySelectorAll(s)];
 const range=n=>{const r=document.createRange();r.selectNodeContents(n);return r};
 const lines=r=>new Set([...r.getClientRects()].filter(x=>x.height>0).map(x=>x.top)).size;
 const bounds=e=>e.nodeType===3?range(e).getBoundingClientRect():box(e);
 const middle=e=>(bounds(e).left+bounds(e).right)/2;
 const over=e=>round(Math.max(0,...[e,...all(e,'*')].filter(n=>n.clientWidth>0).map(n=>Math.max(n.scrollWidth-n.clientWidth,box(n).right-box(e).right,box(e).left-box(n).left))));
 function cell(e,table){
  const c=css(e),b=box(e),r=box(table);
  return [text(e),round(b.x-r.x),round(b.y-r.y),round(b.width),round(b.height),c.fontSize,c.paddingInline,c.fontFamily,c.fontWeight,c.whiteSpace];
 }
 const tableData=t=>all(t,'th,td').map(e=>cell(e,t));
 const details=card.querySelector('[data-part=data]');
 const help=card.querySelector(ref?'[data-part=support]':'.phelpq');
 const picture=t=>{
  const hs=all(t,ref?'small':'th');
  const ds=ref?all(t,'span').map(e=>e.lastChild):all(t,'td');
  return {
   labels:hs.map(text),digits:ds.map(e=>e.textContent.trim()),lines:hs.map(e=>lines(range(e))),
   vertical:hs.every((h,i)=>bounds(h).bottom<=bounds(ds[i]).top+0.1),
   offset:hs.map((h,i)=>round(Math.abs(middle(h)-middle(ds[i])))),
   headerTextOffset:hs.map((h,i)=>round(Math.abs(middle(h.firstChild)-middle(ds[i].firstChild||ds[i])))),
   width:round(box(t).width),container:round(box(t.parentElement).width),height:round(box(t).height),
   widths:hs.map(e=>round(box(e).width)),hfont:css(hs[0]).fontSize,dfont:ds.map(e=>css(e.parentElement&&e.nodeType===3?e.parentElement:e).fontSize),
   padding:css(hs[0]).paddingInline,over:over(t),wrapperOver:over(t.parentElement),
   edge:round(Math.min(...hs.map(e=>{const r=range(e).getBoundingClientRect();return Math.min(r.left-box(e).left,box(e).right-r.right)}))),
   columnInside:hs.every((h,i)=>{const a=bounds(h.firstChild),b=bounds(ds[i].firstChild||ds[i]),col=box(ref?h.parentElement:h);return Math.min(a.left,b.left)>=col.left-.3&&Math.max(a.right,b.right)<=col.right+.3}),
  };
 };
 if(mode==='controls'){
  return Object.fromEntries(all(card,'[data-nova]').map(d=>{
   const t=d.querySelector('table.dt'),svg=d.querySelector('[data-ueh-visual] svg');
   const key=d.dataset.nova;
   if(t){
    if(['P1','P2'].includes(key))return [key,picture(t)];
    return [key,{table:tableData(t),over:over(t.parentElement),marked:!!d.querySelector('[data-ueh-place]')}];
   }
   if(!svg)return [key,{fallback:!d.querySelector('aside'),noImage:!d.querySelector('[data-ueh-visual]')}];
   const strokes=all(svg,'line');
   const hands=strokes.slice(60).map(e=>{
    const xy=['x1','y1','x2','y2'].map(k=>Number(e.getAttribute(k))),[x,y,X,Y]=xy;
    return {xy,angle:round((Math.atan2(X-x,y-Y)*180/Math.PI+360)%360),radius:round(Math.hypot(X-x,Y-y)),stroke:css(e).stroke};
   });
   return [key,{role:svg.getAttribute('role'),label:svg.getAttribute('aria-label'),lang:svg.closest('[lang]')?.getAttribute('lang'),
    width:round(box(svg).width),height:round(box(svg).height),ticks:strokes.length-2,hands,over:over(svg.parentElement),drawing:svg.innerHTML}];
  }));
 }
 const t=help.querySelector(ref?'.places079':'[data-ueh-visual] table.dt');
 const status=help.querySelector(ref?'.supportDev0710':'[data-ueh-status]');
 const cards=all(help,ref?'.example077':'[data-ueh-example]');
 const out={open:details.open&&help.open,lang:(ref?document.documentElement:card.closest('details')).lang,theme:document.documentElement.dataset.theme,
  status:text(status),statusH:round(box(status).height),examples:cards.length,example:text(cards.at(-1)),place:picture(t),helpOver:over(help),detailsOver:over(details),
  pageOver:document.documentElement.scrollWidth-innerWidth,other:tableData(details.querySelector('table')),otherOver:over(details.querySelector('table').parentElement)};
 if(ref)return out;
 const row=details.querySelector('[data-practice-count="answered"]'),next=row.nextElementSibling;
 const h=row.querySelector('th'),v=row.querySelector('td'),label=h.firstChild,tab=row.closest('table');
 const word=label.textContent.split(' ').at(-1),r=range(label);
 r.setStart(label,label.textContent.lastIndexOf(word));
 const digits=[v.firstChild,next.querySelector('td').firstChild],cells=all(tab,'th,td');
 const safe=cells.every(e=>[...range(e).getClientRects()].every(r=>r.left>=box(e).left-.1&&r.right<=box(e).right+.1&&r.top>=box(e).top-.1&&r.bottom<=box(e).bottom+.1));
 out.log={word,wordLines:lines(r),font:css(h).fontSize,wordWidth:round(r.getBoundingClientRect().width),rowWidth:round(box(h).width),valWidth:round(box(v).width),
  over:over(tab.parentElement),safe,table:tableData(tab),values:digits.map(e=>e.textContent.trim()),valueLines:digits.map(e=>lines(range(e))),days:text(v.querySelector('small')),
  align:round(Math.abs(box(h).right-box(next.querySelector('th')).right)),nextGap:round(box(next).top-box(row).bottom),
  rightDelta:round(Math.abs(bounds(digits[0]).right-bounds(digits[1]).right)),dayFont:css(v.querySelector('small')).fontSize};
 return out;
}
async function shots(p,card,key,mode){
 const list=mode==='guide'?[['T01','.places079',7]]:
  mode==='main'?[['T01','[data-ueh-visual] table.dt',6],['T02','.pcounts .bq-muted + .qh-sheet',2]]:
  [['T03','[data-nova="01.1q"] [data-ueh-visual]',3]];
 for(const [test,sel,pad] of list){
  if(!['320-de-dark-150','340-en-light-150'].includes(key))continue;
  const target=card.locator(sel).first();
  if(test==='T03')await target.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
  const b=await target.boundingBox(),x=Math.floor(b.x-pad),y=Math.floor(b.y-pad);
  const clip={x,y,width:Math.ceil(b.x+b.width+pad)-x,height:Math.ceil(b.y+b.height+pad)-y};
  assert(x>=0&&y>=0&&x+clip.width<=p.viewportSize().width&&y+clip.height<=p.viewportSize().height,JSON.stringify(clip));
  const file=test+'-'+key+'.png';
  run.images[file]=hash(await p.screenshot({path:join(dir,file),clip,animations:'disabled'}));
  if(test==='T03')await card.evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));
 }
}
async function collect(p,card,lang,theme,width,mode){
 await card.evaluate(()=>document.fonts.ready);
 for(const size of [100,150]){
  const key=[width,lang,theme,size].join('-');
  if(size>100)await card.evaluate(scale,1.5);
  const m=await card.evaluate(observe,mode);
  if(mode==='controls'){
   for(const [id,o] of Object.entries(m)){
    if(o.drawing)o.drawing=hash(o.drawing);
    if(o.table){o.header=o.table[0].slice(0,7);o.table=hash(JSON.stringify(o.table))}
   }
  }else{
   assert.equal(m.open,true);assert.equal(m.theme,theme);assert.equal(m.lang,lang==='de'?'de':'en-US');
   m.other=hash(JSON.stringify(m.other));
  }
  await shots(p,card,key,mode);
  rows.push({key,mode,...m});
  if(size>100)await card.evaluate(scale,1);
 }
}
async function guide(){
 const browser=await chromium.launch();run.chromium=browser.version();
 try{
  for(const lang of langs)for(const theme of themes){
   const p=await browser.newPage({viewport:viewport(320),hasTouch:true});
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
    await f.locator('[data-i="1"]').evaluate(e=>e.click());
    await f.locator('#switcher [aria-pressed=true][data-i="1"]').waitFor();
    for(const part of ['data','support']){
     const d=card.locator('[data-part='+part+']');if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').press('Enter');
    }
    for(const width of widths){
     await p.setViewportSize(viewport(width));
     await card.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
     await collect(p,card,lang,theme,width,'guide');
    }
    assert.deepEqual(run.errors,[]);console.log(name,lang,theme,rows.length);
   }finally{await p.close()}
  }
 }finally{await browser.close()}
}
async function app(){
 const {appSandbox}=await import(join(source,'tests/app-sandbox.mjs'));
 const {input}=await import(join(source,'docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'));
 const {evidenceFixture}=await import(join(source,'tests/eltern-styleguide-teil1-hilfen.mjs'));
 const {elternMenueAktion}=await import(join(source,'tests/app-hilfen.mjs'));
 const {appLesen}=await import(join(source,'werkzeug/module.mjs'));
 run.assembled=hash(appLesen('utf8',{bauart:'live'}));
 run.css=hash(read(join(source,'styleguide/bausteine.css')));
 const {tasks,data}=input('Z02');
 for(const [gen,answer,options,first] of [
  ['oddEven','8,149',['8,150','8,148','8,149','8,152'],'8,150'],['placeValue','600',['60','600','6','6,000'],'60']
 ]){
  const sb=appSandbox({seed:477,bauart:'live'}),draw=sb.holen(gen);
  for(let i=0;i<50000;i++){
   const q=draw();
   if(q.options[q.answer]!==answer||!options.every(x=>q.options.includes(x)))continue;
   if(gen==='placeValue'&&q.coach?.n!==4605)continue;
   const id=sb.holen('qId')(q);
   q.options=options;q.answer=options.indexOf(answer);
   assert.equal(id,sb.holen('qId')(q));
   const row=data.attempts.filter(x=>!x.ok&&x.attempt===1)[1+data.due.length];
   row.qid=id;row.response=first;
   data.due.push({id,q:JSON.parse(JSON.stringify(q)),box:0,at:row.day});break;
  }
 }
 assert.equal(data.due.length,2);
 for(const attempt of data.attempts.filter(a=>a.attempt===1).slice(0,2))data.attempts.push({...attempt,attempt:2,solutionShown:true,help:true});
 run.input=hash(JSON.stringify({tasks,data}));
 assert.equal(run.input,'bad058a5612aa5eecd43eead382286c7f5fefb81c701480ebbc64720d4eaeee9');
 // Separat über die echten Renderer erzeugte Kontrollkarten im selben Spaltenmaß.
 const {holen:get}=appSandbox({seed:477,bauart:'live'}),sourceData=read(join(source,'tests/fixtures/ueh-r02.json'));
 const bank=JSON.parse(sourceData);
 const q=(id,slot='q')=>bank.find(x=>x.id===id)[slot];
 const variants={'L1':get('bridgeFor')(q('04.1'))[0],'P1':q('04.1'),'P2':q('04.1','q2'),'PV3':get('numbersBaseQ')(0),
  'N0':get('numbersBaseQ')(1,{variant:{minute:0}}),'N30':get('numbersBaseQ')(1,{variant:{minute:30}}),
  'missing':{...q('01.1'),visual:''},'altered':{...q('01.1'),visual:q('01.1').visual.replace('stroke-width="7"','stroke-width="8"')}};
 for(const id of ['23.1','39.2','50.3','01.1','01.2','33.1','33.2'])for(const slot of ['q','q2'])variants[id+slot]=q(id,slot);
 for(let i=0;i<3;i++)variants['E'+i]=get('neulandEntry')('elapsed',i);
 run.controls=hash(JSON.stringify(variants));
 const store=get('localStorage');
 function set(key,value){store.setItem(get('storeKey')(key),JSON.stringify(value));get('evLogs').clear()}
 set('unlocked',Object.keys(get('WORLDS')));
 function controls(lang){
  set(get('langKey')(),lang);
  return Object.entries(variants).map(([tag,task])=>{
   const id=get('qId')(task),response=task.kind==='type'?String(+task.answer+1):task.options[(task.answer+1)%task.options.length];
   const row={skill:task.world,family:task.coach?.family||task.label,level:get('levelOf')(task),attempt:1,ok:false,qid:id,response,day:'2026-12-16'};
   set('attempts',[row]);set('due',[{q:{...task,dueId:id},id,box:0,at:'2026-12-17'}]);
   const markup=get('helpHTML')({k:task.world,level:'c'});
   assert.equal(markup.includes('data-ueh-example'),!['missing','altered'].includes(tag),tag);
   return markup.replace('<details ','<details open data-nova="'+tag+'" ');
  }).join('');
 }
 const cleanup=[],sum=d=>d.locator(':scope > summary');
 try{
  const {page:p,errors,gapsKey}=await evidenceFixture({after:f=>cleanup.push(f)},820,{tasks});
  run.chromium=p.context().browser().version();
  await p.clock.setFixedTime(new Date('2026-12-13T12:00Z'));
  const prefix=gapsKey.slice(0,-4),quest=p.locator('#parent-quest-numbers'),card=quest.locator('.pquest-body');
  await p.evaluate(({prefix,data})=>{for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v))},{prefix,data});
  await p.locator('[data-psubj=maths]').click();
  for(const lang of langs){
   await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
   for(const d of [quest,card.locator('.pbasis'),card.locator('.phelpq')])if(!await d.evaluate(e=>e.open)){
    if(lang==='de')await sum(d).tap();else await sum(d).press('Enter');
   }
   await card.locator('[data-ueh-visual] table.dt').waitFor();
   for(const mode of ['main','controls']){
    if(mode==='controls')await card.evaluate((c,v)=>c.insertAdjacentHTML('beforeend',v),controls(lang));
    for(const theme of themes){
     await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
     for(const width of widths){await p.setViewportSize(viewport(width));await collect(p,card,lang,theme,width,mode)}
     console.log(name,lang,theme,mode,rows.length);
    }
    if(mode==='controls')await card.evaluate(c=>c.querySelectorAll('[data-nova]').forEach(n=>n.remove()));
   }
  }
  run.errors=errors;assert.deepEqual(errors,[]);
 }finally{while(cleanup.length)await cleanup.pop()()}
}
try{
 if(ref)await guide();else await app();
 check();assert.equal(rows.length,ref?48:96);
 run.complete=true;
}finally{
 run.ended=now();run.count=rows.length;
 write(join(dir,'run.json'),JSON.stringify(run,null,2)+'\n');
 write(join(dir,'messungen.jsonl.gz'),gzipSync(rows.map(r=>JSON.stringify(r)).join('\n')+'\n',{level:9}));
}
