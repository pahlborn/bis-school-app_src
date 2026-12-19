// Nova, BQ-F017-A R01 · compare the unmodified guide to synthetic local accounts only.
import {chromium} from 'playwright';
import {strict as assert} from 'node:assert';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const [mode,source,outdir,fixture]=process.argv.slice(2);
assert(['guide','before','after'].includes(mode),'nova.mjs guide|before|after GUIDE_HTML|REPO OUT [FIXTURE_MODULE]');
const root=resolve(source), out=resolve(outdir), guide=mode==='guide';
const sourceSha256=createHash('sha256').update(readFileSync(guide?root:resolve(root,'index.html'))).digest('hex');
if(guide)assert.equal(sourceSha256,'fae861f729e06feab12e1c292bde10e1a24f0bc0a0a56b5f13386fa3e118ce2b');
mkdirSync(out,{recursive:true});
const ids='Z01 Z02 Z03 Z04 Z05 Z07 Z08 Z09 Z10 Z11 Z12'.split(' ');
const report={mode,sourceSha256,rows:[]}, views=['overview','maths','open'];
const app=guide?null:await import(pathToFileURL(resolve(fixture||dirname(fileURLToPath(import.meta.url))+'/../f017-fixture.mjs')));
const browser=guide?await chromium.launch():null;
function options(id){
  const samples=[];
  for(const width of [390,820,1280])for(const lang of ['de','en'])for(const theme of ['light','dark'])for(const fontScale of [1,1.5]){
    const mobile=width===390&&lang==='de'&&theme==='light'&&fontScale===1;
    const wide=width===1280&&lang==='en'&&theme==='dark'&&fontScale===1;
    if(id==='Z01'||mobile||wide)samples.push({viewport:{width,height:1800},lang,theme,fontScale,mobile,wide});
  }
  return samples;
}
async function inspect(el,view) {
  return el.evaluate((container,view)=>{
    const pick=(sel,node=container)=>node.querySelector(sel), all=(sel,node=container)=>[...node.querySelectorAll(sel)];
    const clean=e=>e?.innerText.trim().replace(/\s+/g,' '), rect=e=>e.getBoundingClientRect();
    const metrics=(e,keys)=>{if(!e)return;const cs=getComputedStyle(e); return Object.fromEntries(keys.split(' ').map(k=>[k,cs[k]]))};
    const mark=e=>({text:clean(e),source:e.getAttribute('aria-label')||e.title||'',outline:e.matches('.bq-quest-mark--outline,.school-base'),...metrics(e,'color backgroundColor borderColor height width fontSize')});
    const defects=all('*').filter(e=>e.clientHeight>2&&e.clientWidth>2&&e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflowX==='visible'&&e.closest('.f17grid,.psubjects,.bq-rating-legend,.f17row,summary')).map(e=>[e.className,e.scrollWidth-e.clientWidth]);
    if(view==='overview'){
      const cards=all('.f17tile,.psubject');
      const grid=pick('.f17grid,.psubjects'), legend=pick('.bq-rating-legend');
      return {cards:cards.map(c=>({name:clean(pick('strong',c)),count:clean(pick('.bq-muted',c)),marks:all('.f17meter .f17mark,.pdots i',c).map(mark),arrow:!!pick('strong svg',c)})),
        columns:new Set(cards.map(c=>Math.round(rect(c).x))).size,grid:metrics(grid,'width gap'),tile:metrics(cards[0],'padding fontSize fontFamily backgroundColor borderRadius'),count:metrics(pick('.bq-muted',cards[0]),'fontSize color'),
        meter:metrics(pick('.f17meter,.pdots',cards[0]),'gap'),key:clean(legend),keyStyle:metrics(legend,'fontSize gap'),defects};
    }
    const rows=all('.f17row,details[data-parent-quest]>summary');
    if(container.matches('details[data-parent-quest]'))rows.unshift(pick(':scope>summary'));
    const row=rows[0], arrow=pick('svg',row);
    return {heading:clean(document.querySelector('[data-bq-page="2"] h1,.psubjtitle')),sub:clean(pick(':scope>h2')),
      rows:rows.map(e=>({label:clean(e),marks:all('.bq-quest-mark',e).map(mark)})),
      row:metrics(row,'gap fontSize fontWeight fontFamily height textDecorationLine'),arrow:metrics(arrow,'width height transform'),
      expanded:row.matches('[aria-expanded=true]')||row.parentElement.open===true,defects};
  },view);
}
async function record(p,r,view,el,settings){
  await p.evaluate(()=>document.fonts.ready);
  r[view]=await inspect(el,view);
  const {viewport:{width},lang,theme,fontScale,mobile,wide}=settings;
  const full=(mobile||wide||width===390&&lang==='en'&&theme==='dark'&&fontScale===1.5)&&r.id==='Z01';
  const suffix=[r.id,width,lang,theme,fontScale*100,view].join('-');
  const screenshot=async(node,file)=>node.screenshot({path:resolve(out,file+'.png'),animations:'disabled'});
  if(full&&view!=='open')await screenshot(el,suffix);
  if(mobile&&view==='overview')await screenshot(el.locator('.f17tile,.psubject').first(),r.id+'-tile');
  if((mobile||full)&&view==='open')await screenshot(el.locator('button[data-time17],summary').first(),(mobile?r.id:suffix)+'-row');
}
async function reference(i){
  const p=await browser.newPage({viewport:i.viewport});p.setDefaultTimeout(7500);
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  const tile=p.locator('button.f17tile'), button=p.locator('[data-time17]'), frame=p.frameLocator('#topic17 iframe'),back=p.locator('[data-bq-page="2"] [href="#seite-1?fach=1"]');
  const fromStart=async()=>{
    await p.goto(pathToFileURL(root).href);
    await tile.waitFor();
    if(i.theme==='dark'){
      await p.locator('#sg-controls-toggle').click();
      await p.locator('select[name=theme]').selectOption(i.theme,{force:true});
      await p.locator('#sg-controls-toggle').click();
    }
    if(i.lang==='en')await p.locator('[data-gl6]').first().selectOption('us');
    assert.equal(await p.locator('html').getAttribute('data-theme'),i.theme);
  };
  await fromStart();
  async function select(index){
    await tile.press('Enter');await button.press('Enter');
    const group=index<5?0:index<8?1:2;
    await frame.locator('#caseGroup').selectOption(String(group));
    await frame.locator('[data-i="'+index+'"]').click();
    const source=await frame.locator('#switcher [aria-pressed=true]').innerText();
    await button.press('Space');await back.click();await tile.waitFor();
    return source;
  }
  async function show(view,index){
    const overview=view==='overview';
    if(view==='maths')await tile.press('Enter');
    if(view==='open')await button.press('Enter');
    const el=overview?p.locator('.f17grid').locator('..'):p.locator('.f17index');
    if(view==='open')await frame.locator('#switcher [aria-pressed=true][data-i="'+index+'"]').waitFor();
    await el.waitFor();
    if(i.fontScale!==1&&view!=='open')await el.evaluate((node,factor)=>{
      const els=[node,...node.querySelectorAll('*')],sizes=els.map(e=>parseFloat(getComputedStyle(e).fontSize));
      els.forEach((e,i)=>e.style.setProperty('font-size',sizes[i]*factor+'px','important'));
    },i.fontScale);
    return el;
  }
  return {page:p,show,errors,select,close:()=>p.close(),back:async()=>{await button.press('Space');await back.click();await tile.waitFor();return tile.locator('.f17mark').first().innerText()}};
}
try{
 for(const [index,id] of ids.entries()){
   const account=guide?null:await app.openFixture({root,id});
   try{
    for(const s of options(id)){
      const {lang,theme,viewport:{width},fontScale}=s;
      const item={id,width,lang,theme,fontScale};
      const h=account||await reference(s);
      try{
        if(!report.browser)report.browser=h.page.context().browser().version();
        if(guide)item.testControl=await h.select(index);
        for(const view of views)await record(h.page,item,view,guide?await h.show(view,index):await h.show({...s,view}),s);
        if(guide)item.back=await h.back();
        assert.deepEqual(h.errors,[]);
        report.rows.push(item);
        writeFileSync(resolve(out,'measurements.json'),JSON.stringify(report)+'\n');
        console.log(id,width,lang,theme,fontScale,item.overview.cards.map(x=>x.marks.map(m=>m.text+(m.outline?'*':'')).join('/')),item.maths.rows.length,item.open.expanded,views.flatMap(v=>item[v].defects));
      }finally{if(guide)await h.close()}
    }
   }finally{if(account)await account.close()}
 }
}finally{if(browser)await browser.close()}
