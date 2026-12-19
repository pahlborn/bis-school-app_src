import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {appSandbox} from '../app-sandbox.mjs';
import {pin018,invertF018File,invertF018Functions} from '../f018-inversen.mjs';

test('#440 F-018 · protect the entire source, including neighbours and individual functions',()=>{
  assert.equal(pin018.baseline,'227c78e954d4f44bb9a4774f4573ce4f2c462e39');
  assert.equal(pin018.beforeSHA256,'c8aa775b87de281b4a584f64d2bc75efa38d0f174fe74c3c1236173577d39ba8');
  const source=readFileSync(new URL('../../index.html',import.meta.url),'utf8');
  const base=invertF018File('index.html',source);
  assert.ok(base!==source);
  for(const part of ['function glanceHTML(', 'function questProgress(', 'parentQuestResult(']){
    const mutation=source.replace(part,part+' ');
    assert.ok(mutation!==source&&invertF018File('index.html',mutation)===mutation,part);
  }
  const app=appSandbox();
  for(const [name,pin] of Object.entries(pin018.functions)){
    const fn=app.holen('typeof '+name+'==="function"?'+name+'.toString():null');
    const old=invertF018Functions({[name]:fn})[name];
    assert.notEqual(old,fn,name);
    if(pin.length)assert.ok(old.startsWith('function '+name+'(')&&base.includes(old),name);
    else assert.equal(old,null,name);
    const mutation=fn+' ';
    assert.equal(invertF018Functions({[name]:mutation})[name],mutation,name);
  }
});
