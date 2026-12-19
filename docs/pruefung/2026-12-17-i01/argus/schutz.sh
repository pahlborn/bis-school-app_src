#!/bin/sh
# I01 · unabhängiger Quellvergleich, ab App-Wurzel mit lokaler Git-Historie.
# Änderungen für die Gegenprobe existieren ausschließlich im Arbeitsspeicher.
set -eu
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {appSandbox} from './tests/app-sandbox.mjs';
import {invertUI011File,invertUI011Functions,pin011} from './tests/ui-011-inversen.mjs';
import {invertF017File,invertF017Functions,pin017} from './tests/f017-inversen.mjs';
import {invertF018File,invertF018Functions,pin018} from './tests/f018-inversen.mjs';
const main='793b95c5291056023b617595c33992253082731e',a='07d78aa20f405febb91826bbf759e8f0414bdedb',b='ec79f318096b6606a1bce6aa76fc8ce038987fbe';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:12e6});
const hash=x=>createHash('sha256').update(x).digest('hex');
const head=git('rev-parse','HEAD').trim(),src=readFileSync('index.html','utf8'),base=git('show',main+':index.html');
console.log('HEAD',head,'index',hash(src),process.version);
assert.equal(hash(src),'4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d');
assert.ok(src===git('show',head+':index.html'));
assert.equal(git('diff','--name-only',main,head,'--','src','styleguide','werkzeug'),'');
const get=appSandbox().holen,fn=n=>get('typeof '+n+'==="function"?'+n+'.toString():null');
const protect=['assessQuest','standOf','yearLevelEv','schoolStandFor','schoolData','schoolRatings','parentKidAccess','parentKidContentAvailable','viewerGrant','myGrantFor','syncViewUser','resolveParentRouteKid','parentCounts','questsIn','isArchived','isLocked','parentQuestLink','parentQuestStatus','parentGoalProof','setQuestAvailable','parentTopicRequestNotice','glanceHTML','refreshPendingGlance','applyParentRoute','returnToParentOverview','gapVisibleClosures','parentFirstAnswer','daysBetween'];
for(const name of protect)assert.ok(fn(name)&&base.includes(fn(name))&&src.includes(fn(name)),name);
console.log('wie main',protect.length,protect.join(' '));
const raw=(rev,path)=>JSON.parse(git('show',rev+':tests/fixtures/'+path+'-allowance.json'));
const entries=[['F017',a,'f017',pin017,invertF017File,invertF017Functions],['F018',b,'f018',pin018,invertF018File,invertF018Functions],['UI011',main,'ui-011',pin011,invertUI011File,invertUI011Functions]];
const seen=new Set(),active={};
for(const [id,rev,key,pin,file,fns] of entries){
 const old=raw(rev,key),before=git('show',old.baseline+':index.html');
 assert.deepEqual(Object.keys(pin.functions).sort(),Object.keys(old.functions).sort());
 assert.equal(pin.baseline,old.baseline);
 assert.equal(pin.beforeSHA256,hash(before));
 assert.ok(file('index.html',src)===before,id+' Datei');
 assert.ok(file('other.html',src)===src,id+' falscher Pfad');
 const changed=[];
 for(const [name,rule] of Object.entries(old.functions)){
   const current=fn(name),prev=rule.length?before.slice(rule.start,rule.start+rule.length):null;
   const single=current===null?null:hash(current);
   if(single!==rule.afterSHA256)changed.push(name);
   assert.ok(fns({[name]:current})[name]===prev,id+' '+name);
   assert.ok(invertUI011Functions({[name]:current})[name]===prev,id+' Kette '+name);
   const broken=(current??'')+' ';
   assert.equal(fns({[name]:broken})[name],broken);
   assert.equal(invertUI011Functions({[name]:broken})[name],broken);
   seen.add(name);active[name]=current;
 }
 if(id==='UI011')assert.deepEqual(changed,[]);
 else assert.deepEqual(changed,['parentSubjectHTML']);
 const markers=['function parentMark(','function parentQuestHistory(','function parentSubjectHTML(','function standOf(','function glanceHTML(','function syncViewUser(','#pWhere .pname','.qh-history'];
 for(const target of markers){
   const mutated=src.replace(target,target+' ');
   assert.ok(src!==mutated&&file('index.html',mutated)===mutated,id+' '+target);
 }
 console.log(id,'restore',Object.keys(old.functions).length,'Abweichung zum Einzelstand',changed.join(' ')||'-','Gegenproben Datei',markers.length);
}
for(const name of seen){
 const broken={...active,[name]:(active[name]??'')+' '};
 const result=invertUI011Functions(broken);
 assert.equal(result[name],broken[name],name);
 for(const other of seen)if(name!==other)assert.notEqual(result[other],broken[other],other);
}
console.log('selektive Abweichung im vollständigen Satz erkannt',seen.size,'von',seen.size);
JS
