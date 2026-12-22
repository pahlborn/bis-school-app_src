import {createAuswahl12Support} from './auswahl12.mjs';
import {createR2BAdapters} from './r2-teil-b.mjs';
// Pure type -> family dispatch; no second product task controller.
export function createFamilyDispatcher(DATA,specs,makeHelpers,materials){
 const A=createAuswahl12Support(),B=createR2BAdapters();
 const meta=new Map(DATA.types.map(t=>[t.id,t]));
 const families=new Map(specs.map(spec=>[spec.id,{...spec,model:B.wrapModel(A.wrapModel(spec.createModel(DATA.types.filter(t=>t.family===spec.id))))}]));
 const family=id=>{const f=families.get(meta.get(id)?.family);if(!f)throw new Error('Module not integrated: '+id);return f;};
 const model={};
 // Papier ist kein eigener Weg, sondern zu jedem Weg möglich (Leitfaden „Wege“, Abschnitt 2). BQ-Bestand bleibt unverändert.
 // Ausnahme: Wo der Papierweg eine echte Tätigkeit mit eigenen Feldern ist (echt messen mit Messwert und Einheit, Netz falten), bleibt er ein Weg.
 const realActivity=t=>['estimate','capacity','balance','timer'].includes(t.kind)||t.typeId==='G3-GEO-NET';
 const paperIntoWays=t=>{if(!t||meta.get(t.typeId)?.family==='bq-stock'||realActivity(t)||!Array.isArray(t.routes)||!t.routes.includes('paper'))return t;const routes=t.routes.filter(r=>r!=='paper');if(!routes.length)return t;return {...t,routes,paperInWays:true,defaultRoute:t.defaultRoute==='paper'?routes[0]:t.defaultRoute};};
 model.generate=(id,variant=0)=>paperIntoWays(family(id).model.generate(id,variant));
 for(const method of ['initial','reduce','evaluate','solution'])model[method]=(task,...args)=>family(task.typeId).model[method](task,...args);
 model.parallel=(task,...args)=>{const f=family(task.typeId).model;if(f.parallel)return f.parallel(task,...args);return f.generate(task.typeId,task.variant===0?1:0);};
 model.isDiscussion=task=>{const mode=meta.get(task.typeId)?.solutionMode||task.solutionMode;if(mode)return mode==='discussion';const worked=family(task.typeId).model.solution(task);return worked?.open===true||worked?.kind==='discussion';};
 const merge=(base,local)=>({...base,...local,routes:{...base.routes,...local?.routes},types:{...base.types,...local?.types},feedback:{...base.feedback,...local?.feedback}});
 const cache=new Map();
 function view(typeId,language){
  const f=family(typeId),key=f.id+':'+language;
  if(!cache.has(key)){
   const C=B.copy(A.texts(merge(DATA.texts[language],f.texts?.[language]||{}),language),language),H=makeHelpers(materials,language);
   cache.set(key,{renderer:B.wrapRenderer(A.wrapRenderer(f.createRenderer(f.model,H,C),f.model,H,C),f.model,H,C),C,H});
  }
  return cache.get(key);
 }
 function makeRenderer(language){
  const call=(method,task,...args)=>view(task.typeId,language).renderer[method]?.(task,...args);
  return {
   given:(task,...args)=>call('given',task,...args)||'',route:(task,...args)=>call('route',task,...args)||'',worked:(task,...args)=>call('worked',task,...args)||'',
   hint:(task,index,route,state)=>call('hint',task,index,route,state)||'',hintCount:task=>call('hintCount',task)||0,
   paper:(task,...args)=>call('paper',task,...args)||task.paper?.[language]||task.paper||'',
   prompt:(task,...args)=>call('prompt',task,...args)||task.prompt?.[language]||task.prompt||view(task.typeId,language).C.types?.[task.typeId]?.prompt||meta.get(task.typeId)?.syntheticSeed?.prompt?.[language]||'',
   text:(id)=>view(id,language).C,helpers:(id)=>view(id,language).H,
   routeLabel:(task,route)=>{const tc=view(task.typeId,language).C;return tc.routes?.[route]||tc.types?.[task.typeId]?.routes?.[route]||route;}
  };
 }
 model.netProof=(task,choice)=>family(task.typeId).model.netProof(task,choice);
 model.codeTrace=(task,programs,mode)=>family(task.typeId).model.codeTrace(programs,mode);
 const available=id=>!!families.get(meta.get(id)?.family);
 return {model,makeRenderer,available,meta: id=>meta.get(id)};
}
