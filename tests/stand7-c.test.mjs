import practiceCases from './fixtures/ueh-r02.json' with {type:'json'};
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
    'window.__seven={assessQuest,renderSheets,qId};function assessQuest(k){')});
  const p=f.page,card=p.locator('#parent-quest-numbers'),prefix=f.gapsKey.slice(0,-4);
  await p.locator('[data-psubj=maths]').click();
  async function set({n=12,right=11,age=1,held=true,name='Demo',extra=[],uncertain=false,observed=false,other=false,attempts,scored,due=[]}={}){
    const last=age==null?null:day(age),first=day(40),confirmed=day(30);
    const rows=scored||Array.from({length:n},(_,i)=>[last,2,+(i<right),i<right]).concat(extra);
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
      assert.equal(await card.locator('[data-milestone]:last-child .pst.'+level).count(),1);
      assert.deepEqual(await card.locator('[data-moon]').evaluateAll(xs=>xs.map(e=>e.dataset.moon)),moon?[moon]:[]);
      if(moon){
        assert.deepEqual(await card.locator('[data-moon]').evaluate(e=>[e.getBoundingClientRect().width,e.getBoundingClientRect().height]),[16,16]);
        assert.match(await card.locator('[data-milestone="last"] small:first-of-type').innerText(),/\d{4}/);
        assert.match(await card.locator('.qh-history').innerText(),held?/bestätigt|confirmed/:/offen|open/);
      }
      for(const width of [390,820]){
        await p.setViewportSize({width,height:1050});
        const dims=await card.locator('.qh-level').evaluateAll(xs=>xs.map(x=>[x.offsetWidth,x.offsetHeight]));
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
  await expand(p,'#parent-quest-numbers [data-part=school]');
  assert.match(await card.locator('[data-part=school]').innerText(),/Rating DE[\s\S]*Areas of Development[\s\S]*Separate source/);
  assert.doesNotMatch(await card.locator('[data-part=school]').innerText(),/Area DE/);
  assert.equal(await card.locator('[data-moon]').count(),0);
  // VIS-016 · mixed school data still uses the primary C rating, not the separate RS source.
  assert.equal(await card.locator('[data-milestone=school] .bq-rating-outline').count(),0);
  assert.deepEqual(await card.locator('[data-milestone=school] .qh-level.pst.c').allTextContents(),['Consolidating (C)']);
  assert.match(await card.locator('[data-grade-score]').innerText(),/^2 von 3/);
  await set({n:0,right:0,held:false});assert.equal(await card.locator('[data-grade-percent]').count(),0);
  await set({n:24,right:7,held:false});
  assert.equal(await card.locator('[data-milestone]:last-child .pst.rs').count(),1);
  assert.match(await card.locator('[data-grade-score]').innerText(),/3 von 20/);
  assert.equal(await card.locator('[data-grade-percent]').innerText(),'15 %');
  await set({extra:Array.from({length:4},()=>[day(1),3,1,true]),observed:true});
  assert.equal(await card.locator('[data-milestone]:last-child .pst.e').count(),1);
  assert.match(await card.locator('[data-milestone="reached"]').innerText(),/Datum nicht belegt/);
  for(const props of [{uncertain:true},{other:true}]){
    await set(props);assert.equal(await card.locator('[data-milestone="held"]').count(),0);
    if(props.other)assert.equal(await card.locator('[data-milestone="reached"]').count(),0);
  }
  await expand(p,'#parent-quest-numbers [data-part=school]');
  const link=card.locator('[data-pevaluation]').last();await link.focus();await p.keyboard.press('Enter');await p.locator('[data-psdetrow]:not([hidden])').waitFor();
  assert.match(await p.locator('[data-psdetrow]:not([hidden])').innerText(),/Separate source/);
  await p.goBack();await card.locator('a[data-pevaluation]:focus').waitFor();
  assert.ok(await link.evaluate(e=>document.activeElement===e&&e.closest('details').open));
  assert.deepEqual(errors,[]);
});
test('#438 · repeated ID, sample and trend boundaries, no inferred help',async t=>{
  const {card,set,page:p,errors}=await fixture(t,[]);
  const q={world:'numbers',kind:'mc',prompt:'Which number is <b>odd</b>?',options:['8,150','8,149'],answer:1};
  const id=await p.evaluate(q=>window.__seven.qId(q),q);
  const attempts=Array.from({length:16},(_,i)=>({skill:'numbers',day:day(20-i),attempt:1,ok:i>=8,help:false,qid:id}));
  const flags=Array.from({length:4},()=>({...attempts[0],solutionShown:true,help:true}));
  for(const [n,trend,sure] of [[7,'none','few'],[15,'none','provisional'],[16,'up','provisional']]){
    const a=await set({n,right:Math.max(n-8,0),attempts:attempts.slice(0,n).concat(flags),held:false});
    assert.deepEqual([a.n,a.trend,a.sure,a.seen,a.days],[n,trend,sure,4,n]);
    await expand(p,'#parent-quest-numbers .pbasis');
    assert.equal(await card.locator('[data-practice-count="hint"] td').innerText(),'Keine Angabe');
    assert.equal(await card.locator('[data-practice-count="solution"] td').innerText(),'4×');
    assert.equal(await card.locator('[data-pevaluation],[data-milestone="held"]').count(),0);
  }
  assert.deepEqual(errors,[]);
});

test('#477 F-020 · practice details count every open review for the selected topic without disclosing examples',async t=>{
  const {card,set,page:p,errors}=await fixture(t,[]);
  const q={world:'numbers',kind:'mc',prompt:'Which number is <b>odd</b>?',options:['8,150','8,149'],answer:1};
  const entry=async q=>({id:await p.evaluate(q=>window.__seven.qId(q),q),q,box:0,at:day(1)});
  const one=await entry(q);
  const two=await entry({...q,options:['2,140','2,139']});
  const three=await entry({...q,options:['3,132','3,131']});
  const elsewhere=await entry({...q,world:'round',prompt:'Different subject'});
  const attempt=({id,q})=>({skill:q.world,day:day(1),attempt:1,ok:false,help:false,qid:id,response:q.options[0]});
  const missing={...attempt(one)};
  delete missing.response;
  const changed={...one,q:{...q,prompt:'Different task'}};
  const details=card.locator('.pbasis');
  for(const lang of ['de','en']){
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    for(const [entries,log] of [
      [[one],[attempt(one)]],[[one],[missing]],[[changed],[attempt(one)]],[[one],[]],
      [[one,two],[one,two].map(attempt)],[[one,two,three],[one,two,three].map(attempt)]
    ]){
      // An unrelated review must not affect the count or any other detail.
      const show=async entries=>{
        const a=await set({attempts:log,due:[elsewhere,...entries],held:false});
        assert.equal(a.due,entries.length);
        await expand(p,'#parent-quest-numbers .pbasis');
      };
      await show([]);
      const unchanged=await details.innerHTML();
      assert.doesNotMatch(unchanged,/Wiederholungen ·|Reviews ·/);
      await show(entries);
      const n=entries.length;
      const label=lang==='de'?'Wiederholungen · '+n+' Wiederholung'+(n===1?'':'en')+' offen'
        :'Reviews · '+n+' review'+(n===1?'':'s')+' open';
      assert.ok(await details.getByText(label,{exact:true}).isVisible());
      assert.equal((await details.innerHTML()).replace('<p>'+label+'</p>',''),unchanged);
      assert.doesNotMatch(await details.ariaSnapshot(),/8[.,]1(?:49|50)|odd number|ungerade Zahl|Different task/);
      assert.equal(await details.locator('.pstuck,[data-ueh-example]').count(),0);
    }
  }
  assert.deepEqual(errors,[]);
});

test('#440 C1 · dated Quest scores survive 199/200 other answers, without inventing log entries',async t=>{
  const {newEvent,checkEvent}=await import('../src/module/ereignisse.mjs');
  const {derive}=await import('../src/module/ableitung.mjs');
  const {page:p,card,set,errors}=await fixture(t);
  const event=(i,skill,d,ok=true)=>newEvent({type:'answer',author:'p_test',device:'d_synthetic',
    at:new Date(Date.parse(d+'T09:00:00Z')+i*100).toISOString(),
    payload:{day:d,skill,qid:'same-'+skill,level:2,attempt:1,ok,help:false}});
  const later=Array.from({length:200},(_,i)=>event(20+i,'fractions',day(3)));
  for(const lang of ['de','en']){
    const de=lang==='de';
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    for(const held of [true,false]){
      const right=held?11:9;
      const earlier=Array.from({length:12},(_,i)=>event(i,'numbers',day(26),i<right));
      for(const row of earlier.concat(later))assert.deepEqual(checkEvent(row),[]);
      for(const count of [0,199,200]){
        const data=derive(earlier.concat(later.slice(0,count)),{now:Date.now()});
        assert.equal(data.ev.numbers.length,12);
        const a=await set({held,right,age:26,attempts:data.attempts,scored:data.ev.numbers});
        assert.deepEqual([a.level,a.old,a.last,a.evidenceN,a.n],[held?'m':'c',true,day(26),12,count===0?12:200-count]);
        assert.equal(await card.locator('[data-moon]').getAttribute('data-moon'),held?'moon-star':'moon');
        assert.equal(await card.locator('[data-grade-percent]').innerText(),(held?'92':'75')+(de?' %':'%'));
        const stamp=de?day(26).split('-').reverse().join('.'):new Date(day(26)+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
        assert.equal(await card.locator('[data-milestone="last"] small:first-of-type').innerText(),stamp);
        await expand(p,'#parent-quest-numbers .pbasis');
        const answers=card.locator('[data-practice-count="answered"] td');
        if(count>0)assert.match(await card.locator('.pbasis').innerText(),/200/);
        if(count===200){
          assert.equal(await answers.count(),0);
          assert.match(await card.locator('.pbasis').innerText(),de?/keine Angaben zu Antworten/:/no details about answers/);
        }else assert.equal(await answers.evaluate(e=>e.firstChild.textContent.trim()),String(a.n));
      }
      const back=derive(earlier.concat(later,event(230,'numbers',day(0))),{now:Date.now()});
      const a=await set({held,attempts:back.attempts,scored:back.ev.numbers});
      assert.deepEqual([a.n,a.last,a.old,a.evidenceN],[1,day(0),false,13]);
      assert.equal(await card.locator('[data-moon]').count(),0);
      assert.equal(await card.locator('[data-milestone="current"]').count(),1);
    }
    for(const age of [21,22]){
      const a=await set({age,attempts:[]});
      assert.equal(a.old,age===22);assert.equal(await card.locator('[data-moon]').count(),+(age===22));
    }
    const hint={day:day(0),skill:'numbers',level:2,attempt:0,help:true,hintShown:true,ok:false};
    const onlyHint=await set({age:26,attempts:[hint]});
    assert.ok(onlyHint.old);assert.equal(onlyHint.answersKnown,false);
    assert.equal(await card.locator('[data-practice-count="answered"] td').textContent(),de?'Keine Angabe':'Unknown');
    const withSolution=await set({age:26,attempts:[hint,{...hint,hintShown:false,solutionShown:true,beforeTry:true}],extra:[[day(1),1,0,false]]});
    assert.deepEqual([withSolution.last,withSolution.old,withSolution.n,withSolution.seen],[day(1),false,0,1]);
    const returned=await set({age:26,attempts:[{...hint,attempt:1,hintShown:false,help:false}]});
    assert.deepEqual([returned.last,returned.old],[day(0),false]);
    const none=await set({n:0,held:false,attempts:later.map(e=>e.payload)});
    assert.equal(none.last,null);
    assert.doesNotMatch(await card.innerText(),/Noch nicht geübt|Not practiced yet|Aktueller Übungsstand|Current practice level/);
    await set({age:null,held:false,attempts:[],extra:[['2026-02-31',2,1,true],[day(-2),2,1,true]]});
    assert.equal(await card.locator('[data-milestone="undated"]').count(),1);
    assert.equal(await card.locator('[data-moon]').count(),0);
    assert.doesNotMatch(await card.innerText(),/Aktueller Übungsstand|Current practice level|Letzter Übungsstand/i);
    assert.match(await card.locator('[data-milestone=undated]').innerText(),de?/Letzter belegter Übungsstand[\s\S]*Datum der letzten Übung ist nicht bekannt/:/Last recorded practice level[\s\S]*date of the last practice session is unavailable/);
  }
  assert.deepEqual(errors,[]);
});

test('#440 C2 · independent closed disclosures, concise explanation and keyboard return in DE and EN-US',async t=>{
  const {page:p,card,set,errors}=await fixture(t);
  for(const lang of ['de','en']){
    const de=lang==='de';
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    await set({age:1});
    const details=card.locator('.pbasis'),guide=card.locator('.ppractice-guide');
    for(const section of [details,guide])assert.equal(await section.evaluate(e=>e.open),false);
    assert.equal(await guide.locator('summary').innerText(),de?'Wie entsteht der Übungsstand?':'How is the practice level determined?');
    assert.equal(await card.locator('.pcounts').isVisible(),false);
    await details.locator('summary').focus();await p.keyboard.press('Enter');
    assert.ok(await card.locator('.pcounts').isVisible());
    assert.doesNotMatch(await details.innerText(),/Belegumfang|Breitere Belege|erste Belege|Tendenz|Evidence amount|Broader evidence|initial evidence|Trend/i);
    await guide.locator('summary').focus();await p.keyboard.press('Space');
    assert.match(await guide.innerText(),de?/Lernstoff der Jahrgangsstufe[\s\S]*bis zu 20[\s\S]*mindestens 6[\s\S]*80 %/:/what students learn in that grade[\s\S]*up to 20[\s\S]*at least 6[\s\S]*80%/);
    assert.ok(await card.locator('.pcounts').isVisible());
    await p.keyboard.press('Enter');assert.equal(await guide.evaluate(e=>e.open),false);
    await details.locator('summary').click();assert.equal(await details.evaluate(e=>e.open),false);
  }
  assert.deepEqual(errors,[]);
});

test('#477 K01 · open practice details keep the count and only the help shows the latest two evidenced examples',async t=>{
  const {card,set,page:p,errors}=await fixture(t,[]);
  const details=card.locator('.pbasis'),help=card.locator('.phelpq');
  const review=async code=>{
    const q=practiceCases.find(x=>x.id===code).q;
    const id=await p.evaluate(q=>window.__seven.qId(q),q);
    assert.equal(q.world,'numbers');
    assert.notEqual(q.answer,0);
    return {entry:{id,q,box:0,at:day(1)},row:{skill:q.world,day:day(1),attempt:1,ok:false,qid:id,response:q.options[0]}};
  };
  const parity=await review('08.1'),place=await review('04.1'),jumps=await review('03.1');
  const missing={entry:parity.entry},ambiguous=await review('02.1');
  for(const lang of ['de','en']){
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    let general;
    for(const [reviews,answers] of [
      [[],[]],[[missing],[]],[[ambiguous],[]],[[parity],['89']],[[parity,place],['89','30']],
      [[parity,place,jumps],['30','55']],[[place,jumps,missing],['30','55']]
    ]){
      const due=reviews.map(x=>x.entry),attempts=reviews.flatMap(x=>x.row?[x.row]:[]);
      const assessment=await set({attempts,due,held:false});
      assert.equal(assessment.due,due.length);
      for(const section of ['.pbasis','.phelpq'])await expand(p,'#parent-quest-numbers '+section);
      assert.ok(await details.evaluate(d=>d.open));
      assert.ok(await help.evaluate(d=>d.open));
      const n=due.length;
      const label=lang==='de'?'Wiederholungen · '+n+' Wiederholung'+(n===1?'':'en')+' offen'
        :'Reviews · '+n+' review'+(n===1?'':'s')+' open';
      const count=details.getByText(/^(Wiederholungen|Reviews) · /);
      assert.deepEqual(await count.allInnerTexts(),n?[label]:[]);
      assert.equal(await card.locator('.pqmilestone,.pstuck').count(),0);
      assert.equal(await details.locator('[data-ueh-example],[data-ueh-first],[data-ueh-answer]').count(),0);
      assert.equal(await card.locator('[data-ueh-example]').count(),answers.length);
      assert.deepEqual(await help.locator('[data-ueh-first] span').allInnerTexts(),answers);
      assert.equal(await help.locator('[data-ueh-answer]').count(),answers.length);
      assert.deepEqual(await help.locator('[data-ueh-status]').allInnerTexts(),[lang==='de'?'In Entwicklung':'In development']);
      if(!n)general=await help.innerText();
      if(!answers.length)assert.equal(await help.innerText(),general);
    }
  }
  assert.deepEqual(errors,[]);
});

test('#477 N01 T01/T02 · place headings and log values fit together at 320px with 150% text',async t=>{
  const {card,set,page:p,errors}=await fixture(t,[]);
  const q={...practiceCases.find(x=>x.id==='04.1').q,
    prompt:'What is the value of the <b>6</b> in <b>4,605</b>?',
    options:['60','600','6','6,000'],answer:1,coach:{family:'place-value',n:4605,pos:1},
    explain:'The 6 is in the hundreds place, so it is worth 600.'};
  const id=await p.evaluate(q=>window.__seven.qId(q),q);
  const row={skill:'numbers',level:2,attempt:1,ok:false,qid:id,response:'60',day:day(1)};
  const due=[{id,q,box:0,at:day(1)}];
  for(const lang of ['de','en']){
    await p.setViewportSize({width:820,height:960});
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    await p.setViewportSize({width:320,height:900});
    for(const known of [true,false]){
      const attempts=known?[row]:[{...row,attempt:2}];
      const a=await set({attempts,due,held:false});
      assert.equal(a.answersKnown,known);
      for(const section of ['.pbasis','.phelpq'])await expand(p,'#parent-quest-numbers '+section);
      const measured=await card.evaluate(async c=>{
        await document.fonts.ready;
        const nodes=[c,...c.querySelectorAll('*')].filter(e=>!e.closest('svg'));
        const sizes=nodes.map(e=>parseFloat(getComputedStyle(e).fontSize));
        nodes.forEach((e,i)=>e.style.setProperty('font-size',sizes[i]*1.5+'px','important'));
        const label=c.querySelector('[data-practice-count="answered"] th');
        const range=document.createRange();
        range.selectNodeContents(label);
        range.setStart(label.firstChild,label.textContent.indexOf(' ')+1);
        const here=el=>el.getBoundingClientRect();
        const center=el=>here(el).left+here(el).width/2;
        const table=c.querySelector('[data-ueh-place] table');
        const heads=table?[...table.querySelectorAll('th')]:[];
        const digits=table?[...table.querySelectorAll('td')]:[];
        const value=c.querySelector('[data-practice-count="answered"] td');
        return {word:range.getClientRects().length,value:value.firstChild.textContent.trim(),
          ordered:here(label).right<=here(value).left+.5,
          heads:heads.map(h=>h.innerText),digits:digits.map(d=>d.innerText),
          aligned:heads.every((h,i)=>{
            const r=document.createRange();r.selectNodeContents(h);
            return r.getClientRects().length===1&&Math.abs(center(h)-center(digits[i]))<1;
          }),
          fits:[label.closest('.qh-sheet'),table?.parentElement].filter(Boolean).every(e=>e.scrollWidth<=e.clientWidth+1)};
      });
      assert.deepEqual(measured,{word:1,value:known?'1':lang==='de'?'Keine Angabe':'Unknown',
        ordered:true,heads:known?[lang==='de'?'1.000':'1,000','100','10','1']:[],
        digits:known?['4','6','0','5']:[],aligned:true,fits:true});
    }
  }
  assert.deepEqual(errors,[]);
});
