// N02 · Lokale Prüfung des vorhandenen Registers. Es werden keine externen Seiten aufgerufen.
import {readFileSync as read, writeFileSync as write, mkdirSync, mkdtempSync, unlinkSync, rmdirSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const here=dirname(fileURLToPath(import.meta.url)),input=resolve(process.argv[2]),out=resolve(process.argv[3]);
const hash=v=>createHash('sha256').update(v).digest('hex');
const original=read(input),patch=read(join(here,'R07.30-N02.patch'));
const run={source:'bab4dd58e0b95371cc9b6c62252e0dc566e3abb7',input:hash(original),patch:hash(patch),script:hash(read(process.argv[1])),started:new Date().toISOString(),errors:[],images:{},checks:[]};
assert.equal(run.input,'84ed10ceea5298e10aa3d704bbf97ec29488ba109be759a1d094bdf0abe00a12');
mkdirSync(out,{recursive:true});
const tmp=mkdtempSync(join(out,'probe-')),preview=join(tmp,'Vorschlag.html');
const apply=(path,rev)=>execFileSync('patch',['--batch','--fuzz=0','-s',rev?'-R':'-N','-o','-',path],{maxBuffer:8000000,input:patch});
const changed=apply(input,false);
write(preview,changed);run.preview=hash(changed);
run.reversed=hash(apply(preview,true));assert.equal(run.input,run.reversed);
const browser=await chromium.launch();
run.chromium=browser.version();
const targets={
 'BQ-PI05':[],'BQ-PI05-E02':[1,2],'BQ-PI08':[],'BQ-PI08-E01':[3,4,5],
 'BQ-PI03-E03':[3,4,5],'BQ-PI03':[],'BQ-PI04-E03':[]
};
const originals={},chapter={};
const origin='https://github.com/pahlborn/bis-school-app_src/';
const ticket=origin+'issues/477#issuecomment-7839792241';
const tests=origin+'blob/atlas1-bq/n02-blattzuordnung/docs/pruefung/2026-12-18-n02/README.md';
try{
 for(const [phase,path] of [['alt',input],['neu',preview]]){
  const p=await browser.newPage({viewport:{width:1280,height:1000},hasTouch:true});
  p.setDefaultTimeout(7500);
  p.on('pageerror',err=>run.errors.push(err.message));
  await p.route(/^https?:/,r=>r.abort());
  await p.goto(pathToFileURL(path).href+'#seite-2');
  await p.locator('#piOpen').waitFor();
  await p.evaluate(()=>document.fonts.ready);
  for(const width of [1280,820,390,320]){
   await p.setViewportSize({width,height:1000});
   await p.locator('#piOpen').press('Enter');
   const search=p.locator('#piQuery');
   for(const [id,numbers] of Object.entries(targets)){
    await search.fill(id);
    const item=p.locator('#piRows [data-entry="'+id+'"]');
    if(width<760)await item.tap();else await item.press('Enter');
    const info=p.locator('#piDetail');
    await info.waitFor();
    await info.locator('details').evaluateAll(ds=>ds.forEach(d=>d.open=true));
    const data=await info.evaluate(e=>{
     const list=s=>Array.from(e.querySelectorAll(s));
     const text=s=>list(s).map(x=>x.textContent.trim());
     const refs=list('a').filter(a=>a.textContent.includes('N02')).map(a=>[a.textContent.trim(),a.href,a.target,a.rel]);
     const over=Math.max(0,...[e,e.parentElement,...list('a,p,.piTag,button')].map(n=>n.scrollWidth-n.clientWidth));
     return {id:e.querySelector(':scope > small').innerText,title:e.querySelector('#piTitle').innerText,
       status:text('.piTag'),approved:list('.piTag').map(x=>x.classList.contains('approved')),goals:text('.piGoal'),refs,over,
       views:list('[data-jump]').map(x=>x.dataset.jump),heading:text(':scope > h3'),text:e.innerText};
    });
    assert.equal(data.id,id);
    const {text,over,...parts}=data;
    if(phase==='alt'){
     originals[id]??={...parts,textHash:hash(text)};
     assert.deepEqual(originals[id],{...parts,textHash:hash(text)});
    }else{
     const before=originals[id];
     assert.deepEqual(data.views,before.views);
     if(['BQ-PI03','BQ-PI04-E03'].includes(id)){
      assert.deepEqual({...parts,textHash:hash(text)},before);
     }else{
      assert(data.refs.some(r=>r[1]===ticket),id);
      for(const [,url,target,rel] of data.refs){
       assert([ticket,tests,...numbers.map(n=>tests+'#t0'+n)].includes(url),url);
       assert.equal(target,'_blank');assert.equal(rel,'noopener');
      }
      const linked=data.refs.filter(r=>r[0].startsWith('N02-T')).map(r=>r[1]);
      assert.deepEqual(linked,numbers.map(n=>tests+'#t0'+n));
      if(id==='BQ-PI03-E03'){
       for(const key of ['status','goals','approved'])assert.deepEqual(data[key],before[key]);
      }else{
       assert.equal(data.goals.length,before.goals.length+1);
       assert.equal(data.status.at(-1),'Ziel R01 · Entwurf zur Freigabe');
       assert.equal(data.approved.at(-1),false);
       if(id==='BQ-PI08-E01'){
        for(const key of ['status','goals','approved'])assert.equal(data[key][0],before[key][0]);
        assert(data.status[0].includes('F-014'));
       }
      }
      assert.equal(data.refs.filter(a=>a[0].includes('N02-US')).length,['BQ-PI05-E02','BQ-PI08-E01'].includes(id)?1:0);
     }
     chapter[id]??=parts;
     assert.deepEqual(parts,chapter[id]);
     if(width===820&&['BQ-PI05-E02','BQ-PI08-E01'].includes(id)){
      const testsPanel=info.locator('details').filter({hasText:'N02-T0'});
      await info.locator('details').evaluateAll(ds=>ds.forEach(d=>d.open=!!d.textContent.match(/N02-(US|T0)/)));
      await info.evaluate(e=>e.parentElement.scrollTop=0);
      const file=id+'.png';
      run.images[file]=hash(await p.locator('#piInfo').screenshot({path:join(out,file),animations:'disabled'}));
     }
    }
    run.checks.push({phase,width,id,over});
    if(width<760)await p.locator('#piBack').tap();
   }
   if(phase==='neu'){
    await search.fill('N02-T03');
    const hits=await p.locator('#piRows button.piIndent').evaluateAll(ns=>ns.map(n=>n.dataset.entry).sort());
    assert.deepEqual(hits,['BQ-PI03-E03','BQ-PI08-E01']);
   }
   await p.locator('#piClose').press('Enter');
   await p.locator('#piDoc').waitFor({state:'hidden'});
   console.log(phase,width,run.checks.length);
  }
  await p.close();
 }
 assert.deepEqual(run.errors,[]);
 run.complete=true;run.originals=originals;run.chapters=chapter;
}finally{
 await browser.close();unlinkSync(preview);rmdirSync(tmp);
 run.ended=new Date().toISOString();write(join(out,'vorlage.json'),JSON.stringify(run,null,2)+'\n');
}
