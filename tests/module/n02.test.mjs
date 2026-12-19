// #477 N02 · synthetic cases only. Exercise the real sheet path and V1 replay.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {appSandbox,stellbareUhr} from '../app-sandbox.mjs';
import {checkEvent,mergeLog,newEvent} from '../../src/module/ereignisse.mjs';
import {derive} from '../../src/module/ableitung.mjs';
import {evProtokoll} from '../../src/module/lesen.mjs';
import {n02Original,withoutN02,invertN02Functions} from '../n02-inversen.mjs';
import {projectI02} from '../i02-inversen.mjs';
import {moduleEinsetzen} from '../../werkzeug/module.mjs';
import pin from '../fixtures/n02-allowance.json' with {type:'json'};
import bank from '../fixtures/ueh-r02.json' with {type:'json'};

const base=Date.parse('2026-12-18T12:00Z'),now=base+5000,day='2026-12-18';
const parity=bank.find(x=>x.id==='08.1').q,place=bank.find(x=>x.id==='04.1').q;
function app(bauart='test',seed=474,delta=0,events=[]){
  const uhr=stellbareUhr(base+delta);
  const {holen:g}=appSandbox({bauart,seed,uhr,seite:true,speicher:{bq2_events:JSON.stringify(events)}});
  function answer(q,v){
    assert.ok(q.options.includes(v)&&v!==q.options[q.answer]);
    Object.assign(g('state'),{world:q.world,round:[structuredClone(q)],idx:0,results:[null],sheet:null});
    g('renderQuestion')();
    g('observeAttempt')(q,false,v);
  }
  return {g,uhr,answer,get:k=>g('store').get(k,[]),log:()=>structuredClone(g('evKindZielLog(evPre()).liste()'))};
}
function example(t,expected){
  for(const lang of ['en','de']){
    t.g('setLang')(lang);
    const html=t.g('helpHTML')({k:'numbers',level:'c'});
    assert.deepEqual([...html.matchAll(/<p data-ueh-first>.*?<span[^>]*>(.*?)<\/span>/g)].map(m=>m[1]),expected);
    assert.ok(html.includes('data-ueh-status'));
    if(!expected.length)assert.ok(html.includes('phpart home'));
  }
}
function event(type,payload,ms){
  const e=newEvent({type,payload,author:'p_kind',device:'d_01',at:new Date(base+ms).toISOString()});
  assert.deepEqual(checkEvent(e),[]);
  return e;
}
const paper=(id,q,no=1)=>({id,day,no,writing:'en',items:[{q,res:null}]});
const created=(id,q,ms=0)=>event('sheet_created',{sheet:id,day,no:ms+1,writing:'en',items:[{q,res:null}]},ms);

test('#477 N02 · all file and function inverses reject unreviewed changes',()=>{
  const sha=x=>createHash('sha256').update(x).digest('hex');
  assert.equal(pin.baseline,'0950d3b49ab1875939fa012a6770863e1f69c7dc');
  assert.deepEqual(Object.keys(pin.files),['index.html','src/module/ableitung.mjs','src/module/lesen.mjs']);
  for(const [file,entry] of Object.entries(pin.files)){
    const source=projectI02(file,readFileSync(new URL('../../'+file,import.meta.url),'utf8'),486);
    assert.equal(sha(source),entry.after);
    assert.equal(sha(withoutN02(file,source)),entry.before);
    assert.ok(withoutN02('other',source)===source&&withoutN02(file,source+' ')===source+' ');
  }
  const source=projectI02('index.html',readFileSync(new URL('../../index.html',import.meta.url),'utf8'),486);
  const {holen:g}=appSandbox({bauart:'live',anpassen:()=>moduleEinsetzen(source)});
  const before=n02Original('index.html');
  for(const [name,entry] of Object.entries(pin.functions)){
    const fn=g(name+'.toString()'),original=invertN02Functions({[name]:fn})[name];
    assert.equal(sha(fn),entry.after);
    if(entry.range)assert.ok(original!==fn&&before.includes(original)&&(original.includes('=>')||original.includes('function '+name+'(')),name);
    else assert.equal(original,null);
    assert.equal(invertN02Functions({[name]:fn+' '})[name],fn+' ');
  }
});

for(const mode of ['live','test'])test('#477 N02 T01/T02 · same millisecond, selected sheet only, '+mode,()=>{
  const {g,get}=app(mode);
  const sheets=['numbers','round','units'].map(k=>g('buildSheet')([k]));
  assert.equal(new Set(sheets.map(s=>s.id)).size,3);
  const [a,b,c]=sheets;
  assert.match(b.id,/^s-[a-f0-9]{32}$/);
  assert.equal(g('renderSheet')(b).split(g('sheetCode')(b)).length,3);
  g('startSheetRound')(b.id);
  assert.equal(g('state').round[0].world,'round');
  g('showWorked')();
  assert.equal(get('attempts').at(-1).sheet,b.id+':0');
  assert.equal(get('due').at(-1).id,g('qId')(b.items[0].q));
  assert.equal(get('sheets')[0].items[0].res,null);
  assert.equal(get('sheets')[1].items[0].res,'no');
  g('parentAccess=true');
  g('discardSheet')(c.id);
  g('document.body').querySelector('[data-confirm-discard]').click();
  assert.deepEqual(Array.from(get('sheets'),x=>x.id),[a.id,b.id]);
});

test('#477 N02 T03 · two offline V1 logs, repeated delivery, both orders, no earlier 346',async()=>{
  for(const delay of [0,1]){
    const logs=[];
    for(const [seed,v] of [[476,'843'],[477,'346']]){
      const t=app('test',seed,seed===476?0:delay);
      const sh=t.g('buildSheet')(['numbers']),q=sh.items[0].q;
      await t.uhr.vor(seed===476?100:200);
      t.answer(q,v);
      example(t,[v]);
      await t.uhr.vor(50);
      t.g('startSheetRound')(sh.id);
      t.g('showWorked')();
      logs.push(t.log());
    }
    const [x,y]=logs;
    const merged=mergeLog([x,y,x],now);
    assert.deepEqual(mergeLog([y,x,y],now),merged);
    assert.equal(merged.invalid.length+merged.conflicts.length,0);
    assert.equal(merged.events.length,x.length+y.length);
    assert.ok(merged.events.every(e=>e.v===1&&!checkEvent(e).length));
    const t=app('test',478,5000,merged.events);
    const state=derive(merged.events,{now});
    assert.equal(state.sheets.length,2);
    assert.equal(state.due.length,2);
    assert.equal(state.attempts.filter(x=>x.sheet).length,2);
    for(const sh of state.sheets){
      const it=sh.items[0];
      assert.equal(it.res,'no');
      assert.equal(it.rec.due,t.g('qId')(it.q));
      assert.equal(state.attempts.filter(x=>x.sheet===sh.id+':0').length,1);
    }
    example(t,[]);
  }
});

test('#477 N02 T04 · ambiguous restorations, corrections and discards never select the first paper',()=>{
  const id='old',c=created(id,parity);
  const backup=event('restore_state',{field:'learning',state:{sheets:[paper(id,place)]}},20);
  const late=event('sheet_discarded',{sheet:id},40);
  const log=[c,backup,late];
  const full=derive(log,{now});
  assert.deepEqual(full.sheets,[paper(id,place)]);
  const cache=evProtokoll({laden:()=>[],speichern:()=>{},now:()=>now});
  for(const e of log){cache.stand();cache.schreiben(cache.liste().concat(e));}
  assert.deepEqual(cache.stand(),full);
  assert.equal(derive([created('other',parity),backup,late],{now}).sheets.length,0);
  const t=app('test',474,5000,log);
  assert.equal(t.g('waitingSheets')().length,0);
  assert.ok(t.g('sheetsPageHTML')().includes('data-sheet-conflict'));
  const result=(q,res,ms)=>event('sheet_result',{sheet:id,index:0,res,day,qid:t.g('qId')(q)},ms);
  const one=derive([c,result(parity,'ok',10)],{now});
  assert.deepEqual(derive([c,result(parity,'ok',10),result(place,'no',20)],{now}),one);
  assert.equal(derive([c,c],{now}).sheets.length,1);
  const duplicates=[c,created(id,place,5),result(parity,'no',10),late];
  const ambiguous=derive(duplicates,{now});
  assert.equal(ambiguous.sheets.length,2);
  assert.equal(ambiguous.attempts.length,0);
  assert.ok(ambiguous.sheets.every(sh=>sh.items[0].res===null));
  const later=Array.from({length:7},(_,i)=>created('new'+i,place,i+50));
  assert.ok(!derive([...duplicates,...later],{now}).sheets.some(sh=>sh.id===id));
});

test('#477 N02 T04/T05 · a reused ID stays ambiguous after the older paper left the list',()=>{
  const id='old',a=created(id,parity),b=created(id,place,10);
  const discard=ms=>event('sheet_discarded',{sheet:id},ms);
  const shifts=Array.from({length:8},(_,i)=>created('new'+i,parity,i+1));
  const identical=event('sheet_created',a.payload,10);
  const result=event('sheet_result',{sheet:id,index:0,res:'no',day,qid:'opaque'},11);
  for(const start of [[a,discard(1),b],[a,...shifts,b],[a,discard(1),identical]]){
    const before=derive(start,{now});
    assert.equal(before.sheets.filter(sh=>sh.id===id).length,1);
    const t=app('test',474,5000,start);
    assert.equal(t.g('waitingSheets')().some(sh=>sh.id===id),false);
    assert.match(t.g('sheetsPageHTML')(),/data-sheet-conflict/);
    for(const late of [discard(11),result]){
      const log=start.concat(late);
      assert.deepEqual(derive(log,{now}),before);
      const cache=evProtokoll({laden:()=>[],speichern:()=>{},now:()=>now});
      for(const e of log){cache.stand();cache.schreiben(cache.liste().concat(e));}
      assert.deepEqual(cache.stand(),before);
    }
  }
  // An old local paper may predate the first event in the available log.
  const initial={sheets:[paper(id,parity)]};
  for(const removed of [[discard(1)],shifts]){
    const cache=evProtokoll({laden:()=>[],speichern:()=>{},basis:()=>initial,now:()=>now});
    for(const step of [...removed,identical]){cache.stand();cache.schreiben(cache.liste().concat(step));}
    const before=structuredClone(cache.stand());
    assert.equal(before.sheets.filter(sh=>sh.id===id).length,1);
    for(const late of [result,discard(12)]){
      cache.schreiben(cache.liste().concat(late));
      assert.deepEqual(cache.stand(),before);
    }
  }
  // A retransmission of one creation must not block a legitimate operation.
  assert.equal(derive([b,structuredClone(b),discard(11)],{now}).sheets.length,0);
  assert.equal(derive([b,structuredClone(b),result],{now}).attempts.length,1);
});

test('#477 N02 T05 · late result after eviction or collision, later 87 is independently evidenced',()=>{
  const id='v1',qid=app('live').g('qId')(parity);
  const review=ms=>event('review',{day,qid,box:0,question:{...parity,dueId:qid},dueAt:'2026-12-19'},ms);
  const answer=(response,ms)=>event('answer',{day,skill:'numbers',level:2,qid,attempt:1,ok:false,response},ms);
  for(const later of [[created(id,place,4)],Array.from({length:8},(_,i)=>created('shift'+i,place,i+3))]){
    const start=[created(id,parity),review(1),answer('89',2),...later];
    example(app('test',474,5000,start),['89']);
    const log=[...start,review(30),event('sheet_result',{sheet:id,index:0,res:'no',day,qid},31)];
    example(app('test',474,5000,log),[]);
    example(app('test',474,5000,[...log,review(32),answer('87',33)]),['87']);
  }
});
