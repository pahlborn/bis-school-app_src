// Argus K01 · synthetic data · Node 22. Check a read-only checkout and R02 document.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync as exec} from 'node:child_process';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const [repo,ref]=process.argv.slice(2).map(p=>resolve(p));
const git=(...args)=>exec('git',['-C',repo,...args],{encoding:'utf8',maxBuffer:24e6}).trimEnd();
const hash=v=>createHash('sha256').update(v).digest('hex');
git('diff','--exit-code','HEAD','--','index.html','src','tests','werkzeug','docs/inhalte','docs/lizenzen');
const revision=git('rev-parse','HEAD');
console.log('synthetic',new Date().toISOString(),process.version,revision,hash(read(repo+'/index.html')));
const {appSandbox,stellbareUhr}=await import(pathToFileURL(repo+'/tests/app-sandbox.mjs'));
const source=read(ref,'utf8');
assert.equal(hash(source),'a74e3941e1b45724c458666332bd7634c5bfda2739f7bb2e533426b38b2a9ff6');
const copy={};
for(const line of source.split('\n').filter(l=>/^\| \d\d /.test(l))){
  const [,n,,,de,en]=line.split('|').map(s=>s.trim());
  de.split('<br><br>').forEach((value,i)=>copy[n+'.'+(i+1)]={de:value,en:en.split('<br><br>')[i]});
}
const cases=JSON.parse(read(repo+'/tests/fixtures/ueh-r02.json','utf8'));
assert.equal(Object.keys(copy).length,112);
const make=bauart=>appSandbox({bauart,seed:477,uhr:stellbareUhr(Date.parse('2026-12-18T12:00Z'))});
const app=make('live'),g=app.holen,store=g('store');
store.set('unlocked',Object.keys(g('WORLDS')));
const snapshot=()=>hash(JSON.stringify([...app.ablage]));
const node=app.ctx.document.createElement('section');
function sample(q,first){
  const id=g('qId')(q),d={id,q,box:0,at:'2026-12-21'};
  const row={skill:q.world,level:g('levelOf')(q),family:q.coach?.family||q.label,
    day:'2026-12-17',qid:id,attempt:1,ok:false,response:first};
  return {d,row};
}
const put=(key,v)=>store.set(key,v);
function render(q,first,lang,expected){
  const {d,row}=sample(q,first);
  put('due',[d]);put('attempts',[row]);
  const before=snapshot(),html=g('helpHTML')({k:q.world,level:'c'});
  assert.equal(snapshot(),before);
  node.innerHTML=html;
  const txt=sel=>node.querySelector(sel)?.textContent;
  assert.equal(txt('[data-ueh-status]'),lang==='de'?'In Entwicklung':'In development');
  assert.equal(node.querySelectorAll('aside').length,Number(!!expected));
  if(!expected){
    put('due',[]);put('attempts',[]);
    assert.equal(hash(html),hash(g('helpHTML')({k:q.world,level:'c'})));
    return;
  }
  assert.equal(txt('[data-ueh-text]'),copy[expected][lang]);
  assert.equal(txt('strong')!==undefined,true);
  const display=x=>lang==='de'&&Number(expected.split('.')[0])<=37?x.replace(/(\d),(?=\d{3}\b)/g,'$1.'):x;
  const format=x=>Array.isArray(x)?x.map(display).join(' → '):display(x);
  const right=q.kind==='mc'?q.options[q.answer]:q.kind==='type'?q.answer:q.correct.map(i=>q.items[i]);
  assert.equal(txt('[data-ueh-first] span'),format(first),expected);
  assert.equal(txt('[data-ueh-answer] span'),format(right),expected);
  if(q.kind==='mc')assert.ok(node.textContent.includes(q.options.map(display).join(' · ')),expected);
  if(q.visual)assert.ok(node.querySelector('[data-ueh-visual]'));
  return txt('[data-ueh-task]');
}
for(const lang of ['en','de']){
  g('setLang')(lang);
  const selected=new Set(),quests=new Set(),counts={};
  let rows=0,positive=0;
  for(const x of cases)for(const slot of ['q','q2']){
    const q=x[slot];if(!q)continue;
    const first=q.kind==='mc'?q.options[(q.answer+1)%q.options.length]:
      q.kind==='order'?q.correct.map(i=>q.items[i]).reverse():String(+q.answer+1);
    const expected=x.id==='22.4'||x.id==='02.1'&&slot==='q'?null:x.id==='16.2'?'16.1':x.id;
    render(q,first,lang,expected);rows++;
    if(expected){positive++;quests.add(q.world);selected.add(expected);counts[expected]=(counts[expected]||0)+1;}
  }
  assert.deepEqual([rows,positive,quests.size,selected.size,new Set([...selected].map(x=>x.split('.')[0])).size],[208,206,24,110,74]);
  assert.deepEqual(Object.keys(copy).filter(id=>!selected.has(id)),['16.2','22.4']);
  const once=Object.values(counts).filter(v=>v===1).length;
  console.log('R02',lang,{rows,positive,quests:quests.size,paragraphs:selected.size,once});
}
// Independently solve the actual choice sets, then inspect every wrong first answer.
const sums=new Map(),times=new Map(),parity=new Map();
for(let i=0;i<200&&(sums.size<3||times.size<12||parity.size<2);i++){
  const split=g('retag')([g('anotherWayQ')()],g('COM'))[0],time=g('ampm')(),q=g('oddEven')();
  sums.set(Number(split.prompt.split(' ')[2].replace(',','')),split);
  times.set(time.prompt.split('. ')[0],time);
  parity.set(q.prompt.includes('<b>even</b>')?'even':'odd',q);
}
const bank=n=>g('bankMC')(g('STK_MC'),g('WPR'))(g('STK_MC')[n]);
sums.set(905,bank(4));
const unit=bank(1);
assert.deepEqual([sums.size,times.size,parity.size],[4,12,2]);
const facts=[];
for(const [target,q] of sums){
  const first=q.prompt.match(/(?:into|as) ([0-9 +]+)\./)[1];
  const sum=x=>x.split(' + ').map(Number).reduce((a,b)=>a+b);
  const alternatives=q.options.filter(x=>x!==first);
  assert.equal(sum(first),target);
  const valid=Array.from(alternatives.filter(x=>sum(x)===target));
  assert.deepEqual(valid,[q.options[q.answer]]);
  facts.push({q,key:'16.1',initial:first});
  console.log('sum',target,first,valid[0],Array.from(alternatives.map(sum)).sort((a,b)=>a-b));
}
for(const [prompt,q] of times){
  const period=/breakfast|sun rises|Morning assembly/.test(prompt)?'AM':
    /Dinner|afternoon|Lunch break|at night|evening/.test(prompt)?'PM':null;
  if(period)assert.equal(q.options[q.answer],prompt.match(/\d+:\d\d/)[0]+' '+period);
  facts.push({q,key:period?'02.1':null});
}
assert.equal(facts.filter(x=>x.key==='02.1').length,8);
assert.ok(unit.options.every(x=>/^305 (?:stickers|cm|grams|minutes)$/.test(x)));
facts.push({q:unit,key:null});
for(const [kind,q] of parity){
  assert.deepEqual(Array.from(q.options.filter(x=>Number(x.at(-1))%2===+(kind==='odd'))),[q.options[q.answer]]);
  facts.push({q,key:'08.1'});
}
for(const lang of ['en','de']){
  g('setLang')(lang);
  let yes=0,no=0,invalid=0;
  for(const {q,key,initial} of facts){
    for(const choice of q.options.filter((_,i)=>i!==q.answer)){
      const task=render(q,choice,lang,key);
      if(key)yes++;else no++;
      if(initial){
        assert.ok(task.includes(initial));assert.match(task,/another|andere/i);
        if(q.world==='combos')assert.match(task,/km/);
      }
    }
    for(const altered of [
      {...q,answer:(q.answer+1)%q.options.length},
      {...q,options:q.options.map((x,i)=>i===((q.answer+1)%4)?'SYNTH_EDIT':x)},
      {...q,prompt:q.prompt+' SYNTH_EDIT'}, {...q,visual:'SYNTH_EDIT'}
    ]){
      render(altered,altered.options[(altered.answer+1)%4],lang,null);invalid++;
    }
  }
  // A correct selection cannot be misreported as a failed attempt either.
  render(unit,unit.options[unit.answer],lang,null);
  const control=cases.find(x=>x.id==='22.2').q;
  render(control,control.options[0],lang,'22.2');
  console.log('generator',lang,{choices:facts.length,yes,no,invalid,unitLabels:4,control:'22.2'});
}
console.log('PASS',new Date().toISOString());
