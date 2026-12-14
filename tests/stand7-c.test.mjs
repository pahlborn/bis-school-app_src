import {test} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {evidenceFixture} from './eltern-styleguide-teil1-hilfen.mjs';
import {elternMenueAktion} from './app-hilfen.mjs';
import {expand} from './paket-s-teil3-schritt1-hilfen.mjs';

test('#438 · 13 actual click sequences, recorded scores and rendered activity',async()=>{
  await import('../docs/pruefung/stand7-daten/probe.mjs');
});

const day=ago=>new Date(Date.now()-ago*86400000).toISOString().slice(0,10);
const schoolDay=day(60),code='M-N1',rule='independent-first.v1';
const task=(ago,title,st,focusNext=[],text='')=>({day:day(ago),area:'math',title,std:{[code]:st},
  quests:['numbers'],focusNext,next:{de:text,en:text},good:{de:title+' DE',en:title+' EN'}});
async function fixture(t,tasks=[task(60,'Synthetic rating','C',['numbers'],'Synthetic feedback')]){
  const f=await evidenceFixture(t,820,{tasks,anpassen:html=>html.replace('function assessQuest(k){',
    'window.__seven={assessQuest,renderSheets,parentReviewExample,qId,stuckHTML};function assessQuest(k){')});
  const p=f.page,card=p.locator('#parent-quest-numbers'),prefix=f.gapsKey.slice(0,-4);
  await p.locator('[data-psubj=maths]').click();
  async function set({n=12,right=11,age=1,held=true,name='Demo',extra=[],uncertain=false,observed=false,other=false,attempts,due=[]}={}){
    const last=age==null?null:day(age),first=day(40),confirmed=day(30);
    const rows=Array.from({length:n},(_,i)=>[last,2,+(i<right),i<right]).concat(extra);
    const progress=rows.map(([,level,ok,independent])=>({ok:!!ok,independent,level}));
    const trace={rule,total:n,complete:true,first:progress.slice(0,6),recent:progress.slice(-6),checks:held?progress.slice(6,12):[],
      groups:[],uncertain,...(held?{reached:{day:first,kind:observed?'observed':'reached'},held:{day:confirmed,rule}}:{})};
    const gaps={closed:held?{[code]:{by:'app',at:confirmed,schoolDay}}:{},hold:{},active:null,
      journey:{[code]:{schoolDay:other?day(65):schoolDay,usedAfter:'',quests:{numbers:trace}}}};
    const log=attempts||rows.map(([day,level,ok])=>({day,level,ok:!!ok,skill:'numbers',attempt:1,qid:'same',help:false}));
    const data={name,ev:{numbers:rows},gaps,attempts:log,due};
    const result=await p.evaluate(({prefix,data})=>{
      for(const [key,value] of Object.entries(data))localStorage.setItem(prefix+key,JSON.stringify(value));
      const snapshot=()=>['ev','attempts','due'].map(k=>localStorage.getItem(prefix+k));
      const before=snapshot();window.__seven.renderSheets();
      return {before,after:snapshot(),a:window.__seven.assessQuest('numbers')};
    },{prefix,data});
    assert.deepEqual(result.after,result.before);
    await expand(p,'#parent-quest-numbers');
    return result.a;
  }
  return {...f,card,set};
}
test('SG-CR-008–010 · confirmed, C, M again, day 21, both breaks, same-size levels and truthful dates',async t=>{
  const {page:p,card,set,errors}=await fixture(t);
  for(const lang of ['de','en']){
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    for(const [n,right,age,held,level,percent,moon] of [
      [12,11,1,true,'m',92,null],[14,11,2,true,'c',79,null],[15,12,21,true,'m',80,null],
      [12,11,22,true,'m',92,'moon-star'],[13,9,22,false,'c',69,'moon']
    ]){
      const a=await set({n,right,age,held});assert.equal(a.level,level);assert.equal(a.n,n);
      assert.equal(a.old,age>21);assert.equal(await card.locator('[data-grade-score]').count(),1);
      const score=await card.locator('[data-grade-score]').textContent();
      assert.ok(score.includes('Demo')&&score.includes(right+(lang==='de'?' von ':' of ')+n));
      assert.equal(await card.locator('[data-grade-percent]').textContent(),percent+(lang==='de'?' %':'%'));
      const events=await card.locator('[data-milestone]').evaluateAll(xs=>xs.map(x=>x.dataset.milestone));
      assert.deepEqual(events,['school',...(held?['reached','held']:[]),moon?'last':'current']);
      assert.equal(await card.locator('.pstatus-row .pst.'+level).count(),1);
      assert.deepEqual(await card.locator('[data-moon]').evaluateAll(xs=>xs.map(e=>e.dataset.moon)),moon?[moon]:[]);
      if(moon){
        assert.deepEqual(await card.locator('[data-moon]').evaluate(e=>[e.getBoundingClientRect().width,e.getBoundingClientRect().height]),[16,16]);
        assert.match(await card.locator('[data-milestone="last"] small').innerText(),/\d{4}/);
        assert.match(await card.locator('.pq2').innerText(),held?/bestätigt|confirmed/:/offen|open/);
      }
      for(const width of [390,820]){
        await p.setViewportSize({width,height:1050});
        const dims=await card.locator('.plevel-row .pqchips > span').evaluateAll(xs=>xs.map(x=>[x.offsetWidth,x.offsetHeight]));
        assert.equal(new Set(dims.map(String)).size,1,JSON.stringify({width,dims}));
      }
      if(process.env.BQ_STAND7_IMAGES){
        for(const sel of ['.pbasis','.phelpq'])await card.locator(sel).evaluate(e=>e.open=false);
        await card.screenshot({path:join(process.env.BQ_STAND7_IMAGES,lang+'-'+(moon||'day'+age)+'.png'),animations:'disabled'});
      }
    }
  }
  assert.deepEqual(errors,[]);
});
test('SG-CR-008–010 · window, RS/E, missing data, mixed school sources, uncertain and unmatched confirmation',async t=>{
  const {card,set,page:p,errors}=await fixture(t,[task(52,'Area','RS',['numbers'],'Separate source'),task(60,'Rating','C')].map((x,i)=>i?x:{...x,std:{'M-N2':'RS'}}));
  await set({n:3,right:2,age:null,held:false,name:''});
  assert.equal(await card.locator('[data-pevaluation]').count(),2);
  assert.match(await card.locator('.passessment').innerText(),/Rating DE[\s\S]*Areas of Development[\s\S]*Separate source/);
  assert.doesNotMatch(await card.locator('.passessment').innerText(),/Area DE/);
  assert.equal(await card.locator('[data-moon]').count(),0);
  assert.equal(await card.locator('.pstatus-row .bq-rating-outline--c').count(),1);
  assert.match(await card.locator('[data-grade-score]').innerText(),/^2 von 3/);
  await set({n:0,right:0,held:false});assert.equal(await card.locator('[data-grade-percent]').count(),0);
  await set({n:24,right:7,held:false});
  assert.equal(await card.locator('.pstatus-row .pst.rs').count(),1);
  assert.match(await card.locator('[data-grade-score]').innerText(),/3 von 20/);
  assert.equal(await card.locator('[data-grade-percent]').innerText(),'15 %');
  await set({extra:Array.from({length:4},()=>[day(1),3,1,true]),observed:true});
  assert.equal(await card.locator('.pstatus-row .pst.e').count(),1);
  assert.match(await card.locator('[data-milestone="reached"]').innerText(),/Datum nicht belegt/);
  for(const props of [{uncertain:true},{other:true}]){
    await set(props);assert.equal(await card.locator('[data-milestone="held"]').count(),0);
    if(props.other)assert.equal(await card.locator('[data-milestone="reached"]').count(),0);
  }
  const link=card.locator('[data-pevaluation]').last();await link.focus();await p.keyboard.press('Enter');await p.locator('[data-psdetrow]:not([hidden])').waitFor();
  assert.match(await p.locator('[data-psdetrow]:not([hidden])').innerText(),/Separate source/);
  await p.goBack();await card.locator('a[data-pevaluation]:focus').waitFor();
  assert.ok(await link.evaluate(e=>document.activeElement===e&&e.closest('details').open));
  assert.deepEqual(errors,[]);
});
test('#438 · repeated ID, sample and trend boundaries, no inferred help, exact review only',async t=>{
  const {card,set,page:p,errors}=await fixture(t,[]);
  const q={world:'numbers',kind:'mc',prompt:'Which number is <b>odd</b>?',options:['8,150','8,149'],answer:1};
  const id=await p.evaluate(q=>window.__seven.qId(q),q);
  const attempts=Array.from({length:16},(_,i)=>({skill:'numbers',day:day(20-i),attempt:1,ok:i>=8,help:false,qid:id}));
  const flags=Array.from({length:4},()=>({...attempts[0],solutionShown:true,help:true}));
  for(const [n,trend,sure] of [[7,'none','few'],[15,'none','provisional'],[16,'up','provisional']]){
    const a=await set({n,right:Math.max(n-8,0),attempts:attempts.slice(0,n).concat(flags),held:false});
    assert.deepEqual([a.n,a.trend,a.sure,a.seen,a.days],[n,trend,sure,4,n]);
    assert.equal(await card.locator('[data-practice-count="hint"] td').innerText(),'Keine Angabe');
    assert.equal(await card.locator('[data-practice-count="solution"] td').innerText(),'4×');
    assert.equal(await card.locator('[data-pevaluation],[data-milestone="held"]').count(),0);
  }
  const attempt={...attempts[0],response:'8,150'};
  for(const [copy,log,visible] of [[q,[attempt],true],[q,[attempts[0]],false],[{...q,prompt:'Different task'},[attempt],false]]){
    await set({attempts:log,due:[{id,q:copy,box:0,at:day(1)}],held:false});
    assert.equal(await card.locator('.pstuck li').count(),+visible);
    if(visible){
      assert.match(await card.locator('.pstuck').innerText(),/ungerade Zahl.*8\.150.*8\.149.*ungerade/);
      await elternMenueAktion(p,'[data-plang="en"]');
      assert.match(await card.locator('.pstuck').innerText(),/odd number.*8,150.*8,149.*odd/);
      await elternMenueAktion(p,'[data-plang="de"]');
    }
  }
  assert.deepEqual(errors,[]);
});
