// Argus independent local review for F-019. Synthetic data only.
// TZ=UTC node vergleich.mjs /path/to/da1e834 /path/to/5a1a373 /path/to/f999dc2
import {resolve} from 'node:path';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const digest=x=>createHash('sha256').update(x).digest('hex');
const plain=x=>JSON.parse(JSON.stringify(x));
const pins=[
 ['da1e834205db4a29328c2df27512e5c9053d151f','5d913f83240d31babc95ab702b05d13bca06257f357578d3e20543960052f18a'],
 ['5a1a373ecd602c88f7cf775a454f44bd616d0402','92fee06f4a024ac8252c4b6dbc329e79a7b06e78912dde451ddb0476b9eac74a'],
 ['f999dc247747cf19a751ff27fac7a0e8d792b085','482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7']
];
const paths=process.argv.slice(2);
assert.equal(paths.length,3,'Expected baseline, intermediate and corrected Git trees');
console.log(JSON.stringify({version:process.version,utc:new Date().toISOString(),data:'Synthetic',harness:'Node appSandbox'}));
const print=x=>console.log(JSON.stringify(x));
const revisions={};
for (let i=0;i<paths.length;i++){
  const root=resolve(paths[i]),[sha,hash]=pins[i];
  const git=(...args)=>execFileSync('git',['--no-optional-locks',...args],{cwd:root,encoding:'utf8'}).trim();
  assert.equal(git('rev-parse','HEAD'),sha);
  assert.equal(git('status','--porcelain','--','index.html','tests/app-sandbox.mjs','werkzeug','src'),'');
  assert.equal(digest(readFileSync(root+'/index.html')),hash);
  if(i)assert.equal(git('diff','--name-only',pins[0][0],sha),'index.html');
  print({sha,hash});
  const {appSandbox,stellbareUhr}=await import(root+'/tests/app-sandbox.mjs');
  const {kontenEinsetzen}=await import(root+'/werkzeug/konten.mjs');
  const {schuleEinsetzen}=await import(root+'/werkzeug/schule.mjs');
  const {appLesen}=await import(root+'/werkzeug/module.mjs');
  const users=['child','owner','reader','admin'].map((user,n)=>({
    user,id:'p_'+String(n+1).repeat(26),kind:n?'adult':'child',teacher:n===2,admin:n===3,
    start:{salt:Array(16).fill(n+1),hash:'11'.repeat(32)}
  }));
  const id=name=>users.find(u=>u.user===name).id;
  const accounts={version:2,users,guardians:[{child:id('child'),adult:id('owner'),since:'2026-10-25'}]};
  const schoolDay='2026-10-27',reached='2026-11-28',held='2026-12-04';
  const tasks=[{day:schoolDay,area:'math',title:'Synthetic rating',std:{'M-N1':'C'},
    quests:['numbers'],focusNext:['numbers'],good:{de:'Synthetische Rückmeldung.',en:'Synthetic feedback.'}}];
  for(const bauart of ['live','test']){
    const html=schuleEinsetzen(kontenEinsetzen(appLesen('utf8',{bauart}),accounts),{version:1,kinder:{child:{asOf:schoolDay,tasks}}},accounts).toString('utf8');
    const fresh=()=>appSandbox({bauart,seite:true,seed:219,uhr:stellbareUhr(Date.parse('2026-12-13T12:00Z')),anpassen:()=>html});
    const init=(app,data,user,lang='de')=>{
      for(const [k,v] of Object.entries(data))app.setzen('bq2_'+id('child')+'__'+k,v);
      app.setzen('bq2_parentLang',JSON.stringify(lang));
      app.holen(`parentAccess=true;adultUser=accByRef({user:'${user}'});state.routeKidId='${id('child')}';syncViewUser()`);
      assert.equal(app.holen('PL()'),lang);
    };
    const grant=(user,scope)=>[{id:'g-one',by:id('owner'),grantee:id(user),scope,from:'2026-12-01',until:'2026-12-18'}];

    // Start cold, no precomputed journey, no saved closure. Observe the actual full page render.
    for(const [key,user] of [['reading','owner'],['maths','owner'],['reading','reader'],['maths','reader']]){
      const app=fresh(),rows=Array.from({length:12},(_,j)=>[j<6?reached:held,2,+(j!==5),j!==5]);
      const gaps={closed:{},hold:{},active:null,history:{numbers:{
        seed:[],rows:rows.map((row,j)=>({row,seq:j+1,originalLevel:2})),cut:false,total:12}}};
      init(app,{locked:['library','poetry'],ev:{numbers:rows},gaps,grants:grant('reader',['school','learning'])},user);
      const state=()=>plain(app.holen("store.get('gaps',{})"));
      assert.deepEqual(state(),gaps);
      app.holen(`state.pview="home";state.psubj="${key}";renderSheets()`);
      const body=app.$('#aboutBody').innerHTML;
      assert.ok(body.includes('class="psubjtitle"'));
      assert.equal(body.includes('data-parent-quest='),key==='maths');
      const d=state(),closed=d.closed?.['M-N1']||null,used=d.used?.['M-N1']?.quests?.numbers||0;
      const eventCount=bauart==='test'?app.holen("evKindZielLog(evPre()).liste().filter(e=>e.type==='gap_state'&&e.payload.state==='closed').length"):null;
      const needed=user==='owner'&&(i!==1||key==='maths');
      print({version:sha.slice(0,8),bauart,user,key,closed,used,eventCount});
      assert.deepEqual(closed,needed?{by:'app',at:'2026-12-13',schoolDay,quest:'numbers'}:null);
      assert.equal(used,needed?12:0);
      if(bauart==='test')assert.equal(eventCount,+needed);
      assert.deepEqual(plain(app.holen('eventErrors')),[]);
    }
    // All subject renderers, including empty/locked topics. Compare every output byte except the prior chip container.
    if(i===1)continue;
    const baseline=i===0;
    const keep=(key,hash)=>{
      if(baseline)revisions[key]=hash;
      else assert.equal(hash,revisions[key],key);
    };
    const priorM=['numbers','round','combos','wordprob'];
    const ledger={version:1,secure:priorM,extending:['round','wordprob'],
      secureSince:{numbers:'2026-11-03',round:'2026-11-04'},extendingSince:{round:'2026-11-05'}};
    const c=Array.from({length:6},(_,j)=>[held,2,+(j<4),j<4]);
    const m=Array.from({length:6},()=>['2026-11-18',2,1,true]);
    const e=m.concat(Array.from({length:4},()=>['2026-11-18',3,1,true]));
    const ev={numbers:c,round:c,combos:m,wordprob:e,detective:c.slice(0,2)};
    for(const lang of ['en','de']){
      for(const [role,user,scope] of [
        ['parent','owner',[]], ['missing-ledger','owner',[]],
        ['school-only','reader',['school']], ['learning-only','reader',['learning']],
        ['teacher','reader',['school','learning']], ['admin','admin',['school','learning']],
        ['expired','reader',['learning']], ['revoked','admin',['learning']]
      ]){
        const app=fresh(),grants=grant(user,scope);
        if(role==='expired')grants[0].until='2026-12-12';
        if(role==='revoked')grants[0].revokedAt='2026-12-12T12:00:00Z';
        init(app,{ev,attempts:[],grants:user==='owner'?[]:grants,...(role==='missing-ledger'?{}:{treeLedger:ledger})},user,lang);
        const permitted=!['expired','revoked'].includes(role);
        assert.equal(app.holen(`resolveParentRouteKid({kid:'${id('child')}'})`),permitted);
        const data=()=>JSON.stringify(app.holen("['ev','attempts','treeLedger','starLedger','gaps','tried'].map(k=>store.get(k,null))"));
        const rawTree=()=>JSON.stringify([app.ablage.get('bq2_'+id('child')+'__treeLedger'),
          JSON.parse(app.ablage.get('bq2_'+id('child')+'__events')||'[]').filter(x=>x.type.startsWith('tree_'))]);
        const before=data(),raw=rawTree();
        let markup='';
        for(const s of app.holen('SUBJECTS')){
          markup+=app.holen('parentSubjectHTML')(s.key);
        }
        assert.equal(rawTree(),raw);
        assert.equal(data(),before);
        const cards=(markup.match(/data-parent-quest=/g)||[]).length;
        const authorized=permitted&&role!=='school-only';
        assert.equal(cards>0,authorized);
        assert.equal(markup.includes('data-ppreview='),authorized);
        assert.equal(markup.includes('data-psheetq='),user==='owner');
        assert.equal(markup.includes('data-part="school"'),authorized&&role!=='learning-only');
        const priorChips=/<div class="pqchips bq-actions">(?:<span class="ptag focus">[^<]*<\/span>)?<span class="pqmilestone [^"]+">[^<]*<\/span><\/div>/gu;
        const badges=markup.match(priorChips)||[];
        assert.equal(badges.length,baseline?cards:0);
        const preserved=markup.replace(priorChips,'');
        assert.ok(!/pqchips|pqmilestone|🍎|🍃|🌱|🆕|ptag focus/u.test(preserved));
        if(authorized){
          assert.equal((preserved.match(/class="qh-history/g)||[]).length,cards);
          assert.equal((preserved.match(/class="phead bq-row bq-card-head"/g)||[]).length,cards);
          assert.ok(preserved.includes('data-milestone="current"')&&preserved.includes('data-milestone="last"'));
          assert.ok(preserved.includes('Consolidating (C)')&&preserved.includes('Meeting expectations (M)')&&preserved.includes('Extending (E)'));
          assert.deepEqual(priorM.map(k=>app.holen('standOf')(k)),['C','C','M','E']);
          assert.equal(app.holen("assessQuest('numbers').answersKnown"),false);
          if(baseline&&role==='parent'){
            assert.ok(markup.includes(lang==='de'?'🍃 sicher seit 03.11.2026':'🍃 secure since Nov 3, 2026'));
            assert.ok(markup.includes(lang==='de'?'🍎 Extending seit 05.11.2026':'🍎 Extending since Nov 5, 2026'));
            assert.ok(markup.includes(lang==='de'?'🍃 sicher</span>':'🍃 secure</span>'));
            assert.ok(markup.includes('🍎 Extending</span>'));
          }
        }
        assert.deepEqual(plain(app.holen('eventErrors')),[]);
        keep([bauart,lang,role],digest(preserved));
        print({version:sha.slice(0,8),bauart,lang,role,cards,chips:badges.length,remainder:digest(preserved)});
      }

      // Child session, app-owned tree renderer, ledger and whole-tree dialog.
      const kid=appSandbox({bauart,seite:true,seed:219,uhr:stellbareUhr(Date.parse('2026-12-13T12:00Z')),anpassen:()=>html,
        speicher:{bq2_session:JSON.stringify({id:id('child'),user:'child'}),
          ['bq2_'+id('child')+'__kidLang']:JSON.stringify(lang),['bq2_'+id('child')+'__ev']:JSON.stringify(ev),
          ['bq2_'+id('child')+'__treeLedger']:JSON.stringify(ledger)}});
      kid.holen('renderKnowledgeTree()');
      kid.holen('openKnowledgeTree()');
      const tree=kid.holen('knowledgeTree.read()');
      assert.deepEqual(plain(tree.secureSince),ledger.secureSince);
      assert.deepEqual(plain(tree.extendingSince),ledger.extendingSince);
      assert.equal(kid.$('#treeTitle').textContent,lang==='de'?'Mein Wissensbaum':'My knowledge tree');
      assert.equal(kid.$('#treeWhole').querySelectorAll('[data-tree-mark=leaf]').length,3);
      assert.equal(kid.$('#treeWhole').querySelectorAll('[data-tree-mark=fruit]').length,2);
      assert.ok(kid.$('#treeLegend').textContent.includes('🍃'));
      const childDigest=digest(JSON.stringify([tree,...['tree','treeOpen','treeDlg'].map(el=>kid.$('#'+el).outerHTML)]));
      keep([bauart,lang,'child'],childDigest);
      print({version:sha.slice(0,8),bauart,lang,role:'child',childDigest});
    }
  }
}
print({result:"OK",utc:new Date().toISOString()});
