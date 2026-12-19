import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {appSandbox} from '../app-sandbox.mjs';
import {moduleEinsetzen} from '../../werkzeug/module.mjs';
import {invertK01File,invertK01Functions} from '../k01-inversen.mjs';
import {pin022,beforeF022,withoutF022,invertF022Functions} from '../f022-inversen.mjs';
import {projectI02} from '../i02-inversen.mjs';

const sha=s=>createHash('sha256').update(s).digest('hex');
test('#477 F-022 · project only this exact source and preserve changes inside and outside the feature',()=>{
  assert.equal(pin022.baseline,'0950d3b49ab1875939fa012a6770863e1f69c7dc');
  assert.equal(pin022.beforeSHA256,'b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206');
  const file='index.html',now=projectI02(file,readFileSync(new URL('../../index.html',import.meta.url),'utf8'),482),before=beforeF022();
  assert.equal(sha(now),pin022.afterSHA256);
  assert.notEqual(pin022.afterSHA256,pin022.beforeSHA256);
  assert.ok(withoutF022(file,now)===before);
  assert.ok(withoutF022('other',now)===now);
  assert.ok(invertK01File(file,now)===invertK01File(file,before));
  for(const key of ['data-goal-status','function questMarker(','function standOf(','function parentPracticeExample(']){
    const mutation=now.replace(key,key+' ');
    assert.ok(mutation!==now&&withoutF022(file,mutation)===mutation&&invertK01File(file,mutation)===mutation,key);
  }
});

test('#477 F-022 · exact original bodies including all untouched declarations and new helpers',()=>{
  const read=holen=>name=>holen('typeof '+name+'==="function"?'+name+'.toString():null');
  const before=beforeF022(),now=projectI02('index.html',readFileSync(new URL('../../index.html',import.meta.url),'utf8'),482);
  const old=read(appSandbox({bauart:'live',anpassen:()=>moduleEinsetzen(before)}).holen);
  const current=read(appSandbox({bauart:'live',anpassen:()=>moduleEinsetzen(now)}).holen);
  const names=s=>Array.from(s.matchAll(/^(?:async )?function ([\w$]+)\(/gm),m=>m[1]);
  // Independently rebuild the old source. The hash alone must not permit
  // a new line in unrelated code when a future presentation change is pinned.
  const changed=[],edits=[];
  function undo(added,original=''){
    const start=now.indexOf(added);
    assert.ok(start>=0&&start===now.lastIndexOf(added),added.slice(0,40));
    edits.push({start,end:start+added.length,original});
  }
  undo('svg[data-goal-status]{display:inline-block;vertical-align:middle;flex:none;margin-inline-end:.25em}\n');
  undo('#aboutBody .pquest [data-part="proof"]>summary>span{flex:1;min-width:0}\n');
  undo('// #477 F-022 · presentation only. Never close a goal while reading its status.\n');
  undo('// The existing row can also list secondary mappings. Only its main quests supply evidence.\n');
  undo('Unter „Aufgabensteuerung“ können Sie auf „Manuell“','Unter „🎯 Aufgabensteuerung“ können Sie auf „Manuell“');
  undo('Under “Practice settings” you can switch to “Manual”','Under “🎯 Practice settings” you can switch to “Manual”');
  for(const name of new Set([...names(before),...names(now)])){
    const a=old(name),b=current(name);
    if(a===b)continue;
    changed.push(name);
    undo(a?b:b+'\n',a||'');
    assert.ok(b&&now.includes(b),name);
    assert.equal(invertF022Functions({[name]:b})[name],a,name);
    const mutation=b+' ';
    assert.equal(invertK01Functions({[name]:mutation})[name],mutation,name);
  }
  assert.deepEqual(changed.sort(),Object.keys(pin022.functions).sort());
  assert.deepEqual(changed,[
    'gapJourneyHTML','gapsSubjectHTML','glanceGoal','goalGroup',
    'goalLegend','goalLine','goalStatus','goalSymbol',
    'legendHTML','parentGoalProof','parentHelpBody','parentHomeHTML',
    'parentManualHTML','parentQuestProof','parentSubjectHTML','practiceClosedGoalsHTML',
    'practiceGoalHTML','practiceGoalIcon','practiceSettingsHTML','questCard',
    'questMarker','schoolStandardEffectHTML'
  ]);
  let rebuilt='',cursor=0;
  for(const {start,end,original} of edits.sort((a,b)=>a.start-b.start)){
    assert.ok(start>=cursor);
    rebuilt+=now.slice(cursor,start)+original;
    cursor=end;
  }
  assert.ok(rebuilt+now.slice(cursor)===before,'unexpected source change outside F-022');
});
