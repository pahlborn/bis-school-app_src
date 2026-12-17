#!/bin/sh
# #462 · Argus. Direkter Vergleich mit dem ursprünglichen PR, ohne Inversen.
set -eu
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {appSandbox,stellbareUhr} from './tests/app-sandbox.mjs';
import {ausV1,kontenEinsetzen} from './werkzeug/konten.mjs';
import {schuleEinsetzen} from './werkzeug/schule.mjs';
import {input,cases} from './docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:12e6});
const base='0424d0ea4ae18db1bcba8e50ac3ef53762384f34';
const original=git('show',base+':index.html');
const current=readFileSync('index.html','utf8');
const hash=x=>createHash('sha256').update(x).digest('hex');
console.log('basis',base,hash(original),'index',hash(current));
assert.equal(hash(original),'11cc4b867aa33c871e3a844aaa51920bf563ae4de16b35f148e64ec30593f4b3');
const app=appSandbox(),fn=n=>app.holen('typeof '+n+'==="function"?'+n+'.toString():null');
const protectedNames=['assessQuest','standOf','yearLevelEv','schoolStandFor','schoolData','schoolRatings','parentKidAccess','parentKidContentAvailable','viewerGrant','myGrantFor','syncViewUser','resolveParentRouteKid','parentCounts','questsIn','isArchived','isLocked','parentQuestLink','parentQuestStatus','parentGoalProof','parentQuestAssessmentHTML','parentQuestProof','parentPracticeGuide','helpHTML','setQuestAvailable','parentTopicRequestNotice','glanceHTML','refreshPendingGlance','applyParentRoute','returnToParentOverview','gapVisibleClosures','gapJourneyHTML','parentPauseMoon','parentRecordedDay','parentFirstAnswer','daysBetween'];
for(const n of protectedNames){
 const src=fn(n);
 assert.ok(src&&original.includes(src)&&current.includes(src),n);
}
console.log('unverändert',protectedNames.length,protectedNames.join(' '));
const changed=[],names=[...original.matchAll(/^(?:async )?function (\w+)\(/gm)].map(m=>m[1]);
let compared=0;
for(const n of new Set(names)){
 const src=fn(n);
 if(!src||!current.includes(src))continue;
 compared++;
 if(!original.includes(src))changed.push(n);
}
console.log('geänderte Funktionsdeklarationen',changed.length,'von',compared,changed.join(' '));
assert.equal(git('diff','--name-only',base,'--','src','styleguide','werkzeug','docs/pruefung/2026-12-16-f018-r02/f018-fixture.mjs'),'');
console.log('src styleguide werkzeug fixture unverändert (versionierte Dateien)');
const accounts=ausV1({users:[{user:'kind',role:'student',start:{salt:Array(16).fill(1),hash:'00'.repeat(32)}},{user:'eltern',role:'parent',kinder:['kind'],start:{salt:Array(16).fill(2),hash:'11'.repeat(32)}}]});
const whole=[];
for(const id of Object.keys(cases)){
 const {tasks,data}=input(id),school={asOf:'2026-12-13',tasks};
 const get=appSandbox({seed:18,uhr:stellbareUhr(Date.parse('2026-12-13T12:00Z')),bauart:'live',
   anpassen:h=>schuleEinsetzen(kontenEinsetzen(h,accounts),{version:1,kinder:{kind:school}},accounts).toString('utf8')}).holen;
 const store=get('store');
 store.set('session',{user:'kind',id:accounts.users.find(x=>x.user==='kind').id});
 for(const [k,v] of Object.entries(data))store.set(k,v);
 for(const lang of ['de','en']){
   store.set(get('langKey')(),lang);
   const k='numbers',a=get('assessQuest')(k),s=get('schoolStandFor')(k),p=get('parentGoalProof')(k);
   const card=get('parentQuestHistory')(a,s,p)+get('parentQuestAssessmentHTML')(k,'M-N1',s)+get('parentQuestProof')(k,a,p)+get('basisHTML')(a,p)+get('parentPracticeGuide')(a,p)+get('helpHTML')(a);
   whole.push([id,lang,card]);
   if(lang==='de')console.log(id,[...card.matchAll(/data-milestone="([^"]+)"/g)].map(m=>m[1]).join(',')||'-',a.level,card.match(/data-grade-percent>([^<]+)/)?.[1]||'-',card.match(/data-moon="([^"]+)/)?.[1]||'-');
 }
}
console.log('Kartenfragmente',whole.length,hash(JSON.stringify(whole)));
JS
