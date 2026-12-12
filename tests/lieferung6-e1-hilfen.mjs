// Actual assembled app and existing local synthetic account/transport fixture.
import {readFile} from 'node:fs/promises';
import {styledFixture} from './paket-s-teil3-schritt1-hilfen.mjs';
import {githubSpeicher} from '../src/module/github.mjs';
export const root=new URL('../',import.meta.url).pathname;
export const oldHistory=area=>Array.from({length:12},(_,i)=>({bereich:area,grund:['unknown','format','unterschrift'][i%3],am:i%2?'2026-11-23T10:00:00.000Z':'2026-11-25T10:00:00.000Z'}));
export function observedReport(records,{complete=true,area=records[0]?.bereich}={}){return{bereiche:area?{[area]:{ok:true,fehler:null,vollstaendig:complete,verworfen:records}}:{},verworfen:records};}
export async function e1Fixture(t,{history=false,contextOptions={}}={}){
 const raw=await readFile(root+'index.html','utf8');const source=raw.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__e1={observe(report){return observeSyncRejections(localStorage,report,Date.now());},resolved:record=>syncRejectionResolved(localStorage,record),current:scopedSyncRejections,areas:()=>[...syncDiagnosticAreas()],refresh:kontoZeileAuffrischen};})();</script>`);
 const f=await styledFixture(t,{source,contextOptions});if(history)await seedHistory(f.page);return f;
}
export async function seedHistory(page){await page.evaluate(records=>{const area='person:'+window.__step2.kontoIch().kennung;localStorage.setItem('bq_abgleichVerworfen',JSON.stringify(records.map(r=>({...r,bereich:area}))));window.__step2.renderSheets();},oldHistory('fixture-area'));}
export async function observeOnPage(page,records,options){await page.evaluate(report=>{window.__e1.observe(report);window.__step2.renderSheets();},observedReport(records,options));}
// Keep exactly one sync operation alive until completion, error or timeout.
// The handle roots it in Chromium. The page reference lets the GC test observe it.
export async function actualSync(page,{timeout=30000}={}){
 const operation=await page.evaluateHandle(()=>{
  const op={done:false,promise:window.__step2.kontoAbgleich()};
  window.__e1SyncOperation=op;
  op.promise.then(()=>{op.done=true;},()=>{op.done=true;});
  return op;
 });
 try{
  await page.waitForFunction(op=>op.done,operation,{timeout});
  return await operation.evaluate(op=>op.promise);
 }finally{
  try{await operation.evaluate(op=>{if(window.__e1SyncOperation===op)delete window.__e1SyncOperation;});}
  finally{await operation.dispose();}
 }
}
export {actualSync as retainedActualSync};
export async function actualRejection(f,{device='d_SyntheticE1',format=false,area}={}){
 await actualSync(f.page);
 area=area||await f.page.evaluate(()=>'person:'+window.__step2.kontoIch().kennung);
 const access=githubSpeicher({repo:'example/synthetic-p3-fix',token:'synthetic-local-p3-fix-access',basis:f.storage.basis}).geraet(device);
 await access.put(area,device,{nr:1,inhalt:format?{v:0}:{v:1,kv:1,eintraege:[{id:'e_bad',iv:'AAAA',ct:'AAAA'}]}});
 const report=await actualSync(f.page);return{area,report};
}
