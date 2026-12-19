// N01 T02 · Vier weitere synthetische Protokollstände im Originalkontext.
import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const [name,src,dest,sha,want]=process.argv.slice(2);
const source=resolve(src),dir=resolve(dest,name);
const hash=v=>createHash('sha256').update(v).digest('hex');
const now=()=>new Date().toISOString();
mkdirSync(dir,{recursive:true});
const run={name,sha,html:want,synthetic:true,started:now(),node:process.version,script:hash(read(process.argv[1])),errors:[],images:{},inputs:{}};
const git=(...args)=>execFileSync('git',['--no-optional-locks','-C',source,...args],{encoding:'utf8',maxBuffer:3000000});
assert.equal(hash(git('show',sha+':index.html')),want);
const {input}=await import(join(source,'docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'));
const {evidenceFixture}=await import(join(source,'tests/eltern-styleguide-teil1-hilfen.mjs'));
const {elternMenueAktion}=await import(join(source,'tests/app-hilfen.mjs'));
const rows=[],cleanup=[],sum=d=>d.locator(':scope > summary');
function sample(type){
 const {data}=input('Z02');
 if(type==='missing')data.attempts=data.attempts.filter(a=>a.attempt===2);
 if(type==='zero'){
  data.ev.numbers=[];
  data.attempts=[{skill:'numbers',day:'2026-12-12',level:2,attempt:0,solutionShown:true,beforeTry:true}];
 }
 if(type==='one')data.attempts=[data.attempts[0]];
 if(type==='limit')data.attempts=Array.from({length:200},(_,i)=>({...data.attempts[0],qid:'test-'+i,day:new Date(Date.parse('2026-12-12T12:00Z')-i*86400000).toISOString().slice(0,10),ok:i>0}));
 return data;
}
function measure(c,pct){
 const sheet=c.querySelector('.pcounts .bq-muted+.qh-sheet');
 const cells=[...sheet.querySelectorAll('th,td')],box=e=>e.getBoundingClientRect(),css=e=>getComputedStyle(e);
 const round=v=>Math.round(v*100)/100;
 const range=document.createRange(),nodes=document.createTreeWalker(sheet,NodeFilter.SHOW_TEXT),split=[],cut=[];
 while(nodes.nextNode()){
  const node=nodes.currentNode,cell=node.parentElement.closest('th,td');
  if(!cell)continue;
  for(const hit of node.data.matchAll(/[\p{L}\d]+/ug)){
   range.setStart(node,hit.index);range.setEnd(node,hit.index+hit[0].length);
   const rects=[...range.getClientRects()];
   if(new Set(rects.map(r=>r.top)).size>1)split.push(hit[0]);
   if(rects.some(r=>r.left<box(cell).left-.1||r.right>box(cell).right+.1||r.top<box(cell).top-.1||r.bottom>box(cell).bottom+.1))cut.push(hit[0]);
  }
 }
 const parent=c.querySelector('.pbasis');
 const intro=c.querySelector('.pcounts .qh-sheet');
 return {lang:c.closest('details').lang,theme:document.documentElement.dataset.theme,
  cells:cells.map(e=>[e.innerText.replace(/\s+/g,' '),round(box(e).width),round(box(e).height),css(e).fontSize,css(e).paddingInline]),
  split,cut,align:round(Math.abs(box(cells[1]).right-box(cells[3]).right)),alignEnd:round(Math.abs(box(cells[2]).right-box(cells[4]).right)),
  right:round(box(sheet).right-box(parent).right),width:round(box(sheet).width),firstWidth:round(box(intro).width),
  over:Math.max(sheet.scrollWidth-sheet.clientWidth,parent.scrollWidth-parent.clientWidth,document.documentElement.scrollWidth-innerWidth,0)};
}
try{
 assert.equal(hash(read(join(source,'index.html'))),want);
 const {page:p,errors,gapsKey}=await evidenceFixture({after:f=>cleanup.push(f)},820,{tasks:input('Z02').tasks});
 run.chromium=p.context().browser().version();
 await p.clock.setFixedTime(new Date('2026-12-13T12:00Z'));
 const prefix=gapsKey.slice(0,-4),quest=p.locator('#parent-quest-numbers'),card=quest.locator('.pquest-body');
 for(const type of ['missing','zero','one','limit']){
  const data=sample(type);run.inputs[type]=hash(JSON.stringify(data));
  await p.evaluate(({prefix,data})=>{for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v))},{prefix,data});
  await p.locator('[data-psubj=maths]').click();
  for(const lang of ['en','de']){
   await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
   for(const d of [quest,card.locator('.pbasis'),card.locator('.phelpq')])if(!await d.evaluate(e=>e.open))await sum(d).press('Enter');
   const sheet=card.locator('.pcounts .bq-muted+.qh-sheet');
   await sheet.waitFor({timeout:4000});
   await card.evaluate(()=>document.fonts.ready);
   for(const theme of ['light','dark']){
    await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
    for(const width of [320,330,340,390,820,1280]){
     await p.setViewportSize({width,height:9000});
     for(const pct of [100,150]){
      const key=[type,width,lang,theme,pct].join('-');
      if(pct===150)await card.evaluate(c=>{
       const a=[c,...c.querySelectorAll('*')].filter(e=>!e.closest('svg')),fonts=a.map(e=>parseFloat(getComputedStyle(e).fontSize));
       a.forEach((e,i)=>{e.__orig=e.getAttribute('style');e.style.setProperty('font-size',fonts[i]*1.5+'px','important')});
      });
      const r=await card.evaluate(measure,pct);rows.push({key,...r});
      assert.equal(r.theme,theme);assert.equal(r.lang,lang==='de'?'de':'en-US');
      if(['missing-320-de-light-150','missing-320-en-dark-150','limit-320-de-light-150'].includes(key)){
       const b=await sheet.boundingBox(),file=key+'.png';
       const clip={x:Math.floor(b.x-6),y:Math.floor(b.y-3),width:Math.ceil(b.width+12),height:Math.ceil(b.height+6)};
       run.images[file]=hash(await p.screenshot({path:join(dir,file),clip,animations:'disabled'}));
      }
      if(pct===150)await card.evaluate(c=>{
       for(const e of [c,...c.querySelectorAll('*')].filter(e=>!e.closest('svg'))){
        if(e.__orig==null)e.removeAttribute('style');else e.setAttribute('style',e.__orig);
        delete e.__orig;
       }
      });
     }
    }
   }
  }
  await p.locator('#pBack').click();run.errors=errors;assert.deepEqual(errors,[]);
  console.log(name,type,rows.length);
 }
 assert.equal(rows.length,192);run.complete=true;
}finally{
 while(cleanup.length)await cleanup.pop()();
 run.ended=now();run.count=rows.length;
 write(join(dir,'rand.json'),JSON.stringify(run,null,2)+'\n');
 write(join(dir,'rand.jsonl.gz'),gzipSync(rows.map(r=>JSON.stringify(r)).join('\n')+'\n',{level:9}));
}
