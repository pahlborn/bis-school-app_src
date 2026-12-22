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
const routes={b23:'6?weg=extras',b31:'7',b26:'6?weg=zugriff',kap10:'10',b37:'21?weg=angaben',ar0:'21?weg=geraete',ar4:'7?weg=einladen',ar5:'7?weg=hinzu',ar6:'6?weg=startcode',b36:'21',ar7:'6?weg=daten',ar8:'6?weg=exportvorher',ar9:11,m6:19,m7:19,m12:19,m14:19,st3:5,st4:5,st9:9,b18:17,b17:16,deletion:11,st0:4,m3:19};
const css={ar4:'[data-l2-step-key="7-5"]',ar5:'[data-l2-step-key="7-3"]',ar9:'[data-l2-step-key="11-2"]',st3:'.bq-filter-row',st4:'[data-eval-subject="maths"]',st9:'[data-l2-step-key="9-5"]',deletion:'[data-l2-step-key="11-5"]',b17:'.bq-about-links'};
(async()=>{
const browser=await chromium.launch({executablePath:'/tmp/chromium'}),data={};
try{
await Promise.all(['sgb.html','sg7.html'].flatMap((file,i)=>[390,1024].map(async w=>{
for(const [k,r] of Object.entries(routes)){
 if(process.argv[2]&&!process.argv[2].split(',').includes(k))continue;
 const id=[i,w,k].join('-'),d=data[id]={};let page;
 try{
 const ob=await open(browser,file,w,'light','seite-'+r,'de');page=ob.page;d.errors=ob.errors;page.setDefaultTimeout(2200);
 const panel=page.locator('.sg-preview[data-bq-page="'+String(r).split('?')[0]+'"]').first();await panel.waitFor();
 let box=css[k]?panel.locator(css[k]).first():/^m/.test(k)?panel.locator('[data-l6-entry="'+k.slice(1)+'"]'):panel;
 if(k==='st0')box=panel.locator('h2').filter({hasText:'Aufgabensteuerung'}).first().locator('../..');
 if(k==='b18')box=panel.locator('h1').first().locator('..');
 if(k==='st3'){
 await panel.locator('[data-eval-filter=subject]').selectOption('maths');await panel.locator('[data-eval-filter=period]').selectOption('recent');await panel.locator('[data-eval-filter=low]').click();d.count=await panel.locator('[data-eval-subject]:visible').count();
 }
 if(k==='st4'){const a=box.locator('summary').first();if(!await a.evaluate(e=>e.parentElement.open))await a.click();box=box.locator('.bq-actions').last()}
 if(k==='kap10')box=panel.locator('[data-l2-step-key]').first();
 d.text=await box.innerText();d.pos=await box.evaluate(el=>[...el.querySelectorAll('h1,h2,.bq-qr-row>*,.bq-actions>*,[data-eval-filter],.e8row,a,button')].map(e=>{let b=e.getBoundingClientRect();return [e.tagName,e.innerText.slice(0,85),e.getAttribute('href'),b.x,b.y,b.width,b.height,e.scrollWidth-e.clientWidth]}));
 d.width=await box.evaluate(e=>[e.clientWidth,e.scrollWidth]);
 await box.screenshot({path:'sg/raw/'+id+'.png',animations:'disabled'});
 if(i){
 if(k==='m6'||k==='m7'){await box.locator('[data-route-retry]').click();d.checked=await box.locator('[data-route-notice]').innerText();d.active=await box.locator('[data-route-notice]').evaluate(e=>e===document.activeElement);await box.screenshot({path:'sg/raw/'+id+'-retry.png'})};let a=k==='ar5'?box.getByRole('button',{name:'Zurückziehen'}):k==='ar6'?box.getByText('Fertig',{exact:true}):k==='b17'?box.locator('a[href*=sicherung]'):k==='m6'||k==='m7'?box.locator('a[href*="meldung=BQ-"]').first():k==='m3'?box.getByText('Stand ansehen').first():k==='st9'?box.getByText('Abbrechen').first():k==='b31'||k==='b36'?box.locator('.e8row').first():null;
 if(a){await a.click();if(k==='m6'||k==='m7')await page.locator('[data-route-help][open] > summary:focus').waitFor({state:'visible'});d.url=page.url();d.destination=await page.locator('.sg-preview').first().innerText().then(x=>x.slice(0,290));d.focus=await page.evaluate(()=>document.activeElement.innerText.slice(0,100));d.article=await page.locator('[data-route-help][open],[data-l4-issue][open]').allInnerTexts()}
 }
 }catch(e){d.error=e.message;console.log(id,e.message.slice(0,135))}finally{await page?.close()}
}
})));
}finally{fs.writeFileSync('sg/proof/'+(process.argv[3]||'first')+'.json',JSON.stringify(data,null,1));await browser.close()}
})();
