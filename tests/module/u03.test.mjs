import {test} from 'node:test';
import assert from 'node:assert/strict';
import {appSandbox,stellbareUhr,text} from '../app-sandbox.mjs';
import {appLesen} from '../../werkzeug/module.mjs';
import {ausV1,kontenEinsetzen} from '../../werkzeug/konten.mjs';
import {schuleEinsetzen} from '../../werkzeug/schule.mjs';
import {derive} from '../../src/module/ableitung.mjs';
import {newEvent} from '../../src/module/ereignisse.mjs';
import {makeSnapshot,stateFrom} from '../../src/module/schnappschuss.mjs';

const day='2026-12-18',now=Date.parse(day+'T14:00Z');
const plain=x=>JSON.parse(JSON.stringify(x));
const accounts=ausV1({users:[
  {user:'alpha',role:'student',start:{salt:Array(16).fill(1),hash:'11'.repeat(32)}},
  {user:'owner',role:'parent',start:{salt:Array(16).fill(2),hash:'22'.repeat(32)},kinder:['alpha']},
]});
const child=accounts.users.find(user=>user.user==='alpha').id;
const adult=accounts.users.find(user=>user.user==='owner').id;
const school={asOf:day,tasks:[{day,area:'math',std:{'M-N1':'C'},title:'Synthetic evaluation',quests:['numbers'],focusNext:[],good:{de:'',en:''},next:{de:'',en:''}}]};

function caseApp(html,at,tz){
  process.env.TZ=tz;
  const {holen}=appSandbox({bauart:'test',seed:13,uhr:stellbareUhr(Date.parse(at)),anpassen:()=>html});
  holen('store').set('session',{user:'alpha',id:child});
  return holen;
}

test('BQ-BUG-003 · confirmed exercise evidence, cross-day correction and snapshot, DE/US',async t=>{
  const zone=process.env.TZ;
  t.after(()=>{if(zone===undefined)delete process.env.TZ;else process.env.TZ=zone;});
  const html=schuleEinsetzen(kontenEinsetzen(appLesen('utf8',{bauart:'test'}),accounts),{version:1,kinder:{alpha:school}},accounts).toString('utf8');
  const first=caseApp(html,'2026-12-17T17:00Z','UTC');
  const sheet=first('buildSheet')(['numbers']);
  const created=plain(first('evKindZielLog(evPre()).liste()').find(entry=>entry.type==='sheet_created'));
  assert.ok(created);
  function score(time,zone,value){
    const g=caseApp(html,time,zone),log=g('evKindZielLog(evPre())');
    log.schreiben([created]);
    g('sheetResult')(sheet.id,0,value);
    const result=plain(log.liste().find(entry=>entry.type==='sheet_result'));
    assert.equal(result.author,child);
    return result;
  }
  const a=score('2026-12-18T00:05Z','Europe/Berlin','ok');
  const b=score('2026-12-18T00:09Z','America/New_York','help');
  const wrong=score('2026-12-18T00:12Z','Europe/Berlin','no');
  assert.equal(a.payload.qid,b.payload.qid);
  assert.notEqual(a.payload.day,b.payload.day);
  assert.notEqual(a.device,b.device);
  const rated=newEvent({type:'school_import',payload:{asOf:day,data:school},author:adult,device:'d_parent',at:'2026-12-18T11:00:00.000Z'});
  const trace=state=>state.gaps.journey?.['M-N1']?.quests.numbers;
  for(const [name,rows,expected] of [['empty',[],false],['wrong',[wrong],true],['AB',[a,b],false],['BA',[b,a],false]]) await t.test(name,async()=>{
    const events=[created,...rows,rated],full=derive(events,{now});
    const snapshot=await makeSnapshot(events,{now,author:adult,device:'d_parent'});
    const restored=await stateFrom([],plain(snapshot),{now:now+1});
    assert.equal(restored.weg,'schnappschuss');
    assert.deepEqual(trace(restored.state),trace(full));
    assert.equal(full.attempts.filter(row=>row.day>=day).length,Number(expected));
    const g=caseApp(html,'2026-12-18T14:00Z','UTC');
    g('evKindZielLog(evPre())').schreiben(events);
    const evidence=g('parentGoalProof')('numbers')?.v;
    assert.equal(evidence?.first.length??0,Number(expected));
    assert.equal(evidence?.recent.length??0,Number(expected));
    assert.equal(g('glanceActivity')(new Set(['numbers'])).last,undefined,'worksheet entries are tracked separately from in-app practice');
    for(const lang of ['en','de']){
      g('eventHook')('profile_set',{field:'kidLang',value:lang});
      assert.equal(g('PL')(),lang);
      const proof=g('parentSubjectHTML')('maths').split('data-quest-journey="numbers"')[1]?.split('</details>')[0];
      assert.ok(proof,lang);
      const stage=text(proof.match(/<li[^>]*data-stage="2".*?<\/li>/)[0]);
      const compact=proof.match(/bq-learning-step[^>]+>[^<]+/g)?.[1];
      assert.ok(compact,lang);
      const count=lang==='de'?`0 von ${Number(expected)}`:`0 of ${Number(expected)}`;
      if(name!=='empty')assert.ok(stage.includes(count),`${lang} ${stage}`);
      assert.equal(stage.startsWith('✓'),expected,`${lang} ${stage}`);
      assert.equal(compact.includes('--done'),expected,`${lang} ${compact}`);
    }
  });
});

test('BQ-BUG-002 · hide copy follows the available action and account receipt, DE/US',()=>{
  const {holen:g}=appSandbox();
  g("kontoIch=()=>({kennung:'synthetic-adult',art:'parent'});syncDiagnosticAreas=()=>new Set(['kind:lern:synthetic-child']);");
  const storage=g('localStorage');
  const rejection={bereich:'kind:lern:synthetic-child',grund:'format',typ:'answer',am:day+'T13:00:00Z',beobachtung:'1'};
  for(const [lang,label] of [['de','Ausblenden'],['en','Hide']]){
    g('store').set('parentLang',lang);
    g('parentAccess=true');
    storage.removeItem('bq2_synthetic-adult__syncRejectionsRead');
    const render=records=>{
      storage.setItem('bq_abgleichBeobachtung',JSON.stringify({v:1,folge:1,aktuell:records,bereiche:{}}));
      return g('syncRejectionsHTML()');
    };
    assert.doesNotMatch(render([]),new RegExp(`data-sync-ack|${label}`));
    const filled=render([rejection]);
    assert.match(filled,new RegExp(`data-sync-ack>${label}<`));
    assert.match(filled,new RegExp(`“${label}”|„${label}“`));
    assert.equal(g('acknowledgeSyncRejections')(storage,'synthetic-adult',[rejection]),true);
    assert.doesNotMatch(render([rejection]),new RegExp(`data-sync-ack|${label}`));
  }
});

test('V02-N04 · time precision, midnight, missing and prior-account timestamps',t=>{
  const zone=process.env.TZ;
  process.env.TZ='UTC';
  t.after(()=>{if(zone===undefined)delete process.env.TZ;else process.env.TZ=zone;});
  const {holen:g}=appSandbox({uhr:stellbareUhr(Date.parse('2026-12-19T20:00:00Z'))});
  const stamp=value=>Date.parse('2026-12-'+value+'Z');
  const status=g('kontoStatus');
  g("kontoIch=()=>({kennung:'synthetic-current'});");
  Object.assign(status,{stand:'teilweise',fehler:'offline',syncKonto:'synthetic-current',letzter:stamp('19T19:44:12'),
    fehlversuch:{actor:'synthetic-current',started:stamp('19T19:44:40')}});
  assert.equal(g('kontoLetzterSync')(true),'Zuletzt synchronisiert um 19:44:12 Uhr');
  assert.equal(g('kontoLetzterSync')(false),'Last synced at 7:44:12 PM');
  assert.equal(g('parentSyncTimes()').failed.getTime(),stamp('19T19:44:40'));
  status.fehlversuch.started=stamp('19T19:45:00');
  assert.equal(g('kontoLetzterSync')(false),'Last synced at 7:44 PM');
  status.letzter=stamp('18T23:59:50');
  status.fehlversuch.started=stamp('19T00:00:20');
  const times=g('parentSyncTimes()');
  assert.equal(g('kontoLetzterSync')(true),'Zuletzt synchronisiert am 18.12.2026 um 23:59 Uhr');
  assert.equal(g('parentSyncTime')(times.failed,false,times.seconds,times.acrossDays),'on Dec 19, 2026 at 12:00 AM');
  status.fehlversuch=null;
  assert.equal(g('parentSyncTimes()').failed,null);
  status.fehlversuch={actor:'synthetic-current',started:stamp('19T00:00:20')};
  g("kontoIch=()=>({kennung:'synthetic-other'});");
  assert.equal(g('kontoLetzterSync')(true),'');
  assert.equal(g('parentSyncTimes()').failed,null);
});
