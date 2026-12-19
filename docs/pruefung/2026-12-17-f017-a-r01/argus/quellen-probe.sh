#!/bin/sh
# #467 · Argus · Vergleich der realen Funktionsquellen ohne die Inversen der historischen Tests.
# Ausführbar aus dem App-Stammverzeichnis. Bei eingechecktem Kandidaten F017_BASE explizit auf den Ausgangscommit setzen.
set -eu
node --input-type=module <<'JS'
import {appSandbox} from './tests/app-sandbox.mjs';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:12e6}).trimEnd();
const base=process.env.F017_BASE||git('rev-parse','HEAD');
const original=git('show',base+':index.html');
const current=readFileSync('index.html','utf8');
console.log('basis',base,'index',createHash('sha256').update(current).digest('hex'));
const app=appSandbox(),fn=n=>app.holen('typeof '+n+'==="function"?'+n+'.toString():null');
const expected=['assessQuest','standOf','schoolStandFor','schoolData','schoolRatings','parentKidAccess','parentKidContentAvailable','viewerGrant','myGrantFor','syncViewUser','resolveParentRouteKid','parentCounts','questsIn','isArchived','isLocked','parentQuestLink','parentQuestStatus','parentGoalProof','parentQuestAssessmentHTML','basisHTML','parentPracticeGuide','helpHTML','setQuestAvailable','parentTopicRequestNotice','glanceHTML','refreshPendingGlance','applyParentRoute','returnToParentOverview'];
expected.push(...(original.includes('function parentQuestHistory(')?['parentQuestHistory','parentQuestProof']:['parentQuestJourney','parentPracticeStatus']));
for(const n of expected){
 const src=fn(n);
 assert.ok(src&&original.includes(src)&&current.includes(src),n);
}
console.log('unchanged',expected.length,expected.join(' '));
const changed=[],names=[...original.matchAll(/^(?:async )?function (\w+)\(/gm)].map(m=>m[1]);
let compared=0;
for(const n of new Set(names)){
 const src=fn(n);
 if(!src||!current.includes(src))continue;
 compared++;
 if(!original.includes(src))changed.push(n);
}
console.log('changed declarations',changed.length,'among',compared,changed.join(' '));
assert.deepEqual(changed,['bindParentTopicLinks','parentCountsText','parentHomeHTML','legendHTML','parentSubjectHTML','scrollToRouteSec','parentHelpBody']);
assert.equal(git('diff','--name-only',base,'--','src','styleguide','werkzeug'),'');
console.log('src styleguide werkzeug unchanged');
JS
