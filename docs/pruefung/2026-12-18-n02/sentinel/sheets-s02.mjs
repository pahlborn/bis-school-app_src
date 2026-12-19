import assert from 'node:assert/strict';
import {run,a,b,p,clock,sha,qbank} from './qa.mjs';
const date='2026-12-16',sheet=(id,no,item)=>({id,no,day:date,writing:'en',items:[{q:item,res:null},{q:item,res:null}]});
const one=qbank.find(x=>x.id==='08.1').q,two=qbank.find(x=>x.id==='33.2').q;
const prompt=q=>q.prompt.replaceAll(/<\/?b>/g,'');
const describe=s=>s.map(x=>[x.no,x.items[0].q.world,x.items[0].res,sha(x.id).slice(0,10)]);
const init=()=>({sheets:[],attempts:[],due:[],ev:{},unlocked:['round','elapsed'],name:'Alpha',focusMode:'manual',focusManual:['numbers']});
const legacy=n=>'2026-12-16-'+(clock+n).toString(36);
await run(['zero','one','old','dupe','stale'],async({ctx,name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step,bauart})=>{
 const created=name==='zero'||name==='one',dupe=name==='dupe',stale=name==='stale';
 const ids=[0,1,2,3].map(legacy);if(dupe){ids[1]=ids[0];ids[3]=ids[2];}
 step('setup');
 const seed=ids.map((k,i)=>sheet(k,i+1,i%2?two:one));
 await login(b);await put(b,{name:'Beta',sheets:[sheet(ids[1],2,one)]});await el('#logoutBtn').click();
 await login(a);
 await put(a,{...init(),...(!created?{sheets:seed,sheetNo:4}:{})});
 const secondary=sha(await read(b));
 const rec=async()=>{const {sheets,attempts,due,ev}=await read();return {sheets:sheets||[],attempts:attempts||[],due:due||[],ev};};
 if(created){
   step('create');await ctx.setOffline(true);
   const times=[];
   for(let i=0;i<4;i++){
    await put(a,{focusManual:[i%2?'round':'numbers']});
    await page.clock.setFixedTime(new Date(clock+(name==='one'?i:0)));
    times.push(await page.evaluate(i=>{let s=477+i;Math.random=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);return Date.now()},i));
    await el('#sheetBtn').click();await el('#sheetDlg[open]').waitFor();await el('#sheetClose').click();
   }
   await ctx.setOffline(false);
   const list=(await rec()).sheets;
   record('create',list.length===4&&new Set(list.map(s=>s.id)).size===4&&list.every((x,i)=>x.items.every(it=>it.q.world===(i%2?'round':'numbers'))),{times,list:describe(list),tasks:list.map(x=>sha(x.items.map(it=>it.q)))});
 }else{
    await page.reload();await el('#home:not([hidden])').waitFor();
 }
 step('select');
 const initial=await rec(),list=initial.sheets;
 const row=el('#mySheets [data-mysheet]').filter({hasText:/Sheet 2 ·/});
 const visible=await el('#mySheets').isVisible(),offered=await row.count()===1&&await row.isVisible()&&await row.isEnabled();
 const buttons=visible?await el('#mySheets').innerText():'';
 const images={};
 if(visible&&['zero','one','dupe'].includes(name))images.list=await shot('list',el('#mySheets'));
 if(offered)await row.click();
 const opened=await el('#play').isVisible();
 const active=opened?await el('#worldChip').innerText():null;
 const actual=opened?await el('#qPrompt').innerText():null;
 const expected=list.find(x=>x.no===2)?.items[0].q;
 if(opened&&['zero','one','dupe'].includes(name))images.task=await shot('task',el('#play'));
 record('open',dupe?!opened:opened&&!!expected&&active.startsWith('Sheet 2 ·')&&actual===prompt(expected),{buttons,offered,active,actual,expected:expected?prompt(expected):null,images});
 step('grade');
 if(stale){
   const injected=structuredClone(initial.sheets);injected[0].id=injected[1].id;
   await put(a,{sheets:injected});
 }
 const before=await rec();
 if(opened){
   await el('#helpBtn').click();await el('#answerBtn').click();
 }
 const after=await rec();
 const entry=after.sheets.find(x=>x.no===2);
 const expectedQ=before.sheets.find(x=>x.no===2)?.items[0].q;
 const prior=before.sheets.filter(x=>x.no!==2);
 const remain=after.sheets.filter(x=>x.no!==2);
 const writeOK=opened&&!!entry&&entry.items[0].res==='no'&&entry.items.slice(1).every(x=>!x.res)&&sha(prior)===sha(remain)
  &&after.attempts.length===1&&after.attempts[0].sheet===entry.id+':0'&&after.attempts[0].skill===expectedQ.world&&after.attempts[0].ok===false
  &&after.due.length===1&&after.due[0].q.world===expectedQ.world&&after.due[0].q.prompt===expectedQ.prompt&&after.due[0].id===entry.items[0].rec.due
  &&after.due[0].at==='2026-12-17'&&Object.keys(after.ev).join()===expectedQ.world;
 record('grade+due',dupe||stale?sha(before)===sha(after):writeOK,{before:describe(before.sheets),after:describe(after.sheets),attempts:after.attempts.map(x=>[x.skill,x.ok,x.help,sha(x.sheet).slice(0,10)]),reviews:after.due.map(x=>[x.q.world,x.q.prompt,x.at]),ev:Object.keys(after.ev||{}),same:sha(before)===sha(after)});
 if(opened&&await el('#quitBtn').isVisible())await el('#quitBtn').click();
 await el('#home:not([hidden])').waitFor();
 step('parent');
 await login(p);await select(a);await parentSheets();
 const issued=async()=>el('#pPracticeSheets .psheet summary strong').allInnerTexts();
 const current=await issued();
 await select(b);await parentSheets();const other=await issued();
 await select(a);await parentSheets();const restored=await issued();
 record('switch',other.length===1&&/ 2 ·/.test(other[0])&&sha(current)===sha(restored)&&sha(await read(b))===secondary,{current,other,restored});
 step('discard');
 await locale('en');
 const target=el('#pPracticeSheets .psheet').filter({has:el('summary strong').filter({hasText:/Sheet 4 ·/})});
 const drop=target.locator('[data-discard]');
 const action=await drop.count()===1&&await drop.isVisible()&&await drop.isEnabled();
 let dialogs=0;
 const previous=await rec();
 if(action){
   await drop.click();
   const dialog=el('#discardSheetDlg[open]');await dialog.waitFor();
   dialogs=await dialog.count();await dialog.locator('[data-confirm-discard]').click();
   await dialog.waitFor({state:'hidden'});
   await page.waitForFunction(()=>document.activeElement===document.querySelector('#pPracticeSheets h2'));
   if(!dupe)await drop.waitFor({state:'detached'});
 }
 const next=await rec();
 const correct={...previous,sheets:previous.sheets.filter(x=>x.no!==4)};
 const permitted=!dupe&&previous.sheets.some(x=>x.no===4);
 record('discard',dupe?sha(previous)===sha(next):permitted&&action&&sha(correct)===sha(next),{action,dialogs,previous:describe(previous.sheets),remaining:describe(next.sheets),siblingUnchanged:sha(await read(b))===secondary});
});
