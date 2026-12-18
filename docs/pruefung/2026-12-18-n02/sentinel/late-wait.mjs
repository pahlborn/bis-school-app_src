import {run,a,p,sha,qbank,clock} from './qa.mjs';
import assert from 'node:assert/strict';
const day='2026-12-16',q1=qbank.find(x=>x.id==='08.1').q,q2=qbank.find(x=>x.id==='04.1').q;
const legacy=(n,k,task)=>({no:n,day,id:day+'-'+(clock+k).toString(36),writing:'en',items:[{q:task,res:null}]});
const one=legacy(1,1,q1),two=legacy(2,2,q2),other=legacy(3,3,q1);
const copy=legacy(2,2,q1),dupe=legacy(3,2,q1),twin=legacy(1,2,q2);
const simple=lst=>lst.map(s=>[s.no,s.items[0].q.prompt,s.items[0].res]);
const labels=['labels','phone','confirm-added','confirm-duplicate','confirm-replaced','confirm-marked','cancel'];
const tests=process.argv.at(-1)==='test'?[...labels,'qid-valid','qid-stale','qid-opaque']:labels;
await run(tests,async({ctx,name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step,bauart})=>{
 await login(a);
 const key='bq2_'+id(a)+'__sheets';
 const rows=el('#mySheets [data-mysheet]');
 if(name==='phone'){
  step('small viewport');
  await page.setViewportSize({width:320,height:820});
  await put(a,{focusMode:'manual',focusManual:['numbers']});
  await el('#sheetBtn').click();await el('#sheetClose').click();await rows.click();
  const bar=el('#play .topbar').filter({has:el('#worldChip')}).first();
  const code=(await read()).sheets[0].id.slice(2,10).toUpperCase();
  const measured=await bar.evaluate(e=>{
    const chip=e.querySelector('#worldChip'),children=Array.from(e.children).filter(x=>x!==chip&&x.getBoundingClientRect().width);
    const r=chip.getBoundingClientRect();
    const collision=children.some(x=>{const b=x.getBoundingClientRect();return b.left<r.right&&r.left<b.right&&b.top<r.bottom&&r.top<b.bottom});
    return {chip:chip.innerText,box:[r.left,r.right,r.top,r.bottom],collision,scroll:Math.max(chip.scrollWidth-chip.clientWidth,document.documentElement.scrollWidth-innerWidth)};
  });
  const image=await shot('bar',bar);
  const [l,r]=measured.box;
  record('320px',measured.chip.includes(code)&&l>=0&&r<=320&&!measured.collision&&measured.scroll<=1,{code,...measured,image});
  return;
 }
 if(name.startsWith('qid-')){
  step('mark original');
  await put(a,{sheets:[one]});await page.reload();await rows.click();await el('#helpBtn').click();await el('#answerBtn').click();await el('#quitBtn').click();
  const {events,sheets}=await read();
  assert.equal(sheets[0].items[0].res,'no');
  const mark=events.find(e=>e.type==='sheet_result');
  const original=mark.payload.qid;
  assert.ok(original.includes(q1.prompt));
  if(name==='qid-stale')mark.payload.qid=[q2.prompt,q2.visual,q2.options.slice().sort().join('/'),'',q2.options[q2.answer]].join('|');
  if(name==='qid-opaque')mark.payload.qid='legacyTaskV1';
  await put(a,{events});await page.reload();await el('#home:not([hidden])').waitFor();
  const current=await read();
  const flagged=current.sheets[0].items[0].res,attempts=current.attempts?.filter(x=>x.sheet).length||0;
  const evidence=current.ev?.numbers?.length||0;
  record('event',name==='qid-stale'?flagged==null&&attempts===0&&evidence===0:flagged==='no'&&attempts===1&&evidence===1,
    {original,incoming:mark.payload.qid,flagged,attempts,evidence,reviews:current.due?.length||0});
  return;
 }
 step('prepare');
 const initial=name==='labels'?[one,twin,other]:[one,two];
 await put(a,{sheets:initial});await page.reload();await el('#home:not([hidden])').waitFor();
 const child=await rows.allInnerTexts();
 await login(p);await select(a);await parentSheets();
 const root=el('#pPracticeSheets');
 if(name==='labels'){
   for(const lang of ['en','de']){
    await locale(lang);
    const notice=await root.locator('[data-sheet-conflict]').allInnerTexts();
    const visible=await root.locator('.psheet summary strong').allInnerTexts(),controls=await root.locator('[data-discard]').count();
    const image=await shot(lang,root);
    record(lang,child.length===1&&child[0].includes('Sheet 3')&&visible.length===1&&controls===1&&notice.length===1&&/hidden|ausgeblendet/.test(notice[0]),{child,visible,controls,notice,image});
   }
   return;
 }
 step('confirm');
 await locale('en');
 const button=root.locator('.psheet').filter({has:el('summary strong').filter({hasText:/Sheet 2 ·/})}).locator('[data-discard]');
 const marked=structuredClone(two);marked.items[0].res='ok';
 const update={'confirm-added':[one,two,other],'confirm-duplicate':[one,two,dupe],'confirm-replaced':[one,copy],'confirm-marked':[one,marked],'cancel':[one,two]}[name];
 // A real native confirmation. Commit the replacement base within the wrapper just after accept,
 // before returning to the synchronous caller. This is a controlled interleaving, not a network sync.
 await page.evaluate(({key,update})=>{
   const real=window.confirm.bind(window);
   window.confirm=text=>{const accepted=real(text);if(accepted)localStorage.setItem(key,JSON.stringify(update));return accepted;};
 },{key,update});
 let dialogs=0;
 page.on('dialog',async d=>{dialogs++;if(name==='cancel')await d.dismiss();else await d.accept()});
 await button.click();await page.waitForTimeout(350);
 if(name==='confirm-added')await button.waitFor({state:'detached'});
 const result=await read(),expected=name==='confirm-added'?[one,other]:update;
 const events=(result.events||[]).filter(e=>e.type==='sheet_discarded').length;
 record('state-after-dialog',dialogs===1&&sha(expected)===sha(result.sheets)&&events===+(bauart==='test'&&name==='confirm-added'),{dialogs,expected:simple(expected),after:simple(result.sheets),discardEvents:events});
});
