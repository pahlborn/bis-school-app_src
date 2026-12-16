import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {appSandbox} from '../app-sandbox.mjs';
import {pin011,invertUI011File,invertUI011Functions} from '../ui-011-inversen.mjs';

test('#457 · protect the entire source, including neighbours and individual functions',()=>{
  assert.equal(pin011.baseline,'955e9748323b9f2dcf8836f659a9fbcb032f8c3a');
  assert.equal(pin011.beforeSHA256,'a626d081812ab09b84624b395812df029607d74672209805f8143bac142e0ef7');
  const source=readFileSync(new URL('../../index.html',import.meta.url),'utf8');
  const base=invertUI011File('index.html',source);
  assert.ok(base!==source);
  for(const part of ['function glanceHTML(', 'function questProgress(', '#pGlance']){
    const mutation=source.replace(part,part+' ');
    assert.ok(mutation!==source&&invertUI011File('index.html',mutation)===mutation,part);
  }
  const app=appSandbox();
  for(const [name,pin] of Object.entries(pin011.functions)){
    const fn=app.holen('typeof '+name+'==="function"?'+name+'.toString():null');
    const old=invertUI011Functions({[name]:fn})[name];
    assert.notEqual(old,fn,name);
    if(pin.length)assert.ok(old.startsWith('function '+name+'(')&&base.includes(old),name);
    else assert.equal(old,null,name);
    const mutation=fn+' ';
    assert.equal(invertUI011Functions({[name]:mutation})[name],mutation,name);
  }
});
