import {run,a,p,sha,qbank,clock,load} from '../abgabe/qa.mjs';
import assert from 'node:assert/strict';
const {newEvent,checkEvent}=await load('src/module/ereignisse.mjs');
const {evProtokoll}=await load('src/module/lesen.mjs');
const {derive}=await load('src/module/ableitung.mjs');
const day='2026-12-16',prior=clock-30000,shared=day+'-'+prior.toString(36);
const legacy=i=>day+'-'+(prior+i).toString(36);
const q1=qbank.find(i=>i.id==='08.1').q,q2=qbank.find(i=>i.id==='04.1').q;
const paper=(id,no,q)=>({id,no,day,writing:'en',items:[{q,res:null}]});
const positive=['unique','retransmit'];
const probes=['discard','evicted','initial-discard','initial-evicted','same-content','unique','retransmit'];
await run(probes,async({name,page,el,login,id,select,locale,parentSheets,put,read,shot,record,step})=>{
 const eviction=name.endsWith('evicted'),base=name.startsWith('initial'),same=name==='same-content',safe=positive.includes(name);
 const evt=(n,type,payload)=>{
   const e=newEvent({at:new Date(prior+n).toISOString(),type,payload,author:type==='sheet_discarded'?'p_syntheticParent':'p_syntheticChild',device:n===21?'d_syntheticLater':'d_syntheticPrior'},{rand:()=>new Uint8Array(12).fill(n)});
   assert.deepEqual(checkEvent(e),[]);return e;
 };
 const cr=(i,s)=>evt(i,'sheet_created',{no:s.no,day,sheet:s.id,items:s.items,writing:s.writing});
 const old=paper(safe?legacy(100):shared,1,q1),renewed=same?old:paper(shared,21,q2);
 const initial=base?[old]:[];
 const events=base?[]:[cr(1,old)];
 if(eviction)for(let i=2;i<=9;i++)events.push(cr(i,paper(legacy(i),i,q1)));
 else events.push(evt(2,'sheet_discarded',{sheet:old.id}));
 events.push(cr(20,paper(legacy(20),20,q1)),cr(21,renewed));
 if(name==='retransmit')events.push(structuredClone(events.at(-1)));
 const snapshot={sheets:initial,events},input=sha(snapshot);
 const reduce=s=>({rows:(s.sheets||[]).map(x=>[x.id,x.no,x.items[0].res,sha(x.items[0].q)]),attempts:(s.attempts||[]).map(x=>[x.skill,x.ok,x.sheet])});
 const one=x=>x.rows.filter(r=>r[0]===shared);
 const basis=()=>initial.length?{sheets:initial}:null;
 const full=history=>reduce(derive(history,{now:clock,...(base?{base:{upTo:'1970-01-01T00:00:00.000Z',state:basis()}}:{})}));
 await login(a);
 const verify=async()=>{
  const existing=await page.evaluate(pre=>['sheets','events'].map(x=>JSON.parse(Storage.prototype.getItem.call(localStorage,pre+x)||'[]')),'bq2_'+id(a)+'__');
  assert.equal(sha(existing[0]),sha(initial));
  const history=existing[1].filter(e=>e.type.startsWith('sheet_'));
  assert.equal(sha(history),sha(events));
  const visible=reduce(await read());
  assert.deepEqual(visible,full(events));
  assert.equal(one(visible).length,1);
  assert.equal(one(visible)[0][3],sha(renewed.items[0].q));
  return sha(visible);
 };
 step('install');await put(a,snapshot);await page.reload();await el('#home:not([hidden])').waitFor();
 const greet=el('#greetDlg[open]');await greet.waitFor();
 await page.keyboard.press('Escape');await greet.waitFor({state:'hidden'});
 record('greeting',!(await greet.isVisible()),{input,action:'Escape'});
 const expected=await verify();
 const buttons=el('#mySheets [data-mysheet]');
 const child=await buttons.allInnerTexts();
 const open=el('#mySheets [data-mysheet="'+shared+'"]');
 const offered=await open.isVisible();
 const images=['discard','evicted','unique'].includes(name);
 const childImage=images?await shot('child',el('#mySheets')):null;
 let active=null;
 if(offered){
   await open.click();await el('#play:not([hidden])').waitFor();active=await el('#qPrompt').innerText();await el('#quitBtn').click();
   await el('#home:not([hidden])').waitFor();
 }
 assert.equal(await verify(),expected);
 record('child',safe===offered&&(!safe||active===q2.prompt.replaceAll(/<\/?b>/g,''))&&child.some(x=>x.includes('Sheet 20 ·')),{input,expected,child,offered,active,childImage});
 step('parent');await login(p);await select(a);await parentSheets();
 const root=el('#pPracticeSheets'),target=root.locator('[data-sheetid="'+shared+'"]'),discard=root.locator('[data-discard="'+shared+'"]');
 for(const lang of ['en','de']){
   await locale(lang);assert.equal(await verify(),expected);
   const titles=await root.locator('.psheet summary strong').allInnerTexts();
   const notice=await root.locator('[data-sheet-conflict]').allInnerTexts();
   const control=await discard.isVisible(),shown=await target.isVisible();
   const image=images?await shot(lang,root):null;
   const warning=notice.length===1&&notice[0].includes(lang==='de'?'ausgeblendet':'hidden');
   record('parent-'+lang,shown===safe&&control===safe&&(safe?notice.length===0:warning)&&titles.some(t=>t.includes(' 20 ·')),{input,expected,shown,control,titles,notice,image});
 }
 step('real-discard');
 if(await discard.isVisible()){
  await discard.click();await el('#discardSheetDlg[open] [data-confirm-discard]').click();
  await page.waitForFunction(()=>document.activeElement===document.querySelector('#pPracticeSheets h2'));
 }
 const after=reduce(await read()),ref=full(events);
 const matches=one(after);
 record('confirm',matches.length===(safe?0:1)&&sha(after.rows.filter(row=>row[0]!==shared))===sha(ref.rows.filter(row=>row[0]!==shared)),{input,expected,matches});
 for(const type of ['sheet_discarded','sheet_result']){
   step(type);
   const late=evt(22,type,type==='sheet_discarded'?{sheet:shared}:{day,sheet:shared,index:0,res:'no',qid:'opaqueV1'});
   const history=events.concat(late);
   const reader=evProtokoll({laden:()=>[],speichern:()=>{},basis,now:()=>clock});
   for(const e of history){reader.stand();reader.schreiben(reader.liste().concat(e));}
   const streaming=reduce(reader.stand()),projection=full(history);
   await put(a,{events:history});await page.reload();await el('#pMenu').waitFor();
   const browser=reduce(await read());
   const target=structuredClone(ref);
   if(safe&&type==='sheet_discarded')target.rows=target.rows.filter(r=>r[0]!==shared);
   if(safe&&type==='sheet_result'){one(target)[0][2]='no';target.attempts.push(['numbers',false,shared+':0']);}
   record(type,[browser,projection,streaming].every(x=>sha(x)===sha(target)),{input:sha({sheets:initial,events:history}),expected:sha(target),stored:one(browser),attempts:browser.attempts,equal:sha(browser)===sha(projection)&&sha(browser)===sha(streaming)});
 }
});
