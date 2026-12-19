import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {browserStarten,elternMenueAktion} from '../app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from '../konten-hilfen.mjs';
import {JOKE_LIST} from '../../src/module/witze.mjs';

test('#477 · real child context, six ratings, grade vs help, return paths and revoked legacy links',async t=>{
  const a='u01-alpha',b='u01-beta',parent='u01-parent',teacher='u01-teacher';
  const secret=()=>randomBytes(16).toString('hex');
  const keys=Object.fromEntries([a,b,parent,teacher].map(k=>[k,secret()]));
  const users=await Promise.all([konto(a,'student',keys[a]),konto(b,'student',keys[b]),
    konto(parent,'parent',keys[parent],{kinder:[a,b]}),konto(teacher,'teacher',keys[teacher])]);
  const day='2026-12-10';
  const data={asOf:day,tasks:[{day,area:'math',title:'Synthetic grade',std:{'M-N1':'C'},
    quests:['numbers'],focusNext:['numbers'],good:{de:'Synthetische Rückmeldung.',en:'Synthetic feedback.'}}]};
  const server=await kontenServer({users},{bauart:'live',schule:{version:1,kinder:{[a]:data,[b]:data}}});
  t.after(()=>server.close());
  const browser=await browserStarten();
  t.after(()=>browser.close());
  const {page,fehler}=await oeffnen(browser,server,{viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  await page.clock.setFixedTime(new Date('2026-12-16T12:00:00Z'));
  const login=async(role,k)=>{
    await anmelden(page,role,k,keys[k]);
    await passwortSetzen(page,secret());
    await page.locator(role==='student'?'#home:not([hidden])':'#pMenu').waitFor();
  };
  const id=k=>server.konten.users.find(u=>u.user===k).id;
  const grant=k=>({id:'s-'+k,by:id(parent),grantee:id(teacher),scope:['learning'],from:'2026-12-08',until:'2026-12-18'});
  const write=(k,rows)=>page.evaluate(({prefix,rows})=>{
    for(const [key,value] of Object.entries(rows))localStorage.setItem(prefix+key,JSON.stringify(value));
  },{prefix:'bq2_'+id(k)+'__',rows});
  const votes=JOKE_LIST.filter(j=>j.lang==='en').slice(0,8);
  const contentFeedback=Object.fromEntries(votes.map(({id})=>['joke:'+id,{kind:'joke',item:id,value:'up'}]));
  for(const k of [b,a]){
    await login('student',k);
    const rows=Array.from({length:6},(_,i)=>[day,2,+(k===a||i<4),k===a||i<4]);
    const attempts=rows.map(([,level,ok],i)=>({day,level,ok:!!ok,skill:'numbers',attempt:1,qid:'synthetic-'+i,help:false}));
    const treeLedger={version:1,secure:['numbers'],extending:k===b?['numbers']:[],
      secureSince:{numbers:'2026-11-26'},extendingSince:k===b?{numbers:'2026-11-28'}:{}};
    await write(k,{name:k===a?'Alpha':'Beta',grants:[grant(k)],ev:{numbers:rows},attempts,contentFeedback,treeLedger});
    if(k===b)await page.locator('#logoutBtn').click();
  }
  const route=hash=>page.evaluate(hash=>{location.hash=hash},hash);
  const enter=async selector=>{
    const button=page.locator(selector).first();
    await button.evaluate(e=>{e.scrollIntoView({block:'center',behavior:'instant'});e.focus({preventScroll:true});});
    const y=await page.evaluate(()=>scrollY);
    await page.keyboard.press('Enter');
    return y;
  };
  const returned=async(selector,y)=>{
    await page.waitForFunction(selector=>document.activeElement===document.querySelector(selector),selector);
    assert.ok(Math.abs((await page.evaluate(()=>scrollY))-y)<=2,'return position '+selector);
    assert.equal(await page.locator('[data-selected-child]').getAttribute('data-selected-child'),a);
  };
  await page.locator('#adultBtn').click();
  await login('adult',parent);
  await elternMenueAktion(page,'[data-plang="de"]');
  await route('#eltern?kind='+encodeURIComponent(id(a)));
  const link='#pGlance [data-pquest=numbers]',card='#parent-quest-numbers[open]';
  const preview='[data-ppreview=numbers]',sheet='[data-psheetq=numbers]';
  // F-019 · deep link after a child switch. The older E belongs to the tree only.
  const checkCard=async(name,grade)=>{
    const topic=page.locator(card);
    await topic.locator('.qh-history').waitFor();
    assert.equal(await topic.locator('.phead .pqchips,.pqmilestone,.phead .focus').count(),0);
    assert.doesNotMatch(await topic.locator('.phead').ariaSnapshot(),/🍎|🍃|Extending|sicher|secure/i);
    assert.ok((await topic.locator('[data-grade-score]').innerText()).includes(name));
    assert.ok((await topic.locator('[data-milestone=current]').innerText()).includes(grade));
  };
  await page.locator(link).first().waitFor();
  await route('#eltern?kind='+encodeURIComponent(id(b)));
  await page.locator('[data-selected-child="'+b+'"]').waitFor();
  await route('#eltern/fach/maths/numbers');
  await checkCard('Beta','Consolidating (C)');
  await route('#eltern?kind='+encodeURIComponent(id(a)));
  await page.locator('[data-selected-child="'+a+'"]').waitFor();
  await page.locator(link).first().waitFor();
  const gaps=await page.locator('#pContentFeedback .bq-interest').evaluateAll(rows=>
    rows.map(el=>el.getBoundingClientRect().top-el.previousElementSibling.getBoundingClientRect().bottom));
  assert.deepEqual(gaps,[12,12,12,12,12,12]);
  const homeY=await enter(link);
  await checkCard('Alpha','Meeting expectations (M)');
  const details=page.locator(card+' [data-part=data]');
  await details.locator('summary').first().click();
  assert.deepEqual(await details.locator('[data-practice-count] td').allTextContents(),
    ['6','0','Keine Angabe','Keine Angabe','Keine Angabe','6 an 1 Tag','6']);
  for(const action of ['back','quit']){
    const y=await enter(preview);
    await page.locator('#play [data-parent-task-preview]').waitFor();
    assert.equal(await page.getByRole('button',{name:'Vorschau beenden',exact:true}).isVisible(),true);
    if(action==='back')await page.goBack();
    else await page.locator('#quitBtn').click();
    await returned(preview,y);
    assert.equal(await details.evaluate(e=>e.open),true);
  }
  const sheetY=await enter(sheet);
  await page.locator('#sheetDlg[open] #sheetClose').click();
  await returned(sheet,sheetY);
  await page.goBack();
  await returned(link,homeY);
  await elternMenueAktion(page,'#parentClose');
  await page.locator('#adultBtn').click();
  await login('adult',teacher);
  await elternMenueAktion(page,'[data-plang="en"]');
  await route('#eltern?kind='+encodeURIComponent(id(a)));
  await page.locator('[data-selected-child="'+a+'"]').waitFor();
  await route('#eltern/fach/maths/numbers');
  await page.locator(card+' '+preview).waitFor();
  assert.equal(await page.locator(sheet).count(),0);
  await checkCard('Alpha','Meeting expectations (M)');
  await write(a,{grants:[{...grant(a),revokedAt:'2026-12-16T12:00:00Z'}]});
  await enter(preview);
  await page.locator('#pRouteUnavailable').waitFor();
  assert.equal(await page.locator('#play [data-parent-task-preview]').isVisible(),false);
  for(const action of ['quit','back']){
    await write(a,{grants:[grant(a)]});
    await route('#eltern?kind='+encodeURIComponent(id(a)));
    await page.locator('#pWhere').waitFor();
    await route('#eltern/fach/maths/numbers');
    await page.locator(card+' '+preview).waitFor();
    await enter(preview);
    await page.locator('#play [data-parent-task-preview]').waitFor();
    assert.equal(await page.getByRole('button',{name:'Exit preview',exact:true}).isVisible(),true);
    await write(a,{grants:[{...grant(a),revokedAt:'2026-12-16T12:00:00Z'}]});
    if(action==='quit')await page.locator('#quitBtn').click();
    else await page.goBack();
    await page.waitForURL(url=>url.hash==='#eltern/fach/maths/numbers');
    await page.locator('#pRouteUnavailable:focus').waitFor();
    assert.equal(await page.locator(card).count(),0,'no automatic switch to Beta');
  }
  assert.deepEqual(fehler,[]);
});
