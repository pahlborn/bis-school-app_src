// Native viewport crops at the boundary between the expanded row and the existing journey.
import {chromium} from 'playwright';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const [mode,source,out,fixture]=process.argv.slice(2);
assert(['guide','before','after','combined'].includes(mode));
const guide=mode==='guide',root=resolve(source),sha=createHash('sha256').update(readFileSync(guide?root:resolve(root,'index.html'))).digest('hex');
if(guide)assert.equal(sha,'fae861f729e06feab12e1c292bde10e1a24f0bc0a0a56b5f13386fa3e118ce2b');
mkdirSync(out,{recursive:true});
const records={sourceSha256:sha,mode,case:'Z01',rows:[]};
const browser=guide?await chromium.launch():null;
const app=guide?null:await import(pathToFileURL(resolve(fixture)));
const h=guide?null:await app.openFixture({root,id:'Z01'});
try{
  for(const width of [390,1280]){
    const en=width===1280;
    const viewport={width,height:1300},lang=en?'en':'de',theme=en?'dark':'light';
    const p=guide?await browser.newPage({viewport}):h.page;
    const row=p.locator(guide?'button[data-time17]':'#parent-quest-numbers>summary');
    if(guide){
      await p.goto(pathToFileURL(root).href);
      await p.locator('button.f17tile').waitFor();
      if(en){
        await p.locator('#sg-controls-toggle').click();
        await p.locator('select[name=theme]').selectOption('dark',{force:true});
        await p.locator('#sg-controls-toggle').click();
        await p.locator('[data-gl6]').first().selectOption('us');
      }
      await p.locator('button.f17tile').press('Enter');
      await row.press('Enter');
      await p.frameLocator('#topic17 iframe').locator('#cards .history').waitFor();
    }else{
      await h.show({viewport,lang,theme,view:'open'});
    }
    await p.evaluate(()=>document.fonts.ready);
    await row.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
    await p.mouse.move(1,1);
    const data=await row.evaluate(async e=>{
      await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
      const r=e.getBoundingClientRect(),body=e.nextElementSibling;
      const box=body.getBoundingClientRect();
      const cut={x:Math.floor(r.x),y:Math.floor(r.y),width:Math.ceil(r.width),height:500};
      const h2=body.querySelector('h2');
      return {cut,gap:Math.round(box.y-r.bottom),expanded:e.matches('[aria-expanded=true]')||e.parentElement.open===true,
        repeatedHeader:!!h2&&h2.getBoundingClientRect().width>2&&h2.innerText==='Time & Numbers',
        overflow:Math.max(e.scrollWidth-e.clientWidth,body.scrollWidth-body.clientWidth)};
    });
    if(guide)data.repeatedHeader=await p.frameLocator('#topic17 iframe').locator('#cards h2:visible').count()>0;
    assert(data.expanded);
    assert(data.cut.y>=0&&data.cut.y+data.cut.height<=viewport.height);
    await p.screenshot({path:resolve(out,mode+'-'+width+'.png'),clip:data.cut,animations:'disabled'});
    records.rows.push({width,lang,theme,...data});
    if(guide)await p.close();
  }
}finally{await browser?.close();await h?.close()}
writeFileSync(resolve(out,mode+'.json'),JSON.stringify(records,null,2)+'\n');
console.log(records);
