// R2 Part A author checks: decisive values, legal money, scoped copy, and retained model behavior.
import assert from 'node:assert/strict';
import {createAuswahl12Support} from './auswahl12.mjs';
import {NUMERIK_GELD_TYPES as NT} from './arten-numerik-geld.mjs';
import {RAUM_MESSEN_TYPES as RT} from './arten-raum-messen.mjs';
import {DATEN_LOGIK_TYPES as DT} from './arten-daten-logik.mjs';
import {createNumerikGeldModule as NM} from './familie-numerik-geld.mjs';
import {createRaumMessenModule as RM} from './familie-raum-messen.mjs';
import {createDatenLogikModule as DM} from './familie-daten-logik.mjs';
import {createNumerikGeldRenderer as NR} from './renderer-numerik-geld.mjs';
import {createDatenLogikRenderer as DR} from './renderer-daten-logik.mjs';
import {NUMERIK_GELD_TEXTS as NC} from './texte-numerik-geld.mjs';
import {DATEN_LOGIK_TEXTS as DC} from './texte-daten-logik.mjs';
import {COPY} from './texte.mjs';
import {createHtmlHelpers} from './html-helfer.mjs';
import {placeValueMaterials} from '../lernlabor-stellenwertmaterial.mjs';
const A=createAuswahl12Support(),sets=[[NT,NM],[RT,RM],[DT,DM]],region=n=>(n%2===0?2:0)+(n%3===0?1:0),sum=a=>a.reduce((x,y)=>x+y,0);
let instances=0,blankWays=0,moneyRows=0;const changedValues=[];
for(const [types,factory] of sets){
 const M=A.wrapModel(factory(types));
 for(const meta of types.filter(t=>A.selected(t.id)))for(let v=0;v<2;v++){
  const t=M.generate(meta.id,v),p=M.parallel(t),given=[M.generate(meta.id,0).seed,M.generate(meta.id,1).seed],s=t.seed,o=p.seed;
  assert(given.every(x=>JSON.stringify(x)!==JSON.stringify(o)),t.id+' repeated a source task');
  for(const r of t.routes){assert.match(M.evaluate(t,r,M.initial(t,r)).message.de,/^Ergänze /);blankWays++;}
  if(['G3-TIME-READ','G3-TIME-SET','G3-TIME-TRANSLATE'].includes(t.typeId)){
   assert.notEqual(s.time%60,o.time%60);assert.notEqual(Math.floor(s.time/60),Math.floor(o.time/60));
   if(t.typeId==='G3-TIME-TRANSLATE'){assert.equal(s.time%60>30,o.time%60>30);assert.equal(s.time>=720,o.time>=720);}
  }
  if(t.typeId==='G3-MEASURE-SCALE'){assert.notEqual(s.maximum/s.divisions,o.maximum/o.divisions);assert.notEqual(s.pointer/s.divisions,o.pointer/o.divisions);assert.notEqual(s.maximum/s.divisions*s.pointer,o.maximum/o.divisions*o.pointer);}
  if(t.typeId==='G3-DATA-VENN'){
   assert(o.numbers.every(n=>given.every(g=>!g.numbers.includes(n))));assert.equal(new Set(o.numbers).size,o.numbers.length);
   assert(o.numbers.every((n,i)=>region(n)!==region(s.numbers[i])));
   assert.notEqual(s.numbers.filter(n=>region(n)===3).length,o.numbers.filter(n=>region(n)===3).length);
  }
  if(t.typeId==='G3-DATA-GRAPH-READ'){
   assert.notEqual(s.key,o.key);assert.equal(o.key%2,0);assert.equal(o.pictures%1,.5);
   for(const l of ['de','en'])for(const r of t.routes)assert(A.hints(t,l,r).every(h=>!h.includes(String(s.key))));
  }
  if(t.typeId==='G3-MONEY-CHANGE')for(const task of [t,p]){
   const rows=M.solution(task).visual.combos;assert.equal(rows.length,2);
   assert.notDeepEqual([...rows[0]].sort((a,b)=>a-b),[...rows[1]].sort((a,b)=>a-b));
   for(const row of rows){assert(row.every(n=>task.seed.denoms.includes(n)));assert.equal(sum(row),task.seed.paid-task.seed.price);moneyRows++;}
  }
  if(['G3-TIME-READ','G3-TIME-SET','G3-TIME-TRANSLATE','G3-MEASURE-SCALE','G3-DATA-VENN','G3-DATA-GRAPH-READ'].includes(t.typeId))changedValues.push({type:t.typeId,variant:v,own:s,other:o});
  instances++;
 }
}
const N=A.wrapModel(NM(NT)),D=A.wrapModel(DM(DT)),T=A.wrapModel(RM(RT));
for(const l of ['de','en']){
 const view=(M,F,copy)=>{const C={...COPY[l],...copy[l],routes:{...COPY[l].routes,...copy[l].routes},feedback:{...COPY[l].feedback,...copy[l].feedback}};const H=createHtmlHelpers(placeValueMaterials(),l);return A.wrapRenderer(F(M,H,C),M,H,C);};
 const d=view(D,DR,DC),n=view(N,NR,NC);
 for(let v=0;v<2;v++){
  const graph=D.generate('G3-DATA-GRAPH-READ',v);
  assert(!/Balken|bar graph/.test(d.worked(graph,'pictograph')));assert(/Balken|bar graph/.test(d.worked(graph,'bar-graph')));
  const venn=D.generate('G3-DATA-VENN',v),html=d.worked(venn,'venn');assert(!/zweite Eigenschaft|second property/.test(html));assert(l==='de'?html.includes('durch 3 teilbar'):html.includes('divisible by 3'));
  const comp=N.generate('G3-OPS-COMPENSATE',v),jump=n.route(comp,'jumps',N.initial(comp,'jumps')),equations=n.route(comp,'equations',N.initial(comp,'equations'));
  for(const label of l==='de'?['Meine Antwort prüfen','Diesen Weg neu beginnen']:['Check my answer','Restart this way']){assert(jump.includes(label));assert(equations.includes(label));}
  const number=N.generate('G3-NUM-READ',v);assert.equal(A.hints(number,l,number.routes[0])[1],l==='de'?'Hörst du Zehner im Zahlwort?':'Do you hear any tens in the number word?');
 }
}
const clock=T.generate('G3-TIME-SET',0);let state=T.initial(clock,'clock-drag');state=T.reduce(clock,'clock-drag',state,{type:'clock-drag',minutes:347});const result=T.evaluate(clock,'clock-drag',state);assert.equal(result.message.de,'Deine Uhr zeigt die gesuchte Zeit.');assert.equal(result.message.en,'Your clock shows the requested time.');
console.log(JSON.stringify({status:'PASS',instances,blankWays,moneyRows,changedValues,limits:'Author model/renderer-string checks only. No pointer, touch, iPad, child or complete acceptance run.'},null,2));
