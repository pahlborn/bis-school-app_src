// #440 F-018 R02 · synthetische Ereignisse, echtes Replay und Kartenfragmente.
// Aufruf aus der Repo-Wurzel. Keine Browser- oder Screenshotprüfung.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const fromRoot=path=>import(pathToFileURL(resolve(path)).href);
const {appSandbox,stellbareUhr}=await fromRoot('tests/app-sandbox.mjs');
const {ausV1,kontenEinsetzen}=await fromRoot('werkzeug/konten.mjs');
const {schuleEinsetzen}=await fromRoot('werkzeug/schule.mjs');
const {newEvent,checkEvent}=await fromRoot('src/module/ereignisse.mjs');
const {derive}=await fromRoot('src/module/ableitung.mjs');
const users=ausV1({users:[
  {user:'kind',role:'student',start:{salt:Array(16).fill(1),hash:'00'.repeat(32)}},
  {user:'eltern',role:'parent',kinder:['kind'],start:{salt:Array(16).fill(2),hash:'11'.repeat(32)}}
]});
const now=Date.parse('2026-12-16T12:00:00Z');
const skill='numbers', standard='M-N1';
const october='2026-10-27', august='2026-08-19';

// 1/0 richtig/falsch auf Stufe 2, h mit Hilfe richtig, e auf Stufe 3 richtig,
// s Lösung vor eigenem Versuch. Ereignisse durchlaufen die App-Validierung.
function inspect(rating,pattern,dayAt,schoolDay=october,missing=false,{name='',hint,alter}={}){
  const task={day:schoolDay,area:'math',title:'Synthetic example',std:{[standard]:rating},
    quests:[skill],focusNext:[],good:{de:'',en:''},next:{de:'',en:''}};
  const data={asOf:schoolDay,tasks:rating?[task]:[]},events=[];
  const add=(type,payload,day)=>{
    const seq=events.length+1;
    const event=newEvent({type,payload,author:type==='answer'?'p_kind':'p_eltern',device:'d_synthetic',
      at:new Date(Date.parse(day+'T11:00:00Z')+seq*10).toISOString()},
      {rand:n=>new Uint8Array(n).fill(seq)});
    assert.deepEqual(checkEvent(event),[]);
    events.push(event);
  };
  if(rating)add('school_import',{asOf:schoolDay,data},schoolDay);
  [...pattern].forEach((symbol,i)=>{
    const day=dayAt(i);
    add('answer',{day,skill,level:symbol==='e'?3:2,attempt:symbol==='s'?0:1,
      ok:!['s','0'].includes(symbol),qid:'syn-'+i,help:['s','h'].includes(symbol),
      ...(symbol==='s'?{beforeTry:true,solutionShown:true}:{})},day);
  });
  if(hint)add('answer',{day:hint,skill,level:2,attempt:0,ok:false,qid:'tip',help:true,hintShown:true},hint);
  const state=derive(events,{now});
  if(alter)alter(state);
  // Z12 ist eine bewusst unvollständige Altprojektion.
  if(missing){state.attempts=[];state.ev.numbers.forEach(row=>row[0]=null);}
  const app=appSandbox({seed:18,uhr:stellbareUhr(now),bauart:'live',
    anpassen:h=>schuleEinsetzen(kontenEinsetzen(h,users),{version:1,kinder:{kind:data}},users).toString('utf8')});
  const get=app.holen,store=get('store');
  store.set('session',{user:'kind',id:users.users.find(u=>u.user==='kind').id});
  store.set('name',name);
  const keys=['ev','attempts','gaps','due'];
  for(const key of keys)if(state[key])store.set(key,state[key]);
  const snapshot=()=>JSON.stringify(keys.map(k=>store.get(k,null))),before=snapshot();
  const a=get('assessQuest')(skill),proof=get('parentGoalProof')(skill),grade=get('yearLevelEv')(skill);
  const views=['de','en'].map(lang=>{
    store.set(get('langKey')(),lang);
    const sch=get('schoolStandFor')(skill);
    const history=get('parentQuestHistory')(a,sch,proof);
    const detail=get('parentQuestProof')(skill,a,proof);
    const card=history+get('parentQuestAssessmentHTML')(skill,standard,sch)+detail
      +get('basisHTML')(a,proof)+get('parentPracticeGuide')(a,proof)+get('helpHTML')(a);
    assert.equal(snapshot(),before);
    return {lang,history,detail,card,rows:Array.from(history.matchAll(/data-milestone="([^"]*)"/g),m=>m[1])};
  });
  return {a,proof,grade,views};
}

test('F-018 RA-06 · Früheres M ohne genaues Datum und späteres C bleiben unterscheidbar',()=>{
  for(const last of ['2026-12-04','2026-11-02']){
    const {a,proof,views}=inspect('C','11111100',i=>i<6?'2026-10-25':last);
    assert.equal(proof.v.reached.kind,'observed');
    assert.equal(a.level,'c');
    for(const {lang,history,detail,rows} of views){
      assert.deepEqual(rows,['school','reached',last==='2026-11-02'?'last':'current']);
      assert.match(history,lang==='de'?/Genaues Datum nicht belegt/:/Exact date unknown/);
      assert.match(history,/(?:current|last)"[^>]*>[\s\S]*Consolidating \(C\)/);
      assert.doesNotMatch(detail,/Jetzt Meeting expectations|Meeting expectations \(M\) now/);
      assert.match(detail,lang==='de'?/M wurde bereits beobachtet/:/M was observed earlier/);
    }
  }
});

test('F-018 RA-06 · M vor der Schulevaluation belegt kein Erreichen danach',()=>{
  const {a,proof,views}=inspect('C','111111',()=>'2026-10-25');
  assert.equal(a.level,'m');
  assert.ok(!proof.v?.reached);
  for(const {detail,rows} of views){
    assert.deepEqual(rows,['last','school']);
    assert.doesNotMatch(detail,/class="[^"]*\bdone\b[^"]*" data-stage="3"|M erreicht|Reached M/);
  }
});

test('F-018 RA-07 · Eine angezeigte Lösung zählt als Eintrag ohne eigene Antwort',()=>{
  const {a,grade,views}=inspect('C','s',()=>'2026-11-02');
  assert.deepEqual([a.evidenceN,a.n,grade.length,a.seen,a.schoolBase],[1,0,0,1,true]);
  for(const {lang,history,detail,rows} of views){
    assert.deepEqual(rows,['school']);
    assert.equal((history.match(/bq-answer-segment--done/g)||[]).length,1);
    assert.doesNotMatch(history,/data-grade-(percent|score)/);
    assert.doesNotMatch(detail,/Erste Antworten|Letzte Antworten|First answers|Latest answers/);
    assert.match(detail,lang==='de'?/Erste gewertete Einträge/:/First scored entries/);
  }
});

// Soll je Zeile: Fall, Schule, Eingabe, Stand, richtige und gewertete
// Klassenniveau-Aufgaben, belegte Bestätigung. Unter sechs kein Prozentbalken.
const cases=[
  ['01','C','011111111111','m',11,12,true],
  ['02','C','01111111111100','c',11,14,true],
  ['03','C','011111111111001','m',12,15,true],
  ['04','C','011111111111','m',11,12,true],
  ['05','C','0011110011111','c',9,13,false],
  ['07',null,'','na',0,0,false],
  ['08',null,'110','na',2,3,false],
  ['09',null,'111110','m',5,6,false],
  ['10','M','11110','m',4,5,false],
  ['11','M','111100','c',4,6,false],
  ['12',null,'111110','m',5,6,false],
  ['06.1',null,'11111s','c',5,5,false],
  ['06.2',null,'11111h','c',5,5,false],
  ['06.3',null,'11111e','c',5,5,false],
  ['06.4',null,'11111','na',5,5,false],
  ['06.5','C','111111','m',6,6,false],
  ['06.6','C','111111111100','m',10,12,false],
  ['06.7','C','111111111110','m',11,12,true],
  ['06.8','C','11111111111h','m',11,11,true],
  ['06.9','C','1111111111hh','m',10,10,false],
  ['06.10','C','111111111000111111','m',15,18,true],
  ['06.11','C','111111111000111110','c',14,18,true],
  ['06.12','C','1111111110001111hh','m',13,16,false],
  ['06.13','C','11111111100011111h','m',14,17,true],
  ['06.14','C','111111111111eeee','e',12,12,true],
  ['06.15','C','111111100000000000000000','rs',3,20,false],
  ['06.16','C','111111111111','m',12,12,true],
  ['06.17','C','111111111111','m',12,12,true]
];
for(const [id,rating,pattern,level,right,count,held] of cases){
  test('F-018 Z'+id+' · '+(pattern||'leer')+' → '+level.toUpperCase()+' · '+(count?right+'/'+count:'ohne Quote'),()=>{
    const early=id==='04'||id==='05',old=early||id==='06.17';
    const dayAt=i=>id==='06.16'?'2026-11-25':id==='06.17'?'2026-11-24':Number(id)>=7?'2026-12-12':
      early?(i<6?'2026-08-28':'2026-09-04'):i<6?'2026-11-28':i<12?'2026-12-04':i<14?'2026-12-08':'2026-12-12';
    const {a,proof,grade,views}=inspect(rating,pattern,dayAt,early?august:october,id==='12');
    assert.deepEqual([a.evidenceN,a.level,a.schoolBase,a.old,!!proof?.held],[pattern.length,level,id==='10',old,held]);
    assert.deepEqual([grade.filter(x=>x[2]===1).length,grade.length],[right,count]);
    if(['01','02','03','04'].includes(id)){
      assert.equal(proof.v.reached.day,early?'2026-08-28':'2026-11-28');
      assert.equal(proof.v.held.day,early?'2026-09-04':'2026-12-04');
    }
    for(const {lang,history,rows,card} of views){
      assert.equal(rows.includes('school'),!!rating);
      assert.equal(rows.filter(x=>x==='held').length,Number(held));
      assert.equal((card.match(/data-pevaluation/g)||[]).length,Number(!!rating));
      assert.doesNotMatch(card,/<details[^>]*\bopen\b|undefined|NaN|Invalid Date/);
      assert.equal((history.match(/data-grade-score/g)||[]).length,Number(count>0));
      assert.equal((history.match(/bq-answer-segment--done/g)||[]).length,pattern.length<6?pattern.length:0);
      assert.equal(history.match(/data-moon="([^"]+)"/)?.[1],old?(held?'moon-star':'moon'):undefined);
      const pct=pattern.length>=6&&count?Math.round(right*100/count)+(lang==='de'?' %':'%'):undefined;
      assert.deepEqual(Array.from(history.matchAll(/data-grade-percent>([^<]+)/g),m=>m[1]),pct?[pct]:[]);
      if(id==='07')assert.deepEqual(rows,[]);
      if(id==='12'){
        assert.deepEqual(rows,['undated']);
        assert.doesNotMatch(card,/data-practice-count|\.2026|, 2026|data-moon/);
      }
    }
  });
}

test('F-018 · Nur die tatsächlich bearbeiteten Folgeaufgaben bilden den Nenner',()=>{
  for(const n of [0,2]){
    const {proof,views}=inspect('C','01111110'.slice(0,6+n),i=>i<6?'2026-11-28':'2026-12-04');
    assert.equal(proof.v.checks.length,n);
    for(const {lang,detail} of views){
      if(n)assert.match(detail,lang==='de'?/2 von 6 bearbeitet · 1 von 2 beim ersten Versuch/:/2 of 6 completed · 1 of 2 correct on the first try/);
      else assert.doesNotMatch(detail,/0 von 6 bearbeitet · 0|0 of 6 completed · 0/);
    }
  }
});

// #462 N01 · der frühere Stand ist keine Entwicklung seit der Schulevaluation.
const evaluation='2026-12-12';
for(const [id,day] of [['A1','2026-12-10'],['A2','2026-11-25'],['A3','2026-11-24']]){
  test('F-018 Z06-'+id+' · Beide Quellen bereits im Verlauf datiert',()=>{
    const {a,views}=inspect('C','111111',()=>day,evaluation);
    assert.equal(a.old,id==='A3');
    for(const {lang,history,rows,card} of views){
      const de=lang==='de',date=de?day.split('-').reverse().join('.')
        :new Date(day+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
      assert.deepEqual(rows,[a.old?'last':'prior','school']);
      assert.deepEqual([...history.matchAll(/<time datetime="([^"]+)">([^<]+)<\/time>/g)].map(m=>m.slice(1)),
        [[day,date],[evaluation,de?'12.12.2026':'Dec 12, 2026']]);
      assert.match(history,/pst m[\s\S]*bq-rating-outline--c/);
      assert.equal(history.includes('data-moon="moon"'),a.old);
      assert.doesNotMatch(history,/aria-current|data-milestone="(reached|held)"|moon-star/);
      assert.ok(history.includes(de?'Vor der Evaluation waren alle 6 ersten Antworten richtig.'
        :'Before the evaluation, all 6 first answers were correct.'));
      assert.ok(card.includes((de?'Details zum Übungsstand vom ':'Practice details for ')+date));
    }
  });
}
test('F-018 Z06-A4 · Datum und Wertung trennen, Tipp am Folgetag ohne neuen Stand',()=>{
  const {a,views}=inspect('M','111100',()=>'2026-12-10',evaluation,false,{name:'A & B',hint:'2026-12-11'});
  assert.equal(a.last,'2026-12-10');
  for(const {lang,rows,history} of views){
    assert.deepEqual(rows,['prior','school']);
    assert.match(history,/pst c[\s\S]*bq-rating-outline--m/);
    assert.match(history,/data-grade-percent>67/);
    assert.match(history,lang==='de'?/Vor der Evaluation hat A &amp; B 4 von 6 Aufgaben/:/Before the evaluation, A &amp; B answered 4 of 6 questions/);
  }
});
test('F-018 Z06-A4 · Keine Chronologie bei unklarem Tag, Gleichstand, späterer Übung oder ohne eigene Stufe',()=>{
  const early=()=>'2026-12-10';
  for(const {views} of [
    inspect('C','111111',()=>evaluation,evaluation),
    inspect('C','111111',()=>'2026-12-13',evaluation),
    inspect('C','11111',early,evaluation),
    inspect(null,'111111',early),
    inspect('C','111111',early,evaluation,true),
    inspect('C','111111',early,evaluation,false,{alter:s=>s.ev.numbers.at(-1)[0]=null}),
    inspect('C','111111',early,evaluation,false,{alter:s=>s.attempts.at(-1).day='2026-12-17'}),
    inspect('C','111111',early,'2026-12-17')
  ])for(const {card} of views)assert.doesNotMatch(card,/qh-before|Vor der Evaluation|Before the evaluation|Practice details for |Übungsstand vom /);
});
