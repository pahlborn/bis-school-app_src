import {run,a,p,sha,qbank} from './qa.mjs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const q1=qbank.find(x=>x.id==='08.1').q,q2=qbank.find(x=>x.id==='04.1').q;
const sheet=(no,prefix,suffix,task)=>({no,id:'s-'+prefix+suffix.repeat(24),day:'2026-12-16',writing:'en',items:[{q:task,res:null}]});
const one=sheet(1,'abcdecaf','0',q1),two=sheet(1,'aecdf210','9',q2),other=sheet(3,'1100ccaa','d',q1);
await run(['label','distinct','collision'],async({ctx,name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step,bauart})=>{
 step('setup');await login(a);
 let code='AECDF210',conflict=name==='collision';
 if(name==='label'){
   await put(a,{focusMode:'manual',focusManual:['numbers']});
   await page.evaluate(()=>{let s=477;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)});
   await el('#sheetBtn').click();await el('#sheetDlg[open]').waitFor();
   const sheet=(await read()).sheets[0];code=sheet.id.slice(2,10).toUpperCase();
   assert.match(code,/^[0-9A-F]{8}$/);
   const html=await el('#printArea .sheet .meta').allTextContents();
   record('print',html.length===2&&html.every(x=>x.includes(code)),{code,html});
   assert.equal(await page.evaluate(()=>!!(navigator.share&&navigator.canShare)),false);
   const [file]=await Promise.all([page.waitForEvent('download'),el('#sheetPdf').click()]);
   const text=execFileSync('pdftotext',['-layout',await file.path(),'-'],{encoding:'utf8'});
   const filename=file.suggestedFilename(),lines=text.split('\n').filter(l=>l.includes(code));
   record('download',filename.includes(code)&&lines.length===2,{code,filename,lines,hash:sha(text)});
   await el('#sheetClose').click();
 }else{
   await put(a,{sheets:[one,conflict?sheet(1,'abcdecaf','9',q2):two,other]});
   await page.reload();await el('#home:not([hidden])').waitFor();
 }
 const rows=el('#mySheets [data-mysheet]'),labels=await rows.allInnerTexts();
 const expected=name==='distinct'?3:1;
 const list=await shot('child',el('#mySheets'));
 record('child',labels.length===expected&&labels.filter(x=>x.includes(conflict?'1100CCAA':code)).length===1,{labels,list});
 if(!conflict){
   await rows.filter({hasText:code}).click();
   const chip=await el('#worldChip').innerText(),prompt=await el('#qPrompt').innerText();
   record('chip',chip.includes(code)&&(name!=='distinct'||prompt==='What is the value of the 3 in 9,397?'),{chip,prompt});
   await el('#quitBtn').click();
 }
 step('parent');await login(p);await select(a);await parentSheets();
 for(const lang of ['en','de']){
   await locale(lang);const root=el('#pPracticeSheets'),visible=await root.locator('.psheet summary strong').allInnerTexts();
   const notice=await root.locator('[data-sheet-conflict]').allInnerTexts(),controls=await root.locator('[data-discard]').count();
   const image=conflict?await shot(lang,root):null;
   record('parent-'+lang,visible.length===expected&&visible.some(x=>x.includes(conflict?'1100CCAA':code))&&notice.length===(conflict?1:0)&&controls===expected,{visible,notice,controls,image});
 }
});
