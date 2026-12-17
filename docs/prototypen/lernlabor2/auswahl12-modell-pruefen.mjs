// Focused author checks for the selected rework; no replacement for the browser acceptance run.
import assert from 'node:assert/strict';
import {createAuswahl12Support} from './auswahl12.mjs';
import {NUMERIK_GELD_TYPES} from './arten-numerik-geld.mjs';
import {RAUM_MESSEN_TYPES} from './arten-raum-messen.mjs';
import {DATEN_LOGIK_TYPES} from './arten-daten-logik.mjs';
import {createNumerikGeldModule} from './familie-numerik-geld.mjs';
import {createRaumMessenModule} from './familie-raum-messen.mjs';
import {createDatenLogikModule} from './familie-daten-logik.mjs';
const A=createAuswahl12Support(),sets=[[NUMERIK_GELD_TYPES,createNumerikGeldModule],[RAUM_MESSEN_TYPES,createRaumMessenModule],[DATEN_LOGIK_TYPES,createDatenLogikModule]];
let blankCases=0,parallelCases=0;
for(const [types,factory] of sets){
 const M=A.wrapModel(factory(types));
 for(const meta of types.filter(t=>A.selected(t.id)))for(let v=0;v<2;v++){
  const t=M.generate(meta.id,v),p=M.parallel(t),given=[M.generate(meta.id,0).seed,M.generate(meta.id,1).seed];
  assert(given.every(s=>JSON.stringify(s)!==JSON.stringify(p.seed)),meta.id+' parallel consumes a source example');
  assert(Object.isFrozen(p.seed));assert.equal(p.typeId,t.typeId);parallelCases++;
  for(const r of t.routes){const result=M.evaluate(t,r,M.initial(t,r));assert.equal(result.status,'incomplete',t.id+' '+r);assert.match(result.message.de,/^Ergänze /);blankCases++;}
 }
}
const M=A.wrapModel(createNumerikGeldModule(NUMERIK_GELD_TYPES)),t=M.generate('G3-OPS-COMPENSATE',0);
let state=M.initial(t,'equations');
for(const a of [{type:'step-arg',value:'30'},{type:'step-result',value:'89'},{type:'step-append'}])state=M.reduce(t,'equations',state,a);
assert.equal(M.evaluate(t,'equations',state).message.de,'Schau dir 58 + 30 noch einmal an.');
assert(!M.evaluate(t,'equations',state).message.de.includes('88'));
state=M.initial(t,'jumps');
for(const a of [{type:'jump-draft',value:'30'},{type:'jump-landing',value:'89'},{type:'jump'}])state=M.reduce(t,'jumps',state,a);
assert.equal(state.landings[0][0],89,'The child value must not be auto-corrected.');
assert.equal(M.evaluate(t,'jumps',state).message.de,'Schau dir 58 + 30 noch einmal an.');
state=M.initial(t,'jumps');
state=M.reduce(t,'jumps',state,{type:'jump-draft',value:'abc'});assert(state.error);
state=M.reduce(t,'jumps',state,{type:'reset'});
for(const [jump,landing] of [['30','88'],['-1','87']])for(const a of [{type:'jump-draft',value:jump},{type:'jump-landing',value:landing},{type:'jump'}])state=M.reduce(t,'jumps',state,a);
state=M.reduce(t,'jumps',state,{type:'answer',value:'87'});assert.equal(M.evaluate(t,'jumps',state).status,'match');
state=M.reduce(t,'jumps',state,{type:'undo'});assert.deepEqual(state.landings,[[88]]);
// An exchanged representation of 607 remains valid; targeted feedback must not force canonical digits.
const number=M.generate('G3-NUM-READ',0);let n=M.initial(number,'material');
for(let i=0;i<6;i++)n=M.reduce(number,'material',n,{type:'piece',board:0,index:0,delta:1});
for(let i=0;i<7;i++)n=M.reduce(number,'material',n,{type:'piece',board:0,index:2,delta:1});
n=M.reduce(number,'material',n,{type:'exchange',board:0,index:0,direction:'split'});
n=M.reduce(number,'material',n,{type:'answer',value:'607'});assert.equal(M.evaluate(number,'material',n).status,'match');
const T=A.wrapModel(createRaumMessenModule(RAUM_MESSEN_TYPES)),clock=T.generate('G3-TIME-SET',0);let c=T.initial(clock,'clock-drag');
c=T.reduce(clock,'clock-drag',c,{type:'clock-drag',minutes:347});assert.equal(c.model.minutes,347);assert.equal(T.evaluate(clock,'clock-drag',c).status,'match');
c=T.reduce(clock,'clock-drag',c,{type:'undo'});assert.equal(c.model.minutes,0);
const D=A.wrapModel(createDatenLogikModule(DATEN_LOGIK_TYPES)),pop=D.generate('G3-DATA-POPULATION',0);let p=D.initial(pop,pop.routes[0]);
p={...p,revealed:true,fields:{...p.fields,aMean:'3',aModes:'4, 2',bMean:'3',bModes:'3',comparison:'The means match.'}};
assert(!D.evaluate(pop,pop.routes[0],p).message?.en?.includes('most common numbers in group A'),'Correct unordered modes must not be rejected by the feedback layer.');
console.log(JSON.stringify({status:'PASS',parallelCases,blankCases,focusedChecks:['first wrong equation','child landing retained','invalid jump','undo','valid exchanged place-value material','clock drag model and undo','unordered modes'],limits:'Author model checks only; no pointer/browser/iPad/child proof.'},null,2));
