// Paket 3, step 1: pure presentation helpers and actual tree/event round trips.
import {test} from 'node:test';import assert from 'node:assert/strict';
import {parentQuestCounts,parentNoticeOrder,parentQuestBadge,parentWeakestFamily,parentSupportMail} from '../../src/module/elternuebersicht.mjs';
import {treeProjection,mergeTreeLedger} from '../../src/module/wissensbaum.mjs';
import {titleApp,titlePlain as plain,TITLE_PRE} from './titel-fixtures.mjs';
import {derive} from '../../src/module/ableitung.mjs';
import {appSandbox,stellbareUhr} from '../app-sandbox.mjs';
test('available quests use actual subject membership, not duplicate or unknown unlock entries',()=>{
 const S=titleApp(),maths=S.holen('SUBJECTS').find(s=>s.key==='maths'),keys=maths.items.filter(k=>S.holen('WORLDS')[k]);
 for(const unlocked of [[],['times','times','unknown'],keys]){const n=unlocked.length===0?5:unlocked.includes('unknown')?6:10;assert.deepEqual(parentQuestCounts(keys,k=>!S.holen('WORLDS')[k].preview||unlocked.includes(k)),{free:n,total:10});}
 assert.deepEqual(parentQuestCounts(['one','one','two'],k=>k==='one'),{free:1,total:2});
});
test('notice priorities keep mandatory notices and at most two optional notices',()=>{
 const n=['sheets','backup','child','new'].map(kind=>({kind,html:kind})).concat([{always:true,html:'migration'},{always:true,html:'year'}]);
 assert.deepEqual(parentNoticeOrder(n).map(n=>n.html),['migration','year','new','child']);
 assert.deepEqual(parentNoticeOrder(n.filter(n=>!['new','child'].includes(n.kind))).map(n=>n.html),['migration','year','backup','sheets']);
});
test('retained E wins over M; legacy dates stay unknown and played/new are separate',()=>{
 assert.deepEqual(parentQuestBadge('round',{secure:['round'],extending:['round'],secureSince:{round:'2026-11-20'},extendingSince:{round:'2026-11-21'}},true),{kind:'extending',date:'2026-11-21'});
 assert.deepEqual(parentQuestBadge('round',{secure:['round']},true),{kind:'secure',date:null});assert.equal(parentQuestBadge('round',{},true).kind,'growing');assert.equal(parentQuestBadge('round',{},false).kind,'new');
 const payload={secure:['round'],extending:[],discovered:[],baseline:false,legacy:0,tokens:[],day:'2026-11-30'};
 const dated=treeProjection({treeLedger:{version:1}},'tree_record',payload).treeLedger;assert.equal(dated.secureSince.round,'2026-11-30');
 assert.equal(treeProjection({treeLedger:dated},'tree_record',{...payload,day:'2026-12-01'}).treeLedger.secureSince.round,'2026-11-30');
 assert.equal(treeProjection({treeLedger:{version:1,secure:['round']}},'tree_record',payload).treeLedger.secureSince,undefined);
 assert.equal(treeProjection({treeLedger:{}},'tree_record',{...payload,baseline:true}).treeLedger.secureSince,undefined);
 assert.equal(mergeTreeLedger(dated,{secure:['round'],secureSince:{round:'2026-11-29'}}).secureSince.round,'2026-11-29');
});
for(const bauart of ['live','test'])test(`${bauart}: actual first M/E dates survive real events and replay; viewing never dates legacy`,async()=>{
 const clock=stellbareUhr(new Date('2026-11-30T12:00:00Z').getTime()),rows=Array.from({length:5},()=>['2026-11-29',2,1,true]),S=titleApp({ev:{round:rows}},{bauart,seite:true,uhr:clock});
 const finish=()=>{while(S.zustand().screen==='play'){S.frageBeantworten(S.zustand().round[S.zustand().idx]);S.klick('#nextBtn');}};
 S.holen('startRound')('round');finish();S.holen('renderHome')();const first=plain(S.holen('knowledgeTree').read());assert.equal(first.secureSince.round,'2026-11-30');
 await clock.vor(864e5);for(let i=0;i<4&&S.holen('standOf')('round')!=='E';i++){S.holen('startRound')('round');finish();S.holen('renderHome')();}const next=plain(S.holen('knowledgeTree').read());assert.equal(next.secureSince.round,'2026-11-30');assert.equal(next.extendingSince.round,'2026-12-01');
 if(bauart==='test'){const log=plain(S.holen('evKindZielLog')(TITLE_PRE).liste());assert.ok(log.some(e=>e.type==='tree_record'&&e.payload.day==='2026-11-30'));assert.deepEqual(plain(derive(log,{now:clock.jetzt()+1000}).treeLedger),next);}
});
test('weakest task type requires three first tries and less than 50 percent, not second attempts',()=>{
 const row=(family,ok,attempt=1)=>({skill:'round',family,ok,help:false,attempt,qid:'Round 245|250',response:200});
 const log=[row('a',false),row('a',false),row('b',false),row('b',true),row('b',true),row('c',false),row('c',false),row('c',true),row('c',true,2)];
 const v=parentWeakestFamily(log,'round');assert.equal(v.family,'c');assert.equal(v.n,3);assert.equal(v.right,1);assert.equal(parentWeakestFamily(log,'forces'),null);
});
test('optional support mail is hidden by default and includes metadata only',()=>{
 const metadata={code:'BQ-1001',version:'0.161.0-beta',device:'test tablet',browser:'test browser',date:'2026-11-30',child:'DO NOT SEND',answers:'PRIVATE'};assert.equal(parentSupportMail(metadata),null);
 const mail=decodeURIComponent(parentSupportMail(metadata,'support@example.invalid'));for(const s of ['BQ-1001','0.161.0-beta','test tablet','test browser','2026-11-30'])assert.ok(mail.includes(s));assert.ok(!/PRIVATE|DO NOT SEND/.test(mail));
});

test('one renamed parent practice-name constant reaches help, concept and evaluation practice labels',()=>{
 const S=appSandbox({anpassen:h=>h.replace("const PARENT_PRACTICE_NAME = 'Practise Today';","const PARENT_PRACTICE_NAME = 'SYNTHETIC PRACTICE NAME';")});
 for(const text of[S.holen('HELP_EN').focus.text,S.holen('HELP_EN').focusmode.text,S.holen('parentHelpBody')(),S.holen('aboutSectionsHTML')('en',null,true),...Object.values(S.holen('SCHOOL_EVALUATION_EXERCISES')).flatMap(v=>[v.de,v.en])]){assert.ok(text.includes('SYNTHETIC PRACTICE NAME'));assert.ok(!text.includes('Practise Today'),'parent copy has no independent old name');}
});
