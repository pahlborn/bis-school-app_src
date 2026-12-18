// T05 Argus R01. Nur die importierte Testuhr wird kontrolliert. Kein Eingriff in App und Testdatei.
// Node 22.24.0, siehe T05.md. In der Testdatei eröffnet jeder Test genau eine Sandbox.
import {registerHooks} from 'node:module';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const url=x=>pathToFileURL(resolve(x)).href;
const {appSandbox:original,stellbareUhr,text}=await import(url('tests/app-sandbox.mjs'));
const mode=process.env.T05;
assert.ok(['einmal','getrennt','gleich','laufend'].includes(mode));
let n=0;
function appSandbox(o){
  const scenario=++n, base=Date.parse('2026-12-18T12:00Z'), uhr=stellbareUhr(base);
  let ms=0;
  uhr.jetzt=()=>base+ms;
  const app=original(mode==='laufend'?o:{...o,uhr});
  if(scenario<11)return app;
  const originalGet=app.holen, ids=[],nos=[];
  const build=originalGet('buildSheet');
  app.holen=k=>k!=='buildSheet'?originalGet(k):(...args)=>{
    const i=ids.length;
    ms=scenario===13&&mode==='gleich'?0:i-Number(scenario===13&&mode==='einmal'&&i>=3);
    const sheet=build(...args);
    ids.push(sheet.id);nos.push(sheet.no);
    if((scenario===13||mode==='laufend')&&i===6){
      const pro=app.bauart==='test', saved=originalGet('store').get('sheets',[]);
      const es=pro?originalGet('evKindZielLog(evPre()).liste()').filter(e=>e.type==='sheet_created'&&e.payload.sheet!=='argus'):[];
      console.log('T05',JSON.stringify({mode,bauart:app.bauart,scenario,ids,nos,
        uniqueIDs:new Set(ids).size,count:saved.length,original:saved.some(s=>s.id==='argus'),
        ...(pro?{events:es.length,distinctEventIds:new Set(es.map(e=>e.id)).size,at:es.map(e=>e.at)}:{})}));
    }
    return sheet;
  };
  return app;
}
export {appSandbox,text};
registerHooks({resolve(specifier,context,next){
  if(context.parentURL===url('tests/module/ueh-r01.test.mjs')&&specifier==='../app-sandbox.mjs')
    return {shortCircuit:true,url:import.meta.url};
  return next(specifier,context);
}});
