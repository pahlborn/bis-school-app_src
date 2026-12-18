import {invertDU01Functions} from '../d-u01-inversen.mjs';
import {withoutK01Help} from '../k01-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {appSandbox} from '../app-sandbox.mjs';
import {pinU01,invertU01File,invertU01Functions} from '../u01-inversen.mjs';

test('#477 · only exact U01 sources and methods project to the reviewed I01 input',()=>{
  assert.equal(pinU01.baseline,'3967a661cf022ccc6b5e02f78a620fac4f1bfd63');
  const hash=s=>createHash('sha256').update(s).digest('hex');
  for(const [file,before] of Object.entries({
    'index.html':'8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d',
    'src/module/tagesinhalte.mjs':'b07b802f5c2e8df5b21619fedf233a6dffdb94f2e5a0a9ee9768d13d802eedfd'
  })){
    const text=withoutK01Help(file,readFileSync(new URL('../../'+file,import.meta.url),'utf8'));
    assert.equal(hash(text),pinU01.files[file].afterSHA256);
    assert.equal(hash(invertU01File(file,text)),before);
    assert.ok(invertU01File('other',text)===text);
    const targets=file==='index.html'?['kontoAbgleichLauf(','pContentFeedback','function standOf(','function helpHTML(','function basisHTML(','function parentTaskAccess(','function renderSheets(','function glanceHTML(']:['function dailyContent(','function explainHTML('];
    for(const target of targets){
      const mutated=text.replace(target,target+' ');
      assert.ok(mutated!==text&&invertU01File(file,mutated)===mutated,target);
    }
  }
  const app=appSandbox(),read=name=>app.holen(name+'.toString()');
  for(const [name,pin] of Object.entries(pinU01.functions)){
    const fn=invertDU01Functions({[name]:read(name)})[name],before=invertU01Functions({[name]:fn})[name];
    assert.equal(hash(fn),pin.afterSHA256);
    assert.notEqual(before,fn,name);
    if(pin.length)assert.ok(before.includes('function '+name+'('),name);
    else assert.equal(before,null,name);
    const changed=fn+' ';
    assert.equal(invertU01Functions({[name]:changed})[name],changed,name);
  }
  for(const name of ['standOf','helpHTML','assessQuest','glanceHTML']){
    const fn=read(name);
    assert.equal(invertU01Functions({[name]:fn})[name],fn);
  }
});
