import {appSandbox} from '../app-sandbox.mjs';
import {invertF017File} from '../f017-inversen.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {settingsPin,invertSettingsFile,invertSettingsFunctions} from '../settings-inversen.mjs';
import {glancePin,invertGlanceFile,invertGlanceFunctions} from '../glance-inversen.mjs';
const root=new URL('../../',import.meta.url);
test('#451 · exact settings and help changes, preserving every historical source guard',()=>{
  assert.equal(settingsPin.baseline,'b29b0fdebcd28fd5d2c619e681191988c8228691');
  assert.deepEqual(Object.keys(settingsPin.files),['index.html']);
  for(const [file,pin] of Object.entries(settingsPin.files)){
    const source=readFileSync(new URL(file,root),'utf8');
    const base=execFileSync('git',['show',settingsPin.baseline+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});
    assert.ok(invertSettingsFile(file,source)===base,file);
    assert.ok(invertSettingsFile(file,source+'\n')!==base,'neighbor byte');
    const lines=source.match(/[^\n]*\n|[^\n]+$/g);
    for(const {start} of pin.edits){
      const mutated=[...lines];
      mutated.splice(start,0,'/* mutation */');
      assert.ok(invertSettingsFile(file,mutated.join(''))!==base,file+' hunk '+start);
    }
    if(file==='index.html')for(const [name,info] of Object.entries(settingsPin.functions)){
      // Slice the length-pinned #451 function on its actual prior bytes.
      const prior=invertF017File(file,source);
      const match=prior.match(new RegExp('^(?:async )?function '+name+'\\(.*','m'));
      const fn=prior.slice(match.index,match.index+info.length);
      assert.equal(fn.length,info.length);
      assert.ok(invertSettingsFunctions({[name]:fn})[name]===info.before,name);
      assert.ok(invertSettingsFunctions({[name]:fn+' '})[name]!==info.before,name+' mutated');
    }
  }
});

test('#451 + #453 · removing the menu preserves the confirmed forecast until the overview is reversed',()=>{
  const file='index.html';
  const source=readFileSync(new URL(file,root),'utf8');
  const historical=execFileSync('git',['show',glancePin.baseline+':'+file],{cwd:root,encoding:'utf8',maxBuffer:12e6});
  assert.equal(settingsPin.files[file].beforeSHA256,glancePin.files[file].afterSHA256);
  assert.ok(invertGlanceFile(file,source)===historical,'both inverses on the combined file');

  // Both changes touch renderSheets. The first inverse must keep the visit binding.
  const start=source.indexOf('function renderSheets(){');
  assert.ok(start>=0);
  const renderSheets=appSandbox().holen('renderSheets.toString()');
  assert.ok(source.startsWith(renderSheets,start));
  const binding='pendingGlances.set(pending,glanceVisit.base[glanceId()])';
  const withoutMenu=invertSettingsFunctions({renderSheets}).renderSheets;
  assert.ok(renderSheets.includes(binding)&&withoutMenu.includes(binding));
  assert.ok(invertGlanceFunctions({renderSheets}).renderSheets===glancePin.functions.renderSheets.before);

  // A foreign edit inside the shared function must survive both guards unchanged.
  const corrupt=text=>text.replace(binding,'pendingGlances.set(pending,null)');
  const changed=corrupt(source);
  assert.ok(changed!==source);
  assert.ok(invertSettingsFile(file,changed)===changed);
  assert.ok(invertGlanceFile(file,changed)===changed);
  assert.ok(invertGlanceFunctions({renderSheets:corrupt(renderSheets)}).renderSheets===corrupt(renderSheets));
});
