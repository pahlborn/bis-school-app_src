// Labelled synthetic fixture: select only real generated questions in the current
// round. This hook never supplies a prompt, an answer, or a replacement renderer.
import {readFile} from 'node:fs/promises';
import {styledFixture} from './paket-s-teil3-schritt1-hilfen.mjs';
export function previewInstrument(raw){
 return raw.replace(/\}\)\(\);\s*<\/script>/,()=>`// Reproducible synthetic question selection; all original builders remain in use.
 const fixtureStartRound=startRound,fixtureOriginalRandom=Math.random;
 startRound=(...args)=>{const originalRandom=Math.random;let fixtureSeed=417;Math.random=()=>{fixtureSeed=(Math.imul(fixtureSeed,1664525)+1013904223)>>>0;return fixtureSeed/4294967296;};try{return fixtureStartRound(...args);}finally{Math.random=originalRandom;}};
 window.__parentPreviewFixture={
  markChild(){this.nodes=[...play.childNodes];this.html=play.innerHTML;this.style=play.getAttribute('style');},
  childRestored(){return this.nodes.length===play.childNodes.length&&this.nodes.every((n,i)=>n===play.childNodes[i])&&this.html===play.innerHTML&&this.style===play.getAttribute('style');},
  select(kind,visual=false){const i=state.round.findIndex(q=>q.kind===kind&&(!visual||q.visual));if(i<0)return null;state.idx=i;renderQuestion();return this.current();},
  kinds(){return state.round.map(q=>q.kind);},
  randomRestored(){return Math.random===fixtureOriginalRandom;},
  current(){const q=state.round[state.idx];return{kind:q.kind,answer:q.answer,items:q.items||null,correct:q.correct||null,prompt:q.prompt,visual:q.visual||'',options:q.options||null,htmlOptions:!!q.htmlOptions,label:q.label,index:state.idx,count:state.round.length};},
  learning(){return JSON.stringify(Object.fromEntries(['attempts','log','sheets','gaps','stars','badges','tried','bridgeNext','best_numbers','best_round'].map(k=>[k,store.get(k,null)])));},
  ephemeral(){return JSON.stringify({typed:state.typed,attempts:state.attempts,results:state.results});}
 };})();</script>`);
}
export async function parentPreviewFixture(t,contextOptions={}){
 const source=previewInstrument(await readFile(new URL('../index.html',import.meta.url),'utf8'));
 return styledFixture(t,{source,contextOptions});
}
