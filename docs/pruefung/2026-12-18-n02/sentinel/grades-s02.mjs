import assert from 'node:assert/strict';
import {run,a,b,p,clock,sha,qbank} from './qa.mjs';
const date='2026-12-16';
const q1=qbank.find(x=>x.id==='08.1').q,q2=qbank.find(x=>x.id==='04.1').q;
const sheet=(no,index,task)=>({no,id:date+'-'+(clock+index).toString(36),day:date,writing:'en',items:[task,q1,q2,q1,q2].map(q=>({q,res:null}))});
const first=sheet(1,1,q2),second=sheet(2,2,q1),other=sheet(3,2,q2);
const states=r=>r.sheets.map(s=>[s.no,s.items.map(it=>it.res)]);
await run(['grades','replaced','late-delete','same-child-id'],async({ctx,name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step,bauart})=>{
 step('setup');
 await login(b);await put(b,{name:'Beta',sheets:[other]});await el('#logoutBtn').click();
 await login(a);await put(a,{name:'Alpha',sheets:[first,second]});
 await page.reload();await el('#home:not([hidden])').waitFor();
 const sibling=sha(await read(b));
 const row=el('#mySheets [data-mysheet]').filter({hasText:/Sheet 2 ·/});
 const state=()=>read(a,['sheets','attempts','due','ev']);
 if(name==='grades'||name==='replaced'){
  step('select');
  await row.click();
  const letter=i=>el('#qAnswers .opt[data-i="'+i+'"]');
  assert.match(await el('#worldChip').innerText(),/Sheet 2/);assert.match(await letter(1).innerText(),/90/);
  if(name==='replaced'){
    await put(a,{sheets:[first,other]});
    const before=await state();
    await el('#helpBtn').click();await el('#answerBtn').click();
    const after=await state();
    record('replace-between-open-and-grade',sha(before)===sha(after),{active:await el('#worldChip').innerText(),before:states(before),after:states(after),due:(after.due||[]).map(d=>d.q.prompt)});
  }else{
    step('grade');
    for(let i=0;i<4;i++){
      if(i)await el('#nextBtn').click();
      if(i===1||i===3)await el('#helpBtn').click();
      if(i===2)await letter(0).click();
      if(i===3)await el('#answerBtn').click();else await letter(1).click();
    }
    const after=await state(),rows=after.attempts.map(t=>[t.sheet,t.ok,t.help]);
    const expected=[['ok',true,false],['help',true,true],['help',true,true],['no',false,false]];
    record('four-results',sha(after.sheets[0])===sha(first)&&after.attempts.length===4&&expected.every(([res,ok,help],i)=>after.sheets[1].items[i].res===res&&sha(rows[i])===sha([second.id+':'+i,ok,help]))&&after.due.length===1&&after.due[0].q.prompt===q1.prompt,{outcome:states(after),rows:rows.map(r=>r.slice(1)),due:after.due.map(d=>d.q.prompt)});
    await el('#quitBtn').click();await row.click();
    record('resume',/NUMBER 5/.test(await el('#qLabel').innerText())&&/300/.test(await letter(1).innerText()),{label:await el('#qLabel').innerText(),question:await el('#qPrompt').innerText()});
  }
 }else{
  step('parent');
  await login(p);await select(a);await parentSheets();await locale('de');
  const target=el('#pPracticeSheets .psheet').filter({has:el('summary strong').filter({hasText:/Blatt 2 ·/})});
  const drop=target.locator('[data-discard]');
  await drop.waitFor();
  if(name==='late-delete')await put(a,{sheets:[first,other]});
  const before=await state();
  let dialogs=0;
  await drop.click();
  const dialog=el('#discardSheetDlg[open]');
  if(await dialog.isVisible()){
    dialogs=await dialog.count();await dialog.locator('[data-confirm-discard]').click();await dialog.waitFor({state:'hidden'});await page.waitForFunction(()=>document.activeElement===document.querySelector('#pPracticeSheets h2'));
  }

  if(name==='same-child-id')await drop.waitFor({state:'detached'});
  const after=await state();
  record('discard-visible-2',name==='late-delete'?sha(before)===sha(after):sha([first])===sha(after.sheets),{before:states(before),after:states(after),dialogs});
 }
 record('sibling',sha(await read(b))===sibling,{sameId:true});
});
