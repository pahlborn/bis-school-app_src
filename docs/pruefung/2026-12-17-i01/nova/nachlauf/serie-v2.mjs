// Nova, I01. F-017 → F-018 with one synthetic pupil per case.
import {chromium} from 'playwright';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';

const [phase,source,dir,commit]=process.argv.slice(2);
const pins={
  'R07.10':'fae861f729e06feab12e1c292bde10e1a24f0bc0a0a56b5f13386fa3e118ce2b',
  'R07.11':'0d08f49cf1ce4fff8bccf14f43b0eb1e471fc59267d6e6b1c552617e8d3b794c',
  I01:'8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d'
};
const isGuide=phase!=='I01', root=resolve(source), out=resolve(dir);
const sha=x=>createHash('sha256').update(x).digest('hex');
const digest=sha(readFileSync(isGuide?root:join(root,'index.html')));
assert.equal(digest,pins[phase]);
const head=()=>execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
if(!isGuide){
  assert.equal(head(),commit);
  assert.equal(sha(execFileSync('git',['-C',root,'show',commit+':index.html'],{maxBuffer:4e6})),digest);
  process.chdir(root);
}
mkdirSync(join(out,phase),{recursive:true});
const ids='Z01 Z02 Z03 Z04 Z05 Z07 Z08 Z09 Z10 Z11 Z12 A1 A2 A3'.split(' ');
const cases=ids.filter(id=>(!process.env.IDS||process.env.IDS.split(',').includes(id))&&!(phase==='R07.10'&&id.startsWith('A')));
const report={phase,digest,commit,node:process.version,rows:{}};
const save=()=>writeFileSync(join(out,phase+'.json'),JSON.stringify(report));
const configs=[];
for(const width of [390,1280])for(const lang of ['de','en'])for(const theme of ['light','dark']){
  configs.push({width,lang,theme,viewport:{width,height:1550}});
}
const timed={A1:'2026-12-10',A2:'2026-11-25',A3:'2026-11-24'};
const label=id=>({Z02:'C',Z05:'C',Z07:'–',Z08:'–',Z10:'M*',Z11:'C'}[id]||'M');
const mark=m=>m[0]+(m[1]?'*':'');
function inspect(el,view){
  const one=(s,r=el)=>r.querySelector(s),all=(s,r=el)=>[...r.querySelectorAll(s)];
  const text=e=>e?.innerText.trim().replace(/\s+/g,' ');
  const bounds=e=>e.getBoundingClientRect();
  const dimensions=e=>[bounds(e).width,bounds(e).height].map(n=>+n.toFixed(2));
  function marker(e){
    const c=getComputedStyle(e);
    return [text(e),e.classList.contains('bq-quest-mark--outline'),c.color,c.backgroundColor,c.borderColor];
  }
  const width=+bounds(el).width.toFixed(2);
  const overflow=Math.max(0,el.scrollWidth-el.clientWidth);
  if(view==='home'){
    const cards=all('.f17tile,.psubject'),grid=one('.f17grid,.psubjects');
    return {width,overflow,columns:new Set(cards.map(e=>bounds(e).x)).size,gap:getComputedStyle(grid).gap,
      counts:cards.map(c=>text(one('.bq-muted',c))),names:cards.map(c=>text(one('strong',c))),
      marks:cards.map(c=>all('.f17meter .f17mark,.pdots i',c).map(marker)),
      arrows:cards.map(c=>!!one('strong svg',c)),legend:text(one('.bq-rating-legend'))};
  }
  if(view==='list'){
    const rows=all('.f17row,details[data-parent-quest]>summary'),row=rows[0],arrow=one('svg',row);
    return {width,overflow,topic:rows.map(r=>text(r).replace(/^(RS|[MEC–])\s*/,'')),
      marks:rows.map(r=>marker(one('.bq-quest-mark',r))),height:dimensions(row)[1],badge:dimensions(one('.bq-quest-mark',row)),
      arrow:dimensions(arrow),rotation:getComputedStyle(arrow).transform,underline:getComputedStyle(row).textDecorationLine};
  }
  const steps=all('ol>li');
  return {width,overflow,text:text(el),dates:all('time').map(e=>e.dateTime),
    levels:steps.map(s=>text(one('.level,.qh-level',s))),moons:all('li svg').length,
    lines:steps.filter(li=>{const c=getComputedStyle(li,'::after');return c.content!=='none'&&c.display!=='none'}).length,
    heading:one('h2',el.parentElement)?.getBoundingClientRect().width>0};
}
async function stage(view,el,{width,lang,theme},id){
  await el.evaluate(()=>document.fonts.ready);
  for(const font of [100,150]){
    const key=[id,width,lang,theme,font].join('-'),row=report.rows[key]??={};
    const scope=view==='card'?el.locator('..'):el;
    if(font===150)await scope.evaluate(root=>{
      const all=[root,...root.querySelectorAll('*')];
      const sizes=all.map(e=>parseFloat(getComputedStyle(e).fontSize));
      all.forEach((e,i)=>{
        e.__i01=e.getAttribute('style');
        e.style.setProperty('font-size',sizes[i]*1.5+'px','important');
      });
    });
    try{
      row[view]=await el.evaluate(inspect,view);
      const main=id==='A1'&&width===390&&lang==='de'&&theme==='light'&&font===100;
      const wide=id==='A3'&&width===1280&&lang==='en'&&theme==='dark'&&font===100;
      const big=id==='A3'&&width===390&&lang==='en'&&theme==='dark'&&font===150;
      const old=id==='Z10'&&width===390&&lang==='de'&&theme==='light'&&font===100;
      if(main||(!isGuide&&(big||wide))||(old&&phase!=='R07.11')){
        const name=main?'A1':wide?'A3-US':big?'A3-150':'Z10';
        await el.screenshot({path:join(out,phase,name+'-'+view+'.png'),animations:'disabled'});
      }
    }finally{
      if(font===150)await scope.evaluate(root=>{
        for(const e of [root,...root.querySelectorAll('*')]){
          if(e.__i01===null)e.removeAttribute('style');
          else if(e.__i01!==undefined)e.setAttribute('style',e.__i01);
          delete e.__i01;
        }
      });
    }
  }
}
async function run(page,config,id){
  const t=page.locator(isGuide?'button.f17tile':'#pWhere [data-psubj=maths]');
  const row=page.locator(isGuide?'[data-time17]':'#parent-quest-numbers > summary');
  const home=isGuide?page.locator('.f17grid').locator('..'):page.locator('#pWhere');
  const list=page.locator(isGuide?'.f17index':'.pquests');
  const frame=page.frameLocator('#topic17 iframe');
  const card=isGuide?frame.locator('#cards .history'):page.locator('#parent-quest-numbers .qh-history');
  const back=page.locator(isGuide?'[data-bq-page="2"] [href="#seite-1?fach=1"]':'#pBack');
  const idx=ids.indexOf(id);
  const backHome=async()=>{
    await back.evaluate(x=>x.click());
    await t.waitFor();
  };
  if(isGuide){
    await t.press('Enter');await row.press('Enter');
    await frame.locator('#caseGroup').selectOption(idx<5?'0':idx<8?'1':idx<11?'2':'3');
    await frame.locator('[data-i="'+idx+'"]').evaluate(e=>e.click());
    await frame.locator('#switcher [aria-pressed=true][data-i="'+idx+'"]').waitFor();
    await row.press('Space');await backHome();
  }
  await stage('home',home,config,id);
  await t.press('Enter');await row.waitFor();
  await stage('list',list,config,id);
  await row.press('Space');await card.waitFor();
  if(isGuide)await frame.locator('#switcher [aria-pressed=true][data-i="'+idx+'"]').waitFor();
  const state=await row.evaluate(e=>({
    expanded:e.getAttribute('aria-expanded')==='true'||e.parentElement.open===true,
    gap:+(e.nextElementSibling.getBoundingClientRect().top-e.getBoundingClientRect().bottom).toFixed(2),
    focused:document.activeElement===e,rotation:getComputedStyle(e.querySelector('svg')).transform,
    value:e.querySelector('.bq-quest-mark').innerText.trim()
  }));
  await stage('card',card,config,id);
  if(!isGuide&&config.width===390&&config.lang==='de'&&config.theme==='light'&&id==='A1')
    await page.locator('#parent-quest-numbers').screenshot({path:join(out,phase,'A1-all.png'),animations:'disabled'});
  await row.press('Enter');await card.waitFor({state:'hidden'});
  await backHome();
  if(!isGuide)await page.waitForFunction(()=>document.activeElement?.matches('#pWhere [data-psubj=maths]'));
  const ret=await t.evaluate(e=>({focused:document.activeElement===e,
    value:e.querySelector('.bq-quest-mark').innerText.trim()}));
  for(const font of [100,150]){
    const key=[id,config.width,config.lang,config.theme,font].join('-'),v=report.rows[key];
    v.open=state;v.ret=ret;
    assert.equal(mark(v.home.marks[0][0]),label(id),key+' home');
    assert.equal(mark(v.list.marks[0]),label(id),key+' list');
    assert.equal(state.value,label(id).replace('*',''),key+' open');
    assert.equal(ret.value,state.value,key+' return');
    assert(state.expanded,key+' expanded');
    if(!isGuide)assert(state.focused&&ret.focused,key+' focus');
    if(timed[id]){
      assert.deepEqual(v.card.dates,[timed[id],'2026-12-12'],key);
      assert.deepEqual(v.card.levels,['Meeting expectations (M)','Consolidating (C)'],key);
      assert.equal(v.card.moons,Number(id==='A3'),key);
      assert.equal(v.card.lines,0,key);
    }
  }
}
if(isGuide){
  const browser=await chromium.launch();
  report.browser=browser.version();
  try{
    for(const config of configs){
      const p=await browser.newPage({viewport:config.viewport});
      const errors=[];p.on('pageerror',e=>errors.push(String(e)));
      p.setDefaultTimeout(11000);
      await p.route(/^https?:/,r=>r.abort());
      await p.goto(pathToFileURL(root).href);
      await p.locator('button.f17tile').waitFor();
      if(config.theme==='dark'){
        await p.locator('#sg-controls-toggle').click();
        await p.locator('select[name=theme]').selectOption('dark',{force:true});
        await p.locator('#sg-controls-toggle').click();
      }
      if(config.lang==='en')await p.locator('[data-gl6]').first().selectOption('us');
      for(const id of cases)await run(p,config,id);
      assert.deepEqual(errors,[]);
      console.log(phase,config.width,config.lang,config.theme,Object.keys(report.rows).length);
      save();await p.close();
    }
  }finally{await browser.close()}
}
else{
  const {input:normal}=await import(resolve(root,'docs/pruefung/2026-12-17-f017-a-r01/f017-fixture.mjs'));
  const {input:dateCase}=await import(resolve(root,'docs/pruefung/2026-12-17-f018-n01/n01-fixture.mjs'));
  const {evidenceFixture}=await import(resolve(root,'tests/eltern-styleguide-teil1-hilfen.mjs'));
  const {elternMenueAktion}=await import(resolve(root,'tests/app-hilfen.mjs'));
  for(const id of cases.toSorted((a,b)=>Number(!!timed[b])-Number(!!timed[a]))){
    const fixture=normal(timed[id]?'Z07':id);
    const {data,tasks}=fixture;
    if(timed[id]){
      const special=dateCase(id);
      tasks.unshift(...special.tasks);
      data.ev.numbers=special.data.ev.numbers;
      data.attempts=special.data.attempts;
      data.gaps=special.data.gaps;
    }
    const clean=[];
    try{
      const {page,gapsKey,errors}=await evidenceFixture({after:f=>clean.push(f)},820,{tasks});
      report.browser=page.context().browser().version();
      page.setDefaultTimeout(18000);
      await page.clock.setFixedTime(new Date((timed[id]?'2026-12-16':'2026-12-13')+'T12:00:00Z'));
      await page.evaluate(({data,prefix})=>{
        for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v));
      },{data,prefix:gapsKey.slice(0,-4)});
      const language=lang=>elternMenueAktion(page,'.phdr [data-plang="'+lang+'"]');
      await language('en');
      let last='en';
      for(const config of configs){
        await page.setViewportSize(config.viewport);
        await page.emulateMedia({colorScheme:config.theme});
        await page.waitForFunction(theme=>document.documentElement.dataset.theme===theme,config.theme);
        if(last!==config.lang)await language(config.lang);
        last=config.lang;
        await run(page,config,id);
        assert.deepEqual(errors,[]);
      }
      console.log(phase,id,Object.keys(report.rows).length);
      save();
    }finally{while(clean.length)await clean.pop()()}
  }
  assert.equal(head(),commit);
  assert.equal(sha(readFileSync(join(root,'index.html'))),digest);
}
