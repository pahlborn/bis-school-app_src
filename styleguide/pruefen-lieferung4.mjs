/* Isolated browser acceptance test for styleguide only. Run: node styleguide/pruefen-lieferung4.mjs [--bilder] */
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile, mkdir, access} from 'node:fs/promises';
import {resolve, dirname, extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const repo=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const photos=process.argv.includes('--bilder');
const onlyNewPhotos=process.argv.includes('--nur-neue-bilder');
const targetOnly=process.argv.includes('--zieltests');
const statesOnly=process.argv.includes('--zustandsbilder');
const s5Only=process.argv.includes('--s5-erweitert');
const out=resolve(repo,'docs/styleguide/lieferung4-bilder');
if(photos)await mkdir(out,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg'};
const server=createServer(async(req,res)=>{
  try{
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const relative=path==='/styleguide/'?'styleguide/index.html':path.slice(1);
    if(!(/^styleguide\/(index\.html|bausteine\.css|styleguide\.js|stand\.js|lieferung2-(?:23|5614|711|1213|15)\.js|lieferung4-(?:global|admin|concept)\.js|lieferung4-(?:admin|global|concept)\.js)$/.test(relative)||/^docs\/styleguide\/bilder\/soll-(?:0[1-9]|1[0-5])-voll\.jpg$/.test(relative))) {res.writeHead(404);res.end();return;}
    const bytes=await readFile(resolve(repo,relative));res.writeHead(200,{'Content-Type':mime[extname(relative)]});res.end(bytes);
  }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port+'/styleguide/';
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
const results=[],errors=[],states=[],proofs=[],expandedFailures=[];
function check(cond,label){assert.ok(cond,label);}
async function measure(page,selector="body"){
 return page.evaluate(selector=>{
  const scope=document.querySelector(selector)||document.body;
  const visible=e=>e.checkVisibility()&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
  const controls=[...scope.querySelectorAll('button,a[href],select,input,textarea,summary,[contenteditable="true"]')].filter(visible);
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
async function go(page,r){
 await page.goto(base+'#'+r);await page.locator('#sg-main h1').first().waitFor();
 // Hash URL can update before render(); require the requested view, not an
 // identically named S17 preview still visible in the previous gallery.
 if(r==='home')await page.locator('.sg-home').waitFor({state:'attached'});
 else if(r==='alle')await page.locator('.sg-gallery').waitFor({state:'attached'});
 else if(r==='katalog')await page.locator('.sg-catalog-grid').waitFor({state:'attached'});
 else if(r.startsWith('seite-')){
  const n=r.slice(6).split('?')[0],role=await page.locator('html').getAttribute('data-viewer-role');
  if(n==='18'&&role!=='admin')await page.locator('.sg-home').waitFor({state:'attached'});
  else await page.locator('.sg-compare [data-bq-page="'+n+'"]').waitFor({state:'attached'});
 }
 await page.evaluate(()=>document.fonts.ready);
}


const pages=Array.from({length:17},(_,i)=>i+1),parents=pages.filter(n=>![12,13,15].includes(n)),rolePages=[1,2,5];
const allParents=[...parents,18];
const scope=(page,n)=>page.locator('[data-bq-page="'+n+'"]');
const closePanel=async page=>{if(await page.locator('#sg-controls').isVisible())await page.locator('#sg-controls-close').click();};
async function setting(page,name,value){await showPanel(page);await select(page,name,value);await closePanel(page);}
async function actualPage(page,n,width){
 await go(page,'seite-'+n);await scope(page,n).waitFor({state:'attached'});await page.locator('[data-compare-view="bq"]').click();
 if(width===390)await go(page,'alle');
 return scope(page,n);
}
async function capture(page,actual,name,width,section=false){
 if(!photos)return;
 const file=name+'.jpg';
 if(onlyNewPhotos&&!/^(?:seite-4-|lehrkraft-seite-4-|zustand-s4-|zusaetzliche-bereiche-s4-)/.test(name)){try{await access(resolve(out,file));proofs.push(file);return;}catch{}}
 if(width===390||section)await actual.screenshot({path:resolve(out,file),type:'jpeg',quality:85});
 else{await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve(out,file),type:'jpeg',quality:85,fullPage:true});}
 proofs.push(file);
}
async function visibleMetrics(page,actual,width,preset,theme,n,state='normal'){
 const sel=await actual.evaluate(e=>'[data-bq-page="'+e.dataset.bqPage+'"]');
 const m=await measure(page,sel);results.push({width,preset,theme,n,state,...m});
 check(m.overflow<=1&&!m.small.length&&!m.inlineErrors.length&&!m.contrast.length&&!m.warning,'accessibility '+n+' '+state+' '+JSON.stringify(m));
 return m;
}
async function compare(page,n,preset){
 await go(page,'seite-'+n);await scope(page,n).waitFor({state:'attached'});await page.locator('[data-compare-view="both"]').click();
 const ref=page.locator(n>=16?'.sg-reference-missing':'.sg-reference'),preview=page.locator('.sg-pane--bq .sg-preview');
 if(n<16){await ref.evaluate(e=>e.decode());check(await ref.evaluate(e=>e.naturalWidth)===820,'source 820 '+n);}
 else {
  check(await page.locator('.sg-reference').count()===0,'no dummy image '+n);
  check((await ref.textContent()).includes(n===16?'Kein Gegenstück im Klickdummy (entschieden 03.12.)':'Kein Gegenstück im Klickdummy (Inhaltsabgleich 05.12.)'),'S'+n+' placeholder');
 }
 check(Math.abs((await ref.boundingBox()).width-820)<1&&Math.abs((await preview.boundingBox()).width-820)<1,'equal measure '+n);
 await page.locator('[data-compare-view="dummy"]').click();check(!await preview.isVisible(),'dummy only '+n);
 await page.locator('[data-compare-view="bq"]').click();check(!await ref.isVisible()&&await preview.isVisible(),'BQ only '+n);
 if(n===2){const cards=preview.locator('[data-l4-quest]');check(await cards.count()===5&&await cards.evaluateAll(es=>es.every(e=>!e.open)),'H01 all quest cards closed by default');}
 const parent=preview.locator('.bq-parent-head').first(),brand=preview.locator('.bq-child-brand').first();
 check(await parent.isVisible()===allParents.includes(n),'parent header '+n);
 check(await brand.isVisible()===(preset==='peter'&&n===1),'brand only overview '+n);
 check(await preview.locator('[data-teacher-banner]').count()===0,'G5 banner absent in normal parent/admin page '+n);
 return preview;
}
// G5 correction 07.12.: test the role-specific no-child fixtures independently
// from the child-list fixture and verify the one shared teacher banner globally.
async function g5Overview(page,actual,width,preset,theme,role,proof){
 const noChild=actual.locator('[data-l4-id="G5-no-child"]'),myKids=actual.locator('[data-l4-id="G5-my-kids"]');
 check(await noChild.count()===1&&await myKids.count()===1,'G5 separate fixtures '+role);
 const noDetail=noChild.locator('xpath=ancestor::details[1]'),kidsDetail=myKids.locator('xpath=ancestor::details[1]');
 const noSummary=noDetail.locator(':scope > summary'),kidsSummary=kidsDetail.locator(':scope > summary');
 const noGrant=role!=='parent',expected=noGrant?'👧 Noch keine Freigabe: Den Lernstand eines Kindes sehen Sie, sobald seine Eltern Ihnen Einblick geben – auf dem Gerät, auf dem das Kind übt.':'👧 Ihnen ist noch kein Kind zugeordnet.';
 check((await noSummary.textContent()).trim()===(noGrant?'Ohne Freigabe':'Ohne zugeordnetes Kind'),'G5 neutral no-child summary '+role);
 check((await kidsSummary.textContent()).trim()==='Kinder ohne Lernstand auf diesem Gerät','G5 neutral children summary '+role);
 check(!await noChild.isVisible()&&!await myKids.isVisible(),'G5 details initially closed '+role);
 await noSummary.click();
 check(await noChild.isVisible()&&!await myKids.isVisible(),'G5 no child isolated '+role);
 check(await noChild.locator('p').count()===1&&(await noChild.locator('p').textContent()).trim()===expected,'G5 exact single role-specific message '+role);
 check(!await noChild.getByRole('heading',{name:'Meine Kinder',exact:true,includeHidden:true}).count(),'G5 child list not nested in no child '+role);
 check(!await noChild.locator('[data-teacher-banner]').count(),'G5 no duplicate nested teacher banner in no-child '+role);
 await visibleMetrics(page,actual,width,preset,theme,1,role+'-unassigned');
 const prefix=role==='teacher'?'lehrkraft':role==='parent'?'eltern':'admin';
 if(proof)await capture(page,noDetail,prefix+'-ohne-kind-390-light',width,true);
 await noSummary.click();await kidsSummary.click();
 check(await myKids.isVisible()&&!await noChild.isVisible(),'G5 children fixture isolated '+role);
 check(await myKids.getByRole('heading',{name:'Meine Kinder',exact:true}).count()===1,'G5 children card heading '+role);
 check(await myKids.locator('p').count()===1&&(await myKids.locator('p').textContent()).trim()==='👧 [benutzername] – Daten auf dem Gerät des Kindes. Sie sehen sie dort.','G5 identical children card sample '+role);
 check(!await myKids.locator('[data-teacher-banner]').count(),'G5 no duplicate nested teacher banner in child list '+role);
 check(!(await myKids.textContent()).includes('Noch keine Freigabe')&&!(await myKids.textContent()).includes('Ihnen ist noch kein Kind zugeordnet'),'G5 child list separated from absence message '+role);
 await visibleMetrics(page,actual,width,preset,theme,1,role+'-my-kids');
 if(proof)await capture(page,kidsDetail,prefix+'-meine-kinder-390-light',width,true);
 await kidsSummary.click();
}
async function assertGalleryTeacherBanners(page,role){
 await go(page,'alle');
 for(const n of pages){
  const a=scope(page,n),banner=a.locator('[data-teacher-banner]'),expected=role==='teacher'&&parents.includes(n)?1:0;
  check(await banner.count()===expected,'G5 unique role banner '+role+' '+n);
  if(expected){
   check(await banner.isVisible()&&await a.locator('.bq-parent-head [data-teacher-banner]').count()===1,'G5 visible centralized role banner '+n);
   check((await banner.textContent()).trim()==='Lehrkraft-Ansicht · nur lesend · Freigabe bis 31.12.','G5 exact role banner '+n);
  }
 }
 if(role==='admin')check(!await scope(page,18).locator('[data-teacher-banner]').count(),'G5 banner absent admin S18');
 else check(!await scope(page,18).count(),'G5 no admin page in '+role);
}
async function teacherChecks(page,width,preset,theme,proof){
 await setting(page,'viewerRole','teacher');
 await assertGalleryTeacherBanners(page,'teacher');
 // All parent pages get the shared teacher banner, even though the earlier
 // mutation-button acceptance scope remains 1, 2, 5 and 4.
 for(const n of parents){
  const actual=scope(page,n);
  await visibleMetrics(page,actual,width,preset,theme,n,'teacher-banner');
  if(proof)await capture(page,actual,'lehrkraft-seite-'+n+'-390-light',width);
 }
 for(const n of rolePages){
  const actual=await actualPage(page,n,width);const header=actual.locator('.bq-parent-head').first(),menu=header.locator('[data-parent-trigger="menu"]');
  check(await actual.locator('[data-teacher-banner]').count()===1&&await header.locator('[data-teacher-banner]').isVisible(),'teacher banner '+n);
  await menu.focus();await menu.press('Enter');const nav=header.locator('.bq-parent-menu');
  check(await nav.isVisible()&&await nav.locator('a[href="#seite-6"],a[href="#seite-18"]').count()===0,'teacher menu no settings/admin');
  check(!await actual.locator('[data-parent-edit-only]:visible').count(),'teacher edit targets absent '+n);
  check(!await actual.getByRole('button',{name:/Freigeben|Sichern|Korrigieren|Zurücknehmen|Zurückziehen|Evaluation übernehmen|Learning goal abschließen|Zu Automatisch wechseln|Nicht jetzt/}).count(),'teacher writable button '+n);
  await visibleMetrics(page,actual,width,preset,theme,n,'teacher-menu');
  if(proof&&n===1)await capture(page,actual,'lehrkraft-menue-390-light',width);
  await page.keyboard.press('Escape');check(!await nav.isVisible()&&await menu.evaluate(e=>document.activeElement===e),'teacher menu escape');
  if(n===1)await g5Overview(page,actual,width,preset,theme,'teacher',proof);
 }
 const s4=await actualPage(page,4,width);
 check(!await s4.locator('button:not(.bq-parent-header button):visible').count()&&!await s4.locator('a[href="#seite-9"]:visible').count(),'teacher S4 no mutation buttons');
 await visibleMetrics(page,s4,width,preset,theme,4,'teacher');
 await go(page,'home');check(!await page.locator('.sg-home-list a[href="#seite-18"]').count(),'teacher admin home blocked');
 await go(page,'alle');check(!await scope(page,18).count(),'teacher admin gallery blocked');
 await go(page,'seite-18');check(!await scope(page,18).count(),'teacher direct admin route blocked');
 await setting(page,'viewerRole','parent');
}
async function roleAndLoading(page,width,preset,theme,proof){
 await go(page,'home');check(await page.locator('.sg-home-list a[href^="#seite-"]').count()===17,'parent home routes17');
 const parentActual=await actualPage(page,1,width),parentMenu=parentActual.locator('.bq-parent-head').first().locator('[data-parent-trigger="menu"]');await parentMenu.press('Enter');check(!await parentActual.locator('.bq-parent-head').first().locator('.bq-parent-menu a[href="#seite-18"]').count(),'parent menu admin blocked');await page.keyboard.press('Escape');
 await g5Overview(page,parentActual,width,preset,theme,'parent',proof);
 await assertGalleryTeacherBanners(page,'parent');check(!await scope(page,18).count(),'parent admin gallery blocked');
 await go(page,'seite-18');check(!await scope(page,18).count(),'parent direct admin route blocked');
 await teacherChecks(page,width,preset,theme,proof);
 await go(page,'home');await setting(page,'viewerRole','admin');
 check(await page.locator('.sg-home-list a[href^="#seite-"]').count()===18,'admin home routes18');
 await assertGalleryTeacherBanners(page,'admin');check(await scope(page,18).count()===1,'admin gallery allowed');
 const admin=await actualPage(page,1,width),menu=admin.locator('.bq-parent-head').first().locator('[data-parent-trigger="menu"]');
 await g5Overview(page,admin,width,preset,theme,'admin',proof);
 await menu.press('Enter');const nav=admin.locator('.bq-parent-head').first().locator('.bq-parent-menu');check(await nav.locator('a[href="#seite-18"]').isVisible(),'admin menu item');
 if(proof)await capture(page,admin,'admin-menue-390-light',width);
 await nav.locator('a[href="#seite-18"]').click();await page.waitForURL('**/#seite-18');
 await compare(page,18,preset);const actual=await actualPage(page,18,width);
 for(const text of ['Elternteil einladen','Kontenübersicht','Zugangsdaten und Geräte','Daten exportieren und löschen','Versions- und Releaseinformationen'])check(await actual.getByText(text,{exact:true}).first().isVisible(),'admin section '+text);
 await visibleMetrics(page,actual,width,preset,theme,18,'admin');
 if(preset==='peter')await capture(page,actual,'seite-18-peter-'+width+'-'+theme,width);
 if(proof){let i=0;for(const component of await actual.locator('[data-l4-id="G6"]').all()){i++;states.push({page:18,id:'G6',index:i});await capture(page,component,'zustand-s18-g6-'+i+'-390-light',width,true);}check(i===5,'G6 five sections');}
 // S18 participates in G1 in Admin view.
 for(const state of ['loading','error']){await setting(page,'loadState',state);const a=scope(page,18);check(await a.locator('[data-l4-id="G1"][data-l4-state="'+state+'"]').isVisible(),'admin G1 '+state);if(proof)await capture(page,a,'admin-g1-'+state+'-390-light',width);await visibleMetrics(page,a,width,preset,theme,18,'admin-G1-'+state);}
 await setting(page,'loadState','normal');
 await setting(page,'viewerRole','parent');
 check(!await scope(page,18).count(),'admin disappears upon role change');
 // Each parent gallery preview shows G1 in both modes; children remain normal.
 for(const state of ['loading','error']){
  await go(page,'alle');await setting(page,'loadState',state);
  for(const n of parents){
   const a=scope(page,n);check(await a.locator('[data-l4-id="G1"][data-l4-state="'+state+'"]').isVisible(),'G1 '+state+' '+n);
   if(state==='loading')check((await a.textContent()).includes('Der Lernstand Ihrer Kinder wird noch geladen'),'G1 exact loading');
   else check((await a.textContent()).includes('Lernstand konnte nicht geladen werden')&&await a.getByRole('button',{name:'Erneut versuchen'}).isVisible(),'G1 error retry');
  }
  for(const n of [12,13,15])check(!await scope(page,n).locator('[data-l4-id="G1"]').count(),'G1 not on child '+n);
  const a=scope(page,1);await visibleMetrics(page,a,width,preset,theme,1,'G1-'+state);
  if(proof)await capture(page,a,'g1-'+state+'-390-light',width);
 }
 await setting(page,'loadState','normal');
 check(!await scope(page,1).locator('[data-l4-id="G1"]:visible').count(),'G1 normal hidden state examples');
}
async function sectionStates(page,width,preset,theme,proof){
 // All documented states are shown in context on S1 and catalog; also exercise
 // actual triggers for detail/panel variants and capture each marked state.
 const actual=await actualPage(page,1,width);
 for(const summary of await actual.locator('summary').all()){
  if((await summary.textContent()).match(/Weitere Zustände der Übersicht|Seitenübergreifende Zustände/)&&!await summary.evaluate(e=>e.parentElement.open))await summary.click();
 }
 for(const id of ['1.1','1.2','1.3','1.4','1.5','G1','G2','G3','G4','G7','G8','G9'])check(await actual.locator('[data-l4-id="'+id+'"]:visible').count()>0,'S1 new state '+id);
 await visibleMetrics(page,actual,width,preset,theme,1,'overview-examples');
 const kids=actual.locator('.bq-parent-head').first().locator('[data-parent-trigger="children"]');
 await kids.press('Space');const list=actual.locator('.bq-parent-head').first().locator('.bq-parent-children');
 check(await list.getByText('Testkinder',{exact:true}).isVisible(),'G3 Testkinder');
 await list.locator('[data-parent-child="[Testkind]"]').click();
 const real=actual.locator('[data-real-data]');check(await real.isVisible(),'G4 Testdata warning');
 await real.click();check(!await real.isVisible(),'G4 return real-data demo');
 await go(page,'katalog');for(const id of ['G1','G2','G3','G4','G7','G8','G9'])check(await page.locator('[data-l4-id="'+id+'"]:visible').count()>0,'catalog state '+id);
 if(!proof)return;
 // Use the actual disclosure controls, not hidden-state injection. Individual
 // proof captures are section crops at the same responsive width, 390px viewport.
 for(const n of parents){
  const a=await actualPage(page,n,width);
  // Static selector is intentional: a :not([open]) nth-list would change
  // after each click and skip later siblings. Two passes allow nested states.
  const expand=async()=>{for(const d of await a.locator('details').all()){
   const sum=d.locator(':scope > summary').first();if(await sum.isVisible()&&!await d.evaluate(e=>e.open))await sum.click();
  }};
  await expand();
  // Open each unique local demo panel once; tool-specific tests below verify
  // behavior independently. Shared panel IDs need only one proof crop.
  const visited=new Set();for(let pass=0;pass<3;pass++){
   for(const trigger of await a.locator('[data-l4-open]').all()){
    if(!await trigger.isVisible())continue;const id=await trigger.getAttribute('data-l4-open');if(!id||visited.has(id))continue;
    const p=a.locator('[data-l4-panel="'+id+'"]').first();if(!await p.count())continue;visited.add(id);if(!await p.isVisible())await trigger.click();
    if(await p.isVisible()){await expand();states.push({page:n,panel:id});await capture(page,p,'zustand-s'+n+'-'+id.toLowerCase().replace(/[^a-z0-9-]+/g,'-')+'-390-light',width,true);}
   }
  }
  await expand();
  const occurrences={};for(const e of await a.locator('[data-l4-id]').all()){
   if(!await e.isVisible())continue;const id=await e.getAttribute('data-l4-id');if(!id)continue;const state=await e.getAttribute('data-l4-state')||'';const key=id+'-'+state;const i=(occurrences[key]||0)+1;occurrences[key]=i;
   states.push({page:n,id,state,index:i});await capture(page,e,'zustand-s'+n+'-'+id.toLowerCase().replace(/[^a-z0-9-]+/g,'-')+(state?'-'+state:'')+'-'+i+'-390-light',width,true);
  }
  for(const issue of await a.locator('[data-l4-issue]').all()){if(!await issue.isVisible())continue;const id=await issue.getAttribute('data-l4-issue');if(id){states.push({page:n,issue:id});await capture(page,issue,'zustand-s'+n+'-'+id.toLowerCase().replace(/[^a-z0-9-]+/g,'-')+'-390-light',width,true);}}
  // Existing closed cards, opened content without a dedicated data-l4 marker.
  if([2,3,4,5,6,7,8,9,11,14,16,17].includes(n))await capture(page,a,'zusaetzliche-bereiche-s'+n+'-390-light',width);
  try{await visibleMetrics(page,a,width,preset,theme,n,'opened-content');}catch(e){expandedFailures.push({page:n,message:e.message});console.error('Expanded state '+n+': '+e.message);}
 }
}

async function concepts(page,width,preset,theme,proof){
 const actual=await actualPage(page,17,width);
 const chapters=actual.locator('details');check(await chapters.count()>=9,'S17 concept chapter count');
 check(await chapters.first().evaluate(e=>e.open),'S17 first chapter open');
 check(await chapters.last().evaluate(e=>!e.open),'S17 last chapter closed');
 const title=await actual.locator('h1').textContent();check(title.includes('Das Konzept von Big Quest'),'S17 title');
 const help=await actualPage(page,3,width),tiles=help.locator('a.bq-guide-tile');check(await tiles.count()===4,'S3 concept tiles 4 true links');
 const hrefs=[];
 for(const tile of await tiles.all()){
  const href=await tile.getAttribute('href'),box=await tile.boundingBox();check(href.startsWith('#seite-17?kapitel=')&&box.width>=44&&box.height>=44,'S3 concept href/hitbox');
  check(await tile.evaluate(e=>getComputedStyle(e).textDecorationLine==='none'),'S3 tile no underline');hrefs.push(href);
 }
 for(let i=0;i<hrefs.length;i++){
  const currentHelp=await actualPage(page,3,width),tile=currentHelp.locator('a.bq-guide-tile').nth(i),href=hrefs[i];
  await tile.click();await page.waitForURL(url=>url.hash===href);await page.locator('.sg-compare .sg-pane--bq [data-bq-page="17"]').waitFor({state:'visible'});check(await scope(page,17).isVisible(),'S3 concept navigates '+href);
  const id=new URLSearchParams(href.split('?')[1]).get('kapitel');const chapter=page.locator('#'+id);check(await chapter.count()===1,'S17 target exists '+id);
  const open=await chapter.evaluate(e=>e.matches('details')?e.open:e.closest('details')?.open);check(open,'concept chapter open '+id);
  if(proof)await capture(page,scope(page,17),'konzept-kapitel-'+(i+1)+'-390-light',width,true);
  await page.locator('[data-styleguide-back]').click();await page.waitForURL('**/#'+(width===390?'alle':'seite-3'));await page.locator(width===390?'.sg-gallery':'.sg-compare [data-bq-page="3"]').waitFor({state:'attached'});
 }
 const about=await actualPage(page,16,width);const principal=about.getByText('Leitgedanken lesen ›',{exact:true});const h=await principal.getAttribute('href');check(h==='#seite-17'||h.startsWith('#seite-17?'),'S16 concept link');await principal.click();await page.waitForURL(url=>url.hash.startsWith('#seite-17'));await page.locator('.sg-compare .sg-pane--bq [data-bq-page="17"]').waitFor({state:'visible'});check(await scope(page,17).isVisible(),'S16 concept actually navigates');
}
async function extraStates(page,width,preset,theme,proof){
 // Local sample only. No print/export/sending or account data side effect.
 const s2=await actualPage(page,2,width),cards=s2.locator('[data-l4-quest]');
 check(await cards.count()===5&&await cards.evaluateAll(es=>es.every(e=>!e.open)),'H01 closed');
 const card=cards.first();await card.locator(':scope > summary').click();check(await card.evaluate(e=>e.open),'H01 quest opens');
 const preview=card.locator('[data-l4-quest-preview]'),sheet=card.locator('[data-l4-quest-sheet]'),print=card.locator('[data-l4-print-preview]');
 check(!await preview.isVisible()&&!await sheet.isVisible(),'2.5/2.6 initially closed');
 await card.locator('[data-l4-open-preview]').click();check(await preview.isVisible()&&(await preview.textContent()).includes('Ihre Antworten werden nicht gespeichert.'),'2.5 local preview');
 check((await preview.textContent()).includes('Question 1 of 8')&&await preview.locator('button[disabled]').count()>=4,'2.5 visible example question, inert answers');
 if(proof)await capture(page,preview,'zustand-s2-2-5-preview-390-light',width,true);
 await visibleMetrics(page,s2,width,preset,theme,2,'quest-preview');
 await preview.locator('[data-l4-quest-close]').click();check(!await preview.isVisible(),'2.5 closes');
 // The worksheet card for Rounding Road is the synthetic fixture.
 const sheetCard=cards.nth(1);await sheetCard.locator(':scope > summary').click();
 const worksheet=sheetCard.locator('[data-l4-quest-sheet]');await sheetCard.locator('[data-l4-open-sheet]').click();check(await worksheet.isVisible(),'2.6 sheet opens');
 if(proof)await capture(page,worksheet,'zustand-s2-2-6-sheet-390-light',width,true);
 await worksheet.locator('[data-l4-sheet-print]').click();const printPage=worksheet.locator('[data-l4-print-preview]');check(await printPage.isVisible()&&(await printPage.textContent()).includes('My Practice Sheet')&&(await printPage.textContent()).includes('Answers – for grown-ups'),'2.6 print preview local');
 if(proof)await capture(page,printPage,'zustand-s2-2-6-print-390-light',width,true);
 await visibleMetrics(page,s2,width,preset,theme,2,'sheet-print');
 await worksheet.locator('[data-l4-quest-close]').click();check(!await worksheet.isVisible(),'2.6 closes');
 const s4=await actualPage(page,4,width);const h=s4.locator('summary').filter({hasText:'Quests manuell auswählen'}).first();await h.click();const hierarchy=s4.locator('[data-l4-id="4.1"]');
 check(await hierarchy.locator('[data-focus-hierarchy]').count()>=7&&await hierarchy.locator('[data-focus-count]').count()>=7,'H02 hierarchy and counts');
 const subjects=['Maths','Science','English','Deutsch','Library & Reading','Me as a Learner','Events'];
 for(const name of subjects)check((await hierarchy.textContent()).includes(name),'H02 subject '+name);
 const toggle=hierarchy.locator('[data-check]').first(),counts=hierarchy.locator('[data-focus-count]'),countBefore=await counts.first().textContent(),checkedBefore=await toggle.getAttribute('aria-checked'),confirm=s4.locator('[data-mode-question]');
 check(await s4.locator('[data-segment="auto"][aria-pressed="true"]').count()===1,'H02 initially auto');
 await toggle.click();check(await confirm.isVisible(),'H02 manual confirmation');
 check(await toggle.getAttribute('aria-checked')===checkedBefore&&await counts.first().textContent()===countBefore,'H02 no early change');
 await confirm.locator('[data-cancel-mode]').click();check(!await confirm.isVisible()&&await toggle.getAttribute('aria-checked')===checkedBefore&&await counts.first().textContent()===countBefore&&await toggle.evaluate(e=>e===document.activeElement),'H02 cancel and focus');
 await toggle.click();if(proof)await capture(page,confirm,'zustand-s4-h02-rueckfrage-390-light',width,true);
 await confirm.locator('[data-confirm-mode]').click();check(!await confirm.isVisible()&&await toggle.getAttribute('aria-checked')!==checkedBefore&&await counts.first().textContent()!==countBefore&&await s4.locator('[data-segment="manual"][aria-pressed="true"]').count()===1&&await toggle.evaluate(e=>e===document.activeElement),'H02 confirm count, mode and focus');
 if(proof)await capture(page,hierarchy,'zustand-s4-h02-confirmed-390-light',width,true);
 check((await s4.textContent()).includes('Sie haben „Nicht mehr extra üben“ gewählt.')&&(await s4.textContent()).includes('Laut Evaluation: Meeting expectations (M).'),'H04 closed reason exact');
 // Mode button appearance, including hidden example in Auto.
 for(const n of [4,9,14]){const a=n===4?s4:await actualPage(page,n,width),buttons=a.locator('button').filter({hasText:'Zu Automatisch wechseln'});check(await buttons.count()>0&&await buttons.evaluateAll(es=>es.every(e=>e.classList.contains('bq-button--primary'))),'H03 primary '+n);}
 const s5=await actualPage(page,5,width),remapTrigger=s5.locator('[data-l4-open="eval-remap-preview"]').first(),remap=s5.locator('[data-l4-panel="eval-remap-preview"]'),correction=s5.locator('[data-l4-panel="eval-correction"]');
 check(!await remap.isVisible()&&!await correction.isVisible(),'5.5 previews initially closed');
 await remapTrigger.click();check(await remap.isVisible()&&!await correction.isVisible(),'5.5 distinct non-edit preview');
 check((await remap.textContent()).includes('Die Vorschau speichert nichts.')&&await remap.locator('.bq-preview-mapping-row').count()>=2,'5.5 preview has mapped criteria and no saving');
 if(proof)await capture(page,remap,'zustand-s5-5-5-preview-390-light',width,true);
 await visibleMetrics(page,s5,width,preset,theme,5,'remap-preview');
 await remap.locator('[data-l4-open="eval-correction"]').click();check(await correction.isVisible()&&!await remap.isVisible(),'5.5 edit explicitly transitions');
 const s16=await actualPage(page,16,width);check((await s16.textContent()).includes('0.165.2 (Betaversion)'),'S16 current app fixture version');
 const s3=await actualPage(page,3,width);const h04='Sie können das Extra-Üben auch selbst beenden: „Nicht mehr extra üben“. Zeigt die Evaluation Meeting expectations (M) oder Extending (E), ist es ebenfalls geschlossen. Mit „Wieder extra üben“ übt Big Quest es wieder extra, bis Sie „Nicht mehr extra üben“ wählen. Spätere Fehler geben einen Hinweis; das Learning goal bleibt geschlossen.';
 check((await s3.textContent()).includes(h04),'H04 help exact');
 const s6=await actualPage(page,6,width),cal=s6.locator('summary').filter({hasText:'Kalender-Erinnerung'}).first();
 if(!await cal.evaluate(e=>e.parentElement.open))await cal.click();const calBtn=s6.locator('[data-exit-open]').filter({hasText:'Kalenderdatei herunterladen'}).first();
 await exitCheck(page,s6,calBtn,'Kalenderdatei sichern','zustand-s6-kalender-rueckfrage-390-light',width,preset,theme,6,proof);
 const s7=await actualPage(page,7,width),invite=s7.locator('[data-exit-open]').filter({hasText:'Einladung sichern'}).first();check(!await s7.getByText('Als E-Mail-Entwurf sichern',{exact:false}).count(),'7.1 former invitation label absent');
 await exitCheck(page,s7,invite,'Einladung sichern','zustand-s7-einladung-rueckfrage-390-light',width,preset,theme,7,proof);
}
async function exitCheck(page,a,trigger,title,photo,width,preset,theme,n,proof){
 for(const ancestor of await trigger.locator('xpath=ancestor::details').all()){if(!await ancestor.evaluate(e=>e.open))await ancestor.locator(':scope > summary').click();}
 const id=await trigger.getAttribute('aria-controls'),q=a.locator('#'+id);check(!await q.isVisible(),title+' initially closed');await trigger.click();
 check(await q.isVisible()&&await q.locator('h3').textContent()===title&&(await q.locator('p').textContent()).startsWith('Sie verlassen Big Quest.'),title+' opens near trigger');
 if(proof)await capture(page,q,photo,width,true);await visibleMetrics(page,a,width,preset,theme,n,title);
 await q.getByRole('button',{name:'Abbrechen',exact:true}).click();check(!await q.isVisible()&&await trigger.evaluate(e=>e===document.activeElement),title+' closes and focus');
}

try{
 if(s5Only){
  for(const width of [390,1280])for(const theme of ['light','dark']){
   const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:theme}),page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url());});
   await go(page,'home');for(const preset of ['dummy','peter']){await setting(page,'preset',preset);if(preset==='dummy')await setting(page,'theme',theme);await setting(page,'device',width===390?'phone':'desktop');const a=await actualPage(page,5,width);for(const d of await a.locator('details').all()){const summary=d.locator(':scope > summary');if(await summary.isVisible()&&!await d.evaluate(e=>e.open))await summary.click();}
    check(await a.locator('.bq-detail-table a.bq-inline-link:visible').count()>=2,'S5 open both corrected prose links');await visibleMetrics(page,a,width,preset,theme,5,'all-evaluation-details');
    if(photos&&preset==='peter')await capture(page,a,'s5-aufgeklappt-'+width+'-'+theme,width);
   }await ctx.close();
  }
 }else if(statesOnly){
  const ctx=await browser.newContext({viewport:{width:390,height:900},colorScheme:'light'}),page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url());});
  await go(page,'home');await setting(page,'preset','peter');await setting(page,'device','phone');
  await sectionStates(page,390,'peter','light',true);await ctx.close();
 }else if(targetOnly){
  const ctx=await browser.newContext({viewport:{width:390,height:900},colorScheme:'light'}),page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url());});
  await go(page,'home');await setting(page,'preset','peter');await setting(page,'device','phone');
  await roleAndLoading(page,390,'peter','light',true);await concepts(page,390,'peter','light',true);await extraStates(page,390,'peter','light',true);
  await ctx.close();
 }else for(const width of [390,1280])for(const theme of ['light','dark']){
  const ctx=await browser.newContext({viewport:{width,height:900},colorScheme:theme});
  const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url());});
  await go(page,'home');check(await page.locator('html').getAttribute('data-preset')==='dummy','fresh preset');
  for(const preset of ['dummy','peter']){
   const proof=width===390&&theme==='light'&&preset==='peter';
   await showPanel(page);await select(page,'preset',preset);if(preset==='dummy')await select(page,'theme',theme);else check(await page.locator('html').getAttribute('data-theme')===theme,'Peter follows device');
   await select(page,'device',width===390?'phone':'desktop');await closePanel(page);
   for(const n of pages){
    await compare(page,n,preset);const actual=await actualPage(page,n,width);
    await visibleMetrics(page,actual,width,preset,theme,n);
    if(preset==='peter'&&parents.includes(n))await capture(page,actual,'seite-'+n+'-peter-'+width+'-'+theme,width);
   }
   await roleAndLoading(page,width,preset,theme,proof);
   await concepts(page,width,preset,theme,proof);
   if(proof)await extraStates(page,width,preset,theme,proof);
   await sectionStates(page,width,preset,theme,proof);
   await go(page,'katalog');const c=await measure(page);results.push({width,preset,theme,state:'catalog',...c});check(!c.small.length&&!c.inlineErrors.length&&!c.contrast.length&&c.overflow<=1,'catalog '+JSON.stringify(c));
  }
  await ctx.close();
 }
 check(!expandedFailures.length,'Expanded state checks failed '+JSON.stringify(expandedFailures));
 check(!errors.length,'browser errors '+errors.join('; '));
 console.log(JSON.stringify({result:'PASS',cases:results.length,controlsMeasured:results.reduce((n,x)=>n+x.controls,0),inlineMeasured:results.reduce((n,x)=>n+x.inline,0),screenshots:proofs.length,proofs,states,errors},null,2));
}catch(e){console.error(e);console.error(JSON.stringify({last:results.at(-1),errors,proofs,states},null,2));process.exitCode=1;}
finally{await browser.close();await new Promise(r=>server.close(r));}
