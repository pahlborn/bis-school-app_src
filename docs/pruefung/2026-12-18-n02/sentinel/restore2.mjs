import {run,a,p,sha,qbank,clock,load} from './qa.mjs';
import assert from 'node:assert/strict';
const {newEvent,checkEvent}=await load('src/module/ereignisse.mjs');
const {evProtokoll}=await load('src/module/lesen.mjs');
const {derive}=await load('src/module/ableitung.mjs');
const day='2026-12-16',q=qbank.find(x=>x.id==='08.1').q,replacement=qbank.find(x=>x.id==='04.1').q;
const sheet={no:1,day,id:day+'-'+clock.toString(36),writing:'en',items:[{q,res:null}]};
await run(['restore'],async({ctx,name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step,bauart})=>{
 await login(a);
 const event=(type,payload,i)=>{
   const parent=['restore_state','sheet_discarded'].includes(type);
   const item=newEvent({type,payload,author:id(parent?p:a),device:parent?'d_guardian':'d_student',at:new Date(clock-10000+i).toISOString()});
   assert.deepEqual(checkEvent(item),[]);
   return item;
 };
 for(const different of [false,true])for(const intent of ['grade','discard']){
   step([intent,different]);
   const stored=structuredClone(sheet);if(different)stored.items[0].q=replacement;
   const source=[event('sheet_created',{no:1,day,sheet:sheet.id,items:sheet.items,writing:'en'},1),
     event('restore_state',{field:'learning',state:{sheets:[stored],sheetNo:1}},2)];
   const later=intent==='grade'?event('sheet_result',{day,sheet:sheet.id,qid:'opaqueV1',index:0,res:'ok'},3):event('sheet_discarded',{sheet:sheet.id},3);
   const history=[...source,later];
   const signature=sha(history);
   const reader=evProtokoll({laden:()=>source,speichern:()=>{},now:()=>clock});
   assert.equal(reader.stand().sheets.length,1);reader.schreiben(history);
   const small=d=>[(d.sheets||[]).map(s=>[s.items[0].q.prompt,s.items[0].res]),d.attempts?.length||0];
   const incremental=small(reader.stand()),full=small(derive(history,{now:clock}));
   assert.equal(signature,sha(history));
   await put(a,{events:history});await page.reload();await el('#home:not([hidden])').waitFor();
   const browser=small(await read()),buttons=await el('#mySheets [data-mysheet]').count();
   const target=different?[[[replacement.prompt,null]],0]:intent==='grade'?[[[q.prompt,'ok']],1]:[[],0];
   record(intent+(different?'-changed':'-identical'),[incremental,full,browser].every(x=>sha(x)===sha(target))&&buttons===0,{incremental,full,browser,buttons,target});
 }
});
