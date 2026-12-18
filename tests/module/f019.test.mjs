import {test} from 'node:test';
import assert from 'node:assert/strict';
import {appSandbox,stellbareUhr} from '../app-sandbox.mjs';
import {ausV1,kontenEinsetzen} from '../../werkzeug/konten.mjs';
import {schuleEinsetzen} from '../../werkzeug/schule.mjs';
import {appLesen} from '../../werkzeug/module.mjs';

// A cold subject render reconciles confirmed goals via automatic focus.
// No open Reading cards means no second chance to reconcile inside a card.
for(const bauart of ['live','test'])test('#477 F-019 · '+bauart+' · goal confirmation survives an empty subject',()=>{
  const accounts=ausV1({users:['child','owner','reader'].map((user,i)=>({
    user,role:['student','parent','teacher'][i],start:{salt:Array(16).fill(i+1),hash:'11'.repeat(32)},
    ...i===1?{kinder:['child']}:{}
  }))});
  const id=name=>accounts.users.find(u=>u.user===name).id;
  const schoolDay='2026-10-27';
  const tasks=[{day:schoolDay,area:'math',title:'Synthetic rating',std:{'M-N1':'C'},
    quests:['numbers'],focusNext:['numbers'],good:{de:'Synthetische Rückmeldung.',en:'Synthetic feedback.'}}];
  const html=schuleEinsetzen(kontenEinsetzen(appLesen('utf8',{bauart}),accounts),
    {version:1,kinder:{child:{asOf:schoolDay,tasks}}},accounts).toString('utf8');
  for(const user of ['owner','reader']){
    const app=appSandbox({bauart,seite:true,seed:219,uhr:stellbareUhr(Date.parse('2026-12-13T12:00Z')),anpassen:()=>html});
    const rows=Array.from({length:12},(_,i)=>[i<6?'2026-11-28':'2026-12-04',2,+(i!==5),i!==5]);
    const gaps={closed:{},hold:{},active:null,history:{numbers:{
      seed:[],rows:rows.map((row,i)=>({row,seq:i+1,originalLevel:2})),cut:false,total:12}}};
    const set=(k,v)=>app.setzen('bq2_'+id('child')+'__'+k,v);
    set('locked',['library','poetry']);
    set('ev',{numbers:rows});
    set('gaps',gaps);
    set('grants',[{id:'g-one',by:id('owner'),grantee:id('reader'),scope:['school','learning'],
      from:'2026-12-01',until:'2026-12-18'}]);
    app.holen(`parentAccess=true;adultUser=accByRef({user:'${user}'});state.routeKidId='${id('child')}';syncViewUser()`);
    const state=()=>JSON.parse(app.holen("JSON.stringify(store.get('gaps',{}))"));
    assert.deepEqual(state(),gaps);
    app.holen('state.pview="home";state.psubj="reading";renderSheets()');
    const body=app.$('#aboutBody').innerHTML;
    assert.ok(body.includes('class="psubjtitle"'));
    assert.ok(!body.includes('data-parent-quest='));
    if(user==='reader'){
      assert.deepEqual(state(),gaps,'read-only grant');
    }else{
      assert.deepEqual(state().closed['M-N1'],{at:'2026-12-13',by:'app',schoolDay,quest:'numbers'});
      assert.equal(state().used['M-N1'].quests.numbers,12);
    }
  }
});
