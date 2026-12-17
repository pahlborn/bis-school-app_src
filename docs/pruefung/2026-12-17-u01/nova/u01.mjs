// Nova, U01. Run with Node 22 + Playwright against the pinned HTML file or a checked-out app.
import {chromium} from 'playwright';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const [phase,source,dir,commit]=process.argv.slice(2);
const isGuide=phase==='R07.18', root=resolve(source), out=resolve(dir,phase);
const sha=x=>createHash('sha256').update(x).digest('hex');
const digest=sha(readFileSync(isGuide?root:join(root,'index.html')));
const head=()=>execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
if(isGuide)assert.equal(digest,'c083e14e6a6b3f0a89d8349e27d9fae7f2e17c7e3d56cc62405ed4dc23219d23');
else{
 assert.equal(head(),commit);
 assert.equal(sha(execFileSync('git',['-C',root,'show',commit+':index.html'],{maxBuffer:4e6})),digest);
 process.chdir(root);
}
mkdirSync(out,{recursive:true});
const h=isGuide?null:await import(join(root,'tests/app-hilfen.mjs'));
let version;
const rows=[],texts=new Map();
const norm=t=>t?.trim().replace(/\s+/g,' ')||'';
function save(){
 if(!isGuide)assert.equal(head(),commit);
 const keys=[...new Set(rows.flatMap(r=>Object.keys(r))),'phase'];
 writeFileSync(join(out,'messung.tsv'),[keys.join('\t'),...rows.map(r=>keys.map(k=>k==='phase'?phase:r[k]??'').join('\t')),''].join('\n'));
 writeFileSync(join(out,'texte.tsv'),['id\ttext',...[...texts].map(([t,id])=>id+'\t'+t),''].join('\n'));
 writeFileSync(join(out,'quelle.txt'),[phase,commit,digest,process.version,'chromium '+version,rows.length+' Messungen',''].join('\n'));
}
const compact=t=>{t=norm(t);if(!t)return '';if(!texts.has(t))texts.set(t,sha(t).slice(0,12));return texts.get(t)};
const configs=[];
for(const lang of ['de','en'])for(const theme of ['light','dark'])for(const width of [390,320,820,1280])
 configs.push({lang,theme,width});
const choose=process.env.SCOPE||'all';
const path=file=>join(out,file+'.png'), viewport=width=>({width,height:2000});
const ids='Z01 Z02 Z03 Z04 Z05 Z07 Z08 Z09 Z10 Z11 Z12'.split(' ');
const votes=[
 ['joke','snowflakes','up','What do snowmen eat for breakfast?'],
 ['word','3','down','curious'],
 ['story','weihnachten-herzblitz','up','Herzblitz im Schnee','Herzblitz in the Snow'],
 ['joke','gb-bored-goat','down','What did the bored goat say?'],
 ['word','53','up','wonder'],
 ['joke','gb-goat-charging','up','How do you stop a goat from charging?'],
 ['joke','gb-just-kidding','down','old']
];
function labels(lang,n){
 return votes.slice(0,Math.min(n,6)).map(([kind,key,mood,de,en])=>[
   (mood==='up'?'👍 ':'👎 ')+({joke:'😄',story:'🌙',word:'📖'})[kind],
   ({joke:lang==='de'?'Witz':'Joke',story:'Pisolala',word:'Word of the Day'})[kind],
   lang==='en'&&en?en:de]);
}
async function setScale(loc,scale){
 await loc.evaluate((root,scale)=>{
  const all=[root,...root.querySelectorAll('*')];
  for(const el of all)if(el._nova!==undefined){el.style.setProperty('font-size',el._nova[0],el._nova[1]);delete el._nova}
  if(scale===100)return;
  const sizes=all.map(e=>parseFloat(getComputedStyle(e).fontSize));
  all.forEach((el,i)=>{
   el._nova=[el.style.fontSize,el.style.getPropertyPriority('font-size')];
   el.style.setProperty('font-size',sizes[i]*scale/100+'px','important');
  });
 },scale);
}
function getMetrics(el,kind){
 const one=(s,r=el)=>r.querySelector(s),all=(s,r=el)=>[...r.querySelectorAll(s)];
 const norm=t=>t?.innerText.trim().replace(/\s+/g,' ')||'';
 const rect=e=>e.getBoundingClientRect(),box=rect(el);
 const fmt=n=>+(n.toFixed(2)),dim=e=>[rect(e).width,rect(e).height].map(fmt).join('x');
 const typo=e=>{if(!e)return '';const s=getComputedStyle(e);return [s.fontSize,s.lineHeight,s.fontWeight].join('/').replaceAll('px','')};
 const palette=e=>e?getComputedStyle(e).color.replace(/[rgb() ]/g,''):'';
 const cells=all('td,th,summary,button,h2,p,[role=status],.tag17,.bq-explain-box,small,strong,.gl6row,[data-practice-count]'),shown=cells.filter(e=>e.clientWidth>0&&e.getBoundingClientRect().height>0);
 const maxExcess=Math.max(0,...shown.concat(el).map(e=>e.scrollWidth-e.clientWidth));
 const out={box:dim(el),pad:getComputedStyle(el).padding,style:typo(el),color:palette(el),maxExcess,
   horizontal:fmt(Math.max(0,...shown.map(e=>Math.max(box.left-rect(e).left,rect(e).right-box.right)))),
   text:norm(el),h2:typo(one('h2')),gap:getComputedStyle(el).gap};
 if(kind==='F015'){
  const r=all('.bq-interest'),seq=[...el.children],mute=one('.bq-muted'),label=one('.bq-interest-label');
  Object.assign(out,{hint:typo(mute),muted:palette(mute),lines:r.map(e=>Math.round(rect(e).height/parseFloat(getComputedStyle(e).lineHeight))),
   gaps:seq.slice(1).map((e,i)=>fmt(rect(e).top-rect(seq[i]).bottom)),
   row:typo(r[0]),title:typo(label),caps:label?getComputedStyle(label).fontVariantCaps:'',rating:r.map(norm)});
 }else if(kind==='US02'){
  const d=one('details[data-part=data]'),footer=one('.qactions,.bq-detail-footer .bq-actions');
  const buttons=footer?all('button',footer):[];
  const table=d&&one('table',d),helper=d&&one('th small',d);
  const tiny=d&&one('p.muted,p.bq-muted,p.small',d);
  const split=new Set(),labels=new Set();
  for(const td of d?all('td,.pcount-help th[scope=row],.help th',d):[]){
   const lines=document.createTreeWalker(td,NodeFilter.SHOW_TEXT),range=document.createRange();
   while(lines.nextNode())for(const x of lines.currentNode.data.matchAll(/[\p{L}\p{N}]+/gu)){
    range.setStart(lines.currentNode,x.index);range.setEnd(lines.currentNode,x.index+x[0].length);
    if(new Set([...range.getClientRects()].map(r=>r.y)).size>1)(td.tagName==='TD'?split:labels).add(x[0]);
   }
  }
  Object.assign(out,{splitHelp:[...labels],splitWords:[...split],align:table&&getComputedStyle(one('td',table)).verticalAlign,text:norm(d),footer:buttons.map(norm).join('|'),buttons:buttons.map(dim),btnstyle:typo(buttons[0]),
    footerGap:footer&&getComputedStyle(footer).gap,details:d&&dim(d),table:table&&dim(table),inner:d&&typo(one('.inside,.bq-inline-body',d)),
    group:table&&typo(one('th',table)),row:table&&typo(one('th[scope=row],tr:has(td) th',table)),
    values:table&&all('td',table).map(norm),valWidths:table&&all('td',table).map(e=>fmt(rect(e).width)),
    val:table&&typo(one('td',table)),small:typo(helper),note:typo(tiny),muted:palette(helper),
    minBtn:buttons.length?Math.min(...buttons.map(x=>rect(x).height)):0});
 }else if(kind==='F016'){
  const badge=one('.tag17,[class*=badge],[class*=status],[class*=tag]'),question=one('.bq-explain-box'),phrase=one('strong[lang=en],strong[lang=en-US],.bq-explain-box strong');
  const det=one('details');
  Object.assign(out,{badge:typo(badge),boxpad:question&&getComputedStyle(question).padding,question:typo(phrase),tip:det?(det.open?'open':'closed'):'-',hint:typo(one('p.bq-muted')),muted:palette(one('p.bq-muted')),buttons:all('button,a').map(norm)});
 }else if(kind==='F014'){
  const info=one('button'),msg=one('[lang],span');
  Object.assign(out,{msg:typo(msg),buttons:info&&dim(info),btnstyle:typo(info),separated:info&&msg?fmt(rect(info).left-rect(msg).right):''});
 }else if(kind==='K1'){
  Object.assign(out,{secure:all('a,button').map(norm).join('|'),table:one('table')&&dim(one('table')),tags:all('strong').map(norm).join('|')});
 }
 return out;
}
async function series(kind,id,loc,cfg,extra={}){
 const {width,lang,theme}=cfg;
 await loc.evaluate(()=>document.fonts.ready);
 for(const font of [100,150]){
  await setScale(loc,font);
  const m=await loc.evaluate(getMetrics,kind);
  if(kind==='F015'&&id!=='Basis'){
   assert.deepEqual(m.rating,labels(lang,id).map(r=>r.join(' ')),[phase,lang,id].join('-'));
  }
  delete m.rating;
  if(m.secure)m.secure=compact(m.secure);
  if(m.tags)m.tags=compact(m.tags);
  const key=[kind,id,width,lang,theme,font].join('-');
  rows.push({kind,id,width,lang,theme,font,...m,text:compact(m.text),...extra});
  if([
    'F015-6-390-de-light-100','F015-7-320-en-dark-150','F015-Basis-390-de-light-100',
    'F016-Eltern-390-de-light-100','F016-Kind-390-de-light-100','F016-Kind-320-en-dark-150',
    'K1-Start-390-de-light-100','K1-Sicher-390-de-light-100','F014-normal-390-de-light-100','F014-loading-320-en-dark-150','F014-error-320-de-light-150',
    'US02-Z01-390-de-light-100','US02-Z08-320-en-dark-150','US02-Z12-820-de-light-100'
  ].includes(key)){
   const shot=(ref,file)=>ref.screenshot({path:path(file),animations:'disabled'});
   if(kind==='US02'){
    if(m.details)await shot(loc.locator('details[data-part=data]'),key);
    await shot(loc.locator('.qactions,.bq-detail-footer .bq-actions'),key+'-actions');
   }else await shot(loc,key);
  }
 }
 await setScale(loc,100);
}
async function guide(browser,{width,lang,theme}){
 const p=await browser.newPage({viewport:viewport(width),hasTouch:true});
 p.setDefaultTimeout(25000);
 await p.route(/^https?:/,r=>r.abort());
 p.on('pageerror',e=>{throw e});
 await p.goto(pathToFileURL(root).href+'#seite-1');
 await p.locator('button.f17tile').waitFor();
 if(theme==='dark'){
  await p.locator('#sg-controls-toggle').click();
  await p.locator('select[name=theme]').selectOption('dark',{force:true});
  await p.locator('#sg-controls-toggle').click();
 }
 if(lang==='en')await p.locator('[data-gl6]').first().selectOption('us');
 return p;
}
async function fixtureGuide(cfg,p){
 const {width,lang}=cfg;
 const loc=p.locator('.bq-interest').first().locator('..');
 const natural=await loc.evaluate(e=>e.getBoundingClientRect().width);
 await series('F015','Basis',loc,cfg,{natural});
 const target=Math.min(natural,({320:284,390:354,820:524,1280:824})[width]);
 const card=p.locator('[data-probe=ratings]');
 for(const id of [1,6,7]){
  await loc.evaluate((root,{data,lang,target})=>{
   const e=root.cloneNode(true);e.dataset.probe='ratings';e.style.width=target+'px';
   root.after(e);
   if(lang==='en'){
    e.querySelector('h2').textContent='3 · What Mia likes and dislikes';
    e.querySelector('.bq-muted').textContent='The six most recent ratings are shown here.';
   }
   [...e.querySelectorAll('.bq-interest')].forEach((row,i)=>{
    if(!data[i])return row.remove();
    row.firstElementChild.textContent=data[i][0];
    row.querySelector('.bq-interest-label').textContent=data[i][1];
    row.lastChild.textContent=' '+data[i][2];
   });
  },{data:labels(lang,id),lang,target});
  await series('F015',id,card,cfg,{natural});
  await card.evaluate(e=>e.remove());
 }
 await series('K1','Start',p.locator('.g5card').first(),cfg);
 await series('F014','normal',p.locator('[data-sync-line]').first(),cfg);
 await p.locator('button.f17tile').press('Enter');await p.locator('[data-time17]').press('Enter');
 const f=p.frameLocator('#topic17 iframe');
 for(const [idx,id] of ids.entries()){
  await f.locator('#caseGroup').selectOption(idx<5?'0':idx<8?'1':'2');
  await f.locator('[data-i="'+idx+'"]').evaluate(e=>e.click());
  await f.locator('#switcher [aria-pressed=true][data-i="'+idx+'"]').waitFor();
  const el=f.locator('#cards');
  await el.evaluate(e=>{for(const d of e.querySelectorAll('details'))d.open=d.dataset.part==='data'});
  await series('US02',id,el,cfg);
 }
 await p.goto(pathToFileURL(root).href+'#seite-1');
 await p.locator('.day17').first().waitFor();
 for(const status of ['loading','error','normal']){
  await p.locator('select[name=loadState]').selectOption(status,{force:true});
  if(status!=='normal')await series('F014',status,p.locator('[data-sync-line]').first(),cfg);
 }
 await p.goto(pathToFileURL(root).href+'#tagesfrage'+(lang==='en'?'?us=1':''));
 await p.locator('.day17').nth(1).waitFor();
 await series('F016','Kind',p.locator('.day17').first(),cfg);
 await series('F016','Eltern',p.locator('.day17').nth(1),cfg);
}
async function allGuide(){
 const browser=await chromium.launch();
 version=browser.version();
 try{
  for(const cfg of configs){
   const page=await guide(browser,cfg);
   try{await fixtureGuide(cfg,page)}finally{await page.close();save()}
   console.log(phase,cfg,rows.length);
  }
 }finally{await browser.close()}
}
if(isGuide)await allGuide();

function hook(html){
 return html.replace('function parentHeaderHTML(){','window.__nova={render:renderSheets,status:kontoStatus,idle:()=>!kontoLauf};function parentHeaderHTML(){');
}
async function style(p,cfg){
 await p.setViewportSize(viewport(cfg.width));
 await p.emulateMedia({colorScheme:cfg.theme});
 await p.waitForFunction(t=>document.documentElement.dataset.theme===t,cfg.theme,{timeout:5000});
}
async function dashboard(browser,s,lang){
 const {ctx,page:p,fehler}=await h.appOeffnen(browser,s.url,{viewport:viewport(390),hasTouch:true,zeit:'2026-01-01T14:25:00Z'});
 p.setDefaultTimeout(20000);
 try{
  await p.evaluate(lang=>{
   const round=['2025-12-26','2025-12-29','2025-12-29','2025-12-29','2025-12-29','2025-12-31'].map(day=>[day,2,1,true]);
   const ev={round,units:round.slice(0,5).concat([['2025-12-29',2,1,true]]),numbers:[['2026-01-01',2,1,true]]};
   const attempts=Object.entries(ev).flatMap(([skill,els])=>els.map(([day,level],i)=>({skill,day,level,attempt:1,qid:skill+i,help:false,ok:true})));
   for(const [key,value] of Object.entries({name:'Mia',kidLang:lang,parentLang:lang,ev,attempts}))localStorage.setItem('bq2_'+key,JSON.stringify(value));
  },lang);
  await p.reload();await p.locator('#home:not([hidden])').waitFor();
  if(choose==='glance'){
   await h.elternOeffnen(p);
   if(await p.locator('[data-plang="'+lang+'"]').count())await h.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
   for(const cfg of configs.filter(c=>c.lang===lang)){
    await style(p,cfg);
    for(const id of ['Sicher','DatumOffen']){
     await p.evaluate(id=>{
      const ev=JSON.parse(localStorage.getItem('bq2_ev'));
      ev.numbers=id==='Sicher'?ev.round.slice(0,5).concat([['2026-01-01',2,1,true]]):[['2026-01-01',2,1,true]];
      const attempts=id==='DatumOffen'?[]:Object.entries(ev).flatMap(([skill,els])=>els.map(([day,level],i)=>({skill,day,level,attempt:1,qid:skill+i,help:false,ok:true})));
      localStorage.setItem('bq2_ev',JSON.stringify(ev));localStorage.setItem('bq2_attempts',JSON.stringify(attempts));
      window.__nova.render();
     },id);
     await series('K1',id,p.locator('#pGlance'),cfg);
    }
   }
   assert.deepEqual(fehler,[]);return;
  }
  const child=p.locator('#home').getByText('Explain why we do not leave a book in the rain.',{exact:true}).first();
  if(await child.count()){
   const loc=p.locator('#dailyExplain');
   for(const cfg of configs.filter(c=>c.lang===lang)){
    await style(p,cfg);
    await series('F016','Kind',loc,cfg);
   }
  }else if(phase!=='I01')throw new Error('Tagesfrage Kind fehlt');
  await h.elternOeffnen(p);
  if(await p.locator('[data-plang="'+lang+'"]').count())await h.elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
  for(const cfg of configs.filter(c=>c.lang===lang)){
   await style(p,cfg);
   await series('F016','Eltern',p.locator('#pDailyExplain'),cfg);
   await series('K1','Start',p.locator('#pGlance'),cfg);
   for(const id of [0,1,6,7]){
    const data=Object.fromEntries(votes.slice(0,id).reverse().map(([kind,item,value])=>[kind+':'+item,{kind,item,value}]));
    await p.evaluate(data=>{
     localStorage.setItem('bq2_contentFeedback',JSON.stringify(data));
     window.__nova.render();
    },data);
    const loc=p.locator('#pContentFeedback');
    const natural=await loc.evaluate(e=>e.getBoundingClientRect().width);
    const target=({320:268,390:338,820:524,1280:824})[cfg.width];
    await loc.evaluate((e,w)=>e.style.width=w+'px',target);
    await series('F015',id,loc,cfg,{natural});
   }
   console.log(phase,cfg,rows.length);
  }
  assert.deepEqual(fehler,[]);
 }finally{await ctx.close()}
}
async function topic(group){
 const cleanup=[];
 const {evidenceFixture}=await import(join(root,'tests/eltern-styleguide-teil1-hilfen.mjs'));
 const {input}=await import(join(root,'docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'));
 const {expand}=await import(join(root,'tests/paket-s-teil3-schritt1-hilfen.mjs'));
 const {tasks}=input(group[0]);
 try{
  const {page:p,gapsKey,errors}=await evidenceFixture({after:f=>cleanup.push(f)},820,{tasks,anpassen:hook});
  p.setDefaultTimeout(22000);
  await p.clock.setFixedTime(new Date('2026-12-13T14:25:00Z'));
  version=p.context().browser().version();
  for(const id of group){
   assert.deepEqual(input(id).tasks,tasks);
   const {data}=input(id);
   if(data.attempts.length){
    data.attempts=data.attempts.filter(x=>x.attempt===1);
    for(const flag of (Number(id.slice(1))<=5?['hintShown','exampleShown','solutionShown','solutionShown']:['hintShown']))
     data.attempts.splice(1,0,{...data.attempts[0],attempt:2,help:true,[flag]:true});
   }
   await p.evaluate(({data,prefix})=>{
    for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v));
   },{data,prefix:gapsKey.slice(0,-4)});
   if(id===group[0])await p.locator('[data-psubj=maths]').click();
   for(const cfg of configs){
    await style(p,cfg);
    if(await p.locator('[data-plang="'+cfg.lang+'"]').count())await h.elternMenueAktion(p,'.phdr [data-plang="'+cfg.lang+'"]');
    await p.evaluate(()=>window.__nova.render());
    await expand(p,'#parent-quest-numbers');
    const el=p.locator('#parent-quest-numbers .pquest-body');
    await el.evaluate(e=>{for(const d of e.querySelectorAll('details'))d.open=d.dataset.part==='data'});
    await series('US02',id,el,cfg);
   }
   assert.deepEqual(errors,[]);
   console.log(phase,id,rows.length);save();
  }
 }finally{while(cleanup.length)await cleanup.pop()();save()}
}
async function statusLine(){
 const cleanup=[];
 const {modern}=await import(join(root,'tests/paket3-schritt2-hilfen.mjs'));
 try{
   const {page:p}=await modern({after:f=>cleanup.push(f),diagnostic:()=>{}},{decorate:hook});
   version=p.context().browser().version();
   p.setDefaultTimeout(20000);
   for(const cfg of configs){
    await style(p,cfg);
    if(await p.locator('[data-plang="'+cfg.lang+'"]').count())await h.elternMenueAktion(p,'.phdr [data-plang="'+cfg.lang+'"]');
    for(const mode of ['normal','loading','error']){
     // Only for the illustrated status states. Do not mix in a scheduled emulator refresh.
     await p.waitForFunction(()=>window.__nova.idle());
     await p.evaluate(mode=>{
      const {render,status}=window.__nova;
      clearTimeout(status.timer);
      Object.assign(status,{letzter:new Date(2026,11,13,14,25).getTime(),stand:mode==='loading'?'laeuft':'bestaetigt',fehler:mode==='error'?'dienst':null,wartenBis:0,neu:false});
      render();
     },mode);
     const status=p.locator('#kSync');
     const expected=await status.innerText();
     await series('F014',mode,status,cfg);
     for(const r of rows.slice(-2)){
      assert.equal(r.text,compact(expected));
      assert.notEqual(r.box,'0x0');
     }
    }
   }
 }finally{while(cleanup.length)await cleanup.pop()();save()}
}
if(!isGuide){
 if(['all','topic'].includes(choose))for(const group of [['Z08','Z07','Z09','Z12'],['Z01','Z02','Z03'],['Z04','Z05'],['Z10','Z11']]){
  if(phase==='I01')for(const id of group)await topic([id]);
  else await topic(group);
 }
 if(['all','board','glance'].includes(choose)){
 const s=await h.appServer({anpassen:hook}),browser=await h.browserStarten();version=browser.version();
 try{
  for(const lang of ['de','en'])await dashboard(browser,s,lang);
 }finally{await browser.close();await s.close();save()}
 }

 if(['all','head'].includes(choose))await statusLine();
}
