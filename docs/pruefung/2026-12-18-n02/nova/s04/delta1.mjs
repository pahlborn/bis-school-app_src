import assert from 'node:assert/strict';
import {resolve,join} from 'node:path';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync as run} from 'node:child_process';
const base=resolve(process.argv[2]),final=resolve(process.argv[3]),out=resolve(process.argv[4]);
const hash=v=>createHash('sha256').update(v).digest('hex');
const now=()=>new Date().toISOString();
const inputTime=Date.parse('2026-12-18T12:00Z'),at=inputTime+5000,day='2026-12-18';
const id='2026-12-18-mxsxrpc0';
const sha={mittel:'7f35de65d8d64ca7f614283eef71fc69f88b3221',ende:'ae4821068a2dbf5d3fbf6886173398e76c2f954c'};
const paths=['index.html','src/module/ableitung.mjs','src/module/lesen.mjs','src/module/ereignisse.mjs','tests/fixtures/ueh-r02.json','styleguide/bausteine.css'];
function check(source,rev){
 const result={};
 for(const path of paths){
  const original=run('git',['--no-optional-locks','-C',final,'show',sha[rev]+':'+path],{maxBuffer:8000000});
  assert.equal(hash(read(join(source,path))),hash(original));
  result[path]=hash(original);
 }
 return result;
}
const stats={start:now(),script:hash(read(process.argv[1])),sha,files:{mittel:check(base,'mittel'),ende:check(final,'ende')},inputs:{},checks:[],images:{},errors:[]};
for(const path of paths.slice(3))assert.equal(stats.files.mittel[path],stats.files.ende[path]);
const {newEvent,checkEvent}=await import(join(final,'src/module/ereignisse.mjs'));
const bank=JSON.parse(read(join(final,'tests/fixtures/ueh-r02.json')));
const event=(type,payload,i,device='d_01')=>newEvent({type,payload,author:type==='sheet_discarded'?'p_eltern':'p_kind',device,at:new Date(inputTime+i).toISOString()},{rand:n=>new Uint8Array(n).fill(i+1)});
const create=(key,ms,sheet=id)=>event('sheet_created',{sheet,day,no:ms+1,writing:'en',items:[{q:bank.find(x=>x.id===key).q,res:null}]},ms,ms===0?'d_01':'d_02');
const remove=ms=>event('sheet_discarded',{sheet:id},ms);
const first=create('08.1',0),second=create('04.1',10);
const early=[first,remove(1)],shifts=Array.from({length:8},(_,i)=>create('08.1',i+1,'other'+i));
const {sheet,...raw}=first.payload;
const initial=[{id:sheet,...raw}];
stats.initial=hash(JSON.stringify(initial));
const identical=event('sheet_created',first.payload,10,'d_02');
const samples={verworfen:[remove(1),identical],verdraengt:[...shifts,identical],eindeutig:[]};
const late={vor:[],nach:[remove(11)],ergebnis:[event('sheet_result',{sheet:id,index:0,res:'no',day,qid:'opaque'},11)]};
const cases=[];
for(const [name,head] of Object.entries(samples))for(const [phase,tail] of Object.entries(late)){
 const input=[...head,...tail],key=name+'-'+phase;
 input.forEach(e=>assert.deepEqual(checkEvent(e),[]));
 stats.inputs[key]={count:input.length,digest:hash(JSON.stringify(input))};cases.push({key,name,phase,input});
}
const {browserStarten}=await import(join(final,'tests/app-hilfen.mjs'));
const browser=await browserStarten();stats.chromium=browser.version();
async function probe(source,rev){

 const {appServer,appOeffnen,elternAnsichtOeffnen,elternOeffnen}=await import(join(source,'tests/app-hilfen.mjs'));
 const {derive}=await import(join(source,'src/module/ableitung.mjs'));
 // Zusatzkontrolle. Der bereits enthaltene Anteil darf beim erneuten Lesen nicht als zweites Blatt gelten.
 const snapshot=derive([first],{now:at});
 const recheck=Object.entries(late).map(([name,tail])=>{
  const rows=derive([first,...tail],{now:at,base:{upTo:first.at,state:structuredClone(snapshot)}}).sheets;
  assert.deepEqual(rows.map(sh=>sh.items[0].res),name==='vor'?[null]:name==='nach'?[]:['no']);
  return [name,rows.map(sh=>sh.items[0].res)];
 });
 stats['wiederlesen_'+rev]=recheck;
 const server=await appServer({bauart:'test',anpassen:s=>s.replace('function renderMySheets(){','window.nv={renderMySheets,renderSheets,store,setLang,log:()=>evKindZielLog(evPre()).liste()};function renderMySheets(){')});
 try{
  const {ctx,page:p,fehler}=await appOeffnen(browser,server.url,{viewport:{width:390,height:1700},hasTouch:true,zeit:at});
  p.setDefaultTimeout(7500);
  await p.evaluate(()=>localStorage.setItem('bq2_name','"Mia"'));
  const load=async(input,parent)=>{
   const actual=await p.evaluate(({input,parent,initial})=>{
    Storage.prototype.setItem.call(localStorage,'bq2_sheets',JSON.stringify(initial));\n    localStorage.setItem('bq2_events',JSON.stringify(input));
    if(parent)nv.renderSheets();else nv.renderMySheets();
    return {log:nv.log().filter(e=>e.type.startsWith('sheet_')),ids:nv.store.get('sheets',[]).map(s=>s.id)};
   },{input,parent,initial});
   assert.equal(hash(JSON.stringify(actual.log)),hash(JSON.stringify(input)));
   const expected=derive(input,{now:at,base:{upTo:'1970-01-01T00:00:00.000Z',state:{sheets:structuredClone(initial)}}});
   const stored=await p.evaluate(()=>JSON.parse(Storage.prototype.getItem.call(localStorage,'bq2_sheets')));
   assert.deepEqual(stored,initial);
   assert.deepEqual(actual.ids,expected.sheets.map(s=>s.id));
   return expected;
  };
  const rows=[];
  const flags=async(selector,k)=>p.locator(selector).evaluateAll((els,{id,k})=>({target:els.filter(e=>e.dataset[k]===id).length,others:els.filter(e=>e.dataset[k]!==id).length}),{id,k});
  const capture=async (locator,key)=>{
   const name=rev+'-'+key+'.png';
   const raw=await locator.screenshot({path:join(out,name),animations:'disabled'});
   stats.images[name]=hash(raw);
  };
  for(const item of cases){
   const {key,input}=item,expected=await load(input,false);
   const child=await flags('[data-mysheet]','mysheet');
   const target=expected.sheets.filter(sh=>sh.id===id);
   const row={rev,key,source:stats.inputs[key].digest,retained:target.map(sh=>[sh.no,sh.items[0].res]),child,parent:{}};
   stats.checks.push(row);rows.push(row);
  }
  await elternOeffnen(p);
  for(const [i,{input}] of cases.entries()){
   await load(input,true);
   rows[i].shortcut=await flags('[data-opensheet]','opensheet');
  }
  await elternAnsichtOeffnen(p,'practice');
  for(const [i,{key,name,phase,input}] of cases.entries()){
   const row=rows[i];
   await load(input,true);
   for(const lang of ['de','en']){
    await p.evaluate(lang=>nv.setLang(lang),lang);
    const box=p.locator('#pPracticeSheets'),warn=box.locator('[data-sheet-conflict]');
    const labels=await warn.allInnerTexts();
    const actual=await flags('#pPracticeSheets [data-sheetid]','sheetid');
    const discard=await flags('#pPracticeSheets [data-discard]','discard');
    const status={actual,discard,labels};
    row.parent[lang]=status;
    const mixed=name==='verdraengt';
    if(rev==='ende'&&name!=='eindeutig'){
     assert.equal(labels.length,1,key);
     assert.deepEqual(row.retained,[[1,null]],key);
     for(const current of [row.child,actual,discard])assert.deepEqual(current,{target:0,others:mixed?7:0},key);
     assert.deepEqual(row.shortcut,{target:0,others:mixed?1:0},key);
     assert.deepEqual(labels,JSON.parse(read('../abgabe/ende/sicht.json')).flow.find(r=>r.bauart==='test'&&r.which==='doppelt').parents.find(r=>r.lang===lang).conflict);
    }
    if(name==='eindeutig'){
     assert.deepEqual(labels,[]);
     assert.equal(actual.target,phase==='nach'?0:1);
     assert.equal(row.child.target,phase==='vor'?1:0);
     assert.equal(discard.target,phase==='vor'?1:0);
    }
    if(phase==='vor'&&((name==='verworfen'&&lang==='de')||(name==='verdraengt'&&lang==='en'))){
     const dark=lang==='de';
     await p.setViewportSize({width:dark?320:390,height:3200});
     const theme=dark?'dark':'light';
     await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
     status.over=await box.evaluate(b=>Math.max(0,b.scrollWidth-b.clientWidth,document.documentElement.scrollWidth-innerWidth));
     assert.equal(status.over,0);
     await capture(box,name+'-'+lang);
    }
   }
  }
  await ctx.close();assert.deepEqual(fehler,[]);
  assert.deepEqual(check(source,rev),stats.files[rev]);
 }finally{server.close()}
}
try{
 await Promise.all([probe(base,'mittel'),probe(final,'ende')]);
 stats.complete=true;
}catch(e){stats.errors.push(e.message);console.error(e);process.exitCode=1}
finally{await browser.close();stats.end=now();write(join(out,'t04.json'),JSON.stringify(stats,null,2)+'\n');console.log(stats.complete,stats.checks.length,stats.end)}
