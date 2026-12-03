// Real app assembly + isolated synthetic account transport. No provider requests.
import {modern} from './paket3-schritt2-hilfen.mjs';
import {appServer,browserStarten,appOeffnen,klick,frageBeantworten,zustand,elternOeffnen,elternSeite} from './app-hilfen.mjs';
import {appZusammensetzen} from '../werkzeug/bauen.mjs';
import {moduleEinsetzen} from '../werkzeug/module.mjs';
import {versionErmitteln} from '../werkzeug/version.mjs';
export const root=new URL('../',import.meta.url).pathname;
export const styledFixture=(t,{source,contextOptions={}}={})=>modern(t,{raw:true,contextOptions,decorate:h=>String(appZusammensetzen(source?moduleEinsetzen(source,{bauart:'test'}):h,versionErmitteln(root),null,null))});
export async function expand(page,selector){const d=page.locator(selector);if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').click({position:{x:12,y:12}});}
async function detailsOeffnen(page,selector){for(const d of await page.locator(selector).all()){const ancestors=await d.evaluateHandle(d=>{const a=[];for(let p=d.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS'&&!p.open)a.unshift(p);return a;});for(const h of (await ancestors.getProperties()).values()){const el=h.asElement();if(el)await (await el.$(':scope > summary')).click({position:{x:12,y:12}});}await ancestors.dispose();if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').click({position:{x:12,y:12}});}}
export async function inspectPresentation(page){return page.evaluate(()=>{
 const visible=e=>e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
 const label=e=>(e.id?'#'+e.id:e.tagName.toLowerCase()+'.'+[...e.classList].slice(0,3).join('.'));
 const rgba=v=>{const a=v.match(/[\d.]+/g)?.map(Number)||[];return a.length>=3?[...a.slice(0,3),a.length>3?a[3]:1]:[0,0,0,0];};
 const over=(fg,bg)=>{const a=fg[3]+bg[3]*(1-fg[3]);return a?[...fg.slice(0,3).map((v,i)=>(v*fg[3]+bg[i]*bg[3]*(1-fg[3]))/a),a]:[0,0,0,0];};
 const luminance=c=>c.slice(0,3).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
 const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
 const background=e=>{const chain=[];for(let p=e;p;p=p.parentElement)chain.unshift(p);let bg=[255,255,255,1];for(const p of chain)bg=over(rgba(getComputedStyle(p).backgroundColor),bg);return bg;};
 const targets=[],inline=[],text=[],closed=[];
 for(const e of document.querySelectorAll('button,a[href],input:not([type="hidden"]),select,textarea,summary,[contenteditable="true"]')){
  if(!visible(e)||e.closest('svg,[aria-hidden="true"]')||e.matches('option'))continue;
  const r=e.getBoundingClientRect(),s=getComputedStyle(e);
  if(e.matches('a.bq-inline-link')){const context=e.closest('p,li'),copy=context?.cloneNode(true);copy?.querySelectorAll('a,button').forEach(n=>n.remove());inline.push({id:label(e),valid:!!copy&&/[\p{L}\p{N}]/u.test(copy.textContent)&&s.display==='inline'&&parseFloat(s.paddingTop)===0&&parseFloat(s.paddingBottom)===0&&parseFloat(s.minHeight)===0,display:s.display,height:r.height,minHeight:s.minHeight});}
  else targets.push({id:label(e),width:r.width,height:r.height,valid:r.width>=43.99&&r.height>=43.99});
 }
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const n=walker.currentNode,e=n.parentElement;if(!n.textContent.trim()||!e||!visible(e)||e.closest('script,style,option,svg,[aria-hidden="true"],.sr,.sr-only'))continue;
  const range=document.createRange();range.selectNodeContents(n);if(![...range.getClientRects()].some(r=>r.width&&r.height))continue;
  const s=getComputedStyle(e),bg=background(e);let fg=rgba(s.color),opacity=1;for(let p=e;p;p=p.parentElement)opacity*=Number(getComputedStyle(p).opacity);fg[3]*=opacity;fg=over(fg,bg);const ratio=contrast(fg,bg);
  text.push({id:label(e),sample:n.textContent.trim().slice(0,75),ratio,foreground:s.color,background:bg,valid:ratio>=4.5-1e-6});
 }
 for(const e of document.querySelectorAll('.psfield[data-l]')){if(!visible(e))continue;const s=getComputedStyle(e,'::before');if(!s.content||['none','normal'].includes(s.content))continue;const bg=background(e),ratio=contrast(over(rgba(s.color),bg),bg);text.push({id:label(e)+'::before',sample:s.content,ratio,foreground:s.color,background:bg,valid:ratio>=4.5-1e-6});}
 for(const e of document.querySelectorAll('input,textarea,select')){if(!visible(e)||e.matches('[type=checkbox],[type=radio],[type=file],[type=hidden]'))continue;const s=getComputedStyle(e),bg=background(e),value=e.value||e.getAttribute('placeholder');if(!value)continue;const fg=e.value?s.color:getComputedStyle(e,'::placeholder').color,ratio=contrast(over(rgba(fg),bg),bg);text.push({id:label(e),sample:value.slice(0,75),ratio,foreground:fg,background:bg,valid:ratio>=4.5-1e-6});}
 for(const e of document.querySelectorAll('dialog:not([open])')){const r=e.getBoundingClientRect();closed.push({id:label(e),valid:r.width===0&&r.height===0});}
 const bodyBottom=document.body.getBoundingClientRect().bottom+scrollY,documentBottom=Math.max(innerHeight,document.documentElement.scrollHeight);
 return {targets,inline,text,closed,overflow:document.documentElement.scrollWidth>innerWidth,canvasCovered:bodyBottom>=documentBottom-1,bodyBottom,documentBottom};
 });}
export function failures(m){return{targets:m.targets.filter(x=>!x.valid),inline:m.inline.filter(x=>!x.valid),text:m.text.filter(x=>!x.valid),closed:m.closed.filter(x=>!x.valid),overflow:m.overflow,canvas:!m.canvasCovered};}
export async function surfaces(f,visit){
 const p=f.page,k=f.K.page;
 await elternSeite(p,'home');await visit(1,'overview',p);
 await p.locator('.psubject').first().click();await visit(2,'subject',p);await detailsOeffnen(p,'.pquest:first-of-type details');await visit(2,'subject-expanded',p);
 await p.locator('#pHelp').click();await visit(3,'help',p);await detailsOeffnen(p,'.phelp-view details');await visit(3,'help-expanded',p);
 await p.locator('#pPractice').click();await visit(4,'practice',p);
 await elternSeite(p,'school');await visit(5,'evaluations',p);
 await p.locator('[data-eval-action="open"]').click();await visit(9,'evaluation-source',p);
 await p.locator('[name="title"]').fill('Synthetic evaluation');await visit(9,'evaluation-form',p);
 await p.locator('[name="day"]').fill('2026-11-18');await p.locator('[name="doc-area"]').selectOption('maths');await p.locator('[data-doc-criterion]').fill('Synthetic place value');await p.locator('[data-doc-standard]').selectOption('M-N1');await p.locator('[data-doc-rating]').selectOption('C');await p.locator('#pSchoolEvaluation button[type="submit"]').click();await p.waitForSelector('[data-eval-effects]');await visit(9,'evaluation-confirmation',p);await p.locator('#pSchoolEvaluation button[type="submit"]').click();await p.waitForSelector('[data-eval-action="open"]');await visit(5,'evaluations-populated',p);
 await p.locator('#pSettings').click();await visit(6,'settings',p);await elternSeite(p,'extras');await visit(6,'settings-extras',p);
 await elternSeite(p,'family');await visit(7,'family',p);
 await p.locator('#kKindAnlegen').click();await p.waitForSelector('#kKindName');await visit(7,'family-name',p);
 await p.locator('#kKindName').fill('Synthetic Sibling');await p.locator('#kKindWeiter').click();await p.waitForSelector('#kKindLogin');await visit(7,'family-username',p);
 await p.locator('#pSettings').click();await elternSeite(p,'settings');await expand(p,'.pprofile-edit');await visit(8,'profile-school',p);
 await elternSeite(p,'grants');await visit(10,'grants',p);
 await elternSeite(p,'backup');await visit(11,'backup',p);
 const data=await p.evaluate(()=>window.__p3.backupData());const file=await p.evaluate(async data=>{const b={format:'bq-sicherung-1',child:window.__step2.selectedId(),createdAt:'2026-11-12T12:00:00Z',data,audio:[]};b.sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify({data,audio:[]}))))).map(n=>n.toString(16).padStart(2,'0')).join('');return JSON.stringify(b);},data);
 await p.locator('#pRestoreFile').setInputFiles({name:'synthetic-backup.json',mimeType:'application/json',buffer:Buffer.from(file)});await p.waitForSelector('#pRestoreGo');await visit(11,'backup-preview',p);
 await p.locator('#pPractice').click();await expand(p,'#pAllUnlocks');await expand(p,'#pAllUnlocks .ppractice-subject >> nth=0');await expand(p,'#pAllUnlocks .ppractice-group >> nth=0');await expand(p,'#pManualFocus');await visit(14,'practice-expanded',p);
 const d=p.waitForEvent('dialog');const click=p.locator('.pfmode [data-fmode="manual"]').click();const confirm=await d;const confirmationText=confirm.message();await confirm.accept();await click;await visit(14,'practice-manual',p,{nativeConfirmation:confirmationText});
 await visit(13,'child-home',k);
 await k.evaluate(()=>{window.__step2.eventHook('badge',{day:new Date().toISOString().slice(0,10),badge:'riskTaker'});});await k.reload();await k.waitForSelector('#home:not([hidden])');await visit(12,'child-badges',k);
 await k.locator('.subject').first().click();await visit(15,'child-coming-up',k);
 await k.locator('[data-school-topic="times"]').click();await k.waitForSelector('dialog[open]');await visit(15,'child-confirmation',k);
 await k.locator('dialog[open] button').click();await visit(15,'child-requested',k);
}

// Actual six-question worksheet, completed through the existing child controls,
// with one assisted answer; the parent opens its retained result detail.
export async function completedWorksheet(t,contextOptions={}){
 const server=await appServer({anpassen:h=>String(appZusammensetzen(h,versionErmitteln(root),null,null))});t.after(()=>server.close());
 const browser=await browserStarten();t.after(()=>browser.close());const f=await appOeffnen(browser,server.url,contextOptions),p=f.page;
 await klick(p,'#sheetBtn');await p.locator('#sheetClose').click();await p.locator('#mySheets [data-mysheet]').click();
 for(let i=0;i<6;i++){const st=await zustand(p);if(i===1)await klick(p,'#helpBtn');await frageBeantworten(p,st.round[st.idx]);await klick(p,'#nextBtn');}
 await p.locator('#homeBtn').click();await elternOeffnen(p);await elternSeite(p,'sheets');await expand(p,'.psheet');
 return {...f,errors:f.fehler};
}
// Numeric content is never generally ignored. Only the exact added native-list
// marker at the beginning of each canonical ordered step is decorative.
export async function decorativeOrdinals(page){return page.locator('[data-bq-ordinal]').evaluateAll(xs=>xs.map(e=>{const li=e.closest('li'),ol=li?.parentElement,index=ol?[...ol.children].indexOf(li)+1:0;return{value:e.textContent,valid:e.tagName==='SPAN'&&e.getAttribute('aria-hidden')==='true'&&ol?.matches('ol.bq-step-list')&&e===li.querySelector('[data-bq-ordinal]')&&(e.parentElement===li&&e===li.firstElementChild&&e.classList.contains('bq-step-number')&&e.textContent===String(index)||e.parentElement===li.firstElementChild&&e.parentElement.tagName==='STRONG'&&e===e.parentElement.firstChild&&li.classList.contains('bq-step-card')&&e.textContent===index+' · ')}}));}
export async function presentationRoles(n,name,page){return page.evaluate(({n,name})=>{
 const visible=e=>e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true});const rows=[];
 const check=(role,e,expected)=>{const s=getComputedStyle(e),ok=Object.entries(expected).every(([k,v])=>s[k]===v);rows.push({role,text:e.textContent.trim().slice(0,55),actual:Object.fromEntries(Object.keys(expected).map(k=>[k,s[k]])),expected,valid:ok});};
 const tokens=getComputedStyle(document.documentElement),token=k=>tokens.getPropertyValue(k).trim();
 if(![1,12,13,15].includes(n)){const title=[...document.querySelectorAll('#aboutBody h1')].find(visible);rows.push({role:'page-title-exists',valid:!!title});if(title)check('page-title',title,{fontSize:token('--bq-h1-size'),fontFamily:token('--bq-heading')});}
 for(const e of document.querySelectorAll('#aboutBody h2,.psection-title'))if(visible(e))check('matched-card-heading',e,{fontSize:token('--bq-h2-size'),fontFamily:token('--bq-heading')});
 for(const e of document.querySelectorAll('.passessment > b,.pstatus-row > b'))if(visible(e)){check('mini-label',e,{textTransform:'uppercase',color:token('--bq-muted').startsWith('#')?(()=>{const a=document.createElement('span');a.style.color=token('--bq-muted');document.body.append(a);const c=getComputedStyle(a).color;a.remove();return c;})():token('--bq-muted')});rows.push({role:'mini-label-class',valid:e.classList.contains('bq-mini-title')});}
 for(const e of document.querySelectorAll('[data-evaluation-new],[data-eval-action="open"],#kKindAnlegen,[data-backup]'))if(visible(e))rows.push({role:'primary-normal-action',valid:e.classList.contains('bq-button--primary')&&!e.classList.contains('bq-button--small')&&!e.classList.contains('bq-button--secondary')&&getComputedStyle(e).fontWeight===token('--bq-button-weight')});
 for(const e of document.querySelectorAll('#pBack,#pSetBack,#pHelpBack,#pPracticeBack,#kBack,button[data-settings-back],button[data-practice-go]'))if(visible(e)){rows.push({role:'normal-intrinsic-back',valid:e.classList.contains('bq-back')&&!e.classList.contains('bq-button--small')&&e.getBoundingClientRect().width<e.parentElement.getBoundingClientRect().width});}
 // Compare matched normal actions with an actual canonical secondary recipe,
 // including the existing small modifier; do not infer weight from a class name.
 for(const e of document.querySelectorAll('#pBack,#pSetBack,#pHelpBack,#pPracticeBack,#kBack,button[data-settings-back],button[data-practice-go],#aboutBody .btn,#aboutBody .pfmode [data-fmode]'))if(visible(e)&&!e.closest('.phdr')&&!e.matches('.bq-button--primary,.bq-button--text,.bq-button--danger,.danger')){
  const probe=document.createElement('button');probe.className='bq-button bq-button--secondary'+(e.classList.contains('bq-button--small')?' bq-button--small':'');probe.style.visibility='hidden';probe.style.position='absolute';e.parentElement.append(probe);const s=getComputedStyle(probe),expected=Object.fromEntries(['fontFamily','fontSize','fontWeight','lineHeight'].map(k=>[k,s[k]]));probe.remove();check('canonical-secondary-typography',e,expected);rows.push({role:'secondary-recipe-present',valid:e.classList.contains('bq-button--secondary')});
 }
 for(const e of document.querySelectorAll('[data-focused-setting]'))if(visible(e)){const card=e.parentElement,probe=document.createElement('section');probe.className='bq-card';card.parentElement.append(probe);const s=getComputedStyle(probe),expected={borderRadius:s.borderRadius,paddingTop:s.paddingTop};probe.remove();check('focused-form-card',card,expected);rows.push({role:'focused-form-flush',valid:card.classList.contains('bq-card')&&e.classList.contains('bq-disclosure--flush')});}
 for(const e of document.querySelectorAll('.phdr button,#home .subject,#home .today,#subject .world,#play button,#results button,#login button'))rows.push({role:'preserved-header-child-quiz-login-not-secondary',valid:!e.classList.contains('bq-button--secondary')});
 if(n===13){const e=document.querySelector('#home h1 > .bq-child-brand-title');rows.push({role:'semantic-child-brand',valid:!!e});if(e)check('child-brand',e,{fontSize:innerWidth<=380?'25.6px':'38.4px'});}
 if(n===15)for(const [id,variant]of Object.entries({numbers:'time',round:'round',combos:'combination',wordprob:'word',detective:'data'})){const e=document.querySelector('[data-item="'+id+'"]');if(!e){rows.push({role:'quest-present-'+variant,valid:false});continue;}const symbol=e.querySelector('.bq-child-quest__symbol');rows.push({role:'quest-'+variant,valid:e.classList.contains('bq-child-quest--'+variant)&&!!e.querySelector('.bq-child-quest__content > strong.name')&&!!e.querySelector('.bq-child-quest__content > p.bq-muted')});check('quest-symbol-'+variant,symbol,{backgroundColor:(()=>{const a=document.createElement('span');a.style.color=token('--bq-quest-'+variant);document.body.append(a);const c=getComputedStyle(a).color;a.remove();return c;})()});}
 for(const e of document.querySelectorAll('details.bq-disclosure:not([open])'))if(visible(e)){const r=e.getBoundingClientRect(),summary=e.querySelector(':scope > summary'),s=getComputedStyle(e);rows.push({role:'compact-closed-disclosure',text:summary.textContent.trim().slice(0,40),valid:r.height<=summary.getBoundingClientRect().height+parseFloat(s.borderTopWidth)+parseFloat(s.borderBottomWidth)+1});}
 for(const e of document.querySelectorAll('.pfirststeps,.klist,ol.steps.bq-step-list'))if(visible(e))check('canonical-list-indent',e,{paddingInlineStart:'0px'});
 for(const e of document.querySelectorAll('.psrow')){const captions=[...e.parentElement.querySelectorAll(':scope > .pslabels > span')].slice(0,5).map(e=>e.textContent),actual=[...e.querySelectorAll(':scope > .psfield[data-l]')].map(e=>e.dataset.l);rows.push({role:'exact-ordered-card-captions',valid:JSON.stringify(captions)===JSON.stringify(actual)});}
 for(const e of document.querySelectorAll('.phpart > .ph'))if(visible(e))check('advice-mini-title',e,{textTransform:'uppercase'});
 for(const e of document.querySelectorAll('#pFirstSteps .pfirststeps'))if(visible(e)){const card=e.closest('#pFirstSteps'),body=e.parentElement;rows.push({role:'help-body-inline-padding',valid:body.classList.contains('bq-disclosure__body')&&card.getBoundingClientRect().right-e.getBoundingClientRect().right>=parseFloat(getComputedStyle(body).paddingRight)});}
 for(const e of document.querySelectorAll('#aboutBody label.bq-dialog-field > strong'))if(visible(e)){const field=document.createElement('label'),strong=document.createElement('strong');field.className='bq-field bq-dialog-field';strong.textContent=e.textContent;field.append(strong);e.parentElement.parentElement.append(field);const s=getComputedStyle(strong),expected={fontSize:s.fontSize,fontWeight:s.fontWeight};field.remove();check('canonical-form-caption',e,expected);}
 for(const e of document.querySelectorAll('#aboutBody .bq-button--primary'))if(visible(e)&&!e.closest('.phdr')){const actions=document.createElement('div'),probe=document.createElement('button');actions.className='bq-actions';probe.className=e.className;probe.textContent=e.textContent;probe.disabled=e.disabled;actions.append(probe);e.parentElement.append(actions);const expected=probe.getBoundingClientRect().width;actions.remove();rows.push({role:'intrinsic-primary-action',text:e.textContent.trim().slice(0,40),actual:e.getBoundingClientRect().width,expected,valid:Math.abs(e.getBoundingClientRect().width-expected)<1});}
 for(const e of document.querySelectorAll('.pfmode .bq-pane-title'))if(visible(e)){const h=e.querySelector('h2'),p=e.querySelector('p');rows.push({role:'practice-title-subtitle-gap',valid:p.getBoundingClientRect().top-h.getBoundingClientRect().bottom<=parseFloat(getComputedStyle(e).rowGap)+1});}
 if(n===15){const coming=document.querySelector('.child-coming'),worlds=document.querySelector('#subjectBody > .worlds');rows.push({role:'child-section-gap',valid:coming.getBoundingClientRect().top-worlds.getBoundingClientRect().bottom>=parseFloat(getComputedStyle(coming.parentElement).rowGap)-1});const dialog=document.querySelector('dialog[open][aria-label="Thanks for telling us"]');if(dialog){const r=dialog.getBoundingClientRect();rows.push({role:'native-confirmation-inset-primary',valid:r.left>0&&r.right<innerWidth&&dialog.querySelector('button').classList.contains('bq-button--primary')});}}
 return rows;
 },{n,name});}

export async function switchLabels(page,lang){return page.locator('button.psw').evaluateAll((xs,lang)=>xs.filter(e=>e.checkVisibility()).map(e=>{const label=e.querySelector('.bq-switch__label'),track=e.querySelector('.bq-switch__track'),state=e.getAttribute('aria-checked'),expected=lang==='de'?({true:'ein',false:'aus',mixed:'teils'})[state]:({true:'on',false:'off',mixed:'partial'})[state],r=e.getBoundingClientRect();if(!label||!track)return{state,expected,valid:false,missing:true};const range=document.createRange();range.selectNodeContents(label);const rects=[...range.getClientRects()].filter(r=>r.width&&r.height),lines=new Set(rects.map(r=>Math.round(r.top*100)/100)).size,l=label.getBoundingClientRect(),t=track.getBoundingClientRect(),group=e.parentElement.matches('.bq-switch-group')?e.parentElement:null,summary=group?.querySelector(':scope > details > summary'),s=summary?.getBoundingClientRect(),sr=document.createRange();if(summary)sr.selectNodeContents(summary);const summaryTextRight=summary?sr.getBoundingClientRect().right:null;return{state,expected,text:label.textContent,lines,width:r.width,height:r.height,summaryGap:s?r.left-s.right:null,summaryTextGap:summary?r.left-summaryTextRight:null,valid:label.textContent===expected&&lines===1&&l.right<=t.left+.01&&l.left>=r.left-.01&&t.right<=r.right+.01&&r.width>=44&&r.height>=44&&(!summary||summaryTextRight<=r.left+.01)};}),lang);}

export async function helpRecipePaint(page){return page.locator('.phelpq').evaluateAll(xs=>{
 const rgba=v=>{const a=v.match(/[\d.]+/g)?.map(Number)||[];return a.length>=3?[...a.slice(0,3),a.length>3?a[3]:1]:[0,0,0,0];},over=(f,b)=>{const a=f[3]+b[3]*(1-f[3]);return a?[...f.slice(0,3).map((v,i)=>(v*f[3]+b[i]*b[3]*(1-f[3]))/a),a]:[0,0,0,0];},paint=e=>{const chain=[];for(let p=e;p;p=p.parentElement)chain.unshift(p);return chain.reduce((b,e)=>over(rgba(getComputedStyle(e).backgroundColor),b),[255,255,255,1]);},same=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<.01);
 const probe=document.createElement('span');probe.style.backgroundColor='var(--bq-soft)';document.body.append(probe);const soft=rgba(getComputedStyle(probe).backgroundColor);probe.remove();
 return xs.filter(e=>e.open&&e.checkVisibility()).map(e=>{const card=e.closest('.pquest'),outer=paint(e),surface=paint(card),tiles=[...e.querySelectorAll('.phpart')].map(t=>({text:t.querySelector('.ph').textContent,paint:paint(t)})),body=e.querySelector(':scope > .phelpq-body');return{outer,surface,soft,tiles,valid:e.classList.contains('bq-inline-disclosure')&&body.classList.contains('bq-inline-body')&&same(outer,surface)&&!same(outer,soft)&&tiles.length>0&&tiles.every(t=>same(t.paint,soft))};});
 });}
