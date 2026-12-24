import {openHelpSection} from './bq-417-hilfe.mjs';
import {evaluationsListeNachBestaetigung} from './app-hilfen.mjs';
// Bounded L6 addendum: real product fixture; only the served CSS test copy changes.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import{execFileSync}from'node:child_process';
import {inflateSync} from 'node:zlib';
import {styledFixture,expand} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite} from './app-hilfen.mjs';
export const sha=s=>createHash('sha256').update(s).digest('hex');
export const root=new URL('../',import.meta.url).pathname;
export function withoutContainers(css){
 const containers=(css.match(/^@container\s*\(/gm)||[]).length, fallbacks=(css.match(/@supports not \(container-type: inline-size\)/g)||[]).length;
 assert.ok(containers>0);assert.equal((css.match(/^@container \(max-width/gm)||[]).length,fallbacks);
 const transformed=css.replace(/^@container\s*\([^)]*\)/gm,'@media (min-width: 999999px)').replace(/@supports not \(container-type: inline-size\)/g,'@supports (display: block)');
 assert.equal((transformed.match(/@media \(min-width: 999999px\)/g)||[]).length,containers);
 assert.equal((transformed.match(/@supports \(display: block\)/g)||[]).length,fallbacks);
 return {css:transformed,containers,fallbacks,originalSHA256:sha(css),transformedSHA256:sha(transformed)};
}
export async function addendumFixture(t,{noContainer=false,before=false,historical=false}={}){
 const base=before?'/workspace/work/bq-l6-corrected-00c006c/':root;
 const fromBaseline=file=>execFileSync('git',['show','7d494108:'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});let source=historical?fromBaseline('index.html'):await readFile(base+'index.html','utf8');const canonical=historical?fromBaseline('styleguide/bausteine.css'):await readFile(base+'styleguide/bausteine.css','utf8');
 const originalSourceSHA256=sha(source);
 source=source.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__l6Addendum={openLegacy(){const t=schoolEvaluationTarget();schoolEvaluationDraft={child:t.id,author:t.author,title:'Synthetic addendum evaluation',day:'2026-12-01',standard:'M-N3',rating:'C',evaluation:crypto.randomUUID(),revision:crypto.randomUUID(),preview:true,focus:false};renderSheets();},focus:()=>schoolEvaluationDraft?.focus};})();</script>`);
 const transform=noContainer?withoutContainers(canonical):null,css=transform?.css||canonical;
 if(noContainer)source=source.replace(/@supports not \(container-type: inline-size\)/g,'@supports (display: block)');
 const link='<link rel="stylesheet" href="styleguide/bausteine.css" data-bq-styleguide>';
 assert.equal(source.split(link).length,2);
 const f=await styledFixture(t,{source:source.replace(link,()=>'<style data-bq-styleguide>'+css+'</style>'),contextOptions:{viewport:{width:390,height:1100},hasTouch:true,isMobile:true}});
 return {...f,transform,sourceSHA256:originalSourceSHA256,cssSHA256:sha(canonical)};
}
export async function fields(page,selector){return page.locator(selector).evaluateAll(es=>{
 const rgba=v=>{const a=v.match(/[\d.]+/g)?.map(Number)||[];return [...a.slice(0,3),a.length>3?a[3]:1];},over=(f,b)=>{const a=f[3]+b[3]*(1-f[3]);return [...f.slice(0,3).map((v,i)=>(v*f[3]+b[i]*b[3]*(1-f[3]))/a),a];};
 const bg=e=>{const chain=[];for(let p=e;p;p=p.parentElement)chain.unshift(p);return chain.reduce((b,e)=>over(rgba(getComputedStyle(e).backgroundColor),b),[255,255,255,1]);};
 const lum=c=>c.slice(0,3).map(x=>(x/=255)<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0),ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 return es.filter(e=>e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})).map(e=>{const s=getComputedStyle(e),border=rgba(s.borderTopColor),outer=bg(e.parentElement),inner=bg(e),r=e.getBoundingClientRect();return {selector:e.id?'#'+e.id:e.parentElement.dataset.nativeCheck?'[data-native-check="'+e.parentElement.dataset.nativeCheck+'"] .bq-check__box':e.tagName.toLowerCase(),border:s.borderTopColor,borderWidth:s.borderTopWidth,borderStyle:s.borderTopStyle,adjacentOuter:outer,adjacentInner:inner,outerRatio:ratio(over(border,outer),outer),innerRatio:ratio(over(border,inner),inner),appearance:s.appearance,visible:r.width>0&&r.height>0,width:r.width,height:r.height};});
 });}
export const sceneSelectors={
 'first-steps':['#pFirstSteps .bq-step-row > div'],
 subject:['.pquest .phead > div:first-child','.qh-history > .qh-kicker','.qh-history > ol',
  '.pquest [data-part=school] > .bq-inline-body','.pquest [data-part=proof] > .bq-inline-body',
  '.passessment > .bq-mini-title','.passessment > .bq-detail-content','.pstatus-row > .bq-mini-title','.pstatus-row > .bq-detail-content','.pjourney-mini > span','#pSchool .dt th','#pSchool .dt td'],
 forms:['#pProfileForm .bq-form-grid > .bq-field','#pProfileForm .pf-names > .field','#pSchoolForm .bq-form-grid > .bq-field','#pSchoolForm .bq-form-grid > div'],
 locked:['.ppreview .bq-locked-copy'],
 'child-practice':['#home .bq-practice-copy'],
 'subject-preview':['#qPrompt','#parentPreviewNote']
};
export async function geometry(page,scene){return page.evaluate(({selectors,viewport})=>{
 const visible=e=>e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&e.getClientRects().length;
 const rect=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e),horizontalInsets=['borderLeftWidth','borderRightWidth','paddingLeft','paddingRight'].reduce((n,k)=>n+parseFloat(s[k]),0);const ancestors=[];for(let p=e.parentElement;p;p=p.parentElement)if(p.matches('details,dialog'))ancestors.push({selector:p.id?'#'+p.id:p.tagName.toLowerCase()+'.'+[...p.classList].join('.'),open:p.open,visible:p.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})});return {x:r.x,y:r.y,width:r.width,height:r.height,usableContentWidth:r.width-horizontalInsets,horizontalInsets,visibleAncestors:ancestors};};
 const columns=selectors.flatMap(selector=>[...document.querySelectorAll(selector)].filter(visible).map((e,index)=>({selector,index,...rect(e)})));
 const buttons=[...document.querySelectorAll('#aboutBody button,#aboutBody a.bq-button,#home .today,#play button')].filter(visible).map(e=>({selector:e.id?'#'+e.id:e.dataset.plevel?'[data-plevel="'+e.dataset.plevel+'"]':e.tagName.toLowerCase()+'.'+[...e.classList].join('.'),...rect(e)}));
 return {columns,buttons,overflow:document.documentElement.scrollWidth>viewport||innerWidth>viewport,scrollWidth:document.documentElement.scrollWidth,innerWidth,viewport};
 },{selectors:sceneSelectors[scene],viewport:page.viewportSize().width});}
export async function firstSteps(p){await elternSeite(p,'app');await p.locator('#pFirstSteps').waitFor();await openHelpSection(p,'pFirstSteps');}
export async function profileForms(p){await elternSeite(p,'settings');await expand(p,'.pprofile-edit');}
export function geometryFailures(g){return {columns:g.columns.filter(x=>x.width<120||x.usableContentWidth<120),buttons:g.buttons.filter(x=>x.height>x.width+.01),overflow:g.overflow};}
export async function seedEvaluation(p,{historical=false}={}){
 await elternSeite(p,'school');await p.locator('[data-eval-action="open"]').click();
 await p.locator('[name="title"]').fill('Synthetic addendum evaluation');await p.locator('[name="day"]').fill('2026-12-01');
 await p.locator('[name="doc-area"]').selectOption('maths');await p.locator('[data-doc-criterion]').fill('Synthetic rounding criterion');
 await p.locator('[data-doc-standard]').selectOption('M-N3');await p.locator('[data-doc-rating]').selectOption('C');
 await p.locator('#pSchoolEvaluation button[type="submit"]').click();await p.locator('[data-eval-effects]').waitFor();
 await p.locator('#pSchoolEvaluation button[type="submit"]').click();
 if(historical)await p.locator('[data-eval-action="open"]').waitFor();else await evaluationsListeNachBestaetigung(p);
}
export async function subject(p){await elternSeite(p,'home');await p.locator('.psubject').first().click();await expand(p,'#parent-quest-round');for(const d of await p.locator('#parent-quest-round details').all())if(!await d.evaluate(e=>e.open))await d.locator(':scope > summary').click();}
// Read original Chromium PNG pixels; no screenshots are recolored or rewritten.
export function pngPixels(png){
 let width,height,channels;const parts=[];
 for(let offset=8;offset<png.length;){const n=png.readUInt32BE(offset),type=png.toString('ascii',offset+4,offset+8),data=png.subarray(offset+8,offset+8+n);if(type==='IHDR'){width=data.readUInt32BE(0);height=data.readUInt32BE(4);assert.equal(data[8],8);channels={2:3,6:4}[data[9]];assert.ok(channels);assert.equal(data[12],0);}if(type==='IDAT')parts.push(data);offset+=n+12;}
 const raw=inflateSync(Buffer.concat(parts)),stride=width*channels,pixels=Buffer.alloc(height*stride);let offset=0;
 const paeth=(a,b,c)=>{const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);return pa<=pb&&pa<=pc?a:pb<=pc?b:c;};
 for(let y=0;y<height;y++){const filter=raw[offset++];for(let x=0;x<stride;x++){const i=y*stride+x,a=x>=channels?pixels[i-channels]:0,b=y?pixels[i-stride]:0,c=y&&x>=channels?pixels[i-stride-channels]:0;pixels[i]=(raw[offset++]+[0,a,b,Math.floor((a+b)/2),paeth(a,b,c)][filter])&255;}}
 return {width,height,rgb:(x,y)=>[...pixels.subarray((y*width+x)*channels,(y*width+x)*channels+3)]};
}
export function contrast(a,b){const lum=c=>c.slice(0,3).map(x=>(x/=255)<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);return (Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);}
export async function nativePaint(p,selector){
 const control=p.locator(selector),css=(await fields(p,selector))[0];assert.ok(css?.visible);assert.equal(await control.isChecked(),false);
 const png=await control.screenshot(),pixels=pngPixels(png),x=Math.floor(pixels.width/2),inner=pixels.rgb(x,Math.floor(pixels.height/2)),outer=css.adjacentOuter.slice(0,3);
 const samples=Array.from({length:Math.min(6,pixels.height)},(_,y)=>({x,y,rgb:pixels.rgb(x,y)}));
 const border=samples.reduce((a,b)=>b.rgb.reduce((n,v,i)=>n+(v-outer[i])**2,0)>a.rgb.reduce((n,v,i)=>n+(v-outer[i])**2,0)?b:a);
 return {png,measurement:{selector,appearance:css.appearance,computedBorderStyle:css.borderStyle,computedBorderWidth:css.borderWidth,width:pixels.width,height:pixels.height,outer,inner,border,samples,outerRatio:contrast(border.rgb,outer),innerRatio:contrast(border.rgb,inner),pngSHA256:sha(png)}};
}
export async function queryState(p){return p.evaluate(()=>{
 const canonical=[...document.querySelector('style[data-bq-styleguide]').sheet.cssRules],app=[...document.querySelectorAll('head > style:not([data-bq-styleguide])')].flatMap(e=>[...e.sheet.cssRules]);
 return {disabledContainers:canonical.filter(r=>r instanceof CSSMediaRule&&r.conditionText.includes('999999px')).map(r=>({condition:r.conditionText,matches:matchMedia(r.conditionText).matches})),canonicalFallbacks:canonical.filter(r=>r instanceof CSSSupportsRule&&r.conditionText==='(display: block)').map(r=>({condition:r.conditionText,matches:CSS.supports(r.conditionText)})),appFallbacks:app.filter(r=>r instanceof CSSSupportsRule&&r.conditionText==='(display: block)'&&[...r.cssRules].some(x=>x.selectorText==='.bq .info-btn'&&x.style.lineHeight==='1')).map(r=>({condition:r.conditionText,matches:CSS.supports(r.conditionText)}))};
 });}
