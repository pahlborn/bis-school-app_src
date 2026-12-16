import {resolve,join} from 'node:path';
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';

const [root,fixtureFile,output]=process.argv.slice(2).map(p=>resolve(p));
const from=path=>import(pathToFileURL(path));
const {input}=await from(fixtureFile);
const {evidenceFixture}=await from(join(root,'tests/eltern-styleguide-teil1-hilfen.mjs'));
const {elternMenueAktion}=await from(join(root,'tests/app-hilfen.mjs'));
mkdirSync(output,{recursive:true});
const sha=file=>createHash('sha256').update(readFileSync(file)).digest('hex');
const appSignature=()=>Object.fromEntries(['index.html','styleguide/bausteine.css'].map(p=>[p,sha(join(root,p))]));
const meta={started:new Date().toISOString(),node:process.version,script:sha(process.argv[1]),fixture:sha(fixtureFile),
  head:execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),files:appSignature(),records:[]};
const expected={
  Z01:[11,12,92,'school:C reached:M held:M current:M'],
  Z02:[11,14,79,'school:C reached:M held:M current:C'],
  Z03:[12,15,80,'school:C reached:M held:M current:M'],
  Z04:[11,12,92,'school:C reached:M held:M last:M','moon-star'],
  Z05:[9,13,69,'school:C last:C','moon'],
  Z07:[0,0,null,''],Z08:[2,3,null,'first:-'],Z09:[5,6,83,'current:M'],
  Z10:[4,5,null,'school:M'],Z11:[4,6,67,'school:M current:C'],Z12:[5,6,83,'undated:M']
};
const selected=process.env.QA_IDS?.split(',')||Object.keys(expected);
const write=()=>writeFileSync(join(output,'matrix.json'),JSON.stringify(meta,null,2)+'\n');
async function measure(card,font){
  return card.evaluate(async(root,size)=>{
    const one=(sel,e=root)=>e.querySelector(sel);
    const all=(sel,e=root)=>[...e.querySelectorAll(sel)];
    const text=el=>el?.innerText.trim().replace(/\s+/g,' ');
    const box=e=>e.getBoundingClientRect();
    const visible=e=>e.checkVisibility({opacityProperty:true,visibilityProperty:true});
    const nodes=e=>[...e.childNodes].filter(n=>n.nodeType===1||n.nodeType===3&&n.textContent.trim());
    await document.fonts.ready;
    if(size===1.5){
      const elems=[root,...all('*')],orig=elems.map(e=>parseFloat(getComputedStyle(e).fontSize));
      elems.forEach((e,i)=>e.style.setProperty('font-size',orig[i]*size+'px','important'));
    }
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const bounds=box(root),rows=all('[data-milestone]'),container=rows[0]?.parentElement;
    const visibleRows=rows.filter(visible);
    const chart=one('.qh-bar'),segments=one('.qh-segments');
    const parts=all('details[data-part]');
    const grade=one('[data-grade-score]');
    const after=container&&nodes(container.parentElement)[nodes(container.parentElement).indexOf(container)+1];
    return {width:bounds.width,overflow:root.scrollWidth-root.clientWidth,
      right:Math.round(Math.max(bounds.right-innerWidth,document.documentElement.scrollWidth-innerWidth)),
      theme:document.documentElement.dataset.theme,allClosed:all('details[open]').length===0,
      stages:rows.map(e=>{
        const chip=one('.qh-level',e),r=box(e),s=getComputedStyle(e,'::before'),moon=one('[data-moon]',e);
        const size=parseFloat(s.width)+(s.boxSizing==='border-box'?0:2*parseFloat(s.borderLeftWidth));
        const marker=moon?{x:box(moon).x+box(moon).width/2,y:box(moon).y+box(moon).height/2,w:box(moon).width}:
          {x:r.x+parseFloat(s.left)+size/2,y:r.y+parseFloat(s.top)+size/2,w:size};
        return {key:e.dataset.milestone,text:text(e),label:text(chip),chip:chip?[chip.offsetWidth,chip.offsetHeight]:[],
          marker:{x:marker.x-bounds.x,y:marker.y-bounds.y,w:marker.w},visible:visible(e)};
      }),
      contiguous:!rows.length||container.matches('ol')&&visibleRows.length===rows.length&&nodes(container).length===rows.length&&nodes(container).every((e,i)=>e===rows[i]&&e.matches('li')),
      after:!container||!!after&&(after===chart||after===segments||after.contains(chart)||after.contains(segments)),
      moons:all('[data-moon]').filter(visible).map(e=>e.dataset.moon),
      chart:!!chart&&visible(chart),bars:all('.qh-bar').length,amounts:all('.qh-segments > i').map(e=>e.classList.contains('seen')),
      percentages:all('[data-grade-percent]').filter(visible).map(text),sentence:grade?text(grade):null,
      parts:parts.map(e=>e.dataset.part),content:text(root)};
  },font);
}

async function connection(card,stages){
  if(stages.length<2)return [];
  const bytes=await card.screenshot({scale:'css',animations:'disabled'});
  return card.evaluate(async(root,{image,markers})=>{
    const png=await createImageBitmap(new Blob([Uint8Array.from(atob(image),c=>c.charCodeAt(0))],{type:'image/png'}));
    const canvas=document.createElement('canvas');canvas.width=png.width;canvas.height=png.height;
    const ctx=canvas.getContext('2d');ctx.drawImage(png,0,0);
    const {data,width}=ctx.getImageData(0,0,canvas.width,canvas.height),lines=[];
    for(let i=1;i<markers.length;i++){
      const a=markers[i-1],b=markers[i],x=Math.round(a.x);
      const start=Math.ceil(a.y+a.w/2+5),end=Math.floor(b.y-b.w/2-5);
      const gaps=[];
      for(let y=start;y<end;y++){
        const offset=4*(width*y+x),bg=offset-28;
        if(![-12,-8,-4,0,4,8,12].some(dx=>[0,1,2].some(c=>Math.abs(data[offset+dx+c]-data[bg+c])>=5)))gaps.push(y);
      }
      lines.push({pixels:end-start,missing:gaps.length,first:gaps[0],x,dx:Math.abs(a.x-b.x)});
    }
    return lines;
  },{image:bytes.toString('base64'),markers:stages.map(s=>s.marker)});
}

async function details(card){
  return card.evaluate(root=>{
    const result=[];
    for(const el of root.querySelectorAll('details[data-part]')){
      const summary=el.querySelector(':scope > summary');
      summary.click();
      const others=root.querySelectorAll('details[data-part][open]').length;
      const text=el.innerText.trim().replace(/\s+/g,' ');
      const ok=el.open&&others===1&&text.length>summary.innerText.trim().length;
      const overflow=Math.max(root.scrollWidth-root.clientWidth,el.scrollWidth-el.clientWidth);
      summary.click();
      result.push({part:el.dataset.part,text,ok:ok&&!el.open,overflow});
    }
    return result;
  });
}

function assess(row){
  const {id,lang,theme,closed:c,opened,lines}=row;
  const [right,n,pct,stations,moon]=expected[id];
  const cards=stations?stations.split(' ').map(item=>item.split(':')):[];
  const desired=cards.map(([kind])=>kind);
  const own=pct!==null;
  const correct=right+(lang==='de'?' von ':' of ')+n;
  const parts=[...(desired.includes('school')?['school']:[]),...(+id.slice(1)<=5?['proof']:[]),...(n?['data']:[]),'guide'];
  const expectedAmount=n&&n<6?Array.from({length:6},(_,i)=>i<n):[];
  const z=[],s=[];
  const equal=(out,msg,actual,wanted)=>{if(JSON.stringify(actual)!==JSON.stringify(wanted))out.push(msg+' expected '+JSON.stringify(wanted)+' got '+JSON.stringify(actual))};
  equal(z,'stages',c.stages.map(e=>e.key),desired);
  equal(z,'ratings',c.stages.map(e=>e.label?.match(/\((C|M)\)/)?.[1]||'-'),cards.map(([,rating])=>rating));
  equal(z,'moon',c.moons,moon?[moon]:[]);
  equal(z,'score',c.percentages,pct===null?[]:[pct+(lang==='de'?' %':'%')]);
  if(n&&!c.content.includes(correct))z.push('No correct result '+correct);
  if(!n&&/\b0\b|\d+\s*%/.test(c.content))z.push('Fabricated value');
  if(id==='Z12'&&(!/nicht bekannt|unavailable/.test(c.content)||!/fehlen|missing/.test(opened.find(o=>o.part==='data')?.text)))z.push('Missing date or data explanation');
  equal(s,'theme',c.theme,theme);
  equal(s,'chart',c.chart,own);
  equal(s,'bars',c.bars,own?1:0);
  equal(s,'segments',c.amounts,expectedAmount);
  equal(s,'originally closed',c.allClosed,true);
  equal(s,'details in order',c.parts,parts);
  equal(s,'uninterrupted siblings',c.contiguous,true);
  equal(s,'result immediately next',c.after,true);
  if(c.overflow>1||c.right>1)s.push('Closed overflow '+c.overflow+'/'+c.right);
  for(const d of opened)if(!d.ok||d.overflow>1)s.push('Detail '+d.part+' open/close='+d.ok+' overflow='+d.overflow);
  if(c.stages.length>1&&new Set(c.stages.map(e=>String(e.chip))).size!==1)s.push('Unequal rating dimensions');
  for(const [i,l] of lines.entries())if(!(l.pixels>0)||l.missing||l.dx>3)s.push('Gap '+(i+1)+' '+JSON.stringify(l));
  return {z,s};
}

for(const id of selected){
  const cleanup=[];
  try{
    const {tasks,data}=input(id);
    const {page,gapsKey,errors}=await evidenceFixture({after:f=>cleanup.push(f)},820,{tasks});
    meta.browser=page.context().browser().version();
    await page.clock.setFixedTime(new Date('2026-12-13T12:00:00Z'));
    const card=page.locator('#parent-quest-numbers'),prefix=gapsKey.slice(0,-4);
    await page.evaluate(({data,prefix})=>{
      for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v));
    },{data,prefix});
    for(const lang of ['de','en']){
      if(lang!=='de')await elternMenueAktion(page,'.phdr [data-plang="'+lang+'"]');
      for(const width of [390,820,1280])for(const theme of ['light','dark'])for(const font of [1,1.5]){
        const key=[id,lang,width,theme,font*100].join('-');
        if(process.env.QA_FILTER&&!key.includes(process.env.QA_FILTER))continue;
        await page.setViewportSize({width,height:1280});
        await page.emulateMedia({colorScheme:theme});
        await page.waitForFunction(mode=>document.documentElement.dataset.theme===mode,theme);
        await page.locator('[data-psubj=maths]').evaluate(e=>e.click());
        await card.locator(':scope > summary').evaluate(e=>e.click());
        assert.ok(await card.evaluate(e=>e.open),'Card did not open');
        const closed=await measure(card,font),lines=await connection(card,closed.stages),opened=await details(card);
        const row={key,id,lang,width,theme,font,closed,opened,lines};
        const {z,s}=assess(row);
        if(z.length||s.length){
          console.log('FAIL',key,...z,...s);
          await card.screenshot({path:join(output,key+'.png'),animations:'disabled'});
        }
        assert.deepEqual(errors,[]);
        meta.records.push({...row,z,s});
        await page.locator('#pBack').evaluate(e=>e.click());
        await page.locator('[data-psubj=maths]').waitFor();
      }
    }
    write();console.log(id,meta.records.length,new Date().toISOString());
  }finally{while(cleanup.length)await cleanup.pop()()}
}
meta.finished=new Date().toISOString();
meta.endFiles=appSignature();
meta.failing=meta.records.filter(r=>r.z.length||r.s.length).length;
write();
assert.deepEqual(meta.endFiles,meta.files,'App or styles changed during this run');
assert.equal(meta.failing,0);
