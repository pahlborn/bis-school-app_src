import {withoutF022} from '../f022-inversen.mjs';
import {withoutN01,invertN01Functions} from '../n01-inversen.mjs';
import {helpPin,invertParentHelpFile,invertParentHelpFunctions} from '../parent-help-inversen.mjs';
// I01 · Both changes start at the same application bytes and share one renderer.
import {k01SHA256,reviewedU01,reviewedHelp,withoutK01Help,invertK01File,invertK01Functions} from '../k01-inversen.mjs';
import {pinU01,invertU01File,invertU01Functions} from '../u01-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {appSandbox} from '../app-sandbox.mjs';
import {pin017,invertF017File,invertF017Functions} from '../f017-inversen.mjs';
import {pin018,invertF018File,invertF018Functions} from '../f018-inversen.mjs';
import {pin011,invertUI011File,invertUI011Functions} from '../ui-011-inversen.mjs';

const sha=s=>createHash('sha256').update(s).digest('hex');
test('I01 · beide Quellprüfungen erkennen nur die gemeinsame Fassung nach F-019',()=>{
  const joint='8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d';
  assert.equal(pin017.afterSHA256,joint);
  assert.equal(pin018.afterSHA256,joint);
  assert.equal(pin017.beforeSHA256,pin011.afterSHA256);
  assert.equal(pin018.beforeSHA256,pin011.afterSHA256);
  const html=readFileSync(new URL('../../index.html',import.meta.url),'utf8');
  assert.equal(sha(invertU01File('index.html',reviewedU01())),joint);
  assert.equal(sha(invertParentHelpFile('index.html',reviewedHelp())),joint);
  assert.equal(sha(invertK01File('index.html',html)),joint);
  for(const inverse of [invertF017File,invertF018File]){
    assert.equal(sha(inverse('index.html',html)),pin011.afterSHA256);
    assert.ok(inverse('other.html',html)===html);
  }
  assert.equal(sha(invertUI011File('index.html',html)),pin011.beforeSHA256);
  for(const target of ['#pWhere .pname','#aboutBody .pquest[open] .phead .small','.qh-before','function parentSubjectHTML(','function standOf(']){
    const changed=html.replace(target,target+' ');
    assert.ok(changed!==html,target);
    for(const inverse of [invertF017File,invertF018File,invertUI011File])
      assert.ok(inverse('index.html',changed)===changed,target);
  }
});

test('I01 · beide Funktionsmengen greifen gemeinsam und schützen auch die Schnittstelle',()=>{
  const shared='parentSubjectHTML';
  assert.deepEqual(Object.keys(pin017.functions).filter(k=>Object.hasOwn(pin018.functions,k)),[shared]);
  assert.deepEqual(pin017.functions[shared],pin018.functions[shared]);
  const app=appSandbox(),actual={};
  for(const k of ['parentHomeHTML',shared,'parentQuestHistory','standOf'])
    actual[k]=app.holen(k+'.toString()');
  const expected=invertF017Functions(invertF018Functions(actual));
  assert.deepEqual(invertF018Functions(invertF017Functions(actual)),expected);
  assert.deepEqual(invertUI011Functions(actual),expected);
  assert.equal(expected.standOf,actual.standOf);
  for(const k of ['parentHomeHTML',shared,'parentQuestHistory']){
    assert.notEqual(expected[k],actual[k]);
    const changed=actual[k]+' ';
    assert.deepEqual(invertUI011Functions({...actual,[k]:changed}),{...expected,[k]:changed});
  }
});

test('#474 · only the approved parent help and its CSS differ from #475',()=>{
  assert.equal(helpPin.baseline,'3967a661cf022ccc6b5e02f78a620fac4f1bfd63');
  const html=reviewedHelp();
  assert.equal(sha(html),helpPin.afterSHA256);
  const base=invertParentHelpFile('index.html',html);
  assert.ok(base!==html);
  assert.ok(html.includes('.pqmilestone:is(.secure,.extending)'));
  const css=base.indexOf('</style>'),help=base.indexOf('function helpHTML(a){');
  const end=base.indexOf('/* Keep the limited activity log distinct');
  assert.ok(html.startsWith(base.slice(0,css)));
  assert.ok(html.startsWith(base.slice(css,help),html.indexOf('</style>')));
  assert.ok(html.endsWith(base.slice(end)));
  assert.ok(invertParentHelpFile('other.html',html)===html);
  for(const part of ['</style>','function helpHTML(','function parentFirstAnswer(','function stuckHTML(','function basisHTML(']){
    const mutation=html.replace(part,' '+part);
    assert.ok(mutation!==html&&invertParentHelpFile('index.html',mutation)===mutation,part);
  }
  const app=appSandbox();
  assert.ok(helpPin.functions.helpHTML);
  for(const name of Object.keys(helpPin.functions)){
    const fn=app.holen(name+'.toString()');
    const old=invertParentHelpFunctions(invertN01Functions({[name]:fn}))[name];
    if(name==='helpHTML')assert.equal(old,base.slice(help,end).trimEnd());
    else assert.equal(old,null,name);
    const changed=fn+' ';
    assert.equal(invertParentHelpFunctions({[name]:changed})[name],changed,name);
  }
});

test('K01 · #478 plus exactly the two approved #479 regions, in both directions',()=>{
  const file='index.html',before=reviewedU01(),worker=reviewedHelp();
  const combined=withoutN01(file,withoutF022(file,readFileSync(new URL('../../index.html',import.meta.url),'utf8')));
  assert.equal(sha(combined),k01SHA256);
  const base=invertU01File(file,before);
  assert.ok(base===invertParentHelpFile(file,worker));
  assert.ok(base===invertK01File(file,combined));
  assert.ok(before===withoutK01Help(file,combined));
  assert.ok(invertParentHelpFile(file,combined)===combined);
  assert.ok(invertU01File(file,combined)===combined);

  // Replay only the CSS insertion and the helper replacement. No diff
  // normalisation: any whitespace or unrelated change is significant.
  function swapHelp(target,from,to){
    const css='.phelpq>summary>span:first-child',style='</style>';
    const advice='// F-018-US03 · Elterntexte R02',old='function helpHTML(a){';
    const end='/* Keep the limited activity log distinct';
    function parts(html){
      const start=html.includes(advice)?advice:old;
      const at=html.indexOf(start),stop=html.indexOf(end);
      assert.ok(at>0&&stop>at);
      return [html.slice(html.includes(css)?html.indexOf(css):html.indexOf(style),html.indexOf(style)+style.length),
              html.slice(at,stop)];
    }
    const original=parts(from),replacement=parts(to);
    for(const [i,part] of original.entries()){
      assert.ok(target.includes(part));
      target=target.replace(part,()=>replacement[i]);
    }
    return target;
  }
  assert.ok(swapHelp(before,base,worker)===combined);
  assert.ok(swapHelp(combined,worker,base)===before);
  for(const snapshot of [before,worker,combined]){
    for(const inverse of [invertK01File,invertF017File,invertF018File,invertUI011File]){
      assert.ok(inverse('other.html',snapshot)===snapshot);
      for(const token of ['function basisHTML(','function helpHTML(','function parentFirstAnswer(',
        snapshot===worker?'function stuckHTML(':'function parentTaskAccess(','function standOf(',snapshot===before?'T.due(a.due)':'function parentPracticeExample(']){
        const changed=snapshot.replace(token,' '+token);
        assert.ok(changed!==snapshot&&inverse(file,changed)===changed,token);
      }
    }
  }
});

test('K01 · mutations to either feature survive the combined function guards',()=>{
  const app=appSandbox(),functions={};
  assert.deepEqual(Object.keys(helpPin.functions).filter(k=>Object.hasOwn(pinU01.functions,k)),[]);
  for(const name of ['basisHTML','helpHTML','parentPracticeExample','parentFirstAnswer','standOf'])
    functions[name]=app.holen(name+'.toString()');
  const expected=invertK01Functions(functions);
  assert.deepEqual(expected,invertParentHelpFunctions(invertU01Functions(invertN01Functions(functions))));
  for(const name of Object.keys(functions)){
    if(name==='parentFirstAnswer'||name==='standOf')assert.equal(expected[name],functions[name]);
    else assert.notEqual(expected[name],functions[name]);
    const changed={...functions,[name]:functions[name]+' '};
    for(const inverse of [invertK01Functions,invertF017Functions,invertF018Functions,invertUI011Functions])
      assert.equal(inverse(changed)[name],changed[name],name);
  }
});
