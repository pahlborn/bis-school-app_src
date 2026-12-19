// [BQ:477:F019:QA:01] Sentinel. Nur synthetische Daten, kein externer Zugriff.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {isDeepStrictEqual} from 'node:util';
import assert from 'node:assert/strict';
const targets=[
 ['vor','da1e834205db4a29328c2df27512e5c9053d151f','5d913f83240d31babc95ab702b05d13bca06257f357578d3e20543960052f18a'],
 ['final','f999dc247747cf19a751ff27fac7a0e8d792b085','482ee861d67f70a0cec7b7ac699a5ce2937200d8656dc6cf33f3f0f70daa37d7']
];
const [src='..',out='lauf',limit]=process.argv.slice(2);
const digest=v=>createHash('sha256').update(Buffer.isBuffer(v)?v:JSON.stringify(v)).digest('hex');
const now=()=>new Date().toISOString();
const read=(dir,rel)=>readFileSync(resolve(dir,rel));
function check([id,commit,index]){
 const dir=resolve(src,id);
 const git=(...args)=>execFileSync('git',['--no-optional-locks','-C',dir,...args],{encoding:'utf8'}).trim();
 const state={commit:git('rev-parse','HEAD'),status:git('status','--porcelain'),index:digest(read(dir,'index.html'))};
 assert.deepEqual(state,{commit,status:'',index});
 return state;
}
mkdirSync(out,{recursive:true});
const run={frames:[],start:now(),node:process.version,script:digest(readFileSync(new URL(import.meta.url))),before:targets.map(check),cases:[]};
const child='p_'+'0'.repeat(22)+'F019',prefix='bq2_'+child+'__';
const code='TREE-2345',user='synthetic.qa',pw='Tree-Quest-Growth-2357'; // nur lokal generiertes Testkonto
const fixed='2026-11-30T12:00:00Z';
const seq=(n,day,l,ok)=>Array.from({length:n},()=>[day,l,Number(ok),true]);
const met=seq(6,'2026-11-20',2,true),ext=seq(4,'2026-11-21',3,true),recent=seq(4,'2026-11-29',2,false);
const dated={secureSince:{numbers:'2026-11-20',round:'2026-11-20'},extendingSince:{round:'2026-11-21'}};
const seed=lang=>({
 kidLang:lang,total:23,badges:{riskTaker:2,thinker:1},rankPolicy:'knowledge.v1',rankSeen:'Investigator',
 best_numbers:6,best_round:7,ev:{numbers:[...met,...recent],round:[...met,...ext,...recent]},
 starLedger:{secure:['numbers','round','forces'],solved:['numbers','round','forces','combos'],bonuses:['combos'],rounds:[]},
 treeLedger:{version:1,secure:['numbers','round','forces'],extending:['round'],discovered:['combos'],
 baseline:{secure:['forces'],extending:[],discovered:[]},legacyStage:0,
 claims:['leaf:maths:2','fruit:maths:1','flower:maths:1'],opened:[1],...dated}
});
async function storage(page){
 return page.evaluate(({prefix,fields})=>{
  const raw=Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith(prefix)).sort().map(k=>[k.substring(prefix.length),Storage.prototype.getItem.call(localStorage,k)]));
  const values=Object.fromEntries(fields.map(k=>[k,JSON.parse(localStorage.getItem(prefix+k))]));
  return {raw,values};
 },{prefix,fields:[...Object.keys(seed('en')),'attempts']});
}
const compact=r=>({keys:Object.keys(r.raw),values:digest(r.values),raw:digest(r.raw),tree:r.values.treeLedger,events:(JSON.parse(r.raw.events||'[]')).map(e=>({type:e.type,payload:e.payload,at:e.at,role:e.role}))});
async function view(page,sel){
 const item=page.locator(sel);assert.ok(await item.isVisible(),sel);
 if(sel==='#treeDlg'){
   const snap=async stage=>{const png=await item.screenshot({animations:'disabled'});
    if (process.env.BQ_BILDER) writeFileSync(resolve(process.env.BQ_BILDER,current+'-'+stage+'.png'),png);
    return {sha256:digest(png),scrollTop:await item.evaluate(x=>x.scrollTop)};};
   const early=await snap('early');
   await page.mouse.move(1,1);
   await page.waitForTimeout(300);
   const settled=await snap('settled');
   const repeat=await snap('repeat');
   run.frames.push({current,early,settled,repeat});
   assert.deepEqual(settled,repeat,'stable capture');
 }
 return {text:digest(await item.innerText()),aria:digest(await item.ariaSnapshot()),png:digest(await item.screenshot({animations:'disabled'}))};
}
async function inspect({page,fehler},cfg){
 const {lang,colorScheme,viewport}=cfg,de=lang==='de',d=seed(lang);
 const loc=s=>page.locator(s),txt=s=>loc(s).innerText(),click=s=>loc(s).click();
 const home=async()=>{await loc('#home:not([hidden])').waitFor();if(await loc('#greetDlg[open]').count())await click('#greetSkip');await page.evaluate(()=>document.fonts.ready);};
 await home();
 assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),colorScheme);
 assert.equal(await page.evaluate(()=>innerWidth),viewport.width);
 const start=await storage(page);
 assert.deepEqual(start.values,{...d,attempts:null});
 const report={home:await view(page,'#home'),start:compact(start),stars:await txt('#totalStars'),badges:await txt('#badges'),title:await txt('#treeHeading'),rank:await txt('#rankName'),summary:await txt('#treeText')};
 assert.equal(report.title,de?'Mein Wissensbaum':'My knowledge tree');
 assert.equal(report.stars,'23');assert.match(report.badges,/Brave Spark.*×2/s);assert.match(report.badges,/Problem Solver/);
 assert.equal(report.summary,de?'2 Äste · 1 Blätter · 1 Früchte · 1 Entdeckungen':'2 branches · 1 leaves · 1 fruit · 1 discoveries');
 await loc('#subjects .subject').first().click();
 report.subject=await view(page,'#subject');
 report.best=await loc('#subject [data-item="numbers"] .best,#subject [data-item="round"] .best').allInnerTexts();
 assert.deepEqual(report.best.map(x=>x.replace(/\s/g,'')),['Best6/8','Best7/8']);
 await click('#subjectBack');await click('#treeOpen');
 assert.equal(await txt('#treeTitle'),report.title);
 const labels=await loc('#treeWhole [data-tree-subject]').evaluateAll(nodes=>nodes.map(x=>x.dataset.treeSubject));
 assert.deepEqual(labels,['maths','science','english','deutsch','reading']);
 const marks=async sel=>loc(sel+' [data-tree-mark]').evaluateAll(xs=>xs.map(x=>x.dataset.treeMark));
 report.marks=await marks('#treeWhole');
 assert.deepEqual(report.marks,['leaf','fruit','flower']);assert.deepEqual(await marks('#tree'),report.marks);
 assert.match(await txt('#treeLegend'),de?/kein Könnensnachweis/:/not proof/);
 report.subjects={};
 for(const k of [...labels.slice(1),'maths']){
  const button=loc('[data-tree-subject="'+k+'"]');await button.click();
  assert.equal(await button.getAttribute('aria-pressed'),'true');
  report.subjects[k]=await txt('#treeDetail');
  assert.match(report.subjects[k],new RegExp((k==='maths'?2:k==='science'?1:0)+(de?' sicher':' secure')));
 }
 assert.match(report.subjects.maths,/Time & Numbers, Rounding Road/);
 assert.match(report.subjects.science,/Forces & Friction/);
 report.dialog=await view(page,'#treeDlg');
 assert.deepEqual(await storage(page),start,'Blick auf Kinderbereich und Baum darf keine Kinddaten schreiben');
 report.beforeGift=await txt('#treeSurpriseOpen');assert.match(report.beforeGift,/2$/);
 await click('#treeSurpriseOpen');report.gift=await txt('#treeSurpriseBody h3');assert.match(report.gift,/2$/);
 const opened=await storage(page),expected=structuredClone(start.values);expected.treeLedger.opened=[1,2];
 assert.deepEqual(opened.values,expected);
 const changed=Object.keys({...opened.raw,...start.raw}).filter(k=>start.raw[k]!==opened.raw[k]);
 assert.deepEqual(changed,[cfg.build==='live'?'treeLedger':'events']);
 if(cfg.build==='test'){
   const events=JSON.parse(opened.raw.events);assert.deepEqual(events.slice(0,-1),JSON.parse(start.raw.events||'[]'));
   assert.equal(events.at(-1).type,'tree_open');assert.equal(events.at(-1).payload.ordinal,2);
 }
 report.changed=changed;report.opened=compact(opened);
 await page.keyboard.press('Escape');
 assert.equal(await page.evaluate(()=>document.activeElement.id),'treeOpen');
 await page.reload();await home();await click('#treeOpen');await click('[data-tree-subject="maths"]');
 assert.equal(await txt('#treeDetail'),report.subjects.maths);
 report.next=await txt('#treeSurpriseOpen');assert.match(report.next,/3$/);
 assert.deepEqual(await marks('#treeWhole'),report.marks);
 assert.deepEqual(await storage(page),opened,'Neuladen');
 await click('#treeClose');assert.equal(await loc('#treeDlg[open]').count(),0);
 assert.deepEqual(fehler,[]);
 return report;
}
let current;const configs=[];
for(const build of ['live','test'])for(const lang of ['en','de'])for(const width of [1024])for(const colorScheme of ['light','dark']){
 configs.push({build,lang,viewport:{width,height:width===320?720:768},colorScheme});
}
const browser=await (await import(resolve(src,'vor/tests/app-hilfen.mjs'))).browserStarten();
run.chromium=browser.version();run.playwright=createRequire(resolve(src,'vor/package.json'))('playwright/package.json').version;
try {
 for(const [id] of targets) {
  const helper=await import(resolve(src,id,'tests/konten-hilfen.mjs'));
  const {start}=await helper.konto(user,'student',code);
  const adult='p_'+'0'.repeat(22)+'AD17'; const accounts={version:2,users:[{id:child,user,kind:'child',start},{id:adult,user:'synthetic.adult',kind:'adult',start:(await helper.konto('synthetic.adult','parent','ABCD-8765')).start}],guardians:[{child,adult,since:'2026-11-01'}]};
  for(const build of ['live','test']){
   const server=await helper.kontenServer(accounts,{bauart:build});
   try{
    run[id+'-'+build]=digest(Buffer.from(await (await fetch(server.url)).arrayBuffer()));
    for(const cfg of configs.filter(c=>c.build===build).slice(0,limit?+limit:undefined)){
     const token=cfg.lang+'-'+cfg.viewport.width+'-'+cfg.colorScheme+'-'+build;
     current=id+'-'+token; const a=await helper.oeffnen(browser,server,{locale:cfg.lang==='de'?'de-DE':'en-US',timezoneId:'UTC',viewport:cfg.viewport,colorScheme:cfg.colorScheme,reducedMotion:'reduce',hasTouch:true,isMobile:true});
     const record={id,token,time:now()};
     try {
      a.page.setDefaultTimeout(7500);
      await a.page.clock.setFixedTime(new Date(fixed));
      await a.page.evaluate(({prefix,d})=>{
       localStorage.setItem('bq2_evDevice',JSON.stringify('d_'+'0'.repeat(20)));
       for(const [k,v] of Object.entries(d))Storage.prototype.setItem.call(localStorage,prefix+k,JSON.stringify(v));
      },{prefix,d:seed(cfg.lang)});
      await helper.anmelden(a.page,'student',user,code);await helper.passwortSetzen(a.page,pw);
      record.result=await inspect(a,cfg);
     } finally{await a.ctx.close();}
     if(id==='final'){
      const prior=run.cases.find(x=>x.token===token).result;
      const clean=r=>{r=structuredClone(r);if(build==='test'){delete r.start.raw;delete r.opened.raw;}return r;};
      record.equal=isDeepStrictEqual(clean(prior),clean(record.result));
      if(!record.equal){process.exitCode=1;console.error('Unterschied',token,Object.keys(record.result).filter(k=>!isDeepStrictEqual(clean(prior)[k],clean(record.result)[k])));}
     }
     console.log(id,token,record.equal??'Referenz');run.cases.push(record);
    }
   } finally{server.close();}
  }
 }
} catch(e){process.exitCode=1;console.error(e);}
finally{
 await browser.close();run.after=targets.map(check);run.end=now();run.exit=process.exitCode||0;
 writeFileSync(resolve(out,'bild.json'),JSON.stringify(run)+'\n');
}
