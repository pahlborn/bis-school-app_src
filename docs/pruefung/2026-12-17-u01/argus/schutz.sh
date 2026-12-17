#!/bin/sh
# U01 · Quellvergleich gegen die technische Abnahme I01. Alle Mutationen nur im Speicher.
set -eu
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {appSandbox} from './tests/app-sandbox.mjs';
import {invertUI011File,invertUI011Functions} from './tests/ui-011-inversen.mjs';
import {invertF017File,invertF017Functions} from './tests/f017-inversen.mjs';
import {invertF018File,invertF018Functions} from './tests/f018-inversen.mjs';
const prior='3967a661cf022ccc6b5e02f78a620fac4f1bfd63';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:12e6});
const hash=x=>createHash('sha256').update(x).digest('hex');
const head=git('rev-parse','HEAD').trim(),src=readFileSync('index.html','utf8'),base=git('show',prior+':index.html');
console.log('HEAD',head,'index',hash(src),process.version);
assert.equal(hash(base),'8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d');
assert.ok(src===git('show',head+':index.html'));
const path='src/module/tagesinhalte.mjs',json='docs/inhalte/explain-it-daily-365.json';
const daily=readFileSync(path,'utf8'),questions=readFileSync(json,'utf8');
assert.equal(git('diff','--name-only',prior,'--','src','werkzeug','docs/inhalte',':(exclude)'+path),'');
assert.ok(git('show',prior+':'+json)===questions);
assert.equal(JSON.parse(questions).items.length,365);
const selector=/export function dailyContent\([\s\S]*?\n\}/;
const original=git('show',prior+':'+path).match(selector)[0];
assert.ok(daily.match(selector)[0]===original);
console.log('365 Fragen',hash(questions),'Tagesauswahl',hash(original),'src außer tagesinhalte.mjs, werkzeug und docs/inhalte gleich');
const get=appSandbox().holen,fn=n=>get('typeof '+n+'==="function"?'+n+'.toString():null');
const protect={
  Lernen:'assessQuest standOf yearLevelEv schoolStandFor schoolData schoolRatings questsIn isArchived isLocked gapVisibleClosures parentFirstAnswer daysBetween parentGoalProof parentQuestStatus setQuestAvailable focusTopics focusAuto adaptRound score observeAttempt showExample showHint showWorked classTopics gapProgress',
  Rollen:'parentKidAccess parentKidContentAvailable viewerGrant myGrantFor syncViewUser resolveParentRouteKid grantsExpire grantLog kidChoices kidHasData isTeacher contentCanVote contentParentCanRead extraOn',
  Speicher:'kidRead kidWrite evKindLog evKindSichtLog evKindZielLog evKindPendingLog evKindNeuLaden evNeuLaden evLesen eventWho eventHook childStoreKeys',
  Abgleich:'kontoAbgleich kontoAbgleichLauf kontoPlanen kontoFehlerklasse kontoNachAbgleich',
  Blick:'glanceTitle glanceActivity glanceBase glanceNow glanceNews glanceRecent glanceGoal glanceConfirmed'
};
for(const [area,list] of Object.entries(protect)){
 const names=list.split(' '),fail=names.filter(name=>{const code=fn(name);return !code||!base.includes(code)||!src.includes(code)});
 assert.deepEqual(fail,[],area+' '+fail);
 console.log(area,names.length,list);
}
const entries=[['f017',invertF017File,invertF017Functions],['f018',invertF018File,invertF018Functions],['ui-011',invertUI011File,invertUI011Functions]];
const seen=new Set(),active={};
for(const [id,file,fns] of entries){
 const old=JSON.parse(git('show',prior+':tests/fixtures/'+id+'-allowance.json')),before=git('show',old.baseline+':index.html');
 assert.equal(hash(before),old.beforeSHA256);
 assert.ok(file('index.html',src)===before,id+' Datei');
 assert.ok(file('other.html',src)===src,id+' falscher Pfad');
 for(const [name,rule] of Object.entries(old.functions)){
   const current=fn(name),prev=rule.length?before.slice(rule.start,rule.start+rule.length):null;
   assert.ok(fns({[name]:current})[name]===prev,id+' '+name);
   assert.ok(invertUI011Functions({[name]:current})[name]===prev,id+' Kette '+name);
   const broken=(current??'')+' ';
   assert.equal(fns({[name]:broken})[name],broken);
   assert.equal(invertUI011Functions({[name]:broken})[name],broken);
   seen.add(name);active[name]=current;
 }
 const markers=['function parentMark(','function parentQuestHistory(','function parentSubjectHTML(','function standOf(','function glanceHTML(','function syncViewUser(','#pWhere .pname','.qh-history','.pqmilestone:is(.secure,.extending)','function kontoAbgleichLauf(','function observeAttempt(','function startParentPreview(','function parentKidAccess('];
 for(const target of markers){
   const mutated=src.replace(target,target+' ');
   assert.ok(src!==mutated&&file('index.html',mutated)===mutated,id+' '+target);
 }
 console.log(id,'Rückführung',Object.keys(old.functions).length,'Einzelmutationen Datei',markers.length);
}
for(const name of seen){
 const broken={...active,[name]:(active[name]??'')+' '};
 const result=invertUI011Functions(broken);
 assert.equal(result[name],broken[name],name);
 for(const other of seen)if(name!==other)assert.notEqual(result[other],broken[other],other);
}
console.log('Einzelne Abweichungen im vollständigen Satz erkannt',seen.size,'von',seen.size);
JS
