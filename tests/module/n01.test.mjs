import {withoutF022} from '../f022-inversen.mjs';
// #477 N01 · protect the reviewed input and every out-of-scope change.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {appSandbox} from '../app-sandbox.mjs';
import {invertK01File,invertK01Functions} from '../k01-inversen.mjs';
import {n01SHA256,n01Functions,withoutN01,reviewedK01,invertN01Functions} from '../n01-inversen.mjs';
import cases from '../fixtures/ueh-r02.json' with {type:'json'};

const sha=s=>createHash('sha256').update(s).digest('hex');
test('#477 N01 · only the pinned presentation bytes and functions project to K01',()=>{
  const file='index.html',now=withoutF022(file,readFileSync(new URL('../../index.html',import.meta.url),'utf8')),before=reviewedK01();
  assert.equal(sha(now),n01SHA256);
  assert.ok(withoutN01(file,now)===before);
  assert.ok(withoutN01('other',now)===now);
  // Compare everything outside the authorised lines. In particular retain
  // the complete SVG generator, stored questions, FAQ, manual and sheet logic.
  const allowed=[
    ['.phelpq [data-ueh-visual] svg{','@media(max-width:600px)'],
    ['.phelpq [data-ueh-example] [data-ueh-check]{','.phelpq [data-ueh-visual]:has('],
    ['#aboutBody .pcounts td.unknown{max-width:6.5rem}','#aboutBody .pcounts .pcount-help th[scope=row]'],
    ['function parentMathVariant(','function parentOtherVariant('],
    ['function parentPracticeExample(','function parentPractice('],
    ['function helpHTML(','/* Keep the limited activity log distinct'],
    ["guidance:{title:'So unterstützen Sie Ihr Kind'","\n"],
    ["guidance:{title:'How to support your child'","\n"],
    ['function supportGuideHTML()','/* School website links:']
  ];
  function outside(source){
    for(const [first,last] of allowed){
      const start=source.indexOf(first),end=source.indexOf(last,start+first.length);
      assert.ok(start>0&&end>start&&source.lastIndexOf(first)===start,first);
      source=source.slice(0,start)+source.slice(end);
    }
    return source;
  }
  const {holen}=appSandbox();
  let projected=now.replace('// Use the very same heading on the card and in the routes that point to it.\n','');
  for(const name of Object.keys(n01Functions)){
    const fn=holen(name+'.toString()'),original=invertN01Functions({[name]:fn})[name];
    assert.equal(sha(fn),n01Functions[name]);
    if(original===null)projected=projected.replace(fn+'\n','');
    else assert.ok(before.includes(original)&&original!==fn);
    const changed=fn+' ';
    assert.equal(invertK01Functions({[name]:changed})[name],changed);
  }
  assert.equal(sha(outside(projected)),sha(outside(before)));
  for(const target of ['data-ueh-place','parentClockLabel(','parentHelpTitle(','function clockSVG(',
                       'function parentPractice(','function parentFirstAnswer(','function standOf(','function parentTaskAccess(']){
    const changed=now.replace(target,target+' ');
    assert.ok(changed!==now&&invertK01File(file,changed)===changed,target);
  }
});

test('#477 N01 T03 · use verified hands only, including elapsed time and the 12 to 1 boundary',()=>{
  const {holen}=appSandbox();
  const example=holen('parentPracticeExample'),label=holen('parentClockLabel');
  const seen=new Set();
  for(let h=1;h<=12;h++)for(let m=0;m<60;m+=5){
    for(const de of [true,false]){
      const name=label({h,m},de);
      assert.ok(name.includes(de?'lange Zeiger zeigt auf die '+(m/5||12)+'.':'long hand points to '+(m/5||12)+'.'));
      assert.doesNotMatch(name,/\d:\d|o.clock|Uhrzeit|undefined|NaN/);
      seen.add(name);
    }
  }
  assert.equal(seen.size,288);
  assert.match(label({h:12,m:55},true),/knapp vor der 1\.$/);
  assert.match(label({h:12,m:30},false),/halfway between 12 and 1\.$/);
  for(const id of ['01.1','01.2','33.1','33.2']){
    const item=cases.find(x=>x.id===id);
    for(const q of [item.q,item.q2].filter(Boolean)){
      const render=(visual,de)=>{
        const task={...q,visual},qid=holen('qId')(task);
        const row={skill:q.world,attempt:1,qid,ok:false,response:q.options?q.options[(q.answer+1)%q.options.length]:String(+q.answer+1)};
        return example({id:qid,q:task},[row],de);
      };
      for(const de of [true,false]){
        const html=render(q.visual,de);
        assert.equal(html.match(/data-ueh-clock/g)?.length,1,id);
        assert.ok(html.includes('lang="'+(de?'de':'en-US')+'" aria-label="'+(de?'Analoge Uhr.':'Analog clock.')));
        assert.ok(!html.includes('aria-label="Analogue clock"'));
        assert.equal(html.match(/<text aria-hidden="true"/g)?.length,12);
        if(q===item.q&&['01.1','33.1'].includes(id))assert.ok(html.includes(de?
          'Der lange Zeiger zeigt auf die 1. Der kurze Zeiger steht knapp nach der 10.':
          'The long hand points to 1. The short hand is just past 10.'));
        assert.equal(render('',de),'');
        assert.equal(render(q.visual.replace('stroke-width="7"','stroke-width="8"'),de),'');
        assert.match(q.visual,/aria-label="Analogue clock"/);
      }
    }
  }
});

test('#477 N01 T04 · no stale name, account fallback or markup in quest links',()=>{
  const {holen,bauart}=appSandbox(),storage=holen('localStorage');
  for(const de of [true,false]){
    if(bauart==='test')holen('setLang')(de?'de':'en');
    else storage.setItem(holen('storeKey')(holen('langKey')()),JSON.stringify(de?'de':'en'));
    for(const first of ['Lee & <i>','','Robin']){
      // The TEST adapter reads the event projection, not the legacy storage slot.
      if(bauart==='test')holen('saveNameBday')(first,'',null);
      else storage.setItem(holen('storeKey')('name'),JSON.stringify(first));
      const safe=first?first.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;'):de?'Ihrem Kind':'your child';
      const title=de?'So können Sie '+safe+' helfen':'How you can help '+safe;
      const guide=holen('supportGuideHTML()'),dialog=holen((de?'HELP':'HELP_EN')+'.guidance.text');
      const header=holen('helpHTML')({k:'numbers',level:'c'});
      for(const html of [guide,dialog,header]){
        assert.ok(html.includes(title),title);
        assert.doesNotMatch(html,/💡 (So helfen Sie|How you can help)|<i>/);
        if(first!=='Lee & <i>')assert.ok(!html.includes('Lee &'));
      }
    }
  }
});
