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
const fs=require('fs'),assert=require('assert/strict'),{chromium}=require('playwright');
(async()=>{
const browser=await chromium.launch({executablePath:'/tmp/chromium'}),data={};
try{
await Promise.all([390,1024].map(async w=>{
for(const [k,r,actions,expected] of [
['058',19,['[data-l6-entry="6"] a[href="#seite-1"]'],'#seite-1'],
['023',16,['.bq-about-links a[href*=sicherung]','.e8row[href*=daten]'],'#seite-6?weg=daten'],
['035',7,['.e8row[href*=hinzu]','[data-family-withdraw]'],'#seite-7'],
['036','6?weg=startcode',['a[href="#seite-6"]:visible'],'#seite-6'],
['067',19,['[data-l6-entry="3"] a[href="#seite-4"]:visible'],'#seite-4'],
['064',3,['#meldungen > summary','details:has(> summary:text("Zugang verloren")) > summary'],'#seite-3'],
['039',11,['[data-l2-step-key="11-2"] [data-l2-step="11-3"]'],'#seite-11'],
['053',9,[],'#seite-9']
]){
if(!['036','067','064'].includes(k))continue;const ob=await open(browser,k==='053'?'guide.html':'sg7.html',w,'light','seite-'+r,'de'),p=ob.page,d=data[w+'-'+k]={errors:ob.errors};p.setDefaultTimeout(2200);
try{
 for(const a of actions)await p.locator('.sg-preview '+a).first().click();
 await p.waitForURL(u=>u.hash===expected);
 const panel=p.locator('.sg-preview').first();
 d.url=p.url();d.content=(await panel.innerText()).slice(0,480);d.focus=await p.evaluate(()=>document.activeElement.innerText.slice(0,80));
 if(k==='064')d.article=await panel.locator('details:has(> summary:text("Zugang verloren"))').innerText();
 if(k==='053'){const b=panel.locator('[data-l2-step-key="9-4"]');d.result=await b.innerText();await b.screenshot({path:'aa/proof/053-R0731-'+w+'.png'})}
}catch(e){d.error=e.message;console.log(w,k,e.message.slice(0,160))}finally{await p.close()}
}
}));
}finally{fs.writeFileSync('sg/proof/links2.json',JSON.stringify(data,null,1));await browser.close()}
})();
