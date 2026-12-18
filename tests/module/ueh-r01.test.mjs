// #474 U01 R01 · F-018-US03, finding 1. Only the round input is prepared.
// renderQuestion resets the attempt, and the real actions create all due/log rows.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {appSandbox,text} from '../app-sandbox.mjs';
import cases from '../fixtures/ueh-r02.json' with {type:'json'};

const parity=cases.find(x=>x.id==='08.1');
const place=cases.find(x=>x.id==='04.1').q;
function fixture(lang){
  const {holen:get}=appSandbox({seed:474});
  const store=get('store'),state=get('state');
  get('setLang')(lang);
  const due=()=>store.get('due',[]);
  const log=()=>store.get('attempts',[]);
  function start(input=parity.q){
    const q=structuredClone(input);
    Object.assign(state,{world:q.world,round:[q],idx:0,results:[null],sheet:null});
    get('renderQuestion')();
    assert.equal(state.attempts,0);
    assert.equal(state.evidenceRecorded,false);
    return q;
  }
  function answer(q,value){
    assert.ok(q.options.includes(value));
    get('observeAttempt')(q,q.options[q.answer]===value,value);
  }
  function check(first){
    assert.equal(get('PL')(),lang);
    const snapshot=()=>JSON.stringify([due(),log(),store.get('ev',{}),store.get('bridgeNext',[])]);
    const before=snapshot();
    const html=get('helpHTML')({k:'numbers',level:'c'});
    assert.equal(snapshot(),before);
    assert.ok(html.includes(lang==='de'?'In Entwicklung':'In development'));
    const answers=Array.from(html.matchAll(/<p data-ueh-first>.*?<span[^>]*>(.*?)<\/span>/g),m=>text(m[1]));
    assert.deepEqual(answers,first);
    assert.equal((html.match(/data-ueh-example/g)||[]).length,first.length);
    assert.equal(html.includes('data-ueh-intro'),first.length>0);
    if(!first.length)assert.ok(html.includes('phpart home'));
    if(first.includes('89')||first.includes('87')){
      assert.ok(text(html).includes(parity[lang]));
      assert.ok(text(html).includes(lang==='de'?'Lösung: 90':'Solution: 90'));
    }
  }
  return {get,due,log,start,answer,check};
}

for(const lang of ['de','en']){
  test('U01 R01 08.1 '+lang+' · same task, solution before any new response',()=>{
    const {get,due,log,start,answer,check}=fixture(lang);
    const q=start();
    assert.equal(q.options[q.answer],'90');
    answer(q,'89');
    check(['89']);
    start();
    get('showWorked')();
    assert.equal(due().length,1);
    const latest=log().at(-1);
    assert.equal(latest.qid,due()[0].id);
    assert.equal(latest.attempt,0);
    assert.equal(latest.solutionShown,true);
    assert.equal(latest.beforeTry,true);
    check([]);
  });

  test('U01 R01 08.1 '+lang+' · help after first answer, retry and later correct first attempt',()=>{
    const {get,due,log,start,answer,check}=fixture(lang);
    const q=start();
    answer(q,'89');
    get('showHint')();
    get('showExample')();
    get('showWorked')();
    assert.ok(log().some(x=>x.hintShown&&x.attempt===1));
    assert.ok(log().some(x=>x.exampleShown&&x.attempt===1));
    assert.ok(log().at(-1).solutionShown&&log().at(-1).attempt===1);
    check(['89']);
    start(due()[0].q);
    get('showWorked')();
    const next=start(due()[0].q);
    get('showHint')();
    answer(next,'87');
    answer(next,'90');
    assert.equal(log().at(-1).attempt,2);
    check(['87']);
    answer(start(due()[0].q),'90');
    assert.equal(log().at(-1).attempt,1);
    assert.equal(log().at(-1).ok,true);
    assert.equal(due().length,1);
    check([]);
  });

  test('U01 R01 08.1 '+lang+' · filter before limiting, preserve other review IDs and order',()=>{
    const {get,due,log,start,answer,check}=fixture(lang);
    answer(start(parity.q2),'1,269');
    answer(start(),'89');
    answer(start(place),'30');
    check(['89','30']);
    start();
    get('showHint')();
    get('showWorked')();
    assert.ok(log().at(-1).beforeTry);
    assert.equal(due().length,3);
    const ids=due().map(d=>d.id);
    assert.deepEqual(Array.from(ids),[parity.q2,place,parity.q].map(q=>get('qId')(q)));
    check([lang==='de'?'1.269':'1,269','30']);
    answer(start(),'87');
    check(['30','87']);
  });
}

// Same two stored questions in both controls. Only the marked sheet item changes.
for(const lang of ['de','en'])for(const index of [0,1]){
  test('U01 R01 08.1 '+lang+' · sheet result on '+(index?'another':'the same')+' task, then a fresh response',()=>{
    const {get,due,log,start,answer,check}=fixture(lang);
    const store=get('store');
    answer(start(),'89');
    check(['89']);
    prepareSheet(get,[parity.q,place]);
    check(['89']);
    get('sheetResult')('argus',index,'no');
    const latest=log().at(-1),result=store.get('sheets',[])[0].items[index];
    assert.equal(latest.sheet,'argus:'+index);
    assert.equal(latest.response,undefined);
    assert.equal(result.res,'no');
    assert.equal(result.rec.due,get('qId')([parity.q,place][index]));
    assert.equal(due().length,index?2:1);
    check(index?['89']:[]);
    answer(start(),'87');
    check(['87']);
  });
}

function prepareSheet(get,questions){
  const store=get('store');
  const items=questions.map(q=>({q:structuredClone(q),res:null}));
  const sheet={id:'argus',day:get('dayKey')(),no:1,writing:'en',items};
  // Prepare the same sheet in the direct store and in the test build's event projection.
  store.set('sheets',[sheet]);
  get('eventHook')('sheet_created',{sheet:sheet.id,day:sheet.day,no:1,writing:'en',items});
}

// An attempt can outlive its sheet. Use real sheet generation to cross the limit.
for(const lang of ['de','en'])for(const other of [false,true]){
  test('U01 R01 08.1 '+lang+' · expired sheet in '+(other?'another':'the same')+' quest',()=>{
    const {get,log,start,answer,check}=fixture(lang);
    const sheets=()=>get('store').get('sheets',[]);
    const original=()=>sheets().some(s=>s.id==='argus');
    answer(start(),'89');
    prepareSheet(get,[other?cases.find(x=>x.q.world==='round').q:parity.q]);
    get('sheetResult')('argus',0,'no');
    const expected=other?['89']:[];
    check(expected);
    for(let i=0;i<7;i++)get('buildSheet')(['round']);
    assert.equal(sheets().length,8);
    assert.ok(original());
    check(expected);
    get('buildSheet')(['round']);
    assert.equal(sheets().length,8);
    assert.equal(original(),false);
    assert.equal(log().at(-1).sheet,'argus:0');
    assert.equal(log().at(-1).skill,other?'round':'numbers');
    check(expected);
    answer(start(),'87');
    check(['87']);
  });
}
