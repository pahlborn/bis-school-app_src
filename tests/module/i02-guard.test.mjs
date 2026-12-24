// #477 I02 · Check the exact ordered integration independently of the inverse.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {beforeF022} from '../f022-inversen.mjs';
import {invertI02Functions,projectI02} from '../i02-inversen.mjs';
import {withoutI02} from '../n01-inversen.mjs';
import {withoutU03,invertU03Functions} from '../u03-inversen.mjs';

const root=new URL('../../',import.meta.url);
const branches=[
  [482,'be361a53fadf478b4a5e0a49f8583643f83c3b5f'],
  [486,'c5b714636d9e21ff93d8cf8c62690c4bc7630df6'],
  [499,'2b9339de696fd1146d98d5885503a94bad5e61d5'],
];
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:12e6});
const source=()=>readFileSync(new URL('index.html',root),'utf8');

test('#477 I02 · replay each approved delta exactly and reject foreign bytes',t=>{
  const file='index.html',actual=source(),original=beforeF022();
  const dir=mkdtempSync(join(tmpdir(),'bq-i02-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const base=join(dir,'base.html'),current=join(dir,'current.html'),branch=join(dir,'branch.html');
  writeFileSync(base,original);
  let merged=original;
  for(const [id,revision] of branches){
    const expected=git('show',revision+':'+file);
    writeFileSync(current,merged);
    writeFileSync(branch,expected);
    merged=git('merge-file','--stdout',current,base,branch);
    assert.ok(projectI02(file,actual,id)===expected,`exact #${id} bytes`);
    assert.ok(projectI02('other.html',actual,id)===actual,`foreign path for #${id}`);
  }
  assert.ok(withoutU03(file,actual)===merged,'every I02 index byte equals the ordered replay');
  assert.ok(withoutI02(file,actual)===original,'every #478 byte restored');

  for(const point of ['data-goal-status','function activeSheet(','function parentTaskAccess(','function standOf(','function parentQuestPracticed(','function d06KeepPress(','function parentSyncTimes(','function parentSyncMayRetry(','function bindParentSyncNotice(','function parentQuestUnlockScope(','class="phow bq-notice"\':\'\'} data-parent-load-notice']){
    const changed=actual.replace(point,()=>point+' ');
    assert.ok(changed!==actual,point);
    for(const [id] of branches)assert.ok(projectI02(file,changed,id)===changed,`#${id} ${point}`);
    assert.ok(withoutI02(file,changed)===changed,point);
  }
});

test('#477 I02 · combined bodies invert exactly and retain single-byte mutations',()=>{
  const actual=source(),original=beforeF022();
  for(const name of ['parentHomeHTML','parentHelpBody','renderSheets']){
    const declaration=new RegExp('^function '+name+'[(].*?^}','ms');
    const fn=actual.match(declaration)[0],before=original.match(declaration)[0];
    assert.notEqual(fn,before,name);
    assert.equal(invertI02Functions({[name]:fn})[name],before,name);
    const changed=fn+' ';
    assert.equal(invertI02Functions({[name]:changed})[name],changed,name);
    assert.equal(invertU03Functions({[name]:changed})[name],changed,name);
  }
  const loading=actual.match(/^function parentLoadingHTML[(].*?^}/ms)[0];
  const originalLoading=git('show','a1c68a3178bd03ec739cebbd51409d001e1b621b:index.html').match(/^function parentLoadingHTML[(].*?^}/ms)[0];
  assert.equal(invertU03Functions({parentLoadingHTML:loading}).parentLoadingHTML,originalLoading);
  const changedLoading=loading.replace('phow bq-notice','phow');
  assert.notEqual(changedLoading,loading,'the Info class mutation changes the live function');
  assert.equal(invertU03Functions({parentLoadingHTML:changedLoading}).parentLoadingHTML,changedLoading);
});

import {appSandbox} from '../app-sandbox.mjs';
import {moduleEinsetzen} from '../../werkzeug/module.mjs';
import pin417 from '../fixtures/bq-417-i03.json' with {type:'json'};
import {without417,restore417,invert417Functions} from '../bq-417-i03-inversen.mjs';

test('#473 I03 · restore every Build 417 byte, independently check each changed function and reject foreign changes',()=>{
  const file='index.html',now=source(),before=git('show',pin417.baseline+':'+file);
  assert.ok(now!==before&&without417(file,now)===before);
  assert.ok(without417('other.html',now)===now);
  const transport='src/module/github.mjs';
  const client=readFileSync(new URL(transport,root),'utf8');
  assert.ok(without417(transport,client)===git('show',pin417.baseline+':'+transport));
  for(const key of ['status===401', "ursache:'geraetezugang'",'status>=500']){
    const changed=client.replace(key,key+' ');
    assert.ok(changed!==client&&without417(transport,changed)===changed,key);
  }
  assert.ok(without417(file,client)===client);

  const lines=now.split('\n');
  for(const [id,,,line] of pin417.edits){
    const changed=lines.with(line-1,lines[line-1]+' ').join('\n');
    assert.ok(without417(file,changed)===changed,id+' '+line);
    assert.throws(()=>restore417(changed),{name:'AssertionError'},id+' '+line);
  }
  const foreign=now.replace('function standOf(','function standOf( ');
  assert.ok(foreign!==now&&without417(file,foreign)===foreign);
  assert.throws(()=>restore417(foreign),/foreign byte/);

  const read=text=>{
    const {holen}=appSandbox({bauart:'live',anpassen:()=>moduleEinsetzen(text)});
    return name=>holen('typeof '+name+'==="function"?'+name+'.toString():null');
  };
  const names=text=>Array.from(text.matchAll(/^(?:async )?function ([\w$]+)\(/gm),m=>m[1]);
  const old=read(before),current=read(now),changed=[];
  for(const name of new Set([...names(before),...names(now)])){
    const a=old(name),b=current(name);
    if(a===b)continue;
    changed.push(name);
    assert.equal(invert417Functions({[name]:b})[name],a,name);
    assert.equal(invert417Functions({[name]:b+' '})[name],b+' ',name);
  }
  assert.deepEqual(changed.sort(),[...Object.keys(pin417.functions),'scopedSyncRejections','syncRejectionsHTML'].sort());
});
