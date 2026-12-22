async function open(browser, file, width, colour, route, language = 'en', role = 'parent') {
  const page = await browser.newPage({deviceScaleFactor:1, viewport: { width, height: 900 }, locale: 'en-US',
    timezoneId: 'UTC', colorScheme: colour });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.clock.setFixedTime(new Date("2026-12-16T12:00:00Z"));
  await page.addInitScript(({ colour, role }) => {
    localStorage.setItem('big-quest-styleguide-l1', JSON.stringify({
      v: 2, preset: 'dummy', choices: { theme: colour, viewerRole: role, loadState: 'normal' }, overrides: {}
    }));
  }, { colour, role });
  await page.route('http://styleguide.local/**', request => request.fulfill({ path: file, contentType: 'text/html' }));
  await page.goto('http://styleguide.local/reference#' + route);
  if (language === 'en') {
    await page.locator('.sg-preview [data-language-toggle]').first().click();
  }
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('html').getAttribute('data-theme'), colour);
  assert.equal(await page.evaluate(() => innerWidth), width);
  return { page, errors };
}
// BQ-417-P02-U01. Synthetic development fixture only. Run from repository root.
import fs from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const {chromium}=createRequire(import.meta.url)('playwright');
const files=['sg33/Big-Quest-Styleguide-8-Doku-R07.32.html','sg34/sg-de/Big-Quest-Styleguide-8-Doku-R07.32.html'];
const shas=['d60f7a4ba73431b3f72d06675e863c6cb633d236','60584559b1b31a22ffd01ddb60bf2d0831bc48b3'];
const output='qa34/sg-de';
const result={files,gitBlobs:shas,clock:'2026-12-16T12:00:00Z',cases:{},errors:[]};
for(const [i,name] of files.entries()) assert.equal(execFileSync('git',['hash-object',name],{encoding:'utf8'}).trim(),shas[i]);
const browser=await chromium.launch({executablePath:'/tmp/chromium'});
result.browser=browser.version();
const clean=s=>s.trim().replace(/\s+/g,' ');
const resultsFile=output+'/archiv/messungen.json';
async function measure(n){
  return n.evaluate(e=>{
    const button=e.querySelector('button').getBoundingClientRect();
    const box=e.getBoundingClientRect(), computed=getComputedStyle(e);
    const text=e.querySelector('p');
    const walker=document.createTreeWalker(text,NodeFilter.SHOW_TEXT), rects=[];
    while(walker.nextNode()){
      if(!walker.currentNode.textContent.trim()) continue;
      const r=document.createRange();r.selectNodeContents(walker.currentNode);
      rects.push(...r.getClientRects());
    }
    const round=n=>+n.toFixed(3);
    return {
      width:box.width,height:box.height,display:computed.display,button:{x:button.x-box.x,y:button.y-box.y,width:button.width,height:button.height},
      right:round(box.right-button.right-parseFloat(computed.paddingRight)-parseFloat(computed.borderRightWidth)),
      center:round((box.top+box.bottom-button.top-button.bottom)/2),
      lines:new Set(rects.map(r=>Math.round(r.top))).size,
      gap:round(button.left-Math.max(...rects.map(r=>r.right))),
      textLeft:round(Math.min(...rects.map(r=>r.left))-box.left-parseFloat(computed.paddingLeft)-parseFloat(computed.borderLeftWidth)),
      textFits:rects.every(r=>r.left>=box.left&&r.right<=box.right),
      text:text.innerText.trim().replace(/\s+/g,' '),buttonName:e.querySelector('button').innerText.trim()
    };
  });
}
async function stage(lang,width,theme,i){
  const key=[lang,width,theme,i?'nachher':'vorher'].join('-');
  const {page,errors}=await open(browser,files[i],width,theme,'seite-2',lang);
  const local={key,errors};
  try{
    page.setDefaultTimeout(4500);
    const t=page.locator('.sg-preview .bq-locked-row').filter({hasText:'Time Passes'});
    const b=t.locator('[data-l2-unlock]');
    const n=page.locator('.sg-preview .bq-notice').filter({has:page.locator('[data-l2-unlock-undo]')});
    const u=n.getByRole('button',{name:lang==='de'?'Rückgängig':'Undo',exact:true});
    const items=page.locator('.sg-preview .bq-locked-copy strong');
    local.list=await items.allTextContents();
    local.initial=await b.getAttribute('aria-pressed');
    assert.equal(local.initial,'false');
    local.initialImage=output+'/'+key+'-initial.png';
    await t.screenshot({path:local.initialImage});
    await b.click();
    assert.equal(await b.getAttribute('aria-pressed'),'true');
    await u.waitFor({state:'visible'});
    local.ax=await u.ariaSnapshot();
    local.measure=await measure(n);
    local.file=output+'/'+key+'.png';
    await n.screenshot({path:local.file,animations:'disabled'});
    assert.deepEqual(await items.allTextContents(),local.list);
    const focused=await u.evaluate(e=>e===document.activeElement);
    let tabs=0;
    while(!await u.evaluate(e=>e===document.activeElement)&&tabs++<100) await page.keyboard.press('Tab');
    assert.ok(await u.evaluate(e=>e===document.activeElement));
    local.tabsToUndo=focused?0:tabs;
    await page.keyboard.press('Enter');
    local.restored=await b.getAttribute('aria-pressed');
    assert.equal(local.restored,'false');
    assert.deepEqual(await items.allTextContents(),local.list);
    assert.deepEqual(errors,[]);
  }catch(e){local.error=e.stack;result.errors.push({key,error:e.stack});}
  finally{await page.close();}
  return local;
}
try{
  for(const theme of ['dark','light']) for(const width of [390,1024]) for(const lang of ['de','en']){
    const id=[lang,width,theme].join('-');
    const a=await stage(lang,width,theme,0),b=await stage(lang,width,theme,1);
    result.cases[id]={before:a,after:b};
    try{
      assert.ok(!a.error&&!b.error);
      assert.deepEqual(a.list,b.list);
      assert.equal(a.ax,b.ax);
      assert.equal(a.measure.text,b.measure.text);
      assert.equal(a.measure.buttonName,b.measure.buttonName);
      assert.ok(fs.readFileSync(a.initialImage).equals(fs.readFileSync(b.initialImage)));
      const affected=lang==='de'&&width===390;
      if(affected){
        assert.notEqual(a.measure.display,'grid');
        assert.equal(b.measure.display,'grid');
        assert.equal(b.measure.right,0);
        assert.equal(b.measure.center,0);
        assert.equal(b.measure.textLeft,0);
        assert.ok(b.measure.lines>1&&b.measure.gap>0&&b.measure.textFits);
      }else{
        assert.deepEqual(a.measure,b.measure);
        assert.ok(fs.readFileSync(a.file).equals(fs.readFileSync(b.file)));
      }
      console.log(id,JSON.stringify(b.measure));
    }catch(e){result.errors.push({key:id,error:e.stack});console.error(id,e);}
    fs.writeFileSync(resultsFile,JSON.stringify(result,null,2));
  }
}finally{await browser.close();}
process.exitCode=result.errors.length>0?1:0;
