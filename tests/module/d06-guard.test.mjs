// PI 07 · BQ-PI07-E01 · D-06 R02, including the cumulative R01 delta.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {appSandbox} from '../app-sandbox.mjs';
import {moduleEinsetzen} from '../../werkzeug/module.mjs';
import {withoutD06,invertD06Functions,reviewedDU01,withoutD06R03,invertD06R03Functions} from '../d06-inversen.mjs';
import {withoutDU01,reviewedN01} from '../d-u01-inversen.mjs';
import {projectI02} from '../i02-inversen.mjs';
import pin from '../fixtures/d06-allowance.json' with {type:'json'};

test('#456 · D-06 exact D-U01 inverse and single-mutation controls',()=>{
  const branch=projectI02('index.html',readFileSync(new URL('../../index.html',import.meta.url),'utf8'),499);
  const text=withoutD06R03('index.html',branch);
  const hash=s=>createHash('sha256').update(s).digest('hex');
  assert.equal(pin.baseline,'f12f53c5f8c950f94196edbdff2444e2b3e5b872');
  assert.equal(hash(text),pin.after);
  assert.equal(hash(withoutD06('index.html',text)),pin.before);
  assert.equal(hash(withoutDU01('index.html',text)),hash(reviewedN01()));
  assert.equal(hash(withoutD06('other',text)),pin.after);
  const old=reviewedDU01();
  const prior=appSandbox({anpassen:()=>moduleEinsetzen(old)});
  const current=appSandbox({anpassen:()=>moduleEinsetzen(branch)});
  for(const [name,{after,range}] of Object.entries(pin.functions)){
    const actual=invertD06R03Functions({[name]:current.holen(name+'.toString()')})[name];
    assert.equal(hash(actual),after,name);
    const original=prior.holen('typeof '+name+'==="function"?'+name+'.toString():null');
    assert.equal(range?old.slice(...range):null,original,name);
    assert.equal(invertD06Functions({[name]:actual})[name],original,name);
    assert.equal(invertD06Functions({[name]:actual+' '})[name],actual+' ',name);
    const changed=text.replace(actual,()=>actual+' ');
    assert.ok(changed!==text&&withoutDU01('index.html',changed)===changed,name);
  }
  for(const name of ['assessQuest','standOf','kidRead','kidWrite']){
    const changed=text.replace('function '+name+'(','function '+name+' (');
    assert.ok(changed!==text&&withoutDU01('index.html',changed)===changed,name);
  }
});
