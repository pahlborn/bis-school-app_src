/* Isolated browser acceptance test for styleguide only. Run: node styleguide/pruefen.mjs [--bilder] */
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile, mkdir} from 'node:fs/promises';
import {resolve, dirname, extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

const repo=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const photos=process.argv.includes('--bilder');
const out=resolve(repo,'docs/styleguide/lieferung1-bilder');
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
async function measure(page){
 return page.evaluate(()=>{
  const visible=e=>e.checkVisibility()&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
  const controls=[...document.querySelectorAll('button,a[href],select,input,textarea,summary')].filter(visible);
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
  const contrast=[];for(const e of [...document.querySelectorAll('body *')].filter(visible)){
    if(!([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())||e.matches('input:not([type="color"],[type="range"]),select,textarea')))continue;
    if(e.matches('script,style,option'))continue;const bg=background(e),fg=blend(rgb(getComputedStyle(e).color),bg);const [x,y]=[L(bg),L(fg)].sort((a,b)=>b-a);
    const ratio=(x+.05)/(y+.05);if(ratio<4.5-0.00001)contrast.push({element:e.tagName,cls:e.className?.toString().slice(0,80),text:e.textContent.trim().slice(0,50),ratio:+ratio.toFixed(3)});
  }
  return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,controls:controls.length,inline: inline.length,inlineErrors,small,contrast,warning:document.querySelectorAll('#contrast-warnings li').length};
 });
}
async function select(page,name,value){await page.locator('#sg-form [name="'+name+'"]').selectOption(value);}
async function showPanel(page){if(!await page.locator('#sg-controls').isVisible())await page.locator('#sg-controls-toggle').click();}
async function go(page,r){await page.goto(base+'#'+r);await page.locator('#sg-main h1').first().waitFor();await page.evaluate(()=>document.fonts.ready);}
try{
 {const css=await readFile(resolve(repo,'styleguide/bausteine.css'),'utf8');
  const narrow=[...css.matchAll(/@container \(max-width: ?\d+px\) \{([\s\S]*?\n)\}\n@supports not \(container-type: inline-size\) \{([\s\S]*?\n)\}/g)];
  const all=(css.match(/@container \(max-width/g)||[]).length;
  check(all>0&&narrow.length===all,'Jeder schmale @container-Block hat direkt danach denselben @supports-Ersatz ('+narrow.length+'/'+all+')');
  narrow.forEach((m,i)=>check(m[1]===m[2],'Ersatzblock '+(i+1)+' gleicht dem @container-Block'));
  results.push('Schmal als Normalfall ohne Container-Regeln: '+all+' Blöcke');
  // Feldrand Honig hell: mindestens 3:1 gegen jede Fläche, auf der Felder stehen (Peter 08.12.2026).
  const honig=css.match(/:root\[data-palette="honig"\]:not\(\[data-theme="dark"\]\) \{([^}]*)\}/)[1];
  const token=n=>(honig.match(new RegExp('--bq-'+n+': (#[0-9a-f]{6})','i'))||[])[1];
  const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2];};
  const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
  for(const area of ['surface','bg','soft','info-bg']){const r=ratio(token('field-line'),token(area));check(r>=3,'Feldrand Honig gegen '+area+': '+r.toFixed(2)+':1');}
  results.push('Feldrand Honig mindestens 3:1 gegen Karte, Hintergrund, weiche Fläche und Info-Fläche');}
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:900}});
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));page.on('response',res=>{if(res.status()>=400)errors.push('HTTP '+res.status()+' '+res.url());});
  // All views including actual component catalog, both themes and presets.
  for(const preset of ['dummy','app'])for(const theme of ['light','dark']){
    await go(page,'home');await showPanel(page);await select(page,'preset',preset);await select(page,'theme',theme);await select(page,'device',width===390?'phone':'desktop');
    for(const route of ['home','seite-1','seite-4','alle','katalog','klickdummy']){
      await go(page,route);await showPanel(page);const m=await measure(page);results.push({width,preset,theme,route,...m});
      check(m.overflow<=1,route+' horizontal overflow '+m.overflow);check(!m.small.length,route+' small controls '+JSON.stringify(m.small));check(!m.inlineErrors.length,route+' inline links '+JSON.stringify(m.inlineErrors));
      if(preset==='dummy'){check(!m.contrast.length,route+' contrast '+JSON.stringify(m.contrast));check(!m.warning,route+' warning');}
      if(photos&&['seite-1','seite-4'].includes(route)){
        await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve(out,route+'-'+preset+'-'+width+'-'+theme+'.jpg'),type:'jpeg',quality:78,fullPage:true});
      }
    }
  }
  await go(page,'seite-4');await showPanel(page);await select(page,'preset','dummy');await select(page,'theme','light');await select(page,'device',width===390?'phone':'desktop');
  await page.locator('[name="accent"]').fill('#ffffff');check(await page.locator('#contrast-warnings li').count()>0,'poor accent warning');
  await page.locator('#sg-reset').click();check(await page.locator('#contrast-warnings li').count()===0,'reset removes warnings');
  await go(page,'seite-1');
  const markers=page.locator('.bq-subject-row .bq-quest-meter');
  check(await markers.count()===5,'five subject meters');
  const pattern=await markers.evaluateAll(nodes=>nodes.map(n=>[...n.children].map(m=>m.className)));
  const expected=[['rs','c','e','c-outline','na'],['na','na','na'],['m-outline','na','na','na'],['na','na'],['na','na']];
  check(pattern.every((row,i)=>row.length===expected[i].length&&row.every((cls,j)=>cls.includes('bq-quest-mark--'+expected[i][j].split('-')[0])&&cls.includes('bq-quest-mark--outline')===expected[i][j].endsWith('-outline'))),'exact rating order / outlined states');
  check(!await page.locator('[data-bq-page="1"]').getByText('Coming up').count(),'no Coming up on page 1');
  check(await page.locator('.bq-interest-label').count()===5&&await page.locator('.bq-explain-box').count()===1,'interests and explain box');
  await showPanel(page);await select(page,'questDisplay','dots');
  check(await markers.first().locator('.bq-quest-mark').first().evaluate(e=>getComputedStyle(e).borderRadius==='50%'),'dots option');
  await page.reload();check(await page.locator('html').getAttribute('data-quest-display')==='dots','quest choice retained');
  await showPanel(page);await page.locator('#sg-reset').click();check(await page.locator('html').getAttribute('data-quest-display')==='bars','dummy reset bars');
  await select(page,'preset','app');check(await page.locator('html').getAttribute('data-quest-display')==='dots','app dots default');
  await select(page,'preset','dummy');
  await go(page,'seite-4');check(await page.locator('[data-mode-auto] .bq-focus-row').count()===8,'eight focus rows including H04 closed-example states');
  check(await page.locator('.bq-quest-highlight').count()===3,'three highlighted quest rows');
  check(await page.locator('summary .bq-badge').getByText('Meldung von [Name]',{exact:true}).count()===3,'message badges on summaries');
  check(JSON.stringify(await page.locator('.bq-sheet-progress progress').evaluateAll(es=>es.map(e=>[e.value,e.max])))==='[[0,6],[3,6],[6,6]]','sheet progress values');
  await select(page,'subjects','tiles');await select(page,'overviewEvaluation','without');await select(page,'dialog','browser');await select(page,'notice','card');await select(page,'button','shadow');await select(page,'spacing','generous');
  await page.locator('[name="radius"]').fill('20');await go(page,'seite-1');
  check(await page.locator('html').getAttribute('data-subjects')==='tiles','variant retained');check(await page.locator('.bq-no-evaluation').first().isVisible(),'evaluation state');
  await showPanel(page);await page.locator('#sg-export').click();const exported=await page.locator('#sg-export-text').inputValue();for(const word of ['Voreinstellung','Rundung','Schatten','Knopfhöhe','Übersicht: Evaluation','Farbmodus','Breite','Questanzeige'])check(exported.includes(word),'export '+word);
  await page.locator('#sg-reset').click();await page.locator('#sg-controls-close').click();
  await go(page,'katalog');
  const disabledDisclosure=page.locator('summary[aria-disabled="true"]').first();
  await disabledDisclosure.scrollIntoViewIfNeeded();const db=await disabledDisclosure.boundingBox();await page.mouse.click(db.x+db.width/2,db.y+db.height/2);check(!await disabledDisclosure.evaluate(e=>e.parentElement.open),'disabled disclosure stays closed');
  check(await page.locator('.bq-subject-row:disabled').count()===1,'disabled subject example');
  check(await page.locator('.bq-switch--quest:disabled').count()>=2,'disabled quest/list examples');
  check(await page.locator('.bq-switch--quest[data-state="focus"]').count()>=2,'focus quest/list examples');
  await go(page,'seite-4');
  for(const route of ['seite-1','seite-4']){
    await go(page,route);
    const ref=page.locator('.sg-reference'), preview=page.locator('.sg-pane--bq .sg-preview');
    await ref.evaluate(e=>e.decode());
    check(await ref.evaluate(e=>e.naturalWidth===820 && e.naturalHeight>1500),'complete reference image');
    check(Math.abs((await ref.boundingBox()).width-820)<1,'reference width');
    check(Math.abs((await preview.boundingBox()).width-820)<1,'BQ width');
    await page.locator('[data-compare-view="dummy"]').click();
    check(!await preview.isVisible()&&await ref.isVisible(),'dummy view '+width);
    const x=(await ref.boundingBox()).x;
    await page.locator('[data-compare-view="bq"]').click();
    check(!await ref.isVisible()&&await preview.isVisible(),'BQ view '+width);
    check(Math.abs((await preview.boundingBox()).x-x)<1,'same position');
    if(photos){await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve(out,route+'-korrektur-bq-'+width+'.jpg'),type:'jpeg',quality:85,fullPage:true});}
    await page.locator('[data-compare-view="both"]').click();
    check(await ref.isVisible()&&await preview.isVisible(),'both view '+width);
  }
  if(width===390){
    await go(page,'alle');
    check(await page.locator('[data-bq-page="4"] .bq-quest-highlight').evaluateAll(nodes=>nodes.every(e=>e.scrollWidth<=e.clientWidth+1)),'no inner overflow of highlighted quest rows');
  }
  if(photos&&width===390){
    for(const n of [1,4])await page.locator('.sg-gallery [data-bq-page="'+n+'"]').screenshot({path:resolve(out,'seite-'+n+'-korrektur-handy-responsiv.jpg'),type:'jpeg',quality:85});
  }
  await go(page,'katalog');
  const broken=await page.locator('.bq-segments .bq-button').evaluateAll(buttons=>buttons.flatMap(btn=>{
    const walker=document.createTreeWalker(btn,NodeFilter.SHOW_TEXT), failures=[];
    for(let node;node=walker.nextNode();){
      for(const word of node.textContent.matchAll(/\S+/g)){
        const range=document.createRange();range.setStart(node,word.index);range.setEnd(node,word.index+word[0].length);
        if(new Set([...range.getClientRects()].map(r=>Math.round(r.top))).size>1)failures.push(word[0]);
      }
    }return failures;
  }));
  check(!broken.length,'segment word splits '+broken.join(', '));
  await go(page,'seite-4');
  await page.locator('[data-segment="manual"]').first().click();check(await page.locator('[data-mode-question]').isVisible(),'mode confirmation');await page.locator('[data-cancel-mode]').first().click();check(!await page.locator('[data-mode-question]').isVisible(),'cancel');await page.locator('[data-segment="manual"]').first().click();await page.locator('[data-confirm-mode]').first().click();check(await page.locator('[data-mode-manual]').isVisible(),'manual');
  const sw=page.locator('[data-switch][aria-label="Time Passes"]');const before=await sw.getAttribute('aria-checked');await sw.focus();await sw.press('Space');check(await sw.getAttribute('aria-checked')!==before,'keyboard switch');
  // Both parent header choices at actual mobile/desktop widths, each theme.
  for(const theme of ['light','dark'])for(const head of ['parent','child']){
    await go(page,'home');await showPanel(page);await select(page,'preset','dummy');await select(page,'theme',theme);await select(page,'parentHead',head);await select(page,'device',width===390?'phone':'desktop');
    await page.locator('#sg-controls-close').click();
    for(const n of [1,4]){
      await go(page,'seite-'+n);await page.locator('[data-compare-view="bq"]').click();
      const preview=page.locator('.sg-pane--bq .sg-preview'), child=preview.locator(':scope > .bq-parent-head .bq-child-brand'), parent=preview.locator(':scope > .bq-parent-head .bq-parent-header');
      check(await child.isVisible()===(n===1&&head==='child'),'child header visibility');
      check(await parent.isVisible()===true,'parent controls on appropriate page');
      check(Math.abs((await preview.boundingBox()).width-820)<1,'header comparison 820');
      if(head==='child'&&n===1){
        check(await child.getByText('Big Quest',{exact:true}).count()===1,'child brand');
        check((await child.locator('.bq-child-motto').textContent()).includes('Be curious. Be brave. Keep growing.'),'motto');
        check(await child.evaluate(e=>e.children.length===2&&e.children[0].classList.contains('bq-child-brand-title')&&e.children[1].classList.contains('bq-child-motto')),'brand contains only title and motto');
        check(await parent.locator('[data-parent-trigger="children"]').isVisible()&&await parent.locator('[data-parent-trigger="menu"]').isVisible(),'new parent controls');
        check(await child.locator('.bq-child-brand-title').evaluate(e=>getComputedStyle(e).fontSize)==='38.4px','source brand size');
      }
      // Phone evidence is the actual responsive BQ view, not a cropped 820px pane.
      if(width===390)await go(page,'alle');
      const m=await measure(page);results.push({width,preset:'dummy',theme,route:'head-'+head+'-'+n,...m});
      check(m.overflow<=1&&!m.small.length&&!m.inlineErrors.length&&!m.contrast.length&&!m.warning,'header accessibility '+JSON.stringify(m));
      if(photos){
        if(width===390){await page.locator('.sg-gallery [data-bq-page="'+n+'"]').screenshot({path:resolve(out,'kopf-'+n+'-'+head+'-'+width+'-'+theme+'.jpg'),type:'jpeg',quality:85});}
        else{await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:resolve(out,'kopf-'+n+'-'+head+'-'+width+'-'+theme+'.jpg'),type:'jpeg',quality:85,fullPage:true});}
      }
    }
  }
  await go(page,'katalog');check(await page.locator('.sg-example .bq-child-brand').isVisible(),'child header catalog');
  await page.reload();check(await page.locator('html').getAttribute('data-parent-head')==='child','header choice persists');
  await showPanel(page);await page.locator('#sg-export').click();check((await page.locator('#sg-export-text').inputValue()).includes('Kopf wie im Kinderteil'),'header export');
  await page.locator('#sg-reset').click();check(await page.locator('html').getAttribute('data-parent-head')==='parent','header reset default');
  await context.close();
 }
 if(photos){
  const ctx=await browser.newContext({viewport:{width:1720,height:900}});const page=await ctx.newPage();
  for(const route of ['seite-1','seite-4']){
    await go(page,route);await page.locator('[data-compare-view="both"]').click();
    await page.locator('.sg-reference').evaluate(e=>e.decode());
    if(await page.locator('#sg-controls').isVisible())await page.locator('#sg-controls-close').click();
    await page.screenshot({path:resolve(out,route+'-korrektur-beide-1720.jpg'),type:'jpeg',quality:85,fullPage:true});
  }
  for(const head of ['parent','child']){
    await go(page,'home');await showPanel(page);await select(page,'parentHead',head);await page.locator('#sg-controls-close').click();
    for(const n of [1,4]){
      await go(page,'seite-'+n);await page.locator('[data-compare-view="both"]').click();await page.locator('.sg-reference').evaluate(e=>e.decode());
      await page.screenshot({path:resolve(out,'kopf-'+n+'-'+head+'-beide-1720.jpg'),type:'jpeg',quality:85,fullPage:true});
    }
  }
  await ctx.close();
 }
 // Storage denied: style and navigation remain functional.
 const ctx=await browser.newContext();await ctx.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage disabled');}});});const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));await go(page,'home');await showPanel(page);await select(page,'preset','app');await go(page,'seite-4');check(await page.locator('html').getAttribute('data-preset')==='app','style without storage');await ctx.close();
 check(!errors.length,'browser errors: '+errors.join('; '));
 console.log(JSON.stringify({result:'PASS',cases:results.length,controlsMeasured:results.reduce((n,x)=>n+x.controls,0),defaultMinimumCheck:'all visible text >=4.5',screenshots:photos?44:0,errors},null,2));
}catch(e){console.error(e);console.error(JSON.stringify({last:results.at(-1),errors},null,2));process.exitCode=1;}finally{await browser.close();await new Promise(r=>server.close(r));}
