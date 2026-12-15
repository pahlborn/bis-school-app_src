// BQ-UI-008 · synthetic local days and the real bounded projections, never live profiles.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {appSandbox,stellbareUhr} from '../app-sandbox.mjs';
import {appLesen} from '../../werkzeug/module.mjs';
import {ausV1,kontenEinsetzen} from '../../werkzeug/konten.mjs';
import {schuleEinsetzen} from '../../werkzeug/schule.mjs';
import {newEvent,checkEvent} from '../../src/module/ereignisse.mjs';

const today='2027-01-03',yesterday='2027-01-02',six='2026-12-28',seven='2026-12-27';
const clock=()=>stellbareUhr(new Date(today+'T12:00:00').getTime());
const app=(values={},options={})=>appSandbox({seed:446,bauart:'live',uhr:clock(),...options,
  speicher:Object.fromEntries(Object.entries(values).map(([k,v])=>['bq2_'+k,JSON.stringify(v)]))});
const answer=(day=today,skill='numbers',extra={})=>({day,skill,qid:'synthetic',attempt:1,level:2,ok:true,help:false,example:false,...extra});
const rows=(n,level=2)=>Array.from({length:n},()=>[today,level,1,true]);
const view=S=>S.holen('glanceHTML')();
const words=html=>html.replace(/<[^>]+>/g,'').replaceAll('&amp;','&').replace(/\s+/g,' ').trim();
const set=(S,k,v)=>S.holen('store').set(k,v);
const english=S=>set(S,S.holen('langKey')(),'en');
const activity=S=>S.holen('glanceActivity')(new Set(S.holen('SUBJECTS').flatMap(S.holen('questsIn'))));
const makeSchool=(standard='M-N1',rating='C',quest='numbers')=>{
  const users=[{user:'mia',role:'student',start:{salt:Array(16).fill(1),hash:'00'.repeat(32)}},
    {user:'papa',role:'parent',kinder:['mia'],start:{salt:Array(16).fill(2),hash:'11'.repeat(32)}}];
  const accounts=ausV1({users}),schoolDay='2026-12-01';
  const data={version:1,kinder:{mia:{asOf:schoolDay,tasks:[{day:schoolDay,area:'math',title:'Synthetic',
    std:{[standard]:rating},quests:[quest],focusNext:[],good:{de:'',en:''},next:{de:'',en:''}}]}}};
  const html=schuleEinsetzen(kontenEinsetzen(appLesen('utf8'),accounts),data,accounts).toString('utf8');
  const S=app({},{anpassen:()=>html});
  set(S,'session',{user:'mia',id:accounts.users.find(u=>u.user==='mia').id});
  set(S,S.holen('langKey')(),'de');
  return S;
};

test('first visit counts local days including day six, never day seven, across topics and retries',()=>{
  const S=app({attempts:[answer(seven),answer(six),answer(six,'forces'),answer(yesterday),answer(yesterday,'numbers',{attempt:2})]});
  const html=view(S),text=words(html);
  assert.match(text,/An 2 der letzten 7 Tage geübt.*Zuletzt am 2\. Januar/);
  assert.doesNotMatch(text,/letzten Besuch|Zuwachs|erster Besuch/);
  assert.equal((text.match(/auf Anhieb/g)||[]).length,2);
  assert.match(text,/Am 28\. Dezember 2026.*Forces/);
  assert.doesNotMatch(text,/analogen Uhr abgelesen/);
  english(S);assert.match(words(view(S)),/Practiced on 2 of the last 7 days.*Last practiced on January 2.*December 28, 2026/);
  set(S,'attempts',[answer(six)]);assert.match(words(view(S)),/Practiced on 1 of the last 7 days.*December 28, 2026/);
});
test('old, invalid, future or missing dates and loading never invent activity or a false zero',()=>{
  const S=app({attempts:[answer('2026-04-04')]});
  assert.match(words(view(S)),/kein Übungstag erfasst.*Letzte erfasste Übung am 4\. April 2026/);
  set(S,'attempts',[answer('2027-01-04'),answer('2026-02-29'),answer(null),answer('')]);
  const text=words(view(S));assert.match(text,/unbekannt.*Noch kein Übungsdatum verfügbar/);
  assert.doesNotMatch(text,/auf Anhieb|0 der letzten|Invalid Date/);
  for(const state of ['loading','error']){
    const B=app();B.holen(`parentLoadNotice={state:'${state}'}`);
    assert.equal(activity(B).partial,true);
    assert.doesNotMatch(words(view(B)),/kein Übungstag erfasst|0 der letzten/);
    set(B,'attempts',[answer()]);assert.match(words(view(B)),/mindestens ein Übungstag erfasst/);
  }
});
test('first correct answer requires explicit independence, not a hint, worked example, later try or solution',()=>{
  const S=app();
  for(const changes of [{help:true},{help:undefined},{example:true},{attempt:2},{ok:false},{solutionShown:true,beforeTry:true,attempt:0,ok:false}]){
    set(S,'attempts',[answer(today,'numbers',changes)]);
    const text=words(view(S));assert.match(text,/im Thema Time & Numbers.*geübt/);
    assert.doesNotMatch(text,/auf Anhieb/);
  }
  for(const flag of ['hintShown','exampleShown','solutionShown']){
    const hint=answer(today,'numbers',{attempt:0,ok:false,help:true,[flag]:true});
    set(S,'attempts',[hint]);assert.equal(activity(S).count,0);
    set(S,'attempts',[hint,answer()]);assert.doesNotMatch(words(view(S)),/auf Anhieb/);
    set(S,'attempts',[hint,answer(),answer()]);assert.match(words(view(S)),/auf Anhieb richtig gelöst/);
  }
});
test('a worksheet, isolated score, locked topic, login, visits and school rating are not app activity',()=>{
  const S=app({attempts:[answer(today,'numbers',{sheet:'paper'}),answer(today,'round')],locked:['round'],
    ev:{numbers:rows(1),forces:rows(6),round:rows(6)},tried:['forces'],_days:[today],sheets:[{day:today,items:[{res:'ok'}]}]});
  const text=words(view(S));assert.equal(activity(S).count,0);
  assert.match(text,/Noch kein Übungsdatum verfügbar.*Bei einigen Einträgen/);
  assert.doesNotMatch(text,/Rounding Road|auf Anhieb|als Letztes|Forces & Friction/);
  const B=makeSchool('M-N1','M');assert.equal(activity(B).count,0);
  assert.doesNotMatch(words(view(B)),/auf Anhieb|Am .* geübt|Zuletzt am/);
});
test('full local log recovers attributable displaced dates, not a seed, sheet or stale trace',()=>{
  const older=Array.from({length:200},()=>answer(seven,'round'));
  const entry={row:rows(1)[0],seq:1,originalLevel:2};
  const S=app({attempts:older,ev:{numbers:rows(1)}});
  for(const history of [{seed:rows(1),rows:[]},{rows:[{...entry,sheet:'paper'}]},{uncertain:true,rows:[entry]},
    {rows:[{...entry,row:[yesterday,2,1,true]}]}]){
    set(S,'gaps',{history:{numbers:history}});assert.equal(activity(S).count,0);
  }
  set(S,'gaps',{history:{numbers:{rows:[entry]}}});
  assert.equal(activity(S).count,1);assert.equal(activity(S).topics[0].first,false);
  set(S,'attempts',[...older.slice(1),answer(yesterday)]);
  assert.match(words(view(S)),/mindestens 2 Übungstage erfasst.*Letzte erfasste Übung am 3\. Januar/);
  english(S);assert.match(words(view(S)),/at least 2 of the last 7 days.*Last recorded practice on January 3/);
});
test('event reader handles 200 rows, multiple devices, a marked answer and a learning restore',()=>{
  const events=[];
  function append(type,payload,device='d_one'){
    const at=new Date(clockStart+events.length*1000).toISOString();
    const e=newEvent({type,payload,device,at,author:'p_student'},{rand:n=>new Uint8Array(n).fill(events.length+1)});
    assert.deepEqual(checkEvent(e),[]);events.push(e);
  }
  const clockStart=new Date(today+'T08:00:00').getTime();
  append('answer',answer(six));
  append('restore_state',{field:'learning',state:{attempts:[],ev:{}}});
  append('answer',answer(yesterday));append('answer',answer(yesterday,'round'),'d_two');
  append('answer',answer(six,'combos',{sheet:'paper'}));
  for(let i=0;i<200;i++)append('answer',answer(today,'forces',{qid:'q'+i}));
  const S=app({events},{bauart:'test'});
  assert.equal(S.holen('store').get('attempts',[]).length,200);
  assert.equal(activity(S).count,2);
  assert.match(words(view(S)),/mindestens 2 Übungstage erfasst/);
});
test('multiple quests name the simulated quest, and one or two correct answers never promise closure',()=>{
  const S=makeSchool('M-N4','RS','combos');
  set(S,'ev',{combos:rows(1),wordprob:rows(5)});
  const first=view(S);assert.match(first,/Requires support \(RS\)[\s\S]*Wenn Ihr Kind im Thema <a [^>]+data-pquest="wordprob".*die nächste Aufgabe auf Klassenniveau/);
  assert.match(first,/data-pquest="combos"/);assert.match(first,/Meeting expectations \(M\)/);
  assert.doesNotMatch(first,/noch 0|Lernziel geschlossen/);
  set(S,'name','Mia');set(S,'ev',{combos:rows(4),wordprob:rows(2)});
  assert.match(view(S),/Wenn Mia im Thema <a [^>]+data-pquest="combos".*nächsten 2 Aufgaben/);
  english(S);assert.match(words(view(S)),/If Mia answers the next 2 grade-level questions.*first try/);
  set(S,'ev',{combos:rows(5).concat(rows(55,1))});
  assert.doesNotMatch(view(S),/If Mia answers|pgapbar/,'oldest qualifying score would be lost');
});
test('M reached, parent hold and genuine confirmation are distinct',()=>{
  const S=makeSchool();
  set(S,'ev',{numbers:rows(6)});
  set(S,'gaps',{hold:{'M-N1':{at:today,schoolDay:'2026-12-01'}}});
  assert.match(words(view(S)),/Meeting expectations \(M\) erreicht.*Bestätigung des Lernziels steht noch aus/);
  assert.doesNotMatch(words(view(S)),/Lernziel .*bestätigt|noch 0/);
  const B=makeSchool();
  for(let i=0;i<12;i++)B.holen('recordAnswer')({world:'numbers',level:2},true);
  assert.equal(B.holen('parentGoalProof')('numbers').held,true);
  assert.match(words(view(B)),/wurde das Lernziel im Thema Time & Numbers.*bestätigt/);
  english(B);assert.match(words(view(B)),/the learning goal in Time & Numbers was confirmed/);
});
test('rank retention, direct table, actual open criterion and highest title, in both languages',()=>{
  const S=app({rankSeen:'Professor',name:'Mia',attempts:[answer()],ev:{numbers:rows(6),round:rows(6),words:rows(6),units:rows(6),forces:rows(6)}});
  const html=view(S);assert.doesNotMatch(html,/<details|<summary|bq-dots|bq-dot--/);
  assert.match(words(html),/Professor.*Legend fehlen noch 13 sichere Quests.*5 von 18.*3 von 5.*0 von 5/);
  assert.equal((html.match(/scope="col"/g)||[]).length,2);
  assert.equal((html.match(/scope="row"/g)||[]).length,3);
  assert.ok(html.indexOf('🎯')<html.indexOf('<table')&&html.indexOf('</table>')<html.indexOf('💡'));
  assert.match(html,/💡[^]*\?[^?]*<\/p>\s*<\/div>$/);
  for(const lang of ['de','en']){
    if(lang==='en')english(S);
    const title=(rank,secure,subjects,extending)=>words(S.holen('glanceTitle')(rank,{secure,subjects,extending}));
    assert.match(title('Professor',18,4,0),lang==='de'?/in einem weiteren Fach eine sichere Quest/:/one more subject/);
    assert.match(title('Professor',18,5,4),lang==='de'?/eine Quest auf Stufe Extending \(E\)/:/1 more quest at Extending \(E\)/);
    assert.match(title('Professor',17,5,4),lang==='de'?/eine sichere Quest/:/1 more secure quest/);
    assert.doesNotMatch(title('Legend',18,5,5),/Professor|Requirements|Voraussetzungen|Extending/);
    assert.doesNotMatch(title('Explorer',1,1,1),/Vertretene Fächer|Subjects represented|Of those|Davon/);
  }
});
test('all rotating home questions are shared, correctly attributed and escaped, including coins',()=>{
  for(const lang of ['de','en']){
    const S=app({name:'Mia',focusMode:'manual',unlocked:['area','mass','times','elapsed','fractions']});
    if(lang==='en')english(S);
    let count=0;
    for(const [k,h] of Object.entries(S.holen('HELP_Q'))){
      set(S,'focusManual',[k]);
      const help=S.holen('helpHTML')(S.holen('assessQuest')(k));
      for(const [i,tip] of h[lang][2].entries()){
        const rendered=S.holen('parentHomeIdea')(tip);
        assert.match(rendered,/\?/);assert.doesNotMatch(rendered,/@|\[Name\]/);
        assert.ok(help.includes(rendered),k);
        const base=S.holen('glanceBase')();base.idea=i;
        const html=view(S);assert.ok(html.includes(rendered),k+' '+i);
        if(k==='combos'&&i===1){
          assert.match(rendered,lang==='de'?/mit Mia 50 Cent.*anderen Münzen/:/50 cents.*with Mia.*different coins/);
          set(S,'name','');assert.match(view(S),lang==='de'?/mit Ihrem Kind 50 Cent/:/with your child/);
          set(S,'name','<Mia> $&');assert.ok(view(S).includes('&lt;Mia&gt; $&amp;'));assert.ok(!view(S).includes('<Mia>'));
          set(S,'name','Mia');
        }
        count++;
      }
    }
    assert.equal(count,27);
  }
});

test('mixed legacy events, complete local history beyond 60 and overlapping worksheet scores',()=>{
  const values={attempts:[answer(yesterday)],ev:{numbers:[[yesterday,2,1,true]]}};
  const events=Array.from({length:200},(_,i)=>newEvent({type:'answer',payload:answer(today,'round',{qid:'a'+i}),
    device:'d_demo',author:'p_student',at:new Date(new Date(today+'T08:00:00').getTime()+i*1000).toISOString()},
    {rand:n=>new Uint8Array(n).fill(i+1)}));
  assert.equal(activity(app({...values,events},{bauart:'test'})).count,2);
  const local=app({attempts:Array.from({length:200},()=>answer(today,'round')),ev:{numbers:rows(60)},
    gaps:{history:{numbers:{rows:[...values.ev.numbers,...rows(60)].map((row,seq)=>({row,seq:seq+1,originalLevel:2}))}}}});
  assert.equal(activity(local).count,2);
  const same=[yesterday,2,1,true],paper=answer(yesterday,'numbers',{sheet:'s01:0'});
  const both=app({attempts:[paper,...Array.from({length:199},()=>answer(today,'round'))],
    ev:{numbers:[same,same]},gaps:{history:{numbers:{rows:[
      {row:same,seq:1,originalLevel:2},{row:same,seq:2,originalLevel:2,sheet:paper.sheet}
    ]}}}});
  assert.equal(activity(both).count,2,'a worksheet cannot mask the independent answer just displaced');
  for(const bauart of ['live','test']){
    const S=app({attempts:[answer(seven,'round'),answer(today,'numbers',{sheet:'x:0'})],
      ev:{numbers:rows(2)},gaps:{history:{numbers:{rows:[{row:rows(1)[0],seq:1,originalLevel:2}]}}}},{bauart});
    assert.equal(activity(S).count,0);
    assert.equal(activity(S).unclear,true);
    assert.match(words(view(S)),/unbekannt/);
  }
});
test('out-of-date projections do not support a precise prediction',()=>{
  const S=makeSchool();
  set(S,'ev',{numbers:rows(5).map(r=>['2027-02-01',...r.slice(1)])});
  assert.doesNotMatch(view(S),/Wenn |pgapbar/);
  set(S,'ev',{numbers:rows(5)});
  assert.match(view(S),/beim ersten Versuch ohne Hilfe richtig/);
  S.holen("parentLoadNotice={state:'error'}");
  assert.doesNotMatch(view(S),/Wenn |pgapbar/);
});
test('progress belongs to the selected child and requires a learning grant',()=>{
  const users=['mia','tom','papa','teacher'].map((user,i)=>({user,role:['student','student','parent','teacher'][i],
    start:{salt:Array(16).fill(i+1),hash:'11'.repeat(32)},...i===2?{kinder:['mia','tom']}:{}}));
  const accounts=ausV1({users}),id=user=>accounts.users.find(u=>u.user===user).id;
  const html=kontenEinsetzen(appLesen('utf8'),accounts).toString('utf8');
  const S=app({},{anpassen:()=>html});
  for(const [child,skill,day] of [['mia','numbers',today],['tom','round',six]]){
    S.setzen('bq2_'+id(child)+'__name',child);
    S.setzen('bq2_'+id(child)+'__attempts',[answer(day,skill)]);
  }
  const select=(who,kid)=>{
    S.holen(`parentAccess=true;adultUser=accByRef({user:'${who}'});state.routeKidId='${id(kid)}';syncViewUser()`);
    return S.holen('parentHomeHTML')();
  };
  for(const [child,day] of [['mia',today],['tom',six],['mia',today]]){
    const html=select('papa',child);
    assert.match(html,new RegExp('datetime="'+day+'"'));
    assert.equal(activity(S).last,day);
    assert.equal(activity(S).count,1);
  }
  const grant=scope=>S.setzen('bq2_'+id('mia')+'__grants',[{id:'g-one',scope,grantee:id('teacher'),from:seven,until:'2027-01-08',by:id('papa')}]);
  grant(['school']);assert.doesNotMatch(select('teacher','mia'),/id="pGlance"/);
  grant(['learning']);assert.match(select('teacher','mia'),/id="pGlance"/);assert.equal(activity(S).last,today);
  grant([]);assert.doesNotMatch(select('teacher','mia'),/id="pGlance"/);
});
