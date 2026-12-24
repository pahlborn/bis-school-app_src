// #436. Two isolated devices share only the synthetic encrypted local service.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {modern,register} from './paket3-schritt2-hilfen.mjs';
import {elternMenueAktion} from './app-hilfen.mjs';

const decorate=html=>html.replace(/\}\)\(\);\s*<\/script>/,()=>`
  window.names={
    ready:kontoProfilSchreibbereit,
    name:kontoEigenerName,
    clean:()=>!kontoStatus.profil,
    events(raw=localStorage.getItem('bq2_personEvents')){
      const all=JSON.parse(raw||'{}')[kontoIch().kennung]||[];
      return all.filter(e=>e.type==='person_set'&&e.payload.field==='displayName');
    },
    refused:[],
    block(){
      const original=Storage.prototype.setItem;
      this.allow=()=>{Storage.prototype.setItem=original;};
      Storage.prototype.setItem=function(key,value){
        if(this===window.localStorage&&key==='bq2_personEvents'){
          const known=new Set(names.events().map(e=>e.id));
          for(const e of names.events(value))if(!known.has(e.id))names.refused.push(e.id);
          throw new DOMException('Synthetic storage limit','QuotaExceededError');
        }
        return original.call(this,key,value);
      };
    }
  };
})();</script>`);

const input='#kDisplayName',submit='#kMeinProfilForm [type="submit"]',status='#kDisplayStatus';
const sync=p=>p.evaluate(async()=>{await __step2.kontoAbgleich();});
const save=async(p,value)=>{
  await p.locator(input).fill(value);
  await p.locator(submit).click();
};
async function profile(p){
  await p.locator('#pMenu').waitFor();
  if(!await p.locator(input).isVisible()){
    await p.locator('#pMenu').click();
    await p.locator('#kMeinProfil').click();await p.locator('#kPersonal').click();
  }
  await p.locator(input).waitFor();
  await p.waitForFunction(()=>names.ready());
}
async function pair(t,lang){
  const f=await modern(t,{raw:true,decorate});
  const other=await f.newDevice(),a=f.page,b=other.page;
  assert.notEqual(a.context(),b.context());
  const access=new URLSearchParams(new URL(f.otherLink).hash.slice(1)).get('zugang');
  await b.goto(f.baseUrl+'#zugang='+encodeURIComponent(access));
  await b.waitForSelector('#roleAdult,#loginGo');
  if(await b.locator('#roleAdult').count())await b.locator('#roleAdult').click();
  await b.locator('#loginUser').fill('synthetic-parent');
  await b.locator('#loginPw').fill(f.parentPassword);
  await b.locator('#loginGo').click();
  await b.locator('#pMenu').waitFor();
  await elternMenueAktion(a,'.phdr [data-plang="'+lang+'"]');
  await sync(a);await sync(b);await sync(a);
  await profile(a);await profile(b);
  assert.equal(await a.locator('#kMeinProfilForm').getByRole('button',{name:lang==='de'?'Speichern':'Save',exact:true}).isVisible(),true);
  t.after(()=>assert.equal(f.errors.length+other.errors.length,0));
  return {a,b,f};
}
async function clash(a,b,mine='A-2',theirs='Tab-B'){
  const before=await a.evaluate(()=>{names.block();return names.events().length;});
  await save(a,mine);
  assert.deepEqual(await a.evaluate(()=>[names.refused.length,names.events().length]),[1,before]);
  await save(b,theirs);
  await sync(b);
  await a.evaluate(()=>names.allow());
  await sync(a);
  assert.equal(await a.locator(input).inputValue(),mine);
}

const keep='#kDisplayKeep',use='#kDisplayUse';
async function expectConflict(p,lang,mine='A-2',theirs='Tab-B'){
  assert.equal(await p.locator(input).inputValue(),mine);
  assert.equal(await p.locator('#kOwnName').count(),0);
  assert.equal(await p.evaluate(()=>names.name()),theirs);
  assert.equal(await p.locator('#kMeinProfilForm p b').innerText(),'synthetic-parent');
  assert.equal(await p.locator(submit).isVisible(),false);
  assert.equal(await p.locator(submit).isDisabled(),true);
  assert.equal(await p.locator('#kMeinProfilForm [role=status]').count(),1);
  const message=await p.locator(status).innerText();
  assert.ok(message.includes(theirs||'synthetic-parent'));
  assert.doesNotMatch(message,/Gespeichert\.|Saved\./);
  assert.equal(await p.locator(keep).innerText(),lang==='de'?'Aktuellen Namen behalten':'Keep current name');
  for(const action of [keep,use]){
    const target=p.locator(action);
    await target.scrollIntoViewIfNeeded();
    assert.equal(await target.evaluate(e=>{
      const r=e.getBoundingClientRect();
      if(r.width<44||r.height<44)return false;
      for(let y=-21.5;y<=21.5;y++)for(let x=-21.5;x<=21.5;x++)
        if(!e.contains(document.elementFromPoint(r.x+r.width/2+x,r.y+r.height/2+y)))return false;
      return true;
    }),true);
  }
  assert.equal(await p.locator('#kMeinProfilForm img').count(),0);
}
async function outcome(t,a,b,wanted,count){
  // Read effective name, field, account, header and the per-account log separately.
  const check=async p=>p.evaluate(value=>{
    const log=names.events();
    return {effective:names.name()===value,field:document.querySelector('#kDisplayName').value===value,
      header:!document.querySelector('#kOwnName'),account:document.querySelector('#kMeinProfilForm p b').innerText,
      count:log.length,unique:new Set(log.map(e=>e.id)).size,clear:names.clean()};
  },wanted);
  await sync(a);await sync(b);await sync(a);
  for(const reload of [false,true]){
    if(reload)for(const p of [a,b]){await p.reload();await profile(p);}
    const states=await Promise.all([check(a),check(b)]);
    t.diagnostic(JSON.stringify({reload,states}));
    for(const state of states)assert.deepEqual(state,{effective:true,field:true,header:true,account:'synthetic-parent',count,unique:count,clear:true});
    if(reload)for(const p of [a,b]){
      await p.locator('#pMenu').click();
      await p.locator('#kMeinProfil').click();
      assert.equal(await p.locator('#kPersonal small').innerText(),wanted||'synthetic-parent');
      await p.locator('#kPersonal').click();
      await profile(p);
    }
  }
}

for(const lang of ['de','en']){
  for(const take of [false,true])test('A1-R1 · '+lang+' · '+(take?'replace explicitly':'keep current')+' on two devices',async t=>{
    const {a,b}=await pair(t,lang);
    await clash(a,b);
    await expectConflict(a,lang);
    await a.locator(input).press('Enter');
    await a.locator('#kMeinProfilForm').evaluate(form=>form.requestSubmit());
    await expectConflict(a,lang);
    assert.deepEqual(await a.evaluate(()=>[names.events().length,names.name()==='Tab-B']),[1,true]);
    await a.locator(input).focus();
    await a.keyboard.press('Tab');
    assert.equal(await a.locator(keep).evaluate(b=>b===document.activeElement),true);
    if(take)await a.keyboard.press('Tab');
    await a.keyboard.press('Enter');
    assert.equal(await a.locator(status).innerText(),take?(lang==='de'?'Gespeichert.':'Saved.'):(lang==='de'?'Aktueller Name beibehalten.':'Current name kept.'));
    assert.equal(await a.evaluate(()=>names.events().some(e=>names.refused.includes(e.id))),false);
    assert.equal(await a.locator(use).isVisible(),false);
    assert.equal(await a.locator(input).evaluate(e=>e===document.activeElement),true);
    await outcome(t,a,b,take?'A-2':'Tab-B',take?2:1);
  });

  test('A1-R1 · '+lang+' · same target resolves without duplicate or conflict',async t=>{
    const {a,b}=await pair(t,lang);
    await clash(a,b,'Same','Same');
    assert.equal(await a.locator(keep).isVisible(),false);
    assert.equal(await a.locator(use).isVisible(),false);
    assert.match(await a.locator(status).innerText(),lang==='de'?/entspricht bereits/:/already matches/);
    assert.equal(await a.evaluate(()=>names.clean()),true);
    await a.locator(submit).click();
    await outcome(t,a,b,'Same',1);
  });
}

test('A1-R1 · failed explicit replacement retries its new ID even after another refusal',async t=>{
  const {a,b}=await pair(t,'de');
  await clash(a,b);
  await a.evaluate(()=>names.block());
  await a.locator(use).click();
  assert.match(await a.locator(status).innerText(),/nicht speichern/);
  assert.equal(await a.locator(input).inputValue(),'A-2');
  await a.locator(submit).click();
  assert.deepEqual(await a.evaluate(()=>{
    const [old,choice,retry]=names.refused;
    return [names.refused.length,old!==choice,choice===retry,names.events().length,names.name()==='Tab-B'];
  }),[3,true,true,1,true]);
  await a.evaluate(()=>names.allow());
  await sync(a);
  assert.equal(await a.locator(input).inputValue(),'A-2');
  await a.locator(submit).click();
  assert.equal(await a.locator(status).innerText(),'Gespeichert.');
  assert.deepEqual(await a.evaluate(()=>names.refused.map(id=>names.events().filter(e=>e.id===id).length)),[0,1,1]);
  await outcome(t,a,b,'A-2',2);
});

test('A1-R1 · an ordinary retry keeps its ID and a later change clears the old success',async t=>{
  const {a,b}=await pair(t,'en');
  await a.evaluate(()=>names.block());
  await save(a,'A-2');
  await a.locator(submit).click();
  await a.evaluate(()=>names.allow());
  await sync(a);
  await a.locator(submit).click();
  assert.deepEqual(await a.evaluate(()=>names.refused.map(id=>names.events().filter(e=>e.id===id).length)),[1,1]);
  assert.equal(await a.locator(status).innerText(),'Saved.');
  await sync(a);await sync(b);
  await save(b,'New B');await sync(b);await sync(a);
  assert.equal(await a.locator(status).innerText(),'');
  await outcome(t,a,b,'New B',2);
});

test('A1-R1 · matching target releases the field for further changes without a reload',async t=>{
  const {a,b}=await pair(t,'en');
  await clash(a,b,'Same','Same');
  await save(b,'New B');await sync(b);await sync(a);
  assert.equal(await a.locator(input).inputValue(),'New B');
  assert.equal(await a.locator(status).innerText(),'');
  await outcome(t,a,b,'New B',2);
});

test('A1-R1 · switching accounts discards the draft and invalidates the old controls',async t=>{
  const {a,b,f}=await pair(t,'de');
  const other=await f.newDevice();
  await other.page.goto(f.otherLink);
  const pw=await register(other.page);
  await other.page.locator('#recGo').click();
  await other.page.locator('#welcomeGo').click();
  await other.page.locator('#pMenu').waitFor();
  await clash(a,b);
  await a.evaluate(()=>{names.old=document.querySelector('#kDisplayUse');});
  await elternMenueAktion(a,'#parentClose');
  await a.evaluate(async pw=>{await __p3.loginAs('other-parent',pw);},pw);
  await a.waitForFunction(()=>__p3.account()?.user==='other-parent'&&names.ready());
  await profile(a);
  await a.evaluate(()=>names.old.click());
  assert.deepEqual(await a.evaluate(()=>[names.clean(),names.events().length,names.name(),document.querySelector('#kDisplayName').value]),[true,0,'','']);
  assert.doesNotMatch(await a.locator('#kMeinProfilForm').innerText(),/Tab-B|A-2/);
  assert.equal(await a.locator(use).isVisible(),false);
  await elternMenueAktion(a,'#parentClose');
  await a.evaluate(async pw=>{await __p3.loginAs('synthetic-parent',pw);},f.parentPassword);
  await a.waitForFunction(()=>__p3.account()?.user==='synthetic-parent'&&names.ready());
  await profile(a);
  await outcome(t,a,b,'Tab-B',1);
});

test('A1-R1 · clearing a name is a choice and the current value is literal text',async t=>{
  const {a,b}=await pair(t,'en');
  await save(b,'Initial');await sync(b);await sync(a);
  await clash(a,b,'','<img src=x>');
  await expectConflict(a,'en','','<img src=x>');
  assert.equal(await a.locator(use).innerText(),'Use my user name');
  await a.locator(use).click();
  await outcome(t,a,b,'',3);
});

test('A1-R1 · a stored replacement that loses by timestamp is never confirmed',async t=>{
  const {a,b}=await pair(t,'en');
  await b.clock.setFixedTime(new Date(Date.now()+60000));
  await clash(a,b);
  await a.locator(use).click();
  await expectConflict(a,'en');
  assert.equal(await a.evaluate(()=>names.events().length),2);
  assert.match(await a.locator(status).innerText(),/wasn.t applied/);
  assert.match(await a.locator('#kSync').innerText(),/change not applied/);
  await a.locator(keep).click();
  await outcome(t,a,b,'Tab-B',2);
});

test('A1-R1 · another device clears the name, keeping it shows the login without an extra event',async t=>{
  const {a,b}=await pair(t,'de');
  await save(b,'Initial');await sync(b);await sync(a);
  await clash(a,b,'A-2','');
  await expectConflict(a,'de','A-2','');
  assert.match(await a.locator(status).innerText(),/entfernt/);
  await a.locator(keep).click();
  await outcome(t,a,b,'',2);
});

test('A1-R1 · another tab changes the name after the choices were displayed',async t=>{
  const {a,b,f}=await pair(t,'de');
  await clash(a,b);
  await expectConflict(a,'de');
  const tab=await a.context().newPage();
  await tab.goto(f.baseUrl);
  await profile(tab);
  await save(tab,'Tab-C');
  // The original choice referred to B. It must not replace the unseen C.
  await a.locator(use).click();
  await expectConflict(a,'de','A-2','Tab-C');
  assert.equal(await a.evaluate(()=>names.events().length),2);
  await save(tab,'A-2');
  await a.locator(use).click();
  assert.match(await a.locator(status).innerText(),/entspricht bereits/);
  assert.equal(await a.locator(use).isVisible(),false);
  await tab.close();
  await outcome(t,a,b,'A-2',3);
});
