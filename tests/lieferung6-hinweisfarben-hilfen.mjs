// Actual app assembly and existing synthetic account fixture. No external service.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {styledFixture,expand} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite} from './app-hilfen.mjs';
export const root=new URL('../',import.meta.url).pathname;
export const beforeRoot='/workspace/work/bq396-final-9d60ca3/';
export async function noticeFixture(t,{before=false}={}){
 const base=before?beforeRoot:root;
 let source=await readFile(base+'index.html','utf8');const css=await readFile(base+'styleguide/bausteine.css','utf8');
 source=source.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__l6NoticeFixture={loading(state){parentLoadNotice=state?{state}:null;renderSheets();}};})();</script>`);
 source=source.replace('<link rel="stylesheet" href="styleguide/bausteine.css" data-bq-styleguide>',()=>'<style data-bq-styleguide>'+css+'</style>');
 return styledFixture(t,{source,contextOptions:{viewport:{width:390,height:1100},hasTouch:true,isMobile:true}});
}
export async function reportTopic(f,key='times'){
 await f.K.page.evaluate(()=>window.__step2.openSubject('maths'));
 await f.K.page.locator('[data-school-topic="'+key+'"]').click();
 await f.K.page.locator('dialog[open] button').click();
 await f.K.page.evaluate(()=>window.__step2.kontoAbgleich());
 await f.page.evaluate(()=>window.__step2.kontoAbgleich());
 await elternSeite(f.page,'home');await f.page.locator('[data-child-request-notice]').waitFor();
}
export async function infoSubject(p){await elternSeite(p,'home');await p.locator('.psubject').first().click();await expand(p,'#parent-quest-round');}
export async function noticePaint(p){return p.evaluate(()=>{
 const visible=e=>e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})&&e.getClientRects().length;
 const selectors='.bq-notice,.bq-badge,.bq-explain-box,.bq-inset--panel';
 return [...document.querySelectorAll(selectors)].filter(visible).map(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {selector:e.id?'#'+e.id:e.tagName.toLowerCase()+'.'+[...e.classList].join('.'),classes:[...e.classList],text:e.textContent.trim(),color:s.color,background:s.backgroundColor,rect:{x:r.x,y:r.y,width:r.width,height:r.height},descendants:[...e.querySelectorAll('*')].filter(visible).map(n=>({tag:n.tagName,classes:[...n.classList],text:n.textContent.trim(),color:getComputedStyle(n).color,background:getComputedStyle(n).backgroundColor}))};});
 });}
export function assertInfoPaint(rows,theme){
 const info=rows.filter(x=>!x.classes.some(c=>/^bq-(notice|badge)--/.test(c)&&c!=='bq-badge--focus-neutral')&&!x.classes.includes('bq-inset--panel')&&!x.classes.includes('bq-explain-box'));
 assert.ok(info.length,'actual info consumers');for(const r of info){assert.equal(r.color,theme==='light'?'rgb(74, 63, 42)':'rgb(213, 224, 255)',r.selector);assert.equal(r.background,theme==='light'?'rgb(239, 229, 207)':'rgb(42, 57, 90)',r.selector);}
 return info;
}
export async function practiceForBackup(f){
 const {frageBeantworten}=await import('./app-hilfen.mjs');const k=f.K.page;
 // Same actual question generator for both captures; keep crypto randomness untouched.
 await k.evaluate(()=>{window.__l6OriginalRandom=Math.random;let seed=16608;Math.random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};window.__step2.startRound('round');});
 const total=await k.evaluate(()=>window.__step2.roundState().round.length);assert.ok(total>0&&total<=30);
 for(let i=0;i<total;i++){const st=await k.evaluate(()=>window.__step2.roundState());await frageBeantworten(k,st.round[st.idx]);await k.locator('#nextBtn').click();}
 await k.locator('#homeBtn').click();await k.evaluate(()=>{Math.random=window.__l6OriginalRandom;delete window.__l6OriginalRandom;return window.__step2.kontoAbgleich();});await f.page.evaluate(()=>window.__step2.kontoAbgleich());
 await elternSeite(f.page,'home');assert.ok(await f.page.evaluate(()=>window.__p3.canBackup()&&window.__step2.read('attempts',[]).some(a=>a.day)),'actual practice and backup permission');
}
