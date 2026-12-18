// #477 · active child badge and practice settings, synthetic evaluations only.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {appSandbox,stellbareUhr} from '../app-sandbox.mjs';

function child(lang,rating='C'){
  const evaluation={asOf:'2026-12-01',tasks:[{day:'2026-12-01',area:'math',title:'Fixture',
    std:{'M-N1':rating},quests:['numbers'],focusNext:['numbers']}]};
  const {holen:get}=appSandbox({bauart:'live',seed:477,uhr:stellbareUhr(Date.parse('2026-12-18T12:00Z')),
    anpassen:html=>html.replace('const schoolData = () => {','const schoolData = () => {return '+JSON.stringify(evaluation)+';')});
  const store=get('store');
  for(const key of ['kidLang',get('langKey')()])store.set(key,lang);
  store.set('focusMode','auto');
  const solve=()=>{
    for(let i=0;i<6;i++){
      Object.assign(get('state'),{attempts:0,evidenceRecorded:false,sheet:null,hinted:false,exampled:false});
      get('observeAttempt')({world:'numbers',level:2},true,'correct');
    }
  };
  return {get,store,solve,marker:()=>get('questMarker')('numbers'),panel:()=>get('practiceSettingsHTML')()};
}
for(const lang of ['de','en']){
  test('F-022 '+lang+' · active child marker follows practice until the automatic goal closes',()=>{
    const {get,marker,panel,solve}=child(lang);
    for(const state of ['open','reached']){
      assert.equal(marker()[1],'Learning goal');
      assert.equal(marker()[0],get('goalSymbol')(state,lang==='de'));
      const labels=lang==='de'?['Lernziel noch nicht in diesem Thema bestätigt.','Lernziel erreicht, noch nicht in diesem Thema bestätigt.']:['Learning goal not yet confirmed in this topic.','Learning goal reached, not yet confirmed in this topic.'];
      assert.ok(marker()[0].includes('aria-label="'+labels[state==='open'?0:1]+'"'));
      assert.doesNotMatch(marker()[0],/<path/);
      assert.match(panel(),new RegExp('data-goal-status="'+state+'"'));
      assert.doesNotMatch(panel(),/🎯|🧩|data-goal-status="held"/);
      solve();
    }
    assert.equal(get('activeGap')(),null);
    assert.ok(!marker()?.[0]?.includes('<svg'));
    assert.match(panel(),/data-goal-status="held"/);
    assert.ok(panel().includes('aria-label="'+(lang==='de'?'Lernziel in diesem Thema bestätigt.':'Learning goal confirmed in this topic.')+'"'));
    assert.equal(get('practiceGoalIcon')('M-N2',['numbers'],lang==='de'),'','secondary standard must not borrow a held goal');
  });
  test('F-022 '+lang+' · manual focus stays plain while extra practice pauses',()=>{
    const {store,marker,panel}=child(lang);
    store.set('focusManual',['numbers']);
    store.set('focusMode','manual');
    assert.deepEqual([...marker()],['','Focus']);
    assert.match(panel(),/data-goal-status="open"/);
    assert.match(panel(),lang==='de'?/pausiert/:/paused/);
    assert.doesNotMatch(panel(),/🎯|🧩|data-goal-status="held"/);
  });
  test('F-022 '+lang+' · school M/E alone gives no goal in settings or child view',()=>{
    for(const rating of ['M','E']){
      const {marker,panel}=child(lang,rating);
      assert.deepEqual([...marker()],['','Focus']);
      assert.doesNotMatch(panel(),/data-goal-status|🎯|🧩/);
    }
  });
}
