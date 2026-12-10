// Real rendered application; isolated, labelled synthetic product data and local transport only.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {expand} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternSeite,elternMenueAktion,browserStarten} from './app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from './konten-hilfen.mjs';
import {randomBytes} from 'node:crypto';
const day='2026-11-18';
export async function evidenceFixture(t,width=530){
 const codes=[randomBytes(8).toString('hex'),randomBytes(8).toString('hex')],password=randomBytes(20).toString('hex');
 const users=[await konto('synthetic-proof-kid','student',codes[0]),await konto('synthetic-proof-pa','parent',codes[1],{kinder:['synthetic-proof-kid']})];
 const school={version:1,kinder:{'synthetic-proof-kid':{asOf:day,tasks:[{day,area:'math',title:'Synthetic learning evidence',std:{'M-N1':'C','M-N3':'C','M-N4':'RS'},quests:['numbers','round','combos','wordprob'],next:{de:'Synthetischer nächster Schritt.',en:'Synthetic next step.'},focusNext:['wordprob'],atlHeading:'Synthetic further assessments',atl:{'Synthetic self-management':'Ind.'}}]}}};
 const server=await kontenServer({users},{schule:school});t.after(()=>server.close());const browser=await browserStarten();t.after(()=>browser.close());
 const f=await oeffnen(browser,server,{viewport:{width,height:1000},hasTouch:true,isMobile:true}),p=f.page;t.after(()=>f.ctx.close());
 await anmelden(p,'student','synthetic-proof-kid',codes[0]);await passwortSetzen(p,password);await p.locator('#home:not([hidden])').waitFor();
 const key=server.konten.users.find(x=>x.user==='synthetic-proof-kid').id;
 // Existing test fixture exposes the current child's storage key internally; never print it.
 await p.evaluate(({day,key})=>{
  const answer=(ok,independent)=>({ok,independent,level:2});
  const trace=(kind)=>({rule:'independent-first.v1',total:18,complete:true,first:[1,0,1,0,1,0].map(x=>answer(!!x,!!x)),recent:[1,1,1,1,1,0].map(x=>answer(!!x,!!x)),checks:kind==='waiting'?[]:[true,false,null,true,true,true].map(x=>answer(x===true,x)),groups:kind==='held'?[Array.from({length:6},(_,i)=>answer(i<3,i<3))]:[],...(kind==='waiting'?{}:{reached:{day,kind:'reached'}}),...(kind==='held'?{checks:[true,true,true,true,true,false].map(x=>answer(x,x)),held:{day,rule:'independent-first.v1'},later:[answer(false,false)]}:{})});
  const data={closed:{'M-N3':{at:day,by:'app',schoolDay:day}},hold:{},active:'M-N4',journey:{'M-N1':{schoolDay:day,usedAfter:'',quests:{numbers:trace('waiting')}},'M-N3':{schoolDay:day,quests:{round:trace('held')}},'M-N4':{schoolDay:day,usedAfter:'',quests:{combos:trace('waiting'),wordprob:trace('active')}}}};
  localStorage.setItem('bq2_'+key+'__gaps',JSON.stringify(data));
 },{day,key});
 await p.locator('#adultBtn').click();await anmelden(p,'adult','synthetic-proof-pa',codes[1]);await passwortSetzen(p,password);await p.locator('#pMenu').waitFor();
 await elternMenueAktion(p,'.phdr [data-plang="de"]');return {...f,errors:f.fehler,gapsKey:'bq2_'+key+'__gaps'};
}
test('Teil1 migration: each correct opened Quest retains complete learning evidence and Evaluation destination',async t=>{
 const f=await evidenceFixture(t),p=f.page;
 if(process.env.BQ_MIGRATION_ONLY)assert.equal(await p.locator('.poverview-details').count(),1,'pre-deletion overview still exists');
 await p.locator('[data-psubj="maths"]').click();
 assert.equal(await p.locator('.pquest[open]').count(),0,'H01 fresh cards closed');
 if(process.env.BQ_MIGRATION_ONLY){assert.equal(await p.locator('#pSchool').count(),1,'pre-deletion school source still exists');assert.ok((await p.locator('#aboutBody').innerText()).includes('Zusammenfassung zum Fach'));}
 const saved=await p.evaluate(key=>localStorage.getItem(key),f.gapsKey);
 for(const [quest,marks]of[['numbers',['○','○','○','○','○','○']],['wordprob',['✓','×','?','✓','✓','✓']],['round',['✓','✓','✓','✓','✓','×']]]){
  const card=p.locator('#parent-quest-'+quest);await expand(p,'#parent-quest-'+quest);await expand(p,'#parent-quest-'+quest+' [data-quest-journey]');
  const journey=card.locator('[data-quest-journey="'+quest+'"]');assert.equal(await journey.count(),1);
  assert.equal(await journey.locator('[data-stage]').count(),4,'all four evidence stages');
  assert.deepEqual(await journey.locator('.gjdot').allTextContents(),marks,'exact per-quest six-answer evidence');
  assert.ok((await journey.innerText()).includes('3 von 6 richtig'),'initial comparison retained');
  assert.ok((await journey.innerText()).includes('5 von 6 richtig'),'recent comparison retained');
  if(quest==='round'){assert.ok((await journey.innerText()).includes('Gruppe 1:'));assert.ok((await journey.innerText()).includes('Gruppe 2'));assert.equal(await journey.locator('.bq-notice--warning').count(),1,'later uncertainty remains visible');}
  if(quest==='wordprob')assert.equal(await journey.locator('[data-stage="4"] .gjdot').nth(2).getAttribute('aria-label'),'3: ?','unknown independence preserved');
 }
 assert.equal(await p.evaluate(key=>localStorage.getItem(key),f.gapsKey),saved,'reading and migration do not rewrite stored evidence');
 await p.locator('#parent-quest-wordprob [data-pevaluation]').click();
 const detail=p.locator('[data-psdetrow]:not([hidden])');await detail.waitFor();
 const text=await detail.innerText();for(const value of['Requires support (RS)','Consolidating (C)','Synthetischer nächster Schritt.','Synthetic further assessments','Synthetic self-management','selbstständig','Daraus im automatischen Fokus','Word Problems'])assert.ok(text.includes(value),'Evaluation retains '+value);
 assert.deepEqual(f.errors,[]);
});

test('Teil1 current signed-in accounts: two Quests sharing a standard keep their own event-derived evidence',async t=>{
 const {styledFixture}=await import('./paket-s-teil3-schritt1-hilfen.mjs');const f=await styledFixture(t),p=f.page;
 const today=new Date().toISOString().slice(0,10);
 await p.evaluate(day=>window.__step2.eventHook('school_import',{asOf:day,data:{asOf:day,tasks:[{day,area:'math',title:'Synthetic modern evidence',std:{'M-N4':'C'},quests:['combos','wordprob'],next:{de:'Synthetischer moderner Schritt.',en:'Synthetic modern next step.'},focusNext:['wordprob'],atlHeading:'Synthetic modern assessments',atl:{'Synthetic collaboration':'Ind.'}}]}}),today);
 await p.evaluate(()=>window.__step2.kontoAbgleich());await f.K.page.evaluate(()=>window.__step2.kontoAbgleich());
 await f.K.page.evaluate(day=>{for(const skill of['combos','wordprob'])for(let i=0;i<12;i++)window.__step2.eventHook('answer',{day,skill,level:2,attempt:1,ok:skill==='wordprob'||i%2===0,qid:'synthetic-journey-'+skill+'-'+i,help:false,hintShown:false,exampleShown:false,solutionShown:false});},today);
 await f.K.page.evaluate(()=>window.__step2.kontoAbgleich());await p.evaluate(()=>window.__step2.kontoAbgleich());await elternSeite(p,'home');
 await elternMenueAktion(p,'.phdr [data-plang="de"]');await p.locator('[data-psubj="maths"]').click();
 for(const quest of['combos','wordprob']){await expand(p,'#parent-quest-'+quest);await expand(p,'#parent-quest-'+quest+' [data-quest-journey]');}
 const a=p.locator('#parent-quest-combos [data-quest-journey]'),b=p.locator('#parent-quest-wordprob [data-quest-journey]');
 assert.ok((await a.locator('[data-stage="2"]').innerText()).includes('3 von 6 richtig'),'combos own 3/6 retained');
 assert.ok((await b.locator('[data-stage="2"]').innerText()).includes('6 von 6 richtig'),'Word Problems own 6/6 retained');
 assert.deepEqual(await a.locator('.gjdot').allTextContents(),['○','○','○','○','○','○'],'combos does not inherit best other Quest held proof');
 assert.deepEqual(await b.locator('.gjdot').allTextContents(),['✓','✓','✓','✓','✓','✓'],'actual child events produce own held evidence');
 await p.locator('#parent-quest-wordprob [data-pevaluation]').click();const detail=p.locator('[data-psdetrow]:not([hidden])');await detail.waitFor();const text=await detail.innerText();for(const value of['Consolidating (C)','Synthetischer moderner Schritt.','Synthetic modern assessments','Synthetic collaboration','selbstständig','Daraus im automatischen Fokus'])assert.ok(text.includes(value),'current Evaluation retains '+value);
 assert.deepEqual(f.errors,[]);assert.deepEqual(f.K.errors,[]);
});
