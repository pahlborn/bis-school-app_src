/** K01 R01 · F-019 + F-020 F01, Z01/Z02. Local synthetic browser regression only. See QA-Bericht.md. */
import assert from 'node:assert/strict';
import {createHash,randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
const sha=x=>createHash('sha256').update(x).digest('hex');
const now=()=>new Date().toISOString();
const [path,fixturePath,phase,out,pin,hash]=process.argv.slice(2);
const cwd=resolve(path),worker=resolve(fixturePath);
const pins={
  vor:['282e0082fd0ab9bcaf782610d32a7aa04af31bcb','fb081b205599162858c15acf9af311bbd153369b28156c5302588640398a6ca8'],
  worker:['4421d18c80e2c9c9aa6d558b1cf4a50b2b16ec6f','99fea206ff7da1ef81a5f854a5ab646144d0bbeea87edc30bcf65f5a7f81b94a'],
  nach:[pin,hash]
};
assert.ok(pins[phase]?.[0]?.length===40&&pins[phase]?.[1]?.length===64&&out);
const inputs=fs.readFileSync(join(worker,'tests/fixtures/ueh-r02.json'));
assert.equal(sha(inputs),'ea8cf932e476ca704bd78be6b9cd9125f737c13ff0e8e688092ed02ab6a48f52');
const bank=JSON.parse(inputs),entry=id=>bank.find(x=>x.id===id);
function integrity(cwd,key){
  const git=(...args)=>execFileSync('git',['--no-optional-locks',...args],{cwd,encoding:'utf8'}).trim();
  const actual=[git('rev-parse','HEAD'),sha(fs.readFileSync(join(cwd,'index.html')))];
  const status=git('status','--porcelain=v1');
  assert.deepEqual(actual,pins[key]);assert.equal(status,'');
  return {sha:actual[0],index:actual[1],status:'clean'};
}
const state=()=>({target:integrity(cwd,phase),input:integrity(worker,"worker")});
const initial=state(),started=Date.now();
const file=fs.openSync(out,'wx',0o600);
const write=v=>fs.writeSync(file,JSON.stringify(v)+'\n');
const appImports=(cwd,file)=>import(pathToFileURL(join(cwd,file)));
const stamp='2026-12-16T12:00:00Z',day='2026-12-10',taskDay='2026-12-15';
assert.equal(phase,'nach');
const {browserStarten,elternMenueAktion}=await appImports(cwd,'tests/app-hilfen.mjs');
const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await appImports(cwd,'tests/konten-hilfen.mjs');
const random=()=>randomBytes(16).toString('hex');
const A='qa-one',B='qa-two',P='qa-family',S='qa-school',L='qa-learning';
const pw=Object.fromEntries([A,B,P,S,L].map(k=>[k,random()]));
const users=await Promise.all([konto(A,'student',pw[A]),konto(B,'student',pw[B]),konto(P,'parent',pw[P],{kinder:[A,B]}),konto(L,'teacher',pw[L]),konto(S,'teacher',pw[S])]);
const server=await kontenServer({users},{bauart:'live'});
const id=k=>server.konten.users.find(x=>x.user===k).id;
const grant=(k,scope)=>({id:'s-'+k,by:id(P),grantee:id(k),scope:[scope],from:'2026-12-08',until:'2026-12-18'});
const browser=await browserStarten(),{page,ctx,fehler}=await oeffnen(browser,server,{viewport:{width:820,height:1100},timezoneId:'UTC'});
const el=selector=>page.locator(selector);
const route=hash=>page.evaluate(hash=>{location.hash=hash},hash);
const login=async k=>{
  const child=k===A||k===B;
  if(!child)await el('#adultBtn').click();
  await anmelden(page,child?'student':'adult',k,pw[k]);await passwortSetzen(page,random());
  await el(child?'#home:not([hidden])':'#pMenu').waitFor();
};
const q=entry('08.1').q,qid=q.prompt+'||87/89/90/91||90';
const data=k=>({name:k===A?'Alpha':'Beta',grants:k===A?[grant(L,'learning'),grant(S,'school')]:[],
  due:[{q:{...q,dueId:qid},id:qid,box:0,at:'2026-12-16'}],ev:{numbers:[[taskDay,2,0,false]]},
  attempts:[{day:taskDay,skill:'numbers',level:2,qid,ok:false,attempt:1,response:k===A?'89':'87'}]});
let exit=0;
try{
  write({at:now(),start:initial,script:sha(fs.readFileSync(fileURLToPath(import.meta.url))),node:process.version,browser:browser.version(),
    pwVersion:createRequire(join(cwd,'package.json'))('playwright/package.json').version,clock:stamp,synthetic:true,build:'live, local test account server'});
  await page.clock.setFixedTime(new Date(stamp));page.setDefaultTimeout(5000);
  for(const k of [B,A]){
    await login(k);
    await page.evaluate(({key,x})=>{for(const [field,value] of Object.entries(x))localStorage.setItem(key+field,JSON.stringify(value));},{key:'bq2_'+id(k)+'__',x:data(k)});
    if(k===B)await el('#logoutBtn').click();
  }
  for(const role of [S,L]){
    await login(role);
    for(const lang of ['en','de']){
      await elternMenueAktion(page,'[data-plang="'+lang+'"]');
      const hash='#eltern/fach/maths/numbers?kind=';
      await route(hash+id(A));await el('#pBack').waitFor();
      assert.equal(await el('[data-selected-child]').getAttribute('data-selected-child'),A);
      assert.equal(await el('[data-parent-child="'+B+'"],[data-psheetq]').count(),0);
      if(role===S)assert.equal(await el('[data-parent-quest],.phelpq,[data-ueh-example],[data-ppreview]').count(),0);
      else{
        const topic=el('#parent-quest-numbers[open]');
        await topic.locator('[data-part=data] > summary').press('Enter');
        await topic.locator('.phelpq > summary').press('Enter');
        assert.equal(await topic.locator('[data-ueh-first] span').innerText(),'89');
        assert.ok(await topic.locator('[data-ppreview]').isVisible());
      }
      await route(hash+id(B));await el('#pRouteUnavailable').waitFor();
      assert.equal(await el('[data-parent-quest],.phelpq,[data-ueh-example],[data-ppreview]').count(),0);
      assert.doesNotMatch(await el('#aboutBody').textContent(),/Beta/);
      assert.deepEqual(fehler,[]);
      write({role,lang,authorized:role===L?'89, preview':'no learning access',sibling:'denied',status:'passed'});
    }
    await elternMenueAktion(page,'#parentClose');await el('#home:not([hidden])').waitFor();
  }
}catch(e){
  exit=1;console.error(e);write({at:now(),error:e.message.slice(0,500)});process.exitCode=1;
}finally{
  await ctx.close();await browser.close();server.close();
  assert.deepEqual(state(),initial);write({at:now(),elapsedMs:Date.now()-started,end:state(),exit});fs.closeSync(file);
}
