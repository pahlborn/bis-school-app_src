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
const browser=await chromium.launch({executablePath:'/tmp/chromium'}),data={browser:browser.version()};
const app=fs.readFileSync('before.html','utf8').split('\n'),sg=fs.readFileSync('sg7.html','utf8');
try{
await Promise.all([390,1024].flatMap(w=>[['026','angaben',10702],['029','geraete',10540]].map(async([id,route,line])=>{
 const raw=app[line-1],pair=(id==='026'?raw.split('id="kDisplayHelp">${de?\'')[1].split("'}")[0]:raw.split("const separate=de?'")[1].split("';")[0]).split("':'");
 assert.equal(pair.length,2);assert.ok(sg.includes("settingsText('"+pair.join("','")+"')"));
 const k=id+'-'+w,d=data[k]={line,pair};let html='<style>body{font:16px sans-serif;color:#142539;background:#eff3f9}section{display:flex;gap:12px}div{flex:1;min-width:0;background:white;border-top:4px solid #af5824;padding:5px}div+div{border-color:teal}img{display:block;max-width:100%;margin-top:5px}</style><h2>BQ-VIS-417-'+id+' · US · '+w+' CSS-px · Dummy</h2><section>';
 for(const [j,f] of ['sgb.html','sg7.html'].entries()){
 const {page,errors}=await open(browser,f,w,'light','seite-21?weg='+route,'en');
 try{const b=page.locator('.sg-preview[data-bq-page="21"]');
 await b.locator('[data-language-toggle][aria-label=Deutsch]').waitFor({state:'visible',timeout:3000});
 const text=await b.innerText();d[j]={text,errors,url:page.url(),lang:await b.locator('[data-progress014]').first().getAttribute('lang')};
 assert.equal(d[j].lang,'en-US');assert.deepEqual(errors,[]);assert.equal(text.includes(pair[1]),!!j);
 if(j){const detail=b.locator('p').filter({hasText:pair[1]});assert.equal(await detail.innerText(),pair[1]);d.box=await detail.evaluate(e=>[e.clientWidth,e.scrollWidth,e.getBoundingClientRect().right]);assert.equal(d.box[0],d.box[1]);assert.ok(d.box[2]<=w)}
 const png=await b.screenshot({animations:'disabled'});html+='<div>'+(j?'Nachher · 2afb10ad':'Vorher · 7295a237')+'<img src="data:image/png;base64,'+png.toString('base64')+'"></div>';
 }finally{await page.close()}
 }
 const board=await browser.newPage({viewport:{width:w===390?805:1990,height:260}});await board.setContent(html+'</section>');await board.screenshot({path:'us/proof/'+k+'.png',fullPage:true});await board.close();
})));
}finally{fs.writeFileSync('us/proof/result.json',JSON.stringify(data,null,1));await browser.close()}
})();
