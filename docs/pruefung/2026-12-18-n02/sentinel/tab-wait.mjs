import {run,a,p,sha,qbank,clock} from './qa.mjs';
import assert from 'node:assert/strict';
const day='2026-12-16',q=qbank.find(x=>x.id==='08.1').q;
const sheet={no:1,day,id:day+'-'+clock.toString(36),writing:'en',items:[{q,res:null}]};
await run(['confirm-tab'],async({ctx,name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step,bauart})=>{
 await login(a);
 await put(a,{sheets:[sheet]});
 step('other-page');
 const other=await ctx.newPage();other.setDefaultTimeout(7500);await other.clock.setFixedTime(new Date(clock+1000));await other.goto(new URL('/',page.url()).href);
 await other.locator('#mySheets [data-mysheet]').click();
 await other.locator('#helpBtn').click();
 await page.bringToFront();await login(p);await select(a);await parentSheets();
 const action=el('#pPracticeSheets .psheet [data-discard]');
 await action.waitFor();step('dialog');
 const key='bq2_'+id(a)+'__';
 const loaded=()=>other.evaluate(k=>{const parsed=x=>JSON.parse(localStorage.getItem(k+x)||'null');return [parsed('sheets')?.map(s=>s.items[0].res),parsed('attempts')?.map(a=>a.sheet)]},key);
 let saved;
 const dlg=page.waitForEvent('dialog');
 const clicked=action.click();
 const real=await dlg;
 try{
   await other.locator('#answerBtn').click({timeout:4000});
   saved=await loaded();
   assert.deepEqual(saved,[['no'],[sheet.id+':0']]);
 }finally{await real.accept();await clicked;}
 await page.waitForTimeout(900);await page.reload();
 const x=await read();
 const after=[x.sheets?.map(s=>s.items[0].res),x.attempts?.map(a=>a.sheet)];
 record('completed-before-accept',sha(saved)===sha(after),{saved,after,events:x.events?.map(e=>e.type)||[]});
 await other.close();
});
