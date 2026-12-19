// Isoliertes Browserexperiment. Keine Änderung der App oder der Messreihen zur Produktfassung.
import {readFileSync as read, writeFileSync as write, mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const [source,output]=process.argv.slice(2).map(p=>resolve(p)), sha='594d8b75a77bbb8c13b5beb51f081e9bdad9e375';
const hash=v=>createHash('sha256').update(v).digest('hex');
const checked=()=>{
 const app=hash(read(join(source,'index.html')));
 assert.equal(app,'4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2');
 const git=(...args)=>execFileSync('git',['--no-optional-locks','-C',source,...args],{encoding:'utf8'}).trim();
 assert.equal(git('rev-parse','HEAD'),sha);assert.equal(git('status','--porcelain','--untracked-files=no'),'');
 return app;
};
const run={synthetic:true,experiment:true,sha,appBefore:checked(),script:hash(read(process.argv[1])),started:new Date().toISOString()};
const {appSandbox}=await import(join(source,'tests/app-sandbox.mjs'));
const {input}=await import(join(source,'docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'));
const {evidenceFixture}=await import(join(source,'tests/eltern-styleguide-teil1-hilfen.mjs'));
const {elternMenueAktion}=await import(join(source,'tests/app-hilfen.mjs'));
const sg=appSandbox({seed:477,bauart:'live'});
const {tasks,data}=input('Z02');
data.due=[];
for(const [gen,answer,options,first] of [
 ['oddEven','8,149',['8,150','8,148','8,149','8,152'],'8,150'],
 ['placeValue','600',['60','600','6','6,000'],'60']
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
  data.due.push({id,q:JSON.parse(JSON.stringify(q)),box:0,at:row.day});
  break;
 }
}
assert.equal(data.due.length,2);
for(const attempt of data.attempts.filter(a=>a.attempt===1).slice(0,2))data.attempts.push({...attempt,attempt:2,solutionShown:true,help:true});
run.input=hash(JSON.stringify({tasks,data}));
const rows=[],cleanup=[],sum=sel=>sel.locator(':scope > summary');
mkdirSync(output,{recursive:true});
function measure(card,pad){
 const help=card.querySelector('.phelpq'),table=help.querySelector('[data-ueh-visual] table.dt');
 const tds=[...table.querySelectorAll('th,td')],ths=tds.filter(e=>e.tagName==='TH'),labels=ths.map(e=>e.textContent).join('|');
 if(!/^1[.,]000\|100\|10\|1$/.test(labels)||tds.length!==8||card.querySelectorAll('[data-ueh-visual] table.dt').length!==1)throw Error('wrong table');
 for(const cell of tds){
  if(cell._base===undefined)cell._base=cell.getAttribute('style');
  if(cell._base==null)cell.removeAttribute('style');else cell.setAttribute('style',cell._base);
  if(pad>=0){
    cell.style.setProperty('padding-inline',pad+'px');
    if(cell.tagName==='TH')cell.style.setProperty('white-space','nowrap');
  }
 }
 const box=e=>e.getBoundingClientRect(),css=e=>getComputedStyle(e),round=v=>Math.round(v*100)/100;
 const ranges=tds.map(e=>{const r=document.createRange();r.selectNodeContents(e);return r});
 const width=round(box(table).width),container=round(box(table.parentElement).width);
 const gap=Math.min(...ranges.map((r,i)=>Math.min(r.getBoundingClientRect().left-box(tds[i]).left,box(tds[i]).right-r.getBoundingClientRect().right)));
 const over=Math.max(0,box(table).right-box(table.parentElement).right,box(table.parentElement).left-box(table).left,
  ...[help,table.parentElement,table,...tds].map(e=>e.scrollWidth-e.clientWidth));
 const lines=ranges.slice(0,4).map(r=>new Set([...r.getClientRects()].map(x=>x.top)).size);
 return {labels,padding:css(ths[0]).paddingInline,wrap:css(ths[0]).whiteSpace,font:css(ths[0]).fontSize,
   width,container,lines:lines.join(','),multi:lines.filter(x=>x>1).length,height:round(box(table).height),
   minGap:round(gap),overflow:round(over),pageOverflow:document.documentElement.scrollWidth-innerWidth,
   size:round(box(help).height)};
}
try{
 const {page:p,errors,gapsKey}=await evidenceFixture({after:f=>cleanup.push(f)},820,{tasks});
 run.chromium=p.context().browser().version();
 await p.clock.setFixedTime(new Date('2026-12-13T12:00Z'));
 const prefix=gapsKey.slice(0,-4),quest=p.locator('#parent-quest-numbers'),card=quest.locator('.pquest-body');
 await p.evaluate(({prefix,data})=>{for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v))},{prefix,data});
 await p.locator('[data-psubj=maths]').click();
 for(const lang of ['en','de']){
  await elternMenueAktion(p,'.phdr [data-plang="'+lang+'"]');
  for(const d of [quest,card.locator('.pbasis'),card.locator('.phelpq')])if(!await d.evaluate(e=>e.open))await sum(d).press('Enter');
  await card.locator('[data-ueh-visual] table.dt').waitFor();
  await card.evaluate(()=>document.fonts.ready);
  for(const theme of ['light','dark']){
   await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
   for(const width of [320,330,340,350,360,375,390,820,1280]){
    await p.setViewportSize({width,height:950});
    for(const pct of [100,150]){
     if(pct===150)await card.evaluate(c=>{
      const all=[c,...c.querySelectorAll('*')].filter(e=>!e.closest('svg'));
      const sizes=all.map(e=>parseFloat(getComputedStyle(e).fontSize));
      all.forEach((e,i)=>{e.__orig=e.getAttribute('style');e.style.setProperty('font-size',sizes[i]*1.5+'px','important')});
     });
     const key=[lang,theme,width,pct].join('-');
     let orig=null;
     for(const pad of [-1,6,4,3,2,1,0,-2]){
      const m=await card.evaluate(measure,pad);
      if(pad===-1)orig=m;
      if(pad===-2){assert.deepEqual(m,orig);continue}
      const row={key,pad,...m};
      if(['de-dark-320-150','en-light-320-150','de-light-390-150'].includes(key)&&[-1,4,2].includes(pad)){
       const block=card.locator('[data-ueh-example]').last();
       await block.evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));
       const area=await block.boundingBox();
       const vis=await block.locator('[data-ueh-visual]').boundingBox();
       const clip={x:Math.floor(area.x),y:Math.floor(area.y),width:Math.ceil(area.width),height:Math.ceil(vis.y+vis.height-area.y+4)};
       await p.screenshot({path:join(output,key+(pad===-1?'-original':'-probe'+pad)+'.png'),clip,animations:'disabled'});
      }
      rows.push(row);
     }
     if(pct===150)await card.evaluate(c=>{
      for(const e of [c,...c.querySelectorAll('*')].filter(e=>!e.closest('svg'))){
        if(e.__orig==null)e.removeAttribute('style');else e.setAttribute('style',e.__orig);
        delete e.__orig;delete e._base;
      }
     });
     else await card.evaluate(c=>c.querySelectorAll('th,td').forEach(e=>delete e._base));
    }
   }
  }
 }
 assert.deepEqual(errors,[]);
 run.complete=true;
}finally{
 while(cleanup.length)await cleanup.pop()();
 run.ended=new Date().toISOString();run.appAfter=checked();run.rows=rows.length;
 write(join(output,'run.json'),JSON.stringify(run,null,2)+'\n');
 const keys=Object.keys(rows[0]||{});
 write(join(output,'matrix.tsv'),[keys.join('\t'),...rows.map(r=>keys.map(k=>r[k]).join('\t'))].join('\n')+'\n');
}
