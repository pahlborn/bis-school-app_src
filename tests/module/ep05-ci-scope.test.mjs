import {withCheckedSheetLookup} from '../n02-inversen.mjs';
import {test} from 'node:test';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';import fs from 'node:fs';import {execFileSync} from 'node:child_process';
import {appSandbox} from '../app-sandbox.mjs';import {committedApp} from './ep01-rest-fixtures.mjs';import {MODUL_JSON} from '../../werkzeug/module.mjs';
const BASE='ef8d2b0b02c22f6b431f773f3cd68161d9d44c81';
test('CI repairs preserve tree/star/knowledge modules and exact focus/generator behavior outside the approved causes',()=>{
 for(const name of ['wissensbaum','sterne','titel','wissen']){
  let expected=execFileSync('git',['show',`${BASE}:src/module/${name}.mjs`],{encoding:'utf8'});
  if(name==='sterne')for(const [before,after]of[
   ["today:'⭐ for discoveries, gaps, due reviews and challenges; normal tasks in secure quests earn no stars.'","today:'⭐ for discoveries, learning goals, due reviews and challenges; normal tasks in secure quests earn no stars.'"],
   ["today:'⭐ für Neuland, Lücken, fällige Wiederholungen und Herausforderungen; normale Aufgaben sicherer Quests bringen keine Sterne.'","today:'⭐ für Neuland, Learning goals, fällige Wiederholungen und Herausforderungen; normale Aufgaben sicherer Quests bringen keine Sterne.'"]
  ]){assert.ok(expected.includes(before),'exact authorized STAR_TEXT baseline literal');expected=expected.replace(before,after);}
  // Paket 2, Nr. 5: exact approved rule text; all remaining module bytes stay protected.
  if(name==='wissensbaum')for(const [before,after]of[
   ["rule:'Grows through knowledge. Everything you have grown stays.'","rule:'Every quest makes you grow. Everything you have grown stays.'"],
   ["rule:'Wächst durch Wissen. Alles Gewachsene bleibt.'","rule:'Jede Quest lässt dich wachsen. Alles Gewachsene bleibt.'"]
  ]){assert.equal(expected.split(before).length,2,'one exact authorized tree-rule baseline literal');expected=expected.replace(before,after);}
  if(name==='wissensbaum'){
   // Paket 3 B4: only these six literal date additions are authorized.
   // The entire observer, write guard, growth and graphics remain byte-compared.
   const dateDeltas=[
    ["date-map validation helper","const treeFacts =","const treeDates = v => Object.fromEntries(Object.entries(v||{}).filter(([k,d])=>/^[a-z][a-z0-9_]*$/.test(k)&&typeof d==='string'&&/^\\d{4}-\\d{2}-\\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d));\nconst treeFacts ="],
    ["retain the optional first dates","opened:Array.isArray(v.opened)?[...new Set(v.opened.filter(n=>Number.isInteger(n)&&n>0))]:[]};}","opened:Array.isArray(v.opened)?[...new Set(v.opened.filter(n=>Number.isInteger(n)&&n>0))]:[],...(Object.keys(treeDates(v.secureSince)).length?{secureSince:treeDates(v.secureSince)}:{}),...(Object.keys(treeDates(v.extendingSince)).length?{extendingSince:treeDates(v.extendingSince)}:{})};}"],
    ["merge first dates without replacing earlier ones","out.baseline[k]=[...new Set(x.baseline[k].concat(y.baseline[k]))];return out;}","out.baseline[k]=[...new Set(x.baseline[k].concat(y.baseline[k]))];for(const field of ['secureSince','extendingSince']){const dates={...treeDates(x[field])};for(const [k,d]of Object.entries(treeDates(y[field])))if(!dates[k]||d<dates[k])dates[k]=d;if(Object.keys(dates).length)out[field]=dates;}return out;}"],
    ["project dated new facts; leave baseline facts undated","if(type!=='tree_record')return{};const next=mergeTreeLedger(v,{version:1,...p,legacyStage:p.legacy","if(type!=='tree_record')return{};const dated={};if(p.day&&!p.baseline)for(const [field,map]of [['secure','secureSince'],['extending','extendingSince']]){const dates={};for(const k of p[field]||[])if(!v[field].includes(k)||v[map]?.[k])dates[k]=p.day;if(Object.keys(dates).length)dated[map]=dates;}const next=mergeTreeLedger(v,{version:1,...p,...dated,legacyStage:p.legacy"],
    ["inject the existing calendar day provider","evidenceMax,legacyStage}){","evidenceMax,legacyStage,day=()=>new Date().toISOString().slice(0,10)}){"],
    ["attach that day to the existing tree record","function publish(p){if(!canWrite())return read();const patch","function publish(p){if(!canWrite())return read();if(!p.baseline)p={...p,day:day()};const patch"],
   ];
   for(const [reason,before,after]of dateDeltas){assert.equal(expected.split(before).length,2,'one exact authorized date delta: '+reason);expected=expected.replace(before,after);}
  }
  const actual=fs.readFileSync(`src/module/${name}.mjs`,'utf8');
  const protect=text=>assert.equal(text,expected,name+' exact module outside approved literals and first-date additions');
  protect(actual);
  if(name==='wissensbaum')for(const [before,after]of[
   ['function publish(p){if(!canWrite())return read();','function publish(p){if(false)return read();'],
   ['if(!v.version)return publish(','if(v.version)return publish('],
   ['const merged=mergeTreeLedger(v,f),tokens=','const merged=mergeTreeLedger(v,{}),tokens=']
  ]){assert.equal(actual.split(before).length,2,'one mutation target inside the real observer');assert.throws(()=>protect(actual.replace(before,after)),assert.AssertionError,'counterprobe rejects a foreign write/growth/observer change');}

 }
 const html=committedApp(BASE).replace(/\/\*BQ_JSON:(DAILY_WORD_DATA|DAILY_EXPLAIN_DATA)\*\/null/g,(_,name)=>JSON.stringify(JSON.parse(execFileSync('git',['show',`${BASE}:${MODUL_JSON[name]}`],{encoding:'utf8'}))).replace(/</g,'\\u003c'));
 const old=appSandbox({seed:71,anpassen:()=>html}),current=appSandbox({seed:71});
 // A's approved data-driven fallback, availability and cache key are protected exactly; all other functions below remain baseline byte comparisons.
 const focusHashes={focusTopics:'d6991eacf1ac5f2f21fea4d88853e0606eb839136776df0ee91970af4dcd9ec0',focusAuto:'e5f680716e28a78b422dad92ce533d4bc6c30365dc68a5f3f03708191566383f',cleanFocus:'ad48bb76d958ccc8cb51dabb0136c2801c54cad91b6e05749213b90bce9cab97',classTopics:'e983807100f7311f4a6f6434a092f0720769a6f908de92ad24ff72e048f037a2'};
 for(const [name,hash]of Object.entries(focusHashes)){const actual=String(current.holen(name)),protect=text=>assert.equal(createHash('sha256').update(text).digest('hex'),hash,name+' exact approved Step-2 source');protect(actual);assert.throws(()=>protect(actual+'/* mutation */'),assert.AssertionError,'even an appended source change is rejected');const target=name==='focusTopics'?"raw('locked'),":name==='focusAuto'?'!t.manual?.withdrawn':name==='classTopics'?'if(!d) return [];':'!isLocked(k)';assert.ok(actual.includes(target));assert.throws(()=>protect(actual.replace(target,'')),assert.AssertionError,'real availability/revision/cache protection cannot be removed');}

 for(const name of ['focusNeed','standOf','score','showResults','buildExamples','buildToday','qId','levelOf','rnd','shuffle','pick'])assert.equal(String(current.holen(name)),withCheckedSheetLookup(name,String(old.holen(name))),name);
 const specific=String(current.holen('specificExampleQ')).replace('function specificExampleQ(r=pick(SPECIFIC)){\n  const swap=','function specificExampleQ(){\n  const r=pick(SPECIFIC), swap=');assert.equal(specific,String(old.holen('specificExampleQ')),'only optional existing-row injection; all default random positions and question content stay exact');
 const worlds=current.holen('WORLDS');for(const k of Object.keys(worlds).filter(k=>k!=='examples'))assert.equal(String(worlds[k].build),String(old.holen('WORLDS')[k].build),k+' original wrapper');
 assert.equal(String(current.holen('examplesRandomRound')),String(old.holen('WORLDS').examples.build),'normal random refills unchanged');
});
