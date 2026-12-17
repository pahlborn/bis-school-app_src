import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {browserStarten,elternMenueAktion,elternKindWaehlen} from '../app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from '../konten-hilfen.mjs';

const day=delta=>new Date(Date.now()+delta*86400000).toISOString().slice(0,10);
const schoolDay=day(-60),reached=day(-30),held=day(-3);
const evidence='Synthetic teacher comment';
const cardId='#parent-quest-numbers';
const record='M-N1';

async function fixture(t,scope=['learning']){
  const [a,b,parent,teacher]=['kid-one','kid-two','adult-one','adult-two'];
  const secret=()=>randomBytes(16).toString('hex');
  const codes=Object.fromEntries([a,b,parent,teacher].map(id=>[id,secret()]));
  const users=await Promise.all([konto(a,'student',codes[a]),konto(b,'student',codes[b]),
    konto(parent,'parent',codes[parent],{kinder:[a,b]}),konto(teacher,'teacher',codes[teacher])]);
  const task={day:schoolDay,area:'math',title:'Synthetic grade',std:{[record]:'C'},quests:['numbers'],
    good:{de:evidence,en:evidence},focusNext:['numbers']};
  const server=await kontenServer({users},{schule:{version:1,kinder:{[a]:{asOf:schoolDay,tasks:[task]}}}});
  t.after(()=>server.close());
  const browser=await browserStarten();t.after(()=>browser.close());
  const {ctx,page,fehler}=await oeffnen(browser,server,{viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  t.after(()=>ctx.close());
  const id=user=>server.konten.users.find(u=>u.user===user).id;
  const store=(user,data)=>page.evaluate(({key,data})=>{
    for(const [field,value] of Object.entries(data))localStorage.setItem(key+field,JSON.stringify(value));
  },{key:'bq2_'+id(user)+'__',data});
  const firstLogin=async(role,user)=>{
    await anmelden(page,role,user,codes[user]);
    await passwortSetzen(page,secret());
    await page.locator(role==='student'?'#home:not([hidden])':'#pMenu').waitFor();
  };
  await firstLogin('student',b);
  await store(b,{name:'Beta',ev:{numbers:[[held,2,1,true],[held,2,1,true],[held,2,0,false]]}});
  await page.locator('#logoutBtn').click();
  await firstLogin('student',a);
  const rows=Array.from({length:12},(_,i)=>[i<6?reached:held,2,+(i!==2),i!==2]);
  const answers=rows.map(([,level,ok,independent])=>({ok:!!ok,independent,level}));
  const rule='independent-first.v1';
  const trace={rule,total:12,complete:true,first:answers.slice(0,6),recent:answers.slice(6),
    checks:answers.slice(6),groups:[],reached:{day:reached,kind:'reached'},held:{day:held,rule}};
  const gaps={closed:{[record]:{by:'app',at:held,schoolDay}},hold:{},active:null,
    journey:{[record]:{schoolDay,usedAfter:'',quests:{numbers:trace}}}};
  await store(a,{name:'Alpha',ev:{numbers:rows},gaps,
    grants:[{id:'g-one',by:id(parent),grantee:id(teacher),scope,from:day(-1),until:day(5)}]});
  const adult=async user=>{
    await page.locator('#adultBtn').click();
    await firstLogin('adult',user);
    await elternMenueAktion(page,'[data-plang="de"]');
  };
  const direct=async user=>{
    await page.evaluate(key=>{location.hash='#eltern/fach/maths/numbers?kind='+encodeURIComponent(key)},id(user));
    await page.locator(cardId+'[open]').waitFor();
    assert.equal(await page.locator('[data-selected-child]').getAttribute('data-selected-child'),user);
  };
  return {page,card:page.locator(cardId),a,b,parent,teacher,adult,direct,fehler,id,store};
}

test('F-018-Z06 · Tastatur, Quellenrückweg, Kind- und Rollenwechsel auf 390 px',async t=>{
  const {page,card,a,b,parent,teacher,adult,direct,fehler}=await fixture(t);
  await adult(parent);
  for(const lang of ['de','en']){
    await elternMenueAktion(page,'[data-plang="'+lang+'"]');
    await direct(a);
    const parts=card.locator('details[data-part]');
    assert.deepEqual(await parts.evaluateAll(xs=>xs.map(e=>[e.dataset.part,e.open])),
      ['school','proof','data','guide'].map(part=>[part,false]));
    assert.match(await card.locator('[data-grade-score]').innerText(),/Alpha.*11 (von|of) 12/);
    for(const part of await parts.all()){
      const summary=part.locator(':scope > summary');
      await summary.focus();await page.keyboard.press('Enter');
      assert.equal(await part.evaluate(e=>e.open),true);
      assert.equal(await card.locator('details[data-part][open]').count(),1);
      assert.ok(await part.evaluate(e=>e.innerText.trim().length>e.querySelector('summary').innerText.trim().length));
      assert.ok(await card.evaluate(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().right<=innerWidth+1));
      await page.keyboard.press('Space');assert.equal(await part.evaluate(e=>e.open),false);
    }
    await card.locator('[data-part=school] > summary').focus();
    await page.keyboard.press('Enter');
    const link=card.locator('[data-pevaluation]');
    await link.focus();await page.keyboard.press('Enter');
    const source=page.locator('[data-psdetrow]:not([hidden])');
    await source.waitFor();
    assert.ok((await source.innerText()).includes(evidence));
    await page.goBack();
    await card.locator('[data-pevaluation]:focus').waitFor();
    assert.equal(await page.locator('[data-selected-child]').getAttribute('data-selected-child'),a);
    assert.ok(await card.locator('[data-part=school][open]').isVisible());
    await elternKindWaehlen(page,b);
    await direct(b);
    assert.doesNotMatch(await card.textContent(),/Alpha|Synthetic teacher comment|92\s*%/);
    assert.equal(await card.locator('[data-pevaluation],[data-part=proof],[data-part=school]').count(),0);
    assert.deepEqual(await card.locator('[data-milestone]').evaluateAll(xs=>xs.map(e=>e.dataset.milestone)),['first']);
    await page.locator('#pBack').click();
    await page.locator('[data-psubj=maths]').waitFor();
    assert.equal(await page.locator('[data-selected-child]').getAttribute('data-selected-child'),b);
  }
  await elternMenueAktion(page,'#parentClose');
  await page.locator('#home:not([hidden])').waitFor();
  await adult(teacher);
  await direct(a);
  assert.match(await card.locator('[data-grade-score]').innerText(),/11 von 12/);
  assert.equal(await card.locator('[data-part=school],[data-part=proof],[data-pevaluation]').count(),0);
  assert.deepEqual(await card.locator('[data-milestone]').evaluateAll(xs=>xs.map(e=>e.dataset.milestone)),['current']);
  assert.ok(!(await card.textContent()).includes(evidence));
  await page.evaluate(()=>{location.hash='#eltern/evaluation/M-N1'});
  await page.locator('#pEvaluations').waitFor();
  assert.equal(await page.locator('[data-psdetrow]').count(),0);
  assert.ok(!(await page.locator('#aboutBody').textContent()).includes(evidence));
  assert.deepEqual(fehler,[]);
});

test('F-018 Z06-A4 · Reine Schulfreigabe gibt auch über den Themenlink keinen Übungsstand frei',async t=>{
  const {page,a,teacher,adult,fehler,id,store}=await fixture(t,['school']);
  await store(a,{ev:{numbers:Array.from({length:6},()=>[day(-62),2,1,true])},gaps:{hold:{},active:null,closed:{},journey:{}}});
  await adult(teacher);
  await page.evaluate(key=>{location.hash='#eltern/fach/maths/numbers?kind='+encodeURIComponent(key)},id(a));
  await page.locator('#pBack').waitFor();
  assert.equal(await page.locator('[data-selected-child]').getAttribute('data-selected-child'),a);
  assert.equal(await page.locator('[data-parent-quest],.qh-history,[data-grade-score]').count(),0);
  assert.deepEqual(fehler,[]);
});
