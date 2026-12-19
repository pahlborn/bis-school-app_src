import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {appSandbox} from '../app-sandbox.mjs';
import {pin017,invertF017File,invertF017Functions} from '../f017-inversen.mjs';

test('#467 F-017 · protect the entire source, including neighbours and individual functions',()=>{
  assert.equal(pin017.baseline,'793b95c5291056023b617595c33992253082731e');
  assert.equal(pin017.beforeSHA256,'c8aa775b87de281b4a584f64d2bc75efa38d0f174fe74c3c1236173577d39ba8');
  const source=readFileSync(new URL('../../index.html',import.meta.url),'utf8');
  const base=invertF017File('index.html',source);
  assert.ok(base!==source);
  for(const part of ['function glanceHTML(', 'function questProgress(', '#pGlance','function parentMark(','function assessQuest(','function schoolStandFor(','#pWhere .pname']){
    const mutation=source.replace(part,part+' ');
    assert.ok(mutation!==source&&invertF017File('index.html',mutation)===mutation,part);
  }
  const app=appSandbox();
  for(const [name,pin] of Object.entries(pin017.functions)){
    const fn=app.holen('typeof '+name+'==="function"?'+name+'.toString():null');
    const old=invertF017Functions({[name]:fn})[name];
    assert.notEqual(old,fn,name);
    if(pin.length)assert.ok(old.startsWith('function '+name+'(')&&base.includes(old),name);
    else assert.equal(old,null,name);
    const mutation=fn+' ';
    assert.equal(invertF017Functions({[name]:mutation})[name],mutation,name);
  }
});
