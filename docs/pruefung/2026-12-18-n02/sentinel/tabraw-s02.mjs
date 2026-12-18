import {run,a,p,sha,qbank,clock} from './qa.mjs';
import assert from 'node:assert/strict';
const day='2026-12-16',q=qbank.find(x=>x.id==='08.1').q;
const sheet={no:1,day,id:day+'-'+clock.toString(36),writing:'en',items:[{q,res:null}]};
await run(['old-cancel','old-accept','new-accept','new-before'],async({ctx,name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step,bauart})=>{
 const created=name.startsWith('new'),cancel=name.endsWith('cancel'),early=name.endsWith('before');
 await login(a);
 if(created){
   await put(a,{focusMode:'manual',focusManual:['numbers']});
   await page.evaluate(()=>{let s=477;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)});
   await el('#sheetBtn').click();await el('#sheetClose').click();
 }else await put(a,{sheets:[sheet]});
 step('other-page');
 const other=await ctx.newPage(),observer=await ctx.newPage();
 const root=new URL('/',page.url()).href;
 other.setDefaultTimeout(7500);await other.clock.setFixedTime(new Date(clock+1000));await other.goto(root);await observer.goto(root+'leer');
 await other.locator('#mySheets [data-mysheet]').click();
 await other.locator('#helpBtn').click();
 await page.bringToFront();await login(p);await select(a);await parentSheets();
 const action=el('#pPracticeSheets .psheet [data-discard]');
 await action.waitFor();step('dialog');
 const key='bq2_'+id(a)+'__';
 const loaded=target=>target.evaluate(k=>{
   const parse=x=>JSON.parse(Storage.prototype.getItem.call(window.localStorage,k+x)||'null');
   const visible=x=>JSON.parse(localStorage.getItem(k+x)||'null');
   const sheets=arr=>arr?.map(s=>[s.id,s.items[0].res])??null;
   const attempts=arr=>arr?.map(t=>[t.sheet||null,t.skill])??null;
   const events=arr=>arr?.map(e=>[e.id,e.type,e.payload?.sheet||null,e.payload?.res||null,e.payload?.index??null])??null;
   return {kid:k,fields:Object.keys(localStorage).filter(x=>x.startsWith(k)&&['sheets','events','attempts','pendingEvents','due','ev'].includes(x.slice(k.length))).sort(),raw:{sheets:sheets(parse('sheets')),attempts:attempts(parse('attempts')),events:events(parse('events')),pending:events(parse('pendingEvents'))},projected:{sheets:sheets(visible('sheets')),attempts:attempts(visible('attempts'))}};
 },key);
 const trio=async()=>({parent:await loaded(page),child:await loaded(other),observer:await loaded(observer)});
 const evidence={initial:await trio()};
 assert.equal(sha(evidence.initial.parent.raw),sha(evidence.initial.child.raw));
 assert.equal(sha(evidence.initial.parent.raw),sha(evidence.initial.observer.raw));
 const save=async()=>{
   await other.locator('#answerBtn').click({timeout:5000});
   await other.locator('#feedback .worked').waitFor();
   await observer.waitForFunction(({key,bauart})=>{
      const raw=f=>JSON.parse(Storage.prototype.getItem.call(localStorage,key+f)||'null');
      return bauart==='test'?raw('events')?.some(e=>e.type==='sheet_result'&&e.payload.res==='no'):raw('sheets')?.[0]?.items[0]?.res==='no'&&raw('attempts')?.length===1;
   },{key,bauart},{timeout:7500});
   const child=await loaded(other),reader=await loaded(observer);
   evidence.while={child,reader};
   assert.equal(sha(child.raw),sha(reader.raw));
   assert.equal(child.projected.sheets[0][1],'no');assert.equal(child.projected.attempts.length,1);
   if(bauart==='test'){
     assert.equal(reader.raw.attempts,null);
     assert.equal(reader.raw.events.filter(row=>row[1]==='sheet_result').length,1);
   }else assert.equal(reader.raw.sheets[0][1],'no');
 };
 if(early)await save();
 await action.click();
 const real=el('#discardSheetDlg[open]');
 const opened=await real.isVisible();
 if(opened){
   if(!early)await save();
   evidence.visibleDialog=(await real.innerText()).slice(0,240);
   await real.locator(cancel?'[data-cancel-discard]':'[data-confirm-discard]').click();
   await real.waitFor({state:'hidden'});
 }else assert.ok(early);
 if(opened&&!cancel)await page.waitForFunction(()=>document.activeElement===document.querySelector('#pPracticeSheets h2'));
 if(opened&&cancel)await page.waitForFunction(()=>document.activeElement?.hasAttribute('data-discard'));
 evidence.after=await trio();
 evidence.parentText=(await el('#pPracticeSheets').innerText()).slice(0,600);
 await page.reload();await el('#pMenu').waitFor();
 const x=await read();
 const after=[x.sheets?.map(s=>s.items[0].res),x.attempts?.map(a=>a.sheet)];
 record('confirm-real',sha(evidence.while.reader.raw)===sha(evidence.after.observer.raw)&&after[0]?.[0]==='no'&&after[1]?.length===1,{dialog:opened,reloaded:after,...evidence});
 await other.close();await observer.close();
});
