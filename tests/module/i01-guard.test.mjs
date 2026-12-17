import {helpPin,invertParentHelpFile,invertParentHelpFunctions} from '../parent-help-inversen.mjs';
// I01 · Both changes start at the same application bytes and share one renderer.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {appSandbox} from '../app-sandbox.mjs';
import {pin017,invertF017File,invertF017Functions} from '../f017-inversen.mjs';
import {pin018,invertF018File,invertF018Functions} from '../f018-inversen.mjs';
import {pin011,invertUI011File,invertUI011Functions} from '../ui-011-inversen.mjs';

const sha=s=>createHash('sha256').update(s).digest('hex');
test('I01 · beide Quellprüfungen erkennen nur die gemeinsame Fassung mit sichtbarem Erfolg',()=>{
  const joint='8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d';
  assert.equal(pin017.afterSHA256,joint);
  assert.equal(pin018.afterSHA256,joint);
  assert.equal(pin017.beforeSHA256,pin011.afterSHA256);
  assert.equal(pin018.beforeSHA256,pin011.afterSHA256);
  const html=readFileSync(new URL('../../index.html',import.meta.url),'utf8');
  assert.equal(sha(invertParentHelpFile('index.html',html)),joint);
  for(const inverse of [invertF017File,invertF018File]){
    assert.equal(sha(inverse('index.html',html)),pin011.afterSHA256);
    assert.ok(inverse('other.html',html)===html);
  }
  assert.equal(sha(invertUI011File('index.html',html)),pin011.beforeSHA256);
  for(const target of ['#pWhere .pname','.pqmilestone:is(.secure,.extending)','.qh-before','function parentSubjectHTML(','function standOf(']){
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
  const html=readFileSync(new URL('../../index.html',import.meta.url),'utf8');
  assert.equal(sha(html),helpPin.afterSHA256);
  const base=invertParentHelpFile('index.html',html);
  assert.ok(base!==html);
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
    const old=invertParentHelpFunctions({[name]:fn})[name];
    if(name==='helpHTML')assert.equal(old,base.slice(help,end).trimEnd());
    else assert.equal(old,null,name);
    const changed=fn+' ';
    assert.equal(invertParentHelpFunctions({[name]:changed})[name],changed,name);
  }
});
