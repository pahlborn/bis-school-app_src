// #474 · Generated questions (seed 474), paired with a separate transcription
// of the approved DE / US copy, blob db52ecb8773917c9c2375d13ec958405bd8c0adb.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {appSandbox} from '../app-sandbox.mjs';
import {browserStarten} from '../app-hilfen.mjs';
import data from '../fixtures/ueh-r02.json' with {type:'json'};

function harness(){
  const {holen:get}=appSandbox({bauart:'live',seed:474});
  const storage=get('localStorage');
  function set(k,v){
    storage.setItem(get('storeKey')(k),JSON.stringify(v));
    get('evLogs').clear();
  }
  set('unlocked',Object.keys(get('WORLDS')));
  const snapshot=()=>Array.from({length:storage.length},(_,i)=>[storage.key(i),storage.getItem(storage.key(i))]);
  const render=k=>{
    const before=snapshot(),html=get('helpHTML')({k,level:'c'});
    assert.deepEqual(snapshot(),before,'reading advice never writes learning or profile data');
    return html;
  };
  function sample(q){
    const id=get('qId')(q),d={q:{...q,dueId:id},id,box:0,at:'2026-12-17'};
    const response=q.kind==='order'?q.correct.map(i=>q.items[i]).reverse():
      q.kind==='mc'?q.options[(q.answer+1)%q.options.length]:String(+q.answer+1);
    const row={skill:q.world,family:q.coach?.family||q.label,level:get('levelOf')(q),attempt:1,
      ok:false,qid:id,response,day:'2026-12-16'};
    return {d,row};
  }
  return {set,render,sample,get};
}

test('U01 · 74 cases, 112 variants per language, including changed values in browser DOM',async t=>{
  assert.equal(new Set(data.map(x=>x.q.world)).size,24);
  assert.equal(new Set(data.map(x=>x.id)).size,112);
  assert.equal(new Set(data.map(x=>x.id.split('.')[0])).size,74);
  const {set,get,render,sample}=harness();
  const browser=await browserStarten();
  t.after(()=>browser.close());
  const page=await browser.newPage(),result=[];
  for(const lang of ['de','en']){
    set(get('langKey')(),lang);
    const cases=[];
    for(const x of data)for(const slot of ['q','q2']){
      const q=x[slot];
      if(!q)continue;
      if(slot==='q2')assert.notEqual(get('qId')(q),get('qId')(x.q),x.id);
      const {d,row}=sample(q);
      set('due',[d]);set('attempts',[row]);
      const html=render(q.world);
      assert.ok(html.includes('data-ueh-example'),x.id+' '+slot+' '+lang);
      cases.push({x,slot,html});
    }
    await page.setContent(cases.map(c=>c.html).join(''));
    const output=await page.locator('details').evaluateAll(ds=>ds.map(d=>{
      d.open=true;
      const read=s=>d.querySelector(s)?.innerText;
      const block=d.querySelector('aside');
      return {text:read('[data-ueh-text]'),task:read('h4'),first:read('[data-ueh-first] span'),
        answer:read('[data-ueh-answer] span'),status:read('[data-ueh-status]'),visible:block.innerText,
        picture:block.querySelector('[data-ueh-visual]')?.innerHTML,
        count:d.querySelectorAll('aside, .phpart, .pfoot').length};
    }));
    assert.equal(output.length,cases.length);
    for(const [i,o] of output.entries()){
      const {x,slot}=cases[i],name='U01-'+x.id+'-'+lang+'-'+slot;
      assert.equal(o.text,x[lang],name);
      assert.equal(o.count,1,name);
      assert.equal(o.status,lang==='de'?'In Entwicklung':'In development');
      assert.ok(o.task&&o.first&&o.answer&&o.first!==o.answer,name);
      if(x[slot].visual)assert.ok(o.picture,name);
      assert.doesNotMatch(o.visible,/undefined|NaN|Gegenprobe|Show me how|<script/);
      result.push({name,id:x.id,slot,lang,...o});
    }
  }
  if(process.env.BQ_UEH_RESULTS)writeFileSync(process.env.BQ_UEH_RESULTS,JSON.stringify(result,null,2));
});

for(const {q,id} of data)test('U01-'+id+' · missing, contradictory, stale and altered records',()=>{
  const {set,render,sample,get}=shared;
  const {d,row}=sample(q);
  const show=(due,attempts,expected=false)=>{
    set('due',due);set('attempts',attempts);
    const html=render(q.world);
    assert.ok(html.includes('data-ueh-status'));
    assert.equal(html.includes('data-ueh-example'),expected,id);
    assert.doesNotMatch(html,/PRIVATE_SENTINEL/);
  };
  show([d],[row],true);
  show([d],[]);
  show([d,d],[row]);
  show([d],[row,{...row,ok:true}]);
  show([d],[row,{...row,hintShown:true}],true);
  show([d],[row,{...row,response:'PRIVATE_SENTINEL'}]);
  show([d],[{...row,family:'other'}]);
  show([d],[{...row,sheet:true}]);
  show([d],[{...row,qid:'other'}]);
  show([{...d,q:{...q,dueId:'other'}}],[row]);
  for(const change of [{prompt:q.prompt+' PRIVATE_SENTINEL'},{visual:'<img onerror="PRIVATE_SENTINEL">'},
    q.kind==='mc'?{options:q.options.map((x,i)=>i===q.answer?'PRIVATE_SENTINEL':x)}:
    q.kind==='type'?{answer:'PRIVATE_SENTINEL'}:{items:[...q.items,'PRIVATE_SENTINEL']}]){
    const alt=sample({...q,...change});
    show([alt.d],[alt.row]);
  }
  show([d],[row,...Array(200).fill({attempt:2})]);
  assert.equal(get('qId')(q),d.id);
});
const shared=harness();

test('U01-40.1 · keep the observed experimental condition with its original solution',()=>{
  const {set,sample,render,get}=shared;
  const {q}=data.find(x=>x.id==='40.1');
  for(const [card,expected,fact] of get('VARCTRL')){
    const exercise={...q,visual:get('itemCard')(card),answer:q.options.indexOf(expected),
      explain:fact+' A variable is the thing you change. Controls stay exactly the same.'};
    for(const lang of ['en','de']){
      set(get('langKey')(),lang);
      const {d,row}=sample(exercise);
      set('attempts',[row]);set('due',[d]);
      assert.ok(render('forces').includes(fact));
      for(const explain of [null,'PRIVATE_SENTINEL',exercise.explain+' PRIVATE_SENTINEL']){
        set('due',[{...d,q:{...d.q,explain}}]);
        assert.doesNotMatch(render('forces'),/data-ueh-example|PRIVATE_SENTINEL/);
      }
    }
  }
});
