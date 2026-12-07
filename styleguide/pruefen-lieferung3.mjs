/* Isolated browser acceptance test for styleguide only. Run: node styleguide/pruefen-lieferung3.mjs [--bilder] */
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile, mkdir} from 'node:fs/promises';
import {resolve, dirname, extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const repo=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const photos=process.argv.includes('--bilder');
const out=resolve(repo,'docs/styleguide/lieferung3-bilder');
if(photos)await mkdir(out,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg'};
const server=createServer(async(req,res)=>{
  try{
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const relative=path==='/styleguide/'?'styleguide/index.html':path.slice(1);
    if(!(/^styleguide\/(index\.html|bausteine\.css|styleguide\.js|stand\.js|lieferung2-(?:23|5614|711|1213|15)\.js|lieferung4-(?:admin|global|concept)\.js|lieferung6-meldungen\.js)$/.test(relative)||/^docs\/styleguide\/bilder\/soll-(?:0[1-9]|1[0-5])-voll\.jpg$/.test(relative))) {res.writeHead(404);res.end();return;}
    const bytes=await readFile(resolve(repo,relative));res.writeHead(200,{'Content-Type':mime[extname(relative)]});res.end(bytes);
  }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port+'/styleguide/';
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const results=[],errors=[];
function check(cond,label){assert.ok(cond,label);}
async function measure(page,selector="body"){
 return page.evaluate(selector=>{
  const scope=document.querySelector(selector)||document.body;
  const visible=e=>e.checkVisibility()&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
  const controls=[...scope.querySelectorAll('button,a[href],select,input,textarea,summary')].filter(visible);
  // WCAG 2.2 2.5.8 inline exception: only explicit, valid prose anchors.
  // Keep their contrast and count; all other targets retain the 44px check.
  const inline=controls.filter(e=>e.matches('a.bq-inline-link'));
  const inlineErrors=inline.flatMap(e=>{
   const c=getComputedStyle(e), prose=e.closest('p,.bq-evaluation-impact'), reasons=[];
   if(!prose||!prose.textContent.replace(e.textContent,'').trim())reasons.push('no prose context');
   if(c.display!=='inline'||c.textDecorationLine!=='underline')reasons.push('not inline underlined');
   if(['paddingTop','paddingRight','paddingBottom','paddingLeft','marginTop','marginRight','marginBottom','marginLeft'].some(k=>parseFloat(c[k])!==0))reasons.push('artificial spacing');
   if(c.lineHeight!==getComputedStyle(e.parentElement).lineHeight)reasons.push('line height');
   const next=e.nextSibling;if(next?.nodeType===3&&/^\s+[,.;:!?]/.test(next.textContent))reasons.push('whitespace before punctuation');
   if(next?.nodeType===3&&/^[,.;:!?]/.test(next.textContent)){
    const r=document.createRange();r.selectNodeContents(e);const rects=[...r.getClientRects()],last=rects.at(-1);
    r.setStart(next,0);r.setEnd(next,1);const punct=r.getBoundingClientRect();
    if(last&&Math.abs(last.top-punct.top)<2&&punct.left-last.right>1.5)reasons.push('gap before punctuation');
   }
   return reasons.length?[{label:e.textContent,reasons}]:[];
  });
  const small=controls.filter(e=>!e.matches('a.bq-inline-link')).map(e=>({label:(e.getAttribute('aria-label')||e.textContent||e.id).trim().slice(0,60),w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})).filter(x=>x.w<43.99||x.h<43.99);
  const rgb=v=>v.match(/[\d.]+/g)?.map(Number)||[0,0,0,0];
  const L=a=>a.slice(0,3).map(x=>x/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  const blend=(f,b)=>{const a=f[3]??1;return f.slice(0,3).map((v,i)=>v*a+b[i]*(1-a));};
  const background=e=>{let layers=[];for(let n=e;n;n=n.parentElement){let c=rgb(getComputedStyle(n).backgroundColor);if((c[3]??1)!==0)layers.push(c);}return layers.reverse().reduce((b,f)=>blend(f,b),[255,255,255]);};
  const contrast=[];for(const e of [...scope.querySelectorAll('*')].filter(visible)){
    if(!([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())||e.matches('input:not([type="color"],[type="range"]),select,textarea')))continue;
    if(e.matches('script,style,option'))continue;const bg=background(e),fg=blend(rgb(getComputedStyle(e).color),bg);const [x,y]=[L(bg),L(fg)].sort((a,b)=>b-a);
    const ratio=(x+.05)/(y+.05);if(ratio<4.5-0.00001)contrast.push({element:e.tagName,cls:e.className?.toString().slice(0,80),text:e.textContent.trim().slice(0,50),ratio:+ratio.toFixed(3)});
  }
  return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,controls:controls.length,inline: inline.length,inlineErrors,small,contrast,warning:document.querySelectorAll('#contrast-warnings li').length};
 },selector);
}
async function select(page,name,value){await page.locator('#sg-form [name="'+name+'"]').selectOption(value);}
async function showPanel(page){if(!await page.locator('#sg-controls').isVisible())await page.locator('#sg-controls-toggle').click();}
async function go(page,r){await page.goto(base+'#'+r);await page.locator('#sg-main h1').first().waitFor();await page.evaluate(()=>document.fonts.ready);}


const pages=Array.from({length:17},(_,i)=>i+1),parents=pages.filter(n=>![12,13,15].includes(n));
let specialPhotos=0;
async function actualPage(page,n,width){
 await go(page,'seite-'+n);await page.locator('[data-compare-view="bq"]').click();
 if(width===390)await go(page,'alle');
 return width===390?page.locator('.sg-gallery [data-bq-page="'+n+'"]'):page.locator('.sg-pane--bq .sg-preview');
}
async function capture(page,actual,name,width){
 if(!photos)return;
 if(width===390)await actual.screenshot({path:resolve(out,name+'.jpg'),type:'jpeg',quality:85});
 else{await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve(out,name+'.jpg'),type:'jpeg',quality:85,fullPage:true});}
}
async function interactions(page,width,theme){
 const proof=width===390&&theme==='light';
 let actual=await actualPage(page,1,width);const header=actual.locator(':scope > .bq-parent-head .bq-parent-header'),menu=header.locator('[data-parent-trigger="menu"]'),kids=header.locator('[data-parent-trigger="children"]');
 const nav=header.locator('.bq-parent-menu'),list=header.locator('.bq-parent-children');
 check(!await nav.isVisible()&&!await list.isVisible(),'headers initially closed');
 await menu.focus();await menu.press('Enter');check(await nav.isVisible()&&await menu.getAttribute('aria-expanded')==='true','menu Enter');
 if(proof){await capture(page,actual,'menue-offen-390-light',width);specialPhotos++;}
 await page.keyboard.press('Escape');check(!await nav.isVisible()&&await menu.evaluate(e=>document.activeElement===e),'Escape menu restores focus');
 await menu.press('Space');check(await nav.isVisible(),'menu Space');
 await page.keyboard.press('Escape');
 const flag=header.locator('[data-language-toggle]');check(await flag.count()===1&&await flag.getAttribute('aria-label')==='English'&&await flag.locator('svg.bq-flag').count()===1,'language flag shows other language');
 await flag.click();check(await header.locator('[data-language-toggle]').getAttribute('aria-label')==='Deutsch'&&await header.locator('[data-language-toggle]').evaluate(e=>document.activeElement===e),'language flag toggles and keeps focus');
 await header.locator('[data-language-toggle]').click();check(await header.locator('[data-language-toggle]').getAttribute('aria-label')==='English','language flag back');
 check(await header.locator('.bq-parent-bar [data-parent-logout]').isVisible()&&!await nav.locator('[data-parent-logout]').count(),'logout visible in bar');
 await menu.press('Space');
 await actual.locator('.bq-title-large').first().click();check(!await nav.isVisible()&&await menu.evaluate(e=>document.activeElement===e),'outside click menu and focus');
 await kids.focus();await kids.press('Space');check(await list.isVisible()&&await kids.getAttribute('aria-expanded')==='true','child list Space');
 if(proof){await capture(page,actual,'kinderliste-offen-390-light',width);specialPhotos++;}
 await page.keyboard.press('Escape');check(!await list.isVisible()&&await kids.evaluate(e=>document.activeElement===e),'Escape kids restores focus');
 await kids.press('Enter');check(await list.isVisible(),'kids Enter');await actual.locator('.bq-title-large').first().click();check(!await list.isVisible()&&await kids.evaluate(e=>document.activeElement===e),'outside click kids');
 await kids.press('Enter');await list.getByRole('button',{name:'[Name 2]',exact:true}).click();check((await kids.textContent()).includes('[Name 2]')&&!await list.isVisible(),'select child');
 await kids.click();await list.getByRole('button',{name:'[Name]',exact:true}).click();
 await showPanel(page);await select(page,'overviewEvaluation','without');await page.locator('#sg-controls-close').click();
 check(await actual.locator('.bq-no-evaluation').isVisible(),'no evaluation visible');if(proof){await capture(page,actual,'ohne-evaluation-390-light',width);specialPhotos++;}
 await showPanel(page);await select(page,'overviewEvaluation','with');await page.locator('#sg-controls-close').click();check(!await actual.locator('.bq-no-evaluation').isVisible(),'with evaluation hides notice');
 // Help and immediate exit question.
 actual=await actualPage(page,3,width);
 const firstSteps=actual.locator('summary').filter({hasText:'Erste Schritte'}).first(),faq=actual.locator('summary').filter({hasText:'Kurz beantwortet'}).first();
 check(await firstSteps.evaluate(e=>e.parentElement.open)&&!await faq.evaluate(e=>e.parentElement.open),'help defaults');
 check(await actual.locator('a[href="#seite-9"]').count()>0,'help evaluation direct link');
 check(!await actual.getByText('Leitgedanken von Big Quest',{exact:false}).count(),'no principles on help');
 await faq.click();check(await faq.evaluate(e=>e.parentElement.open),'FAQ expand');await faq.click();
 await actual.locator('summary').filter({hasText:'Meldungen und Lösungen'}).first().click();
 await actual.locator('summary').filter({hasText:'BQ-1001'}).first().click();
 const mail=actual.locator('[data-exit-open]').first(),mailQ=actual.locator('.bq-exit-question').first();
 check(!await mailQ.isVisible(),'mail initially hidden');await mail.click();check(await mailQ.isVisible()&&await mailQ.getByText('Meldung per E-Mail',{exact:true}).isVisible(),'mail opens under trigger');
 check((await mailQ.locator('p').textContent()).startsWith('Sie verlassen Big Quest.'),'mail exact first sentence');
 if(proof){await capture(page,actual,'mail-rueckfrage-offen-390-light',width);specialPhotos++;}
 await mailQ.getByRole('button',{name:'Abbrechen',exact:true}).click();check(!await mailQ.isVisible()&&await mail.evaluate(e=>document.activeElement===e),'mail cancel restores focus');
 // Family form and independent invitation confirmation.
 actual=await actualPage(page,7,width);
 const children=actual.locator('.bq-family-list > summary');check(await children.evaluate(e=>e.parentElement.open),'family child list initially open');await children.click();check(!await children.evaluate(e=>e.parentElement.open),'family child list closes');await children.click();
 const first=actual.locator('[data-family-firstname]'),username=actual.locator('[data-family-username]'),taken=actual.locator('[data-family-taken]'),error=actual.locator('[data-family-error]');
 await first.fill('Ä Ö-Üß 12');check(await username.inputValue()==='aeoeuess12','normalized username');
 await username.fill('testkind');await first.fill('Testkind');check(await username.inputValue()==='testkind','manual username retained');
 await taken.click();check(await error.isVisible()&&await username.getAttribute('aria-invalid')==='true','taken demo');
 if(proof){await capture(page,actual,'kind-anlegen-vergeben-390-light',width);specialPhotos++;}
 await taken.click();check(!await error.isVisible(),'taken state reversible');
 const invitation=actual.locator('[data-exit-open]').first();await invitation.click();const inviteQ=actual.locator('.bq-exit-question').first();check(await inviteQ.getByText('Einladung sichern',{exact:true}).isVisible(),'invitation confirmation');
 await inviteQ.getByRole('button',{name:'Weiter',exact:true}).click();check(!await inviteQ.isVisible(),'invite demo closes');
 // Menu page 16 and back use actual route (not the gallery).
 await go(page,'seite-1');await page.locator('[data-compare-view="bq"]').click();
 await page.locator('.sg-preview > .bq-parent-head [data-parent-trigger="menu"]').click();await page.locator('.sg-preview > .bq-parent-head .bq-parent-menu a[href="#seite-16"]').click();
 await page.waitForURL('**/#seite-16');await page.locator('.sg-reference-missing').waitFor({state:'attached'});check(await page.locator('.sg-reference-missing').count()===1,'S16 no dummy counterpart');
 await page.locator('[data-styleguide-back]').click();await page.waitForURL('**/#seite-1');
}
try{
 for(const width of [390,1280])for(const theme of ['light','dark']){
  const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:theme});const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url());});
  await go(page,'home');check(await page.locator('.sg-home-list a[href^="#seite-"]').count()===19,'all nineteen normal home routes');
  for(const preset of ['dummy','peter']){
   await showPanel(page);await select(page,'preset',preset);if(preset==='dummy')await select(page,'theme',theme);else check(await page.locator('html').getAttribute('data-theme')===theme,'Peter follows device');
   await select(page,'device',width===390?'phone':'desktop');await page.locator('#sg-controls-close').click();
   for(const n of pages){
    await go(page,'seite-'+n);await page.locator('[data-compare-view="both"]').click();
    const ref=page.locator(n>=16?'.sg-reference-missing':'.sg-reference'),preview=page.locator('.sg-pane--bq .sg-preview');
    if(n<16){await ref.evaluate(e=>e.decode());check(await ref.evaluate(e=>e.naturalWidth)===820,'source 820');}
    else check((await ref.textContent()).includes(n===16?'Kein Gegenstück im Klickdummy (entschieden 03.12.)':'Kein Gegenstück im Klickdummy (Inhaltsabgleich 05.12.)'),'S'+n+' placeholder');
    check(Math.abs((await ref.boundingBox()).width-820)<1&&Math.abs((await preview.boundingBox()).width-820)<1,'equal measure '+n);
    await page.locator('[data-compare-view="bq"]').click();check(!await ref.isVisible(),'BQ only');
    const parent=preview.locator(':scope > .bq-parent-head .bq-parent-header'),brand=preview.locator(':scope > .bq-parent-head .bq-child-brand');
    check(await parent.isVisible()===parents.includes(n),'parent header '+n);
    check(await brand.isVisible()===(preset==='peter'&&n===1),'brand only overview '+n);
    if(parents.includes(n))check(await parent.locator('[data-parent-trigger]').count()===2&&!await parent.locator('.bq-parent-menu').isVisible(),'compact header '+n);
    if(width===390)await go(page,'alle');
    const selector=width===390?'.sg-gallery [data-bq-page="'+n+'"]':'.sg-pane--bq';
    const actual=width===390?page.locator(selector):preview,m=await measure(page,selector);results.push({width,preset,theme,n,...m});
    check(m.overflow<=1&&!m.small.length&&!m.inlineErrors.length&&!m.contrast.length&&!m.warning,'accessibility '+n+' '+JSON.stringify(m));
    if(photos&&preset==='peter'&&parents.includes(n))await capture(page,actual,'seite-'+n+'-peter-'+width+'-'+theme,width);
   }
  }
  await interactions(page,width,theme);
  await go(page,'katalog');const c=await measure(page);check(!c.small.length&&!c.inlineErrors.length&&!c.contrast.length&&c.overflow<=1,'catalog '+JSON.stringify(c));
  await ctx.close();
 }
 check(!errors.length,'browser errors '+errors.join('; '));
 console.log(JSON.stringify({result:'PASS',cases:results.length,controlsMeasured:results.reduce((n,x)=>n+x.controls,0),inlineMeasured:results.reduce((n,x)=>n+x.inline,0),screenshots:photos?parents.length*4+specialPhotos:0,errors},null,2));
}catch(e){console.error(e);console.error(JSON.stringify({last:results.at(-1),errors},null,2));process.exitCode=1;}
finally{await browser.close();await new Promise(r=>server.close(r));}
