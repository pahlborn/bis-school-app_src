// #474 · Generated questions (seed 474), paired with a separate transcription
// of the approved DE / US copy, blob db52ecb8773917c9c2375d13ec958405bd8c0adb.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {appSandbox,text} from '../app-sandbox.mjs';
import {browserStarten} from '../app-hilfen.mjs';
import data from '../fixtures/ueh-r02.json' with {type:'json'};
import {expectedCopy} from '../ueh-expectations.mjs';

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
      const expected=expectedCopy(x,slot);
      assert.equal(html.includes('data-ueh-example'),!!expected,x.id+' '+slot+' '+lang);
      if(!expected){
        set('due',[]);set('attempts',[]);
        assert.equal(html,render(q.world),'Exactly the same advice as without a review');
      }
      cases.push({x,slot,html});
    }
    await page.setContent(cases.map(c=>c.html).join(''));
    const output=await page.locator('details').evaluateAll(ds=>ds.map(d=>{
      d.open=true;
      const read=s=>d.querySelector(s)?.innerText;
      const block=d.querySelector('aside');
      if(!block)return {status:read('[data-ueh-status]'),visible:read('.phelpq-body'),
        count:d.querySelectorAll('[data-ueh-intro],[data-ueh-first],[data-ueh-answer],[data-ueh-text]').length};
      return {text:read('[data-ueh-text]'),task:read('h4'),first:read('[data-ueh-first] span'),
        answer:read('[data-ueh-answer] span'),status:read('[data-ueh-status]'),visible:block.innerText,
        picture:block.querySelector('[data-ueh-visual]')?.innerHTML,
        count:d.querySelectorAll('aside, .phpart, .pfoot').length};
    }));
    assert.equal(output.length,cases.length);
    for(const [i,o] of output.entries()){
      const {x,slot}=cases[i],name='U01-'+x.id+'-'+lang+'-'+slot;
      assert.equal(o.status,lang==='de'?'In Entwicklung':'In development');
      const expected=expectedCopy(x,slot);
      result.push({name,id:x.id,slot,lang,selected:expected?.id??null,...o});
      if(!expected){
        assert.equal(o.count,0,name);
        assert.ok(o.visible.length>0&&!o.visible.includes(x[lang]),name);
        continue;
      }
      assert.equal(o.text,expected[lang],name);
      assert.equal(o.count,1,name);
      if(x.id==='16.2'){
        assert.ok(o.task.includes(lang==='de'?'Mia hat':'Mia split'));
        assert.ok(o.task.includes('km')&&o.task.includes(slot==='q'?'500 + 500':'200 + 200 + 200'));
        assert.ok(!o.visible.includes(x[lang]));
      }
      assert.ok(o.task&&o.first&&o.answer&&o.first!==o.answer,name);
      if(x[slot].visual)assert.ok(o.picture,name);
      assert.doesNotMatch(o.visible,/undefined|NaN|Gegenprobe|Show me how|<script/);

    }
  }
  assert.equal(result.length,416);
  for(const lang of ['de','en']){
    const rows=result.filter(x=>x.lang===lang);
    assert.deepEqual(rows.filter(x=>!x.selected).map(x=>x.id),['02.1','22.4']);
    assert.equal(new Set(rows.filter(x=>x.selected).map(x=>x.selected)).size,110);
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
  const eligible=!!expectedCopy(data.find(x=>x.id===id),'q');
  show([d],[row],eligible);
  show([d],[]);
  show([d,d],[row]);
  show([d],[row,{...row,ok:true}]);
  show([d],[row,{...row,hintShown:true}],eligible);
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

// #474 R01 · exercise the original generators rather than injecting alternative choices.
for(const lang of ['de','en']){
  test('U01 R01 '+lang+' · 600/900/1000 km and 905 require the sum, not just novelty',()=>{
    const {get,set,render,sample}=harness();
    set(get('langKey')(),lang);
    const examples=new Map();
    for(let i=0;i<50&&examples.size<3;i++){
      const q=get('retag')([get('anotherWayQ')()],get('COM'))[0];
      examples.set(Number(q.prompt.split(' ')[2].replace(',','')),q);
    }
    const bank=get('STK_MC');
    examples.set(905,get('bankMC')(bank,get('WPR'))(bank.find(([p])=>p.startsWith('You made 905'))));
    assert.deepEqual([...examples.keys()].sort((a,b)=>a-b),[600,900,905,1000]);
    for(const [target,q] of examples){
      const initial=q.prompt.match(/(?:into|as) ([0-9 +]+)\./)[1];
      const sum=value=>value.split(' + ').reduce((n,x)=>n+Number(x),0);
      assert.equal(sum(initial),target);
      const alternatives=q.options.filter(x=>x!==initial);
      assert.equal(alternatives.length,target===905?4:3);
      assert.deepEqual(Array.from(alternatives.filter(x=>sum(x)===target)),[q.options[q.answer]]);
      for(const response of q.options.filter(x=>x!==q.options[q.answer])){
        const {d,row}=sample(q);
        set('due',[d]);set('attempts',[{...row,response}]);
        const html=render(q.world);
        assert.ok(text(html).includes(data.find(x=>x.id==='16.1')[lang]));
        assert.ok(!text(html).includes(data.find(x=>x.id==='16.2')[lang]));
        assert.ok(html.includes(initial)&&html.includes(q.options.join(' · ')));
        assert.ok(html.includes('>'+response+'</span>'));
      }
      const wrong=sample({...q,answer:(q.answer+1)%q.options.length});
      set('due',[wrong.d]);set('attempts',[wrong.row]);
      assert.doesNotMatch(render(q.world),/data-ueh-example/);
    }
  });

  test('U01 R01 '+lang+' · all time-of-day contexts and all ungrounded 305 choices',()=>{
    const {get,set,render,sample}=harness();
    set(get('langKey')(),lang);
    const prompts=new Map();
    for(let i=0;i<200&&prompts.size<12;i++){
      const q=get('ampm')();
      prompts.set(q.prompt,q);
    }
    assert.equal(prompts.size,12);
    const eligible=[/^Amir eats breakfast/,/^Dinner is/,/^The sun rises/,/in the afternoon/,/^Lunch break/,/at night/,/^Morning assembly/,/in the evening/];
    assert.equal([...prompts.keys()].filter(p=>eligible.some(re=>re.test(p))).length,8);
    const ambiguous=data.find(x=>x.id==='22.4').q;
    for(const q of [...prompts.values(),ambiguous]){
      const positive=eligible.some(re=>re.test(q.prompt));
      set('due',[]);set('attempts',[]);
      const general=render(q.world);
      for(const response of q.options.filter(x=>x!==q.options[q.answer])){
        const {d,row}=sample(q);
        set('due',[d]);set('attempts',[{...row,response}]);
        const html=render(q.world);
        if(positive){
          assert.ok(text(html).includes(data.find(x=>x.id==='02.1')[lang]));
          assert.ok(html.includes(q.options.join(' · ')));
          assert.ok(html.includes('>'+q.options[q.answer]+'</span>'));
        }else assert.equal(html,general,q.prompt);
      }
    }
  });
}
