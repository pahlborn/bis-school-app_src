// Nova · N02. Nur synthetische Daten. Offline-Browser gegen die App aus dem jeweiligen Checkout.
import {resolve,join} from 'node:path';
import {writeFileSync as write,readFileSync as read,mkdirSync} from 'node:fs';
import {createHash,webcrypto} from 'node:crypto';
import {execFileSync as run} from 'node:child_process';
import assert from 'node:assert/strict';
const [source,dir,sha]=process.argv.slice(2),root=resolve(source),out=resolve(dir);
const imp=p=>import(join(root,p)),hash=b=>createHash('sha256').update(b).digest('hex');
const now=()=>new Date().toISOString();
const verify=()=>{
 for(const path of ['index.html','styleguide/bausteine.css','src/module/ableitung.mjs']){
  const data=run('git',['--no-optional-locks','-C',root,'show',sha+':'+path],{maxBuffer:8000000});
  assert.equal(hash(read(join(root,path))),hash(data));
 }
 return hash(read(join(root,'index.html')));
};
const {appServer,browserStarten,appOeffnen,elternAnsichtOeffnen,elternOeffnen,detailsOeffnen}=await imp('tests/app-hilfen.mjs');
const {appSandbox,stellbareUhr}=await imp('tests/app-sandbox.mjs');
const {mergeLog}=await imp('src/module/ereignisse.mjs');
const date='2026-12-18T12:00Z',base=Date.parse(date);
const old=sha.startsWith('0950d3b');
const data={start:now(),node:process.version,script:hash(read(process.argv[1])),sha,html:verify(),inputs:{},images:{},flow:[],geometry:[],pdf:[],help:[],findings:[],errors:[]};
mkdirSync(out,{recursive:true});
const browser=await browserStarten();data.chromium=browser.version();
const legacy='2026-12-18-mxsxrpc0',codes=['A20FBC65','DBD2BDBB'];
function device(bauart,seed,ms=0){
 // Im VM-Test nur die Zufallsbytes der synthetischen Kennung reproduzierbar vorgeben.
 const crypto={subtle:webcrypto.subtle,randomUUID:webcrypto.randomUUID.bind(webcrypto),getRandomValues(a){
  if(a.byteLength!==16)return webcrypto.getRandomValues(a);
  a.set(Buffer.from(codes[seed-476]+String(seed).repeat(8),'hex'));return a;
 }};
 const uhr=stellbareUhr(base+ms);
 const {holen:g}=appSandbox({bauart,seed,uhr,globale:{crypto}});
 const sheet=structuredClone(g('buildSheet')(['numbers'])),q=sheet.items[0].q;
 assert.equal(q.options[q.answer],seed===476?'842':'347');
 return {g,uhr,sheet,async log(){
  const item=structuredClone(q),answer=seed===476?'843':'346';
  await uhr.vor(seed===476?100:200);
  Object.assign(g('state'),{world:'numbers',round:[item],idx:0,results:[null],sheet:null});
  g('renderQuestion')();g('observeAttempt')(item,false,answer);
  await uhr.vor(50);
  g('startSheetRound')(sheet.id);g('showWorked')();
  return structuredClone(g('evKindZielLog(evPre()).liste()'));
 }};
}
const title=s=>/^s-/.test(s.id)?s.id.slice(2,10).toUpperCase():'';
function inject(html){
 const hook='function renderMySheets(){';
 assert.equal(html.split(hook).length,2);
 return html.replace(hook,'window.v={renderMySheets,renderSheets,state,store,setLang,open(sh){currentSheet=sh;document.querySelector("#printArea").innerHTML=renderSheet(sh);document.querySelector("#sheetDlg").showModal()},closeSheetDlg};'+hook);
}
function report(ok,label){if(!ok)data.findings.push(label)}
async function shot(loc,name){
 const file=name+'.png';
 const b=await loc.screenshot({path:join(out,file),animations:'disabled',timeout:9000});
 data.images[file]=hash(b);
}
async function pdf(p,sh,index){
 await p.setViewportSize({width:820,height:1200});
 await p.evaluate(sh=>v.open(sh),sh);
 const wait=p.waitForEvent('download');await p.locator('#sheetPdf').click();
 const f=await wait,bytes=read(await f.path()),name=f.suggestedFilename();
 await p.evaluate(()=>v.closeSheetDlg());
 const code=title(sh);
 assert(name.includes(code));
 const paper=await p.pdf({format:'A4',printBackground:true});
 for(const [type,raw] of [['Export',bytes],['Druck',paper]]){
  const txt=run('pdftotext',['-layout','-','-'],{input:raw,encoding:'utf8'});
  const pages=txt.split('\f').filter(t=>t.trim()),labels=[];
  for(const [i,t] of pages.entries()){
   if(!/My Practice Sheet|Answers . for grown-ups/i.test(t))continue;
   const header=t.trim().split('\n').filter(l=>l.trim()).slice(0,3).join(' ').replace(/\s+/g,' ');
   assert(header.includes('Sheet 1'));assert(header.includes(code));
   labels.push({page:i+1,header});
   if(index===1){
    const file=type+'-'+labels.length+'.png';
    const png=run('/usr/bin/pdftoppm',['-f',String(i+1),'-l',String(i+1),'-singlefile','-r','118','-H','227','-png','-'],{input:raw});
    assert.equal(png.toString('hex',0,4),'89504e47');
    write(join(out,file),png);data.images[file]=hash(png);
   }
  }
  assert.equal(labels.length,2);
  data.pdf.push({index,type,code,file:type==='Export'?name:undefined,pages:pages.length,codePages:pages.filter(t=>code&&t.includes(code)).length,labels});
 }
}
async function geometry(p,loc,tag,lang,save){
 for(const w of [320,390,820,1280]){
  await p.setViewportSize({width:w,height:2200});
  for(const theme of ['light','dark']){
   await p.emulateMedia({colorScheme:theme});
   await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
   for(const size of [100,150]){
    const row=await loc.evaluate((n,{size,codes})=>{
     const all=[n,...n.querySelectorAll('*')].filter(e=>!e.closest('svg'));
     for(const e of all)if(e.restoreFont){e.restoreFont();delete e.restoreFont}
     if(size===150){
      const sizes=all.map(e=>parseFloat(getComputedStyle(e).fontSize));
      all.forEach((e,i)=>{const a=e.getAttribute('style');e.restoreFont=()=>a==null?e.removeAttribute('style'):e.setAttribute('style',a);e.style.setProperty('font-size',sizes[i]*1.5+'px','important')});
     }
     const visible=e=>e.clientWidth>0&&e.getClientRects().length;
     const over=Math.max(0,...all.filter(visible).map(e=>e.scrollWidth-e.clientWidth));
     const codeLines=[];
     const walk=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);
     for(let t=walk.nextNode();t;t=walk.nextNode()){
      for(const c of codes){
       const i=t.nodeValue.indexOf(c);if(i<0)continue;
       const r=document.createRange();r.setStart(t,i);r.setEnd(t,i+c.length);
       const rects=[...r.getClientRects()].filter(a=>a.width>0);
       if(rects.length)codeLines.push([c,rects.length]);
      }
     }
     const chip=n.querySelector('#worldChip');
     const color=getComputedStyle(n).color;
     return {over,codeLines,color,chip:chip?[chip.clientWidth,chip.scrollWidth,chip.clientHeight]:undefined,documentOver:document.documentElement.scrollWidth-innerWidth};
    },{size,codes});
    const key=[tag,lang,w,theme,size].join('-');
    assert.equal(row.color,theme==='dark'?'rgb(238, 243, 250)':'rgb(27, 35, 51)');
    if(!old){
     report(row.over<=1&&row.documentOver<=1,key+' overflow');
     assert.equal(row.codeLines.length,tag==='Altbestand'?0:tag==='Runde'?1:2);
     report(row.codeLines.every(c=>c[1]===1),key+' code lines');
    }
    data.geometry.push({tag,lang,w,theme,size,...row});
    if(save&&((w===320&&size===150&&theme==='dark'&&lang!=='en')||(w===390&&size===100&&theme==='light'&&lang!=='de')))await shot(loc,key);
   }
  }
 }
 await loc.evaluate(n=>{for(const e of [n,...n.querySelectorAll('*')])if(e.restoreFont){e.restoreFont();delete e.restoreFont}});
 await p.setViewportSize({width:820,height:1500});
 await p.emulateMedia({colorScheme:'light'});
}
async function checkBuild(bauart){
 const pair=[476,477].map(seed=>device(bauart,seed)),sheets=pair.map(x=>x.sheet);
 const historic=sheets.map(s=>({...s,id:legacy})),single=[historic[0]],split=[sheets[0],device(bauart,477,1).sheet];
 const collision=structuredClone(sheets);collision[0].id='s-dbd2bdbb'+'b'.repeat(24);collision[1].id='s-dbd2bdbb'+'c'.repeat(24);
 const scenarios={papier:[historic[0],{...historic[1],id:legacy+'a'}],gleich:sheets,plus1:split,doppelt:historic,einzeln:single,kurz:collision};
 data.inputs[bauart]=sheets.map(s=>({day:s.day,no:s.no,code:title(s),itemsHash:hash(JSON.stringify(s.items)),prompt:s.items[0].q.prompt}));
 if(!old)assert.deepEqual(sheets.map(title),codes);
 const server=await appServer({bauart,anpassen:inject});
 const session=async()=>{const f=await appOeffnen(browser,server.url,{viewport:{width:820,height:1500},hasTouch:true,zeit:base+5000});f.page.setDefaultTimeout(7500);return f};
 const {page:p,ctx,fehler}=await session();
 await p.evaluate(()=>localStorage.setItem('bq2_name',JSON.stringify('Mia')));
 const set=async(ss,parent=false)=>p.evaluate(({ss,parent})=>{
  localStorage.setItem('bq2_sheets',JSON.stringify(ss));
  if(parent)v.renderSheets();else v.renderMySheets();
 },{ss,parent});
 try{
  for(const [which,ss] of Object.entries(scenarios)){
   await set(ss);
   const child=p.locator('#mySheets [data-mysheet]');
   const labels=await child.allInnerTexts();
   const record={bauart,which,labels,rounds:[],parents:[]};
   data.flow.push(record);
   const show=bauart==='live'&&which==='gleich';
   if(show){
    await geometry(p,p.locator('#mySheets'),'Auswahl','kid',true);
    for(const [i,s] of ss.entries())await pdf(p,s,i);
   }
   for(let i=0;i<labels.length;i++){
    const expected=ss[ss.length-1-i],code=title(expected);
    await child.nth(i).click();
    await p.locator('#play:not([hidden])').waitFor();
    const [chip,prompt,match]=await p.evaluate(id=>[document.querySelector('#worldChip').innerText,v.state.round[0].prompt,v.state.sheet.id===id],expected.id);
    const correct=match&&chip.includes(code)&&labels[i].includes(code)&&prompt===expected.items[0].q.prompt;
    record.rounds.push({chip,prompt,correct});
    if(show&&i===0)await geometry(p,p.locator('#play .topbar'),'Runde','kid',true);
    if(!old)report(correct,bauart+' '+which+' selection '+i);
    await p.locator('#quitBtn').click();
    await p.locator('#home:not([hidden])').waitFor();
   }
   if(!old){
    assert.equal(labels.length,['doppelt','kurz','papier'].includes(which)?0:ss.length);
    assert.equal(new Set(labels).size,labels.length);
   }
  }
  await set(sheets);
  await elternOeffnen(p);
  for(const record of data.flow.filter(r=>r.bauart===bauart)){
   const {which}=record,ss=scenarios[which];
   await set(ss,true);
   const selector=p.locator('[data-opensheet]');
   record.shortcut=await selector.count();
   if(record.shortcut){
    await selector.click();await p.locator('#pPracticeSheets').waitFor();
    const opened=p.locator('#pPracticeSheets details[open][data-sheetid]');
    record.opened=await opened.count();
    record.openedCorrect=await opened.evaluateAll((els,expected)=>els.length===1&&els[0].dataset.sheetid===expected,ss.at(-1).id);
    if(!old)assert(record.openedCorrect);
   }else await elternAnsichtOeffnen(p,'practice');
   await p.locator('#pPracticeSheets details').evaluateAll(ds=>ds.forEach(d=>d.open=false));
   for(const lang of ['de','en']){
    await p.evaluate(lang=>v.setLang(lang),lang);
    const box=p.locator('#pPracticeSheets');
    await box.locator('details').evaluateAll(ds=>ds.forEach(d=>d.open=false));
    const list=await box.locator('.bq-sheet-row strong').allInnerTexts();
    const conflict=await box.locator('[data-sheet-conflict]').allInnerTexts();
    const actions=await box.locator('[data-discard]').count();
    record.parents.push({lang,list,conflict,actions});
    const blocked=which==='doppelt'||which==='kurz'||which==='papier';
    if(!old){
     assert.equal(list.length,blocked?0:ss.length);assert.equal(actions,list.length);
     assert.equal(conflict.length,blocked?1:0);
     if(blocked)assert.equal(record.shortcut,0);
     for(const [i,label] of list.entries())assert(label.includes(title(ss[ss.length-1-i])));
    }
    if(bauart==='live'&&['gleich','doppelt'].includes(which))await geometry(p,box,which==='gleich'?'Eltern':'Altbestand',lang,true);
   }
   await elternAnsichtOeffnen(p,null);
  }
  assert.deepEqual(fehler,[]);
 }finally{await ctx.close()}
 if(bauart==='test'){
  const logs=await Promise.all(pair.map(d=>d.log()));
  for(const order of ['AB','BA']){
   const {events,invalid,conflicts}=mergeLog(order==='AB'?logs:[...logs].reverse(),base+5000);
   assert.equal(invalid.length+conflicts.length,0);
   const {page:p,ctx,fehler}=await session();
   try{
    await p.evaluate(events=>localStorage.setItem('bq2_events',JSON.stringify(events)),events);
    await elternOeffnen(p);
    await p.locator('[data-psubj=maths]').click();
    const box=p.locator('#parent-quest-numbers .phelpq');
    for(const lang of ['de','en']){
     await p.evaluate(lang=>v.setLang(lang),lang);
     await detailsOeffnen(p,'#parent-quest-numbers .phelpq');
     const answers=await box.locator('[data-ueh-first] span').allInnerTexts();
     const status=await box.locator('[data-ueh-status]').innerText();
     const home=await box.locator('.phpart.home').allInnerTexts();
     const counts=await p.evaluate(()=>['attempts','sheets','due'].map(k=>v.store.get(k,[]).length));
     data.help.push({order,lang,events:events.length,counts,answers,status,home});
     if(old)assert.deepEqual(answers,['346']);
     if(!old){assert.deepEqual(answers,[]);assert.equal(home.length,1);assert.equal(counts[1],2)}
     if(order==='AB'){
      await p.setViewportSize({width:lang==='de'?390:820,height:2600});
      await p.emulateMedia({colorScheme:lang==='de'?'dark':'light'});
      await p.waitForFunction(t=>document.documentElement.dataset.theme===t,lang==='de'?'dark':'light');
      await shot(box,'Hilfe-'+lang);
     }
    }
    assert.deepEqual(fehler,[]);
   }finally{await ctx.close()}
  }
 }
 server.close();
}
try{
 for(const mode of ['live','test']){console.log(mode,now());await checkBuild(mode)}
 assert.equal(data.html,verify());
 assert.deepEqual(data.findings,[]);data.complete=true;
}catch(e){data.errors.push(e.message);console.error(e);process.exitCode=1}
finally{
 await browser.close();data.end=now();
 write(join(out,'sicht.json'),JSON.stringify(data,null,2)+'\n');
 console.log(data.complete,data.flow.length,data.geometry.length,data.pdf.length,data.help.length,data.findings);
 if(!data.complete)process.exit(1);
}
