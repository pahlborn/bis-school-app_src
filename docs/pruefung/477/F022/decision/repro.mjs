// #477 U02 D02 · run from repository root with Node 22 + Playwright Chromium.
import {chromium} from 'playwright';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {randomBytes,createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {createInterface} from 'node:readline/promises';
const local=path=>import(pathToFileURL(process.cwd()+'/'+path));
const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await local('tests/konten-hilfen.mjs');
const {elternMenueAktion}=await local('tests/app-hilfen.mjs');
const {gestaltungEinsetzen}=await local('werkzeug/gestaltung.mjs');
const {schriftenEinsetzen,schriftenLesen}=await local('werkzeug/schriften.mjs');
const live=process.argv.includes('--live'),out=process.argv.find(s=>s.startsWith('--out='))?.slice(6)||'decision-out';
fs.mkdirSync(out,{recursive:true});
const hash=x=>createHash('sha256').update(x).digest('hex');
const digest=()=>hash(fs.readFileSync('index.html'));
const day='2026-12-01',kid='mia',parent='eltern',code=()=>randomBytes(16).toString('hex'),ks=code(),ps=code();
const users=await Promise.all([konto(kid,'student',ks),konto(parent,'parent',ps,{kinder:[kid]})]);
const quests=['numbers','combos','wordprob'];
const school={asOf:day,tasks:[{day,area:'math',title:'Mathematics',std:{'M-N1':'C','M-N4':'C'},quests,focusNext:[]}]};
const server=await kontenServer({users},{schule:{version:1,kinder:{[kid]:school}},anpassen:html=>{
  const hook=html.replace(/\}\)\(\);\s*<\/script>/,`window.d02={
    run(){
      store.set('name','Mia');
      store.set('unlocked',['numbers','combos','wordprob']);
      const results=[];
      for(let i=0;i<12;i++){
        const [q]=retag([combosQ()],COM);
        if(q.world!=='combos'||levelOf(q)!==2)throw new Error('unexpected question');
        Object.assign(state,{attempts:0,evidenceRecorded:false,sheet:null,hinted:false,exampled:false});
        const answer=q.options[q.answer];
        observeAttempt(q,true,answer);
        results.push({number:i+1,answer,level:levelOf(q),status:goalStatus(q.world)});
      }
      openGaps();
      return results;
    },
    snapshot(){
      const keys=['numbers','combos','wordprob'];
      return {day:dayKey(),gaps:gapData(),ev:store.get('ev',{}),statuses:Object.fromEntries(keys.map(k=>[k,goalStatus(k)])),combined:goalGroup(keys)};
    }
  };})();</script>`);
  assert.notEqual(hook,html);
  return schriftenEinsetzen(gestaltungEinsetzen(hook),schriftenLesen(process.cwd())).toString();
}});
const browser=await chromium.launch({headless:!live});
const data={indexSHA256:digest(),head:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),browser:browser.version(),school,images:{}};
try{
 const {page:p,fehler}=await oeffnen(browser,server,{viewport:{width:898,height:1050},reducedMotion:'reduce',colorScheme:'light'});
 await p.clock.setFixedTime(new Date('2026-12-18T12:00Z'));p.setDefaultTimeout(16000);
 await anmelden(p,'student',kid,ks);await passwortSetzen(p,code());await p.locator('#home:not([hidden])').waitFor();
 data.answers=await p.evaluate(()=>window.d02.run());
 data.before=await p.evaluate(()=>window.d02.snapshot());
 assert.equal(data.before.gaps.closed['M-N4']?.quest,'combos');
 await p.locator('#adultBtn').click();await anmelden(p,'adult',parent,ps);await passwortSetzen(p,code());await p.locator('#pMenu').waitFor();
 await elternMenueAktion(p,'#pPractice');
 await p.locator('[data-gapact="close"][data-gapstd="M-N1"]').click();
 data.after=await p.evaluate(()=>window.d02.snapshot());
 console.log(data.after.statuses,data.after.gaps.closed);
 assert.equal(data.after.gaps.closed['M-N1'].by,'parents');
 assert.equal(data.after.gaps.closed['M-N4'].by,'app');
 assert.equal(data.after.ev.combos.length,12);
 assert.ok(!data.after.ev.numbers?.length&&!data.after.ev.wordprob?.length);
 assert.deepEqual(data.after.statuses,{numbers:'open',combos:'held',wordprob:'open'});
 const shot=async(name,selector)=>{
   const loc=p.locator(selector);await loc.waitFor();await p.evaluate(()=>document.fonts.ready);
   const img=await loc.screenshot({path:out+'/'+name+'.png',animations:'disabled'});
   data.images[name]={sha256:hash(img),text:await loc.innerText()};
 };
 for(const lang of ['en','de']){
   await elternMenueAktion(p,'[data-plang="'+lang+'"]');
   await shot(lang+'-settings','[data-practice-panel]');
   await p.locator('#pPracticeBack').click();
   if(await p.locator('[data-psubj=maths]').count())await p.locator('[data-psubj=maths]').click();
   await shot(lang+'-summary','.pquests');
   for(const k of quests){
     const card=p.locator('#parent-quest-'+k);
     await card.locator(':scope > summary').press('Enter');
     const proof=card.locator('[data-part=proof]');
     if(!await proof.evaluate(el=>el.open))await proof.locator('summary').press('Enter');
   }
   assert.equal(await p.locator('.pquests [data-part=proof][open]').count(),3);
   await shot(lang+'-together','.pquests');
   if(lang==='en'){await p.locator('#pBack').click();await elternMenueAktion(p,'#pPractice');}
 }
 assert.deepEqual(fehler,[]);
 assert.equal(digest(),data.indexSHA256,'App changed during run');
 fs.writeFileSync(out+'/proof.json',JSON.stringify(data,null,2)+'\n');
 if(live){
   const rl=createInterface({input:process.stdin,output:process.stdout});
   await rl.question('Die App ist bedienbar. Mit der Eingabetaste im Terminal schließen. ');rl.close();
 }
}finally{await browser.close();server.close()}
