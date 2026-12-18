// F-016 R04/R05/F01 · synthetic data only. Compare the rendered app to the
// canonical entries by position, independently of the production date selector.
import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash,randomBytes} from 'node:crypto';
import {appServer,appOeffnen,browserStarten,elternOeffnen,elternMenueAktion,elternSeite,elternKindWaehlen} from './app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from './konten-hilfen.mjs';
import {stellbareUhr} from './app-sandbox.mjs';
import {titleApp} from './module/titel-fixtures.mjs';

const questions=JSON.parse(readFileSync(new URL('../docs/inhalte/explain-it-daily-365.json',import.meta.url))).items;
const pageOptions={timezoneId:'Europe/Berlin',viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'};
const storageHash=async p=>{
  const data=await p.evaluate(()=>[localStorage,sessionStorage].map(s=>Object.keys(s).sort().map(k=>[k,Storage.prototype.getItem.call(s,k)])));
  return createHash('sha256').update(JSON.stringify(data)).digest('hex');
};
const lang=(p,language)=>elternMenueAktion(p,`[data-plang="${language}"]`);
const child='#dailyContent #dailyExplain',parent='#pDailyExplain',manual='[data-manual-chapter="entdecken"]';
let browser,server;
before(async()=>{browser=await browserStarten();server=await appServer({bauart:'live'});});
after(async()=>{await browser?.close();server?.close();});

async function checkCard(p,selector,language,number){
  const card=p.locator(selector),de=language==='de';
  await card.waitFor();
  assert.equal(await p.locator('.daily-explain').count(),1,'no stale card in the other role');
  assert.equal(await card.getAttribute('lang'),de?'de':'en-US');
  assert.equal(await card.locator('h2').innerText(),selector===child?'🧭 Explain it to me':'4 · Explain it to me');
  assert.equal(await card.locator('.daily-explain-status').innerText(),de?'In Entwicklung':'In development');
  assert.equal(await card.locator('strong[lang="en"]').innerText(),questions[number-1].question);
  assert.equal(await card.locator('a,button,input,textarea,select,form,[contenteditable],[data-content-vote]').count(),0);
  assert.ok(await card.evaluate(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().right<=innerWidth+1));
  if(selector===child){
    assert.equal(await card.locator('h2 span[aria-hidden=true]').innerText(),'🧭');
    assert.equal(await card.locator(':scope > p').innerText(),de
      ?'Was möchtest du herausfinden? Geh auf Entdeckungsreise – allein oder mit deinen Eltern.'
      :'What do you wonder about? Explore on your own or with your family.');
    assert.equal(await card.locator('details').evaluate(d=>d.open),false);
    assert.equal(await card.locator('summary').innerText(),de?'Eine Idee zum Start':'A place to start');
    assert.ok((await card.locator('summary').boundingBox()).height>=44);
  }else{
    assert.equal(await card.locator('details').count(),0);
    assert.equal(await card.locator('.daily-explain-head + .bq-muted + .bq-explain-box + p').count(),1);
    assert.match(await card.locator(':scope > p:last-child').innerText(),de?/^„Was fällt dir dazu ein\?“ Lassen Sie /:/^“What comes to mind\?” Give /);
  }
}

for(const [date,number,next] of [['2026-03-14',73,74],['2026-12-31',365,1],['2028-12-31',1,1]]){
  test(`F-016-Z01 · ${date} local midnight in both open views, including the 365-entry leap-year wrap`,async t=>{
    const time=Date.parse(date+'T22:59:58Z');
    for(const selector of [child,parent]){
      const {ctx,page:p,fehler}=await appOeffnen(browser,server.url,pageOptions);
      t.after(()=>ctx.close());
      await p.clock.install({time:new Date(time-10000)});
      await p.clock.pauseAt(new Date(time));
      await p.reload();
      if(selector===parent){await elternOeffnen(p);await lang(p,'de');}
      const language=selector===parent?'de':'en';
      await checkCard(p,selector,language,number);
      const before=await storageHash(p);
      if(selector===child){
        await p.locator(child+' summary').press('Enter');
        assert.equal(await p.locator(child+' details p').innerText(),'What’s your guess? Think of a way to try it out or a place to look it up.');
        assert.ok(await p.locator(child+' details p').isVisible());
      }
      await p.clock.fastForward(2100);
      await checkCard(p,selector,language,next);
      assert.equal(await p.locator(selector).getAttribute('data-day'),new Date(time+86400000).toISOString().slice(0,10));
      assert.deepEqual(await storageHash(p),before,'tip and midnight change neither progress nor stored data');
      assert.deepEqual(fehler,[]);
    }
  });
}

for(const language of ['en','de'])test(`F-016-S01 · ${language} · question 331, accessible tip, parent text, help and manual`,async t=>{
  const {ctx,page:p,fehler}=await appOeffnen(browser,server.url,{...pageOptions,zeit:'2026-11-27T11:00:00Z'});
  t.after(()=>ctx.close());
  await p.evaluate(l=>{localStorage.setItem('bq2_kidLang',JSON.stringify(l));localStorage.setItem('bq2_name','"Max"');},language);
  await p.reload();
  await checkCard(p,child,language,331);
  assert.ok(await p.evaluate(()=>matchMedia('(hover: none)').matches));
  const before=await storageHash(p),tip=p.locator(child+' summary');
  await tip.tap();
  assert.ok(await p.locator(child+' details p').isVisible());
  if(language==='de')assert.equal(await p.locator(child+' details p').innerText(),'Was vermutest du? Überlege, wie du deine Idee ausprobieren oder wo du nachschauen könntest.');
  await tip.press('Space');
  assert.ok(await p.locator(child+' details p').isHidden());
  assert.deepEqual(await storageHash(p),before);
  await elternOeffnen(p);
  await lang(p,language);
  await checkCard(p,parent,language,331);
  const de=language==='de';
  assert.deepEqual(await p.locator(parent+' > p').allTextContents(),de?[
    'Die Tagesfrage soll Max’ Neugier wecken und Sie beide zum gemeinsamen Entdecken einladen.',
    '„Was fällt dir dazu ein?“ Lassen Sie Max erzählen und greifen Sie eine Idee auf, die Sie beide neugierig macht.'
  ]:[
    'The daily question invites you and Max to get curious and explore together.',
    '“What comes to mind?” Give Max time to share their ideas, then follow up on one that sparks your curiosity, too.'
  ]);
  await p.locator('#pHelp').tap();
  const help=p.locator('#pExplainHelp');
  await help.locator('summary').press('Enter');
  const paragraphs=await help.locator('p').allInnerTexts();
  assert.equal(paragraphs.length,4);
  assert.match(paragraphs[0],de?/jeden Tag dieselbe Frage/:/same question each day/);
  assert.match(paragraphs[2],de?/zwei Stücke Altpapier/:/two pieces of scrap paper/);
  assert.match(paragraphs[3],de?/freiwillig.*keine Bewertung und keine Sterne/:/optional.*no grades or stars/);
  await p.locator('#pExplainManual').press('Enter');
  await p.locator(manual).waitFor();
  assert.deepEqual(await p.locator(manual+' > p').allInnerTexts(),paragraphs);
  await p.goBack();
  await p.locator('#pExplainHelp[open] #pExplainManual:focus').waitFor();
  await p.locator('#pExplainManual').tap();
  await p.locator('#pManualContents').tap();
  await p.locator('[data-parent-manual-contents] [data-parent-manual=entdecken]').tap();
  await p.locator(manual+' #pManualLink-0').tap();
  await checkCard(p,parent,language,331);
  assert.ok(await p.locator(parent).evaluate(e=>e.getBoundingClientRect().top<innerHeight));
  assert.deepEqual(fehler,[]);
});

for(const bauart of ['live','test'])test(`F-016 · ${bauart} · per-child switch, logout, teacher grant and direct manual route`,async t=>{
  const a='kid-one',b='kid-two',adult='adult-one',teacher='adult-two',secret=()=>randomBytes(16).toString('hex');
  const codes=Object.fromEntries([a,b,adult,teacher].map(k=>[k,secret()]));
  const users=await Promise.all([konto(a,'student',codes[a]),konto(b,'student',codes[b]),
    konto(adult,'parent',codes[adult],{kinder:[a,b]}),konto(teacher,'teacher',codes[teacher])]);
  const family=await kontenServer({users},{bauart});
  t.after(()=>family.close());
  const {ctx,page:p,fehler}=await oeffnen(browser,family,pageOptions);
  t.after(()=>ctx.close());
  await p.clock.setFixedTime(new Date('2026-01-01T10:00:00Z'));
  const id=user=>family.konten.users.find(u=>u.user===user).id;
  const passwords={};
  const enter=async (user,role)=>{
    if(role==='adult')await p.locator('#adultBtn').tap();
    await anmelden(p,role,user,passwords[user]||codes[user]);
    if(!passwords[user]){
      passwords[user]=secret();
      await passwortSetzen(p,passwords[user]);
    }
    await p.locator(role==='student'?'#home:not([hidden])':'#pMenu').waitFor();
  };
  const toggle=async expected=>{
    await elternSeite(p,'extras');
    const control=p.locator('[data-extra=explain]');
    assert.equal(await control.getAttribute('aria-checked'),String(expected));
    await control.tap();
    assert.equal(await control.getAttribute('aria-checked'),String(!expected));
    await elternSeite(p,'home');
    await p.locator('#pWhere').waitFor();
  };
  await enter(b,'student');
  await p.locator('#logoutBtn').tap();
  assert.equal(await p.locator('.daily-explain').count(),0);
  await enter(a,'student');
  await checkCard(p,child,'en',1);
  const before=await storageHash(p);
  await p.locator(child+' summary').tap();
  assert.ok(await p.locator(child+' details p').isVisible());
  assert.deepEqual(await storageHash(p),before);
  await p.evaluate(({key,grant})=>localStorage.setItem(key,JSON.stringify([grant])),{
    key:'bq2_'+id(a)+'__grants',grant:{id:'g-one',by:id(adult),grantee:id(teacher),scope:['learning'],from:'2025-12-31',until:'2026-01-03'}
  });
  await enter(adult,'adult');
  await lang(p,'de');
  await checkCard(p,parent,'de',1);
  assert.match(await p.locator(parent+' .bq-muted').innerText(),/die Neugier Ihres Kindes/);
  await toggle(true);
  assert.equal(await p.locator('.daily-explain').count(),0);
  await elternKindWaehlen(p,b);
  await checkCard(p,parent,'de',1);
  await elternKindWaehlen(p,a);
  assert.equal(await p.locator('.daily-explain').count(),0);
  await p.locator('#pHelp').tap();
  await p.locator('#pExplainHelp summary').tap();
  await p.locator('#pExplainManual').tap();
  await p.locator(manual).waitFor();
  assert.equal(await p.locator(manual+' #pManualLink-0').count(),0,'no link to a disabled extra');
  await elternMenueAktion(p,'#parentClose');
  await p.locator('#home:not([hidden])').waitFor();
  assert.equal(await p.locator('.daily-explain').count(),0);
  assert.ok(await p.locator('#dailyWord').isVisible());
  await enter(adult,'adult');
  await toggle(false);
  await checkCard(p,parent,'de',1);
  await elternMenueAktion(p,'#parentClose');
  await checkCard(p,child,'en',1);
  await enter(teacher,'adult');
  assert.ok(await p.locator('#pWhere').isVisible(),'actual granted teacher');
  assert.equal(await p.locator('.daily-explain').count(),0);
  await p.locator('#pHelp').tap();
  assert.equal(await p.locator('#pExplainHelp').count(),0);
  await p.evaluate(()=>location.hash='#eltern/handbuch/entdecken');
  await p.locator('[data-parent-manual-contents]').waitFor();
  assert.equal(await p.locator(manual+', [data-parent-manual=entdecken]').count(),0);
  assert.deepEqual(fehler,[]);
});


test('F-016 · midnight timer follows the foreground role and stops outside the daily views',async ()=>{
  const midnight=new Date(2027,0,1).getTime(),uhr=stellbareUhr(midnight-2000);
  const app=titleApp({},{uhr,seite:true});
  const timers=()=>uhr.timer.filter(t=>t.at===midnight);
  const childCard=()=>app.$('#dailyContent #dailyExplain');
  const parentCard=()=>app.$('#aboutBody #pDailyExplain');
  const staleChild=childCard().outerHTML;
  assert.equal(timers().length,1);
  app.sichtbarkeit(false);
  assert.equal(timers().length,0);
  app.sichtbarkeit(true);
  assert.equal(timers().length,1);
  app.holen('show')('login');
  assert.equal(timers().length,0);
  assert.equal(childCard(),null);
  app.holen('loginDone')(app.holen('APP_ACCOUNTS').users.find(u=>u.role==='parent'));
  assert.equal(parentCard().querySelector('strong').textContent,questions[364].question);
  assert.equal(timers().length,1);
  // Inject an old hidden home to stress the selection of the active view.
  app.$('#dailyContent').insertAdjacentHTML('beforeend',staleChild);
  assert.ok(childCard()&&parentCard());
  await uhr.vor(2100);
  assert.equal(parentCard().querySelector('strong').textContent,questions[0].question);
  assert.equal(childCard(),null);
  const staleParent=parentCard().outerHTML;
  app.holen('show')('home'); // no renderHome() before returning
  assert.equal(childCard().querySelector('strong').textContent,questions[0].question);
  assert.equal(parentCard(),null);
  app.$('#aboutBody').insertAdjacentHTML('beforeend',staleParent);
  app.sichtbarkeit(false);
  await uhr.vor(86400000);
  app.sichtbarkeit(true);
  assert.equal(childCard().querySelector('strong').textContent,questions[1].question);
  app.holen('show')('login');
  assert.equal(uhr.timer.filter(t=>t.at===new Date(2027,0,3).getTime()).length,0);
});
