// PI 07 · BQ-PI07-E01 · D-06 R03, with the exact R02 stand as comparison.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {appSandbox} from '../app-sandbox.mjs';
import {moduleEinsetzen} from '../../werkzeug/module.mjs';
import {reviewedD06R02,withoutD06R03,invertD06R03Functions} from '../d06-inversen.mjs';
import {withoutDU01,reviewedN01} from '../d-u01-inversen.mjs';
import {projectI02} from '../i02-inversen.mjs';
import pin from '../fixtures/d06-r03-allowance.json' with {type:'json'};

test('#456 · D-06 R03 exact R02 inverse and single-mutation controls',()=>{
  const text=projectI02('index.html',readFileSync(new URL('../../index.html',import.meta.url),'utf8'),499);
  const hash=s=>createHash('sha256').update(s).digest('hex');
  assert.equal(pin.baseline,'03049abe7029518dd2a8ded8fade35686468b18e');
  assert.equal(hash(text),pin.after);
  assert.equal(hash(withoutD06R03('index.html',text)),pin.before);
  assert.equal(hash(withoutDU01('index.html',text)),hash(reviewedN01()));
  assert.equal(hash(withoutD06R03('other',text)),pin.after);
  const old=reviewedD06R02();
  const prior=appSandbox({anpassen:()=>moduleEinsetzen(old)});
  const current=appSandbox({anpassen:()=>moduleEinsetzen(text)});
  for(const [name,{after,range}] of Object.entries(pin.functions)){
    const actual=current.holen(name+'.toString()');
    assert.equal(hash(actual),after,name);
    const original=prior.holen('typeof '+name+'==="function"?'+name+'.toString():null');
    assert.equal(range?old.slice(...range):null,original,name);
    assert.equal(invertD06R03Functions({[name]:actual})[name],original,name);
    assert.equal(invertD06R03Functions({[name]:actual+' '})[name],actual+' ',name);
    const changed=text.replace(actual,()=>actual+' ');
    assert.ok(changed!==text&&withoutDU01('index.html',changed)===changed,name);
  }
  for(const name of ['assessQuest','standOf','kidRead','kidWrite']){
    const changed=text.replace('function '+name+'(','function '+name+' (');
    assert.ok(changed!==text&&withoutDU01('index.html',changed)===changed,name);
  }
});
