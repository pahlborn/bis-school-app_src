// #477 · F-022 U02 R02. Synthetic profiles and real first responses.
// No goal flags are inserted. The application must derive each milestone.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {appSandbox,stellbareUhr,text} from '../app-sandbox.mjs';
import {ausV1,kontenEinsetzen} from '../../werkzeug/konten.mjs';
import {schuleEinsetzen} from '../../werkzeug/schule.mjs';
import {appLesen} from '../../werkzeug/module.mjs';
import {browserStarten,elternMenueAktion,elternKindWaehlen,elternAnsichtOeffnen} from '../app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from '../konten-hilfen.mjs';

const day='2026-12-01',now=Date.parse('2026-12-18T12:00Z');
const accounts=ausV1({users:['alpha','owner'].map((user,i)=>({
  user,role:i?'parent':'student',start:{salt:Array(16).fill(i+1),hash:'11'.repeat(32)},...i?{kinder:['alpha']}:{}
}))});
const school=(std,date=day)=>({asOf:date,tasks:[{day:date,area:'math',std,title:'Synthetic evaluation',
  quests:['numbers'],focusNext:['numbers'],good:{de:'Synthetische Quelle',en:'Synthetic source'}}]});
const statuses=html=>Array.from(html.matchAll(/<svg\b[^>]*data-goal-status="([^"]+)"/g),m=>m[1]);
const topicLabel=de=>de?{
  open:'Lernziel noch nicht in diesem Thema bestätigt.',
  reached:'Lernziel erreicht, noch nicht in diesem Thema bestätigt.',
  held:'Lernziel in diesem Thema bestätigt.'
}:{
  open:'Learning goal not yet confirmed in this topic.',
  reached:'Learning goal reached, not yet confirmed in this topic.',
  held:'Learning goal confirmed in this topic.'
};
const parentReason=lang=>lang==='de'?'Die Eltern haben das zusätzliche Üben beendet. Für dieses Thema liegt keine Bestätigung vor.':
  'The parents ended extra practice. The learning goal hasn’t been confirmed in this topic.';
const siblingReason=lang=>lang==='de'?'Derselbe Standard wurde in Number Combinations bestätigt. Für Word Problems fehlt der eigene Nachweis.':
  'The same standard was confirmed in Number Combinations. The learning goal hasn’t been confirmed in Word Problems.';
const proofText=html=>text(html.split('data-part="proof"')[1].split('</details>')[0]);
function profile(lang,std={'M-N1':'C'},prior,date=day){
  const html=schuleEinsetzen(kontenEinsetzen(appLesen('utf8',{bauart:'live'}),accounts),
    {version:1,kinder:{alpha:school(std,date)}},accounts).toString('utf8');
  const app=appSandbox({bauart:'live',seed:22,uhr:stellbareUhr(prior?now+2*86400000:now),anpassen:()=>html,
    speicher:prior?Object.fromEntries(prior.ablage):{}});
  const get=app.holen,store=get('store');
  store.set('session',{user:'alpha',id:accounts.users.find(x=>x.user==='alpha').id});
  store.set(get('langKey')(),lang);
  const observe=(world,seq)=>{
    for(const result of seq){
      const q={world,level:2,assisted:result==='h'};
      Object.assign(get('state'),{attempts:0,evidenceRecorded:false,sheet:null,hinted:false,exampled:false});
      get('observeAttempt')(q,result!=='0',result==='0'?'incorrect':'correct');
    }
  };
  const practice=seq=>observe('numbers',seq);
  const card=(k='numbers')=>{
    const rendered=get('parentSubjectHTML')('maths');
    const part=rendered.split('id="parent-quest-'+k+'"')[1];
    assert.ok(part,k);
    return part.split('<details class="pquest ')[0].split('<div class="pq3')[0];
  };
  return {app,get,store,practice,observe,card};
}
// 017 · These synthetic records contain standards, no localized goal for this quest.
const statusOnly={
  de:{open:'Lernziel noch offen',reached:'Lernziel wurde erreicht',held:'Lernziel wurde gehalten'},
  en:{open:'Learning goal still open',reached:'Learning goal reached',held:'Learning goal maintained'},
};
function verifyCard(html,status,lang){
  const summary=html.match(/<summary>([\s\S]*?)<\/summary>/)?.[1];
  assert.deepEqual(statuses(summary),status?[status]:[]);
  const proof=html.match(/<details\b[^>]*data-part="proof"[^>]*><summary>([\s\S]*?)<\/summary>/g)||[];
  assert.equal(proof.length,status?1:0);
  if(status){
    assert.doesNotMatch(proof[0],/\bopen(?:\s|>)/);
    assert.deepEqual(statuses(proof[0]),[status]);
    const line=html.match(/<p class="goal-line[^"]*"[^>]*>([\s\S]*?)<\/p>/);
    assert.ok(line&&line.index<html.indexOf('class="qh-history'),'goal visible before the learning history');
    const words=text(line[1]).trim();
    assert.equal(words,statusOnly[lang][status],lang+' · synthetic school standard without a quest-specific goal · '+status);
    assert.doesNotMatch(proofText(html),/Stellenwert|Place value/);
  }else assert.doesNotMatch(html,/class="goal-line\b/);
}

for(const lang of ['de','en']){
  test('F-022 T01 '+lang+' · no goal from school M/E alone',()=>{
    for(const grade of ['M','E']){
      const {card}=profile(lang,{'M-N1':grade});
      verifyCard(card(),null,lang);
      verifyCard(card('round'),null,lang);
    }
  });

  test('F-022 T02–04 '+lang+' · identical target, only held gets the complete arrow',()=>{
    const {get}=profile(lang),symbol=get('goalSymbol');
    for(const status of ['open','reached','held']){
      const svg=symbol(status,lang==='de');
      const repeated=symbol(status,lang==='de',true);
      assert.match(repeated,/aria-hidden="true"/);
      assert.doesNotMatch(repeated,/aria-label=/);
      assert.deepEqual(statuses(svg),[status]);
      assert.match(svg,/role="img"/);
      const label=svg.match(/aria-label="([^"]+)"/)?.[1];
      assert.equal(label,topicLabel(lang==='de')[status]);
      assert.match(svg,/viewBox="0 0 48 48"/);
      const rings=Array.from(svg.matchAll(/<circle\b[^>]*>/g),m=>m[0]);
      assert.equal(rings.length,5);
      for(const [i,r] of ['20','15.7','11.4','7.1','3.3'].entries()){
        assert.ok(rings[i].includes('cx="22"')&&rings[i].includes('cy="26"')&&rings[i].includes('r="'+r+'"'));
        assert.ok(rings[i].includes(i%2?'#fffdf4':'#db3546'));
      }
      const paths=Array.from(svg.matchAll(/<path\b[^>]*\bd="([^"]+)"/g),m=>m[1]);
      assert.deepEqual(paths,status==='held'?['M22 26L40 8','M22 26L41 7','M32 15V8L40 0L41 7L48 8L40 16Z','M33 15L41 7L48 8L40 16Z']:[]);
    }
  });

  test('F-022 T02–05 '+lang+' · reach M, then 5 independent successes in 6 follow-ups',()=>{
    const {get,practice,card}=profile(lang);
    const trace=()=>get('parentGoalProof')('numbers').v;
    verifyCard(card(),'open',lang);
    const marker=()=>get('questCard')('numbers','maths').innerHTML;
    assert.deepEqual(statuses(marker()),['open']);
    assert.doesNotMatch(marker(),/🧩|🎯/);
    practice('111111');
    assert.equal(get('standOf')('numbers'),'M');
    assert.equal(trace().checks.length,0);
    const counter=n=>{
      const stage=card().split('data-stage="4">')[1].split('</li>')[0];
      const content=text(stage);
      assert.equal((stage.match(/class="gjdot yes"/g)||[]).length,n);
      assert.ok(content.includes(lang==='de'?n+' von 6 bearbeitet':n+' of 6 completed'));
      assert.ok(content.includes(lang==='de'?'Für die Bestätigung genügen 5 von 6 ohne erfasste Hilfe.':
        'Confirmation requires 5 out of 6 with no recorded help.'));
      assert.equal(trace().checks.length,n);
    };
    counter(0);
    assert.deepEqual(statuses(marker()),['reached']);
    verifyCard(card(),'reached',lang);
    practice('11111');
    counter(5);
    verifyCard(card(),'reached',lang);
    counter(5);
    practice('0');
    assert.equal(trace().checks.filter(r=>r.ok&&r.independent).length,5);
    assert.equal(get('stdRating')('M-N1').st,'C');
    verifyCard(card(),'held',lang);
    assert.match(card(),/data-milestone="held"/);
    assert.match(text(card()),/Consolidating \(C\)/);
    assert.ok(statuses(get('practiceSettingsHTML')()).includes('held'));
    assert.ok(statuses(get('legendHTML')()).includes('held'));
    assert.doesNotMatch(marker(),/🎯|🧩/);
  });

  test('F-022 D01 '+lang+' · first M requires six year-level responses, confirmation counts scored foundations only once',()=>{
    const {get,store,practice,card}=profile(lang);
    const trace=()=>get('parentGoalProof')('numbers').v;
    const base=()=>{
      const q=get('numbersBaseQ')(0);
      assert.equal(q.level,1);
      assert.equal(q.world,'numbers');
      Object.assign(get('state'),{attempts:0,evidenceRecorded:false,sheet:null,hinted:false,exampled:false});
      get('observeAttempt')(q,true,q.options[q.answer]);
    };
    practice('11111');
    base();
    assert.equal(trace().total,6);
    assert.ok(!trace().reached);
    assert.equal(trace().checks.length,0);
    verifyCard(card(),'open',lang);
    practice('1');
    assert.equal(get('standOf')('numbers'),'M');
    assert.equal(trace().reached.kind,'reached');
    assert.equal(trace().checks.length,0);
    verifyCard(card(),'reached',lang);
    practice('11110');
    assert.equal(trace().checks.length,5);
    get('observeAttempt')({world:'numbers',level:2},true,'correct');
    assert.equal(store.get('attempts',[]).at(-1).attempt,2);
    assert.equal(trace().total,12);
    get('parentPreview={}');
    try{base();}finally{get('parentPreview=null');}
    const sheet=get('buildSheet')(['numbers']);
    assert.equal(sheet.items.length,6);
    assert.ok(sheet.items.every(item=>item.res===null));
    assert.equal(store.get('ev',{}).numbers.length,12);
    assert.equal(trace().total,12);
    assert.equal(trace().checks.length,5);
    verifyCard(card(),'reached',lang);
    base();
    const checks=trace().checks;
    assert.equal(trace().total,13);
    assert.equal(checks.length,6);
    assert.equal(checks.at(-1).level,1);
    assert.equal(checks.at(-1).independent,true);
    assert.equal(checks.filter(c=>c.independent).length,5);
    verifyCard(card(),'held',lang);
  });

  test('F-022 T03 '+lang+' · aided correctness cannot turn four into five',()=>{
    const {get,practice,card}=profile(lang,{'M-N1':'RS'});
    practice('1111111111h0');
    assert.equal(get('parentGoalProof')('numbers').held,false);
    verifyCard(card(),'reached',lang);
  });

  test('F-022 D03 '+lang+' · topic legend and subject legend have distinct scope',()=>{
    const {get}=profile(lang),de=lang==='de';
    const topics=get('legendHTML')(true),subjects=get('legendHTML')();
    const subjectLine=de?'Mindestens ein Lernziel ist noch offen.':'At least one learning goal is still open.';
    assert.deepEqual(statuses(topics),['open','held']);
    assert.deepEqual(statuses(subjects),['open','held']);
    for(const state of ['open','held']){
      const label=topicLabel(de)[state];
      assert.ok(text(topics).includes(label));
      assert.ok(text(get('parentSubjectHTML')('maths')).includes(label));
      assert.ok(!text(subjects).includes(label));
    }
    assert.ok(text(subjects).includes(subjectLine));
    assert.ok(!text(topics).includes(subjectLine));
  });

  test('F-022 T06 '+lang+' · same Standard, different quests, another open goal',()=>{
    const {get,card,observe}=profile(lang,{'M-N4':'C','M-N1':'RS'});
    observe('combos','111111111111');
    assert.equal(get('mainStd')('combos'),get('mainStd')('wordprob'));
    assert.equal(get('parentGoalProof')('combos').held,true);
    verifyCard(card('combos'),'held',lang);
    verifyCard(card('wordprob'),'open',lang);
    const sibling=proofText(card('wordprob'));
    assert.equal(get('parentGoalProof')('wordprob').held,false);
    assert.ok(!get('openGaps')().some(g=>g.s==='M-N4'));
    assert.ok(sibling.includes(siblingReason(lang)),sibling);
    assert.ok(!proofText(card('combos')).includes(siblingReason(lang)));
    assert.equal(get('goalGroup')(['combos','wordprob']),'open');
    verifyCard(card(),'open',lang);
    assert.equal(get('activeGap')().s,'M-N1');
    const tile=get('parentHomeHTML')().split('id="parent-subject-maths"')[1].split('</button>')[0];
    assert.equal(statuses(tile)[0],'open');
    assert.equal(get('goalGroup')(['combos','numbers']),'open');
    assert.equal(get('goalGroup')(['numbers','combos']),'open');
    assert.ok(statuses(get('glanceHTML')()).includes('open'));
  });

  test('F-022 D02 '+lang+' · extra practice can resume without resetting confirmation',()=>{
    const {get,practice,card}=profile(lang);
    practice('111111111110');
    verifyCard(card(),'held',lang);
    const before=JSON.stringify(get('parentGoalProof')('numbers').v);
    get('parentAccess=true');
    get('gapAct')('hold','M-N1');
    assert.ok(get('openGaps')().some(g=>g.s==='M-N1'&&g.held));
    verifyCard(card(),'held',lang);
    const extra=lang==='de'?'Zusätzliches Üben · von Ihnen offen gehalten':'Extra practice · kept open by you';
    assert.ok(text(card()).includes(extra));
    assert.equal(JSON.stringify(get('parentGoalProof')('numbers').v),before);
    get('gapAct')('close','M-N1');
    assert.ok(!get('openGaps')().some(g=>g.s==='M-N1'));
    verifyCard(card(),'held',lang);
    assert.ok(!text(card()).includes(extra));
  });

  test('F-022 D03 '+lang+' · ending extra practice at M preserves partial evidence and never grants a confirmation',()=>{
    const {get,practice,card}=profile(lang);
    practice('11111111111');
    get('parentAccess=true');
    get('gapAct')('close','M-N1');
    assert.equal(get('parentGoalProof')('numbers').v.checks.length,5);
    verifyCard(card(),'reached',lang);
    assert.ok(proofText(card()).includes(parentReason(lang)),proofText(card()));
    get('gapAct')('hold','M-N1');
    verifyCard(card(),'reached',lang);
    assert.ok(!proofText(card()).includes(parentReason(lang)));
    practice('1');
    verifyCard(card(),'held',lang);
    assert.ok(!proofText(card()).includes(parentReason(lang)));
  });

  test('F-022 T07 '+lang+' · parent closure, pause and reopening alone never prove confirmation',()=>{
    const {get,store,card,practice}=profile(lang);
    practice('111000');
    get('parentAccess=true');
    get('gapAct')('close','M-N1');
    assert.equal(get('gapData')().closed['M-N1'].by,'parents');
    verifyCard(card(),'open',lang);
    assert.ok(proofText(card()).includes(parentReason(lang)),proofText(card()));
    assert.ok(!get('openGaps')().some(g=>g.s==='M-N1'));
    get('gapAct')('hold','M-N1');
    assert.ok(get('openGaps')().some(g=>g.s==='M-N1'&&g.held));
    verifyCard(card(),'open',lang);
    store.set('focusMode','manual');
    assert.equal(get('focusManualMode')(),true);
    verifyCard(card(),'open',lang);
    assert.doesNotMatch(get('practiceSettingsHTML')(),/data-goal-status="held"/);
  });

  test('F-022 T07 '+lang+' · later practice decline preserves proof, new school C starts fresh',()=>{
    const {app,get,practice,card}=profile(lang);
    practice('111111111111');
    assert.equal(get('openGaps')().length,0);
    practice('00000000');
    assert.equal(get('standOf')('numbers'),'C');
    verifyCard(card(),'held',lang);
    const next=profile(lang,{'M-N1':'C'},app,'2026-12-19');
    assert.equal(next.get('openGaps')().length,1);
    verifyCard(next.card(),'open',lang);
  });

  test('F-022 T09–10 '+lang+' · FAQ distinguishes ratings, manual states the confirmation rule',()=>{
    const {get}=profile(lang);
    const faq=get('parentHelpBody')().split('data-faq="goal"')[1]?.split('</details>')[0];
    const manual=get('parentManualHTML')('practice-focus');
    assert.ok(faq);
    for(const part of [faq,manual]){
      assert.deepEqual(statuses(part),['open','held']);
      for(const svg of part.match(/<svg\b[^>]*data-goal-status="[^"]+"[^>]*>/g)){
        assert.match(svg,/aria-hidden="true"/);
        assert.doesNotMatch(svg,/aria-label(?:ledby)?=|role="img"/);
      }
      for(const state of ['open','held'])assert.ok(text(part).includes(topicLabel(lang==='de')[state]));
      assert.ok(text(part).includes(lang==='de'?'Sie sagt nicht aus, ob gerade zusätzlich geübt wird.':
        'It doesn’t tell you whether extra practice is currently active.'));
    }
    assert.match(text(faq),lang==='de'?/4\.605/:/4,605/);
    assert.match(text(faq),/600/);
    assert.match(text(faq),/Toddle/);
    assert.match(text(faq),lang==='de'?/Lernziel \(Learning Goal\).*Ein Beispiel.*bis die Schule sie ändert/s:
      /An example.*until the school changes it/s);
    assert.match(faq,/data-parent-manual="practice-focus"/);
    for(const part of [faq,manual]){
      const confirmation=text(part).match(lang==='de'?/5 der nächsten 6[^.]+/:/5 of the next 6[^.]+/);
      assert.ok(confirmation);
      assert.match(confirmation[0],lang==='de'?/beim ersten Versuch ohne Hilfe/:/first try without help/);
      assert.doesNotMatch(confirmation[0],/Klassenniveau|grade.level|year.level/i);
    }
  });
}

// Real isolated logins and navigation. The persisted trace comes from the same
// answer writer as above. No synthetic status, grants never cross child IDs.
async function family(t){
  const secret=()=>randomBytes(16).toString('hex');
  const grants={both:['school','learning'],academic:['school'],practice:['learning']};
  const roles={alpha:'student',beta:'student',owner:'parent',both:'teacher',academic:'teacher',practice:'teacher'};
  const codes=Object.fromEntries(Object.keys(roles).map(k=>[k,secret()]));
  const users=await Promise.all(Object.entries(roles).map(([k,role])=>konto(k,role,codes[k],k==='owner'?{kinder:['alpha','beta']}:{})));
  const server=await kontenServer({users},{bauart:'live',schule:{version:1,kinder:{alpha:school({'M-N1':'C'})}}});
  t.after(()=>server.close());
  const browser=await browserStarten();
  t.after(()=>browser.close());
  const {ctx,page:p,fehler}=await oeffnen(browser,server,{viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  t.after(()=>ctx.close());
  await p.clock.setFixedTime(new Date(now));
  const id=k=>server.konten.users.find(u=>u.user===k).id;
  const prefix=k=>'bq2_'+id(k)+'__';
  const set=(k,data)=>p.evaluate(([ns,data])=>{
    for(const [field,value] of Object.entries(data))localStorage.setItem(ns+field,JSON.stringify(value));
  },[prefix(k),data]);
  const login=async k=>{
    const child=roles[k]==='student';
    if(!child)await p.locator('#adultBtn').click();
    await anmelden(p,child?'student':'adult',k,codes[k]);
    await passwortSetzen(p,secret());
    await p.locator(child?'#home:not([hidden])':'#pMenu').waitFor();
  };
  await login('beta');
  await set('beta',{name:'Beta',ev:{numbers:[[day,2,1,true]]}});
  await p.locator('#logoutBtn').click();
  await login('alpha');
  const {store,practice}=profile('de');
  practice('111111111110');
  await set('alpha',{name:'Alpha',gaps:store.get('gaps'),attempts:store.get('attempts'),ev:store.get('ev'),
    grants:Object.entries(grants).map(([k,scope])=>({id:'grant-'+k,by:id('owner'),grantee:id(k),scope,
      from:day,until:'2027-01-31'}))});
  const read=()=>p.evaluate(ns=>['ev','gaps','attempts','grants'].map(k=>localStorage.getItem(ns+k)),prefix('alpha'));
  const direct=k=>p.evaluate(id=>{location.hash='#eltern/fach/maths/numbers?kind='+encodeURIComponent(id)},id(k));
  return {p,login,fehler,read,direct};
}
const activate=async control=>{
  await control.focus();
  await control.press('Enter');
};
const cardId='#parent-quest-numbers';
async function proofCard(p){
  const card=p.locator(cardId+'[open]');
  await card.waitFor();
  const proof=card.locator('[data-part=proof]');
  assert.equal(await proof.count(),1);
  assert.equal(await proof.evaluate(e=>e.open),false);
  const summary=proof.locator(':scope > summary');
  assert.ok(await summary.locator('svg[data-goal-status=held]').isVisible());
  assert.equal(await card.locator('[data-milestone=held]').count(),1);
  const title=card.locator(':scope > summary svg[data-goal-status=held]');
  assert.equal(await title.getAttribute('role'),'img');
  const de=(await card.getAttribute('lang'))==='de';
  assert.equal(await title.getAttribute('aria-label'),topicLabel(de).held);
  assert.equal((await summary.innerText()).trim(),de?'Lernziel erreichen und bestätigen':'Reaching and confirming the learning goal');
  const line=card.locator('.goal-line');
  assert.equal(await line.count(),1);
  assert.ok(await line.isVisible());
  assert.ok(await card.evaluate(e=>e.querySelector('.goal-line').getBoundingClientRect().bottom<=
    e.querySelector('.qh-history').getBoundingClientRect().top+1));
  assert.equal(await line.innerText(),statusOnly[de?'de':'en'].held);
  assert.doesNotMatch(await proof.textContent(),/Stellenwert|Place value/);
  assert.equal(await summary.locator('svg').first().getAttribute('aria-hidden'),'true');
  await activate(summary);
  assert.ok(await proof.evaluate(e=>e.open&&document.activeElement===e.querySelector('summary')));
  assert.match(await proof.innerText(),/5 (?:von|of|out of|der nächsten|of the next) 6/);
  await p.keyboard.press('Space');
  assert.equal(await proof.evaluate(e=>e.open),false);
}
test('F-022 T05/08 · subject, glance, proof keyboard, language, child switch, FAQ and manual',async t=>{
  const {p,login,fehler}=await family(t);
  await login('owner');
  await elternKindWaehlen(p,'alpha');
  for(const lang of ['de','en']){
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    await activate(p.locator('[data-psubj=maths]'));
    await activate(p.locator(cardId+' > summary'));
    await proofCard(p);
    await activate(p.locator('#pBack'));
    await activate(p.locator('#pGlance [data-pquest=numbers]').first());
    await proofCard(p);
    await elternKindWaehlen(p,'beta');
    await p.locator('[data-selected-child="beta"]').waitFor({state:'attached'});
    assert.equal(await p.locator('#pGlance [data-goal-status],'+cardId+' [data-part=proof],'+cardId+' .goal-line').count(),0);
    assert.doesNotMatch(await p.locator('#aboutBody').textContent(),/Synthetic evaluation|Alpha/);
    await elternKindWaehlen(p,'alpha');
    await elternAnsichtOeffnen(p,'help');
    await activate(p.locator('#pQuickAnswers > summary'));
    await activate(p.locator('[data-faq=goal] > summary'));
    assert.ok(await p.locator('[data-faq=goal] svg[data-goal-status=held]').first().isVisible());
    await activate(p.locator('[data-faq=goal] #pGoalManual'));
    await p.locator('[data-manual-chapter="practice-focus"]').waitFor();
    const questions=p.locator('[data-learning-goals] > details > summary');
    assert.equal(await questions.count(),7);
    await activate(questions.first());
    assert.ok(await p.locator('[data-manual-chapter] svg[data-goal-status=open]').first().isVisible());
    await p.goBack();
    await p.locator('#pHelpBack').click();
  }
  assert.deepEqual(fehler,[]);
});

test('F-022 T08 · teacher grants and unavailable sibling direct links',async t=>{
  const {p,login,fehler,read,direct}=await family(t);
  for(const user of ['academic','practice','both']){
    const before=await read();
    await login(user);
    await direct('alpha');
    await p.locator('#pBack').waitFor();
    assert.equal(await p.locator('[data-selected-child]').getAttribute('data-selected-child'),'alpha');
    if(user==='academic')assert.equal(await p.locator('[data-parent-quest]').count(),0);
    else await p.locator(cardId+'[open]').waitFor();
    if(user==='both')await proofCard(p);
    else assert.equal(await p.locator('[data-parent-quest] :is([data-goal-status],.goal-line,[data-part=proof])').count(),0);
    assert.equal(await p.locator('[data-gapact]').count(),0);
    await direct('beta');
    await p.locator('#pRouteUnavailable').waitFor();
    assert.equal(await p.locator('[data-parent-quest],[data-goal-status]').count(),0);
    assert.deepEqual(await read(),before);
    await elternMenueAktion(p,'#parentClose');
    await p.locator('#home:not([hidden])').waitFor();
  }
  assert.deepEqual(fehler,[]);
});
