// #474 U01 · F-018-US03. Synthetic isolated accounts, real generators, real navigation.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
import {appSandbox} from '../app-sandbox.mjs';
import {browserStarten,elternMenueAktion,elternKindWaehlen} from '../app-hilfen.mjs';
import {konto,kontenServer,oeffnen,anmelden,passwortSetzen} from '../konten-hilfen.mjs';

const day=delta=>new Date(Date.now()+delta*86400000).toISOString().slice(0,10);
const a='kid-north',b='kid-south',parent='adult-home',school='adult-school',learning='adult-learning';
const card='#parent-quest-numbers';
const fields=['attempts','due','ev','stars','gaps','badges','bridgeNext','best_numbers','sheets','sheetNo','grants','name'];

function examples(){
  const s=appSandbox({seed:474,bauart:'live'});
  for(let i=0;i<4;i++)s.holen('rememberWrong')(s.holen('oddEven')());
  const due=JSON.parse(JSON.stringify(s.holen('store').get('due',[])));
  assert.equal(due.length,4);
  return due.map(({q,id},i)=>{
    const correct=q.options[q.answer],response=q.options[(q.answer+1)%q.options.length];
    const odd=/\bodd<\/b>/.test(q.prompt);
    assert.deepEqual(q.options.filter(n=>Boolean(+n.at(-1)%2)===odd),[correct]);
    return {entry:due[i],correct,row:{day:day(-1),skill:q.world,family:q.label,level:2,
      attempt:1,ok:false,response,qid:id,help:false,example:false}};
  });
}

async function setup(t,width){
  const secret=()=>randomBytes(16).toString('hex');
  const start=Object.fromEntries([a,b,parent,school,learning].map(user=>[user,secret()]));
  const users=await Promise.all([konto(a,'student',start[a]),konto(b,'student',start[b]),
    konto(parent,'parent',start[parent],{kinder:[a,b]}),konto(school,'teacher',start[school]),
    konto(learning,'teacher',start[learning])]);
  const server=await kontenServer({users});
  t.after(()=>server.close());
  const browser=await browserStarten();
  t.after(()=>browser.close());
  const {ctx,page:p,fehler}=await oeffnen(browser,server,{viewport:{width,height:width===390?844:900},
    isMobile:width===390,hasTouch:width===390});
  t.after(()=>ctx.close());
  const id=user=>server.konten.users.find(u=>u.user===user).id;
  const key=user=>'bq2_'+id(user)+'__';
  const set=(user,data)=>p.evaluate(([prefix,data])=>{
    for(const [k,v] of Object.entries(data))localStorage.setItem(prefix+k,JSON.stringify(v));
  },[key(user),data]);
  const read=user=>p.evaluate(([prefix,fields])=>Object.fromEntries(fields.map(k=>
    [k,JSON.parse(localStorage.getItem(prefix+k))])),[key(user),fields]);
  async function login(user){
    const student=user===a||user===b;
    if(!student)await p.locator('#adultBtn').click();
    await anmelden(p,student?'student':'adult',user,start[user]);
    await passwortSetzen(p,secret());
    await p.locator(student?'#home:not([hidden])':'#pMenu').waitFor();
  }
  await login(b);
  await p.locator('#logoutBtn').click();
  await login(a);
  await set(a,{grants:[school,learning].map((user,i)=>({id:'g-'+i,by:id(parent),grantee:id(user),
    scope:[i?'learning':'school'],from:day(-2),until:day(5)}))});
  return {p,fehler,id,set,read,login};
}

const activate=async target=>{await target.focus();await target.press('Enter');};
const data=(name,rows)=>({name,due:rows.map(r=>r.entry),attempts:rows.map(r=>r.row),
  ev:{numbers:rows.map(r=>[r.row.day,2,0,false])}});
async function verify(p,lang,name,expected,reviewCount=expected.length){
  const de=lang==='de',help=p.locator(card+' details.phelpq'),summary=help.locator(':scope > summary');
  const status=summary.locator('[data-ueh-status]');
  assert.equal(await help.evaluate(e=>e.open),false);
  assert.ok((await summary.innerText()).includes(name||(de?'Ihrem Kind':'your child')));
  const checkStatus=async()=>{
    assert.equal(await status.count(),1);
    assert.ok(await status.isVisible());
    assert.equal((await status.innerText()).trim(),de?'In Entwicklung':'In development');
    assert.ok(await status.evaluate(e=>e.getBoundingClientRect().right<=innerWidth+1&&e.getBoundingClientRect().left>=0));
  };
  await checkStatus();
  await activate(summary);
  assert.ok(await help.evaluate(e=>e.open&&e.scrollWidth<=e.clientWidth+1));
  assert.ok(await summary.evaluate(e=>document.activeElement===e));
  // F-020 compares both sections at once. The practice details keep the
  // complete review count, and only the help displays concrete examples.
  const practice=p.locator(card+' details.pbasis');
  if(reviewCount){
    await activate(practice.locator(':scope > summary'));
    assert.ok(await practice.evaluate(e=>e.open));
    assert.ok(await help.evaluate(e=>e.open));
    const text=de?`Wiederholungen · ${reviewCount} Wiederholung${reviewCount===1?'':'en'} offen`:
      `Reviews · ${reviewCount} review${reviewCount===1?'':'s'} open`;
    assert.equal(await practice.getByText(text,{exact:true}).count(),1);
    assert.equal(await practice.locator('[data-ueh-example],[data-ueh-first],[data-ueh-answer]').count(),0);
    await activate(practice.locator(':scope > summary'));
    await summary.focus();
  }else{
    assert.doesNotMatch((await practice.allTextContents()).join(''),/Wiederholungen ·|Reviews ·/);
  }
  await checkStatus();
  assert.equal(await help.locator('[data-ueh-intro]').count(),Number(expected.length>0));
  assert.equal(await help.locator('aside[data-ueh-example]').count(),expected.length);
  assert.ok((await help.innerText()).length>(await summary.innerText()).length);
  assert.doesNotMatch(await help.innerText(),/private-sentinel|Show me how|N10 N17|Gegenprobe/);
  for(const [i,r] of expected.entries()){
    const item=help.locator('aside[data-ueh-example]').nth(i);
    const display=value=>de?value.replace(',','.'):value;
    assert.equal(await item.locator('[data-ueh-first] span').innerText(),display(r.row.response));
    assert.equal(await item.locator('[data-ueh-answer] span').innerText(),display(r.correct));
    const task=item.locator('[data-ueh-task]');
    const odd=Boolean(+r.correct.at(-1)%2);
    assert.equal(await task.innerText(),de?'Welche dieser Zahlen ist '+(odd?'ungerade':'gerade')+'?':
      r.entry.q.prompt.replaceAll(/<\/?b>/g,''));
    assert.equal(await item.locator('[data-ueh-task] + p').innerText(),r.entry.q.options.map(display).join(' · '));
    assert.match(await item.locator('[data-ueh-text]').innerText(),de?/Welche Ziffer steht ganz rechts\?/:/What’s the last digit\?/);
  }
  await p.keyboard.press('Space');
  assert.equal(await help.evaluate(e=>e.open),false);
  await checkStatus();
}

async function returnToOverview(t,p,read,baseline,{width,lang,n}){
  // The dialog loses [open] before the app's native close listener restores focus.
  const state=await p.locator('#sheetDlg').evaluateHandle((dialog,withSheet)=>{
    const result={closed:false,restored:null,enterTarget:null};
    if(withSheet)dialog.addEventListener('close',event=>{
      result.closed=event.isTrusted;
      result.restored=document.activeElement.id;
    },{once:true});
    return result;
  },n===3);
  const sheets=({sheetNo,sheets})=>({sheetNo,count:sheets?.length||0,ids:(sheets||[]).map(sheet=>sheet.id)});
  const expected=sheets(baseline);
  const snapshot=async phase=>{
    const actual=sheets(await read(a));
    const ui=await state.evaluate(result=>({...result,route:location.hash.split('?')[0],
      open:document.querySelector('#sheetDlg').open,focus:document.activeElement.id||document.activeElement.tagName}));
    t.diagnostic(JSON.stringify({width,lang,n,phase,...ui,...actual}));
    return {ui,actual};
  };
  try{
    if(n===3){
      await activate(p.locator('#sheetClose'));
      await p.waitForFunction(result=>result.closed&&!document.querySelector('#sheetDlg').open&&
        document.activeElement.matches('[data-psheetq=numbers]'),state,{timeout:5000});
    }
    await p.locator('#pBack').focus({timeout:5000});
    const beforeEnter=await snapshot('before Enter');
    assert.deepEqual(beforeEnter.actual,expected);
    assert.equal(beforeEnter.ui.focus,'pBack');
    await state.evaluate(result=>document.addEventListener('keydown',event=>{
      if(event.key==='Enter')result.enterTarget=event.target.id;
    },{capture:true,once:true}));
    await p.keyboard.press('Enter');
    await p.locator('[data-psubj=maths]').waitFor({timeout:5000});
    const returned=await snapshot('after Enter');
    assert.equal(returned.ui.enterTarget,'pBack');
    assert.equal(returned.ui.open,false);
    assert.deepEqual(returned.actual,expected);
  }catch(error){
    await snapshot('failure').catch(e=>t.diagnostic('Snapshot failed '+e.message));
    throw error;
  }finally{
    await state.dispose().catch(e=>t.diagnostic('Handle disposal failed '+e.message));
  }
}

for(const width of [390,1280])test('U01 Z01–09 · '+width+' · DE/US, 0/1/2, selection, names, keyboard and actions',async t=>{
  const {p,fehler,set,read,login}=await setup(t,width);
  const x=examples();
  await set(b,data('Beta',[x[3]]));
  await login(parent);
  await elternKindWaehlen(p,a);
  for(const lang of ['de','en']){
    const theme=lang==='de'?'light':'dark';
    await p.emulateMedia({colorScheme:theme});
    await p.locator('html[data-theme="'+theme+'"]').waitFor();
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    for(const [n,name] of [[0,''],[1,'Alpha'],[2,'Delta'],[3,'Delta']]){
      await set(a,data(name,x.slice(0,n)));
      const before=await read(a);
      await activate(p.locator('[data-psubj=maths]'));
      await activate(p.locator(card+' > summary'));
      await verify(p,lang,name,x.slice(0,n).slice(-2),n);
      let baseline=before;
      if(n===3){
        await p.keyboard.press('Tab');
        assert.ok(await p.locator('[data-ppreview=numbers]').evaluate(e=>e===document.activeElement));
        await p.keyboard.press('Enter');
        await p.locator('[data-parent-task-preview] #qPrompt').waitFor();
        await activate(p.locator('#quitBtn'));
        await p.locator(card+'[open]').waitFor();
        assert.deepEqual(await read(a),before);
        await activate(p.locator('[data-psheetq=numbers]'));
        await p.locator('#sheetDlg[open][data-parent-sheet]').waitFor();
        assert.ok(await p.locator('#sheetPdf').isEnabled());
        const after=await read(a);
        assert.equal(after.sheetNo,(before.sheetNo||0)+1);
        assert.equal(after.sheets.length,(before.sheets?.length||0)+1);
        const sheet=after.sheets.at(-1);
        assert.equal(sheet.items.length,6);
        assert.ok(sheet.items.every(item=>item.q.world==='numbers'&&item.res===null));
        assert.deepEqual(after,{...before,sheetNo:after.sheetNo,sheets:after.sheets});
        baseline=after;
      }else assert.deepEqual(await read(a),before);
      await returnToOverview(t,p,read,baseline,{width,lang,n});
    }
    await elternKindWaehlen(p,b);
    await activate(p.locator('[data-psubj=maths]'));
    await activate(p.locator(card+' > summary'));
    await verify(p,lang,'Beta',[x[3]]);
    assert.doesNotMatch(await p.locator(card).textContent(),/Alpha|Delta/);
    await activate(p.locator('#pBack'));
    await elternKindWaehlen(p,a);
  }
  assert.deepEqual(fehler,[]);
});

test('U01 Z03–05 · later success, unmatched evidence and teacher access',async t=>{
  const {p,id,set,read,login,fehler}=await setup(t,390);
  const x=examples(),seed=data('Alpha',x);
  seed.attempts=[x[0].row,x[1].row,{...x[1].row,ok:true,response:x[1].correct},
    {...x[2].row,response:'private-sentinel'}]; // No row for the fourth review.
  await set(a,seed);
  await set(b,data('Beta',[x[3]]));
  const before=await read(a);
  for(const user of [school,learning]){
    await login(user);
    await elternMenueAktion(p,'[data-plang="de"]');
    await p.evaluate(key=>{location.hash='#eltern/fach/maths/numbers?kind='+encodeURIComponent(key)},id(a));
    await p.locator('#pBack').waitFor();
    assert.equal(await p.locator('[data-selected-child]').getAttribute('data-selected-child'),a);
    if(user===school)assert.equal(await p.locator('[data-parent-quest],.phelpq,[data-ueh-example]').count(),0);
    else{
      await p.locator(card+'[open]').waitFor();
      await verify(p,'de','Alpha',[x[0]],seed.due.length);
      assert.equal(await p.locator('[data-psheetq]').count(),0);
      assert.ok(await p.locator('[data-ppreview=numbers]').isVisible());
    }
    assert.equal(await p.locator('[data-parent-child="kid-south"]').count(),0);
    await p.evaluate(key=>{location.hash='#eltern/fach/maths/numbers?kind='+encodeURIComponent(key)},id(b));
    await p.locator('#pRouteUnavailable').waitFor();
    assert.equal(await p.locator('[data-parent-quest],.phelpq,[data-ueh-example]').count(),0);
    assert.doesNotMatch(await p.locator('#aboutBody').textContent(),/Beta/);
    assert.deepEqual(await read(a),before);
    await elternMenueAktion(p,'#parentClose');
    await p.locator('#home:not([hidden])').waitFor();
  }
  assert.deepEqual(fehler,[]);
});

test('U01 Z08 · 19 open topics, 5 locked, archive excluded, 24 after opt-in',async t=>{
  const {p,fehler,set,login}=await setup(t,390);
  await set(a,data('Alpha',[]));
  await login(parent);
  await elternKindWaehlen(p,a);
  const optional=['times','fractions','area','elapsed','mass'];
  for(const unlocked of [[],optional]){
    await set(a,{unlocked});
    const seen=new Set();
    for(const subject of ['maths','science','english','deutsch','reading','learner','events']){
      await activate(p.locator('[data-psubj="'+subject+'"]'));
      await p.locator('[data-parent-quest]').first().waitFor();
      if(subject==='maths'){
        const locked=await p.locator('[data-coming-quest]').evaluateAll(items=>items.map(e=>e.dataset.comingQuest));
        assert.deepEqual(locked,unlocked.length?[]:optional);
      }
      for(const topic of await p.locator('[data-parent-quest]').all()){
        const key=await topic.getAttribute('data-parent-quest');
        assert.ok(key!=='trip'&&!seen.has(key));
        seen.add(key);
        await activate(topic.locator(':scope > summary'));
        const help=topic.locator('details.phelpq');
        assert.ok(await help.locator('summary [data-ueh-status]').isVisible(),key);
        assert.equal(await help.locator('[data-ueh-example]').count(),0);
        await activate(help.locator('summary'));
        assert.ok(await help.evaluate(e=>e.open&&e.innerText.trim().length>e.querySelector('summary').innerText.trim().length),key);
      }
      await activate(p.locator('#pBack'));
    }
    assert.equal(seen.size,19+unlocked.length);
    for(const key of optional)assert.equal(seen.has(key),unlocked.includes(key));
  }
  assert.deepEqual(fehler,[]);
});
