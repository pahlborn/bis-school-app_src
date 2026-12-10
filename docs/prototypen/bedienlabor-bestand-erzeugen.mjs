// Offline source inventory for the independent interaction lab. Product files remain read-only.
// Run from the repository root. The exact product source must match SOURCE.
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {buildAlternatives} from './bedienlabor-alternativen.mjs';
import {comparisonMarkup} from './bedienlabor-digital.mjs';
import {validateImplementationSources} from './lernlabor-umsetzungsstand.mjs';
import {appSandbox,text} from '../../tests/app-sandbox.mjs';
const SOURCE='b738edb93371f70ea4d9bda86b20c0a4a1b50f48';
const OUTPUT='docs/prototypen/lernaufgaben-ui-agnostisch.html';
const sourcePaths=['index.html','src/module/zahlenfragen.mjs','src/module/rundungsfragen.mjs','src/module/sprachfragen.mjs','src/module/aufgabenbanken.mjs','src/module/textfragen.mjs','src/module/grundlage.mjs','src/module/neuland-grundlage.mjs'];
for(const p of sourcePaths)assert.equal(fs.readFileSync(p,'utf8'),execFileSync('git',['show',`${SOURCE}:${p}`],{encoding:'utf8'}),`Source differs: ${p}`);
const sources=Object.fromEntries(sourcePaths.map(p=>[p,fs.readFileSync(p,'utf8')]));
const visualHelpers=['clockSVG','numberLineSVG','rulerSVG','barChartSVG','tableHTML','scaleSVG','lineSVG','partWholeSVG','arraySVG','fracSVG','rectSVG'];
const S=appSandbox({seed:29112026,anpassen:h=>{
 h=h.replace('const pick = a => a[rnd(a.length)];','const pick = a => globalThis.__labForcedPick && a.includes(globalThis.__labForcedPick) ? globalThis.__labForcedPick : a[rnd(a.length)];');
 for(const name of visualHelpers){
  const declaration=`function ${name}(`;
  assert(h.includes(declaration),`Missing visual helper ${name}`);
  h=h.replace(declaration,`function ${name}(...args){const html=__labOriginal_${name}(...args);(globalThis.__labVisuals||(globalThis.__labVisuals={}))[html]={kind:'${name}',args:JSON.parse(JSON.stringify(args))};return html;}function __labOriginal_${name}(`);
 }
 return h;
}});
const helpModels={};
const modelsFor=q=>{
 const input=q.visual||(q.htmlOptions&&q.options?.[q.answer])||'';
 const parts=[input,...Array.from(input.matchAll(/<svg[\s\S]*?<\/svg>/g),m=>m[0])];
 const seen=new Set();return parts.map(html=>S.ctx.__labVisuals?.[html]).filter(m=>m&&!seen.has(JSON.stringify(m))&&seen.add(JSON.stringify(m))).map(editStrings);
};
const get=n=>S.holen(n),W=get('WORLDS'),subjects=get('SUBJECTS');
const families=[];
const sourceFor=(symbol,preferred)=>{
 const entries=preferred?[[preferred,sources[preferred]],...Object.entries(sources).filter(([p])=>p!==preferred)]:Object.entries(sources);
 for(const [p,s] of entries){const m=new RegExp(`(?:function|const|let)\\s+${symbol}\\b`).exec(s);if(m)return{path:p,line:s.slice(0,m.index).split('\n').length,symbol};}
 throw new Error(`No source for ${symbol}`);
};
const friendly={clockRead:['Uhrzeit ablesen','Read a clock'],clockPick:['Passendes Uhrbild wählen','Choose a matching clock'],ampm:['Vormittag oder Nachmittag','AM or PM'],numberLine:['Zahlenstrahlsprünge ablesen','Read number-line jumps'],placeValue:['Stellenwert bestimmen','Identify place value'],expandedZeroQ:['Null im Stellenwert','Zero as a placeholder'],oddEven:['Gerade und ungerade','Even and odd'],numberParts:['Zahlenteile ergänzen','Find missing number parts'],mental:['Im Kopf rechnen','Mental arithmetic'],nearestHundredQ:['Zum nächsten Hunderter runden','Round to the nearest hundred'],benchmarkQ:['Nachbarhunderter bestimmen','Find neighboring hundreds'],roundWordQ:['Runden im Zusammenhang','Rounding in context'],roundThousandQ:['Auf Tausender runden','Round to thousands'],roundTenQ:['Auf Zehner runden','Round to tens'],estimateQ:['Summe überschlagen','Estimate a sum'],threeAddendsQ:['Drei Summanden überschlagen','Estimate three addends'],distanceExplainQ:['Runden begründen','Explain rounding'],halfwayQ:['Die Mitte finden','Find the halfway point'],tenVsHundredQ:['Zehner- und Hunderterschätzung vergleichen','Compare estimates'],combosQ:['Zahlen zerlegen','Decompose numbers'],missingAddendQ:['Fehlenden Summanden finden','Find a missing addend'],anotherWayQ:['Einen anderen Rechenweg wählen','Choose another calculation'],reasonableQ:['Ergebnis auf Plausibilität prüfen','Check whether a result is reasonable'],findTotalQ:['Gesamtmenge bestimmen','Find a total'],subtract4Q:['Vierstellige Zahlen subtrahieren','Subtract four-digit numbers'],twoStepQ:['Zweischrittige Sachaufgabe','Two-step word problem'],operationQ:['Rechenart auswählen','Choose an operation'],calcCheckQ:['Rechnung überprüfen','Check a calculation'],partQ:['Teil einer Gesamtmenge','Part of a total'],stickerMissingQ:['Fehlende Sticker bestimmen','Find missing stickers'],stickerComboQ:['Stickermengen zerlegen','Decompose sticker quantities'],funnyFaceQ:['Restmenge bestimmen','Find a remaining quantity'],roundTenAddQ:['Mit Zehnern addieren','Add tens'],travelTableQ:['Werte aus einer Tabelle lesen','Read table values'],estimateTotalQ:['Tabellensumme überschlagen','Estimate a table total'],betweenHundredsQ:['Zahl zwischen Hundertern','Locate a number between hundreds'],splitQ:['Zahl aufteilen','Split a number'],compareQ:['Zahlen vergleichen','Compare numbers'],varCtrlQ:['Variable und Kontrolle unterscheiden','Distinguish variables and controls'],frictionTableQ:['Reibungsdaten lesen','Read friction data'],unitPickQ:['Eine passende Einheit wählen','Choose a suitable unit'],convertQ:['Einheiten umrechnen','Convert units'],rulerQ:['Lineal ablesen','Read a ruler'],massRecordQ:['Masse mit Einheit erfassen','Record mass and unit'],barReadQ:['Balkendiagramm lesen','Read a bar chart'],scaleStepQ:['Skalenschritte erkennen','Identify scale steps'],lineGraphQ:['Liniendiagramm lesen','Read a line graph'],barMissingQ:['Fehlenden Balkenwert bestimmen','Find a missing bar value'],tableConclusionQ:['Eine Folgerung aus Daten wählen','Choose a conclusion from data'],oreoOrder:['Einen OREO-Absatz ordnen','Sequence an OREO paragraph'],sentenceType:['Satzfunktion erkennen','Identify a sentence role'],oreoMC:['Eine OREO-Komponente erkennen','Identify an OREO component'],opinionFact:['Meinung und Tatsache unterscheiden','Distinguish opinion and fact'],capitalFixQ:['Großschreibung korrigieren','Correct capitalization'],properNounQ:['Eigennamen großschreiben','Capitalize proper names'],endMarkQ:['Satzzeichen wählen','Choose an end mark'],countCapsQ:['Fehlende Großbuchstaben zählen','Count missing capitals'],specificExampleQ:['Konkrete Beispiele erkennen','Identify specific examples'],sequenceOrderQ:['Erzähl- und Methodenschritte ordnen','Sequence narrative or method steps'],trennbarQ:['Trennbare Verben verwenden','Use separable verbs'],zusammenQ:['Zusammengesetzte Wörter bilden','Build compound words'],sourceQ:['Recherchequelle auswählen','Choose a research source'],groupsQ:['Gleich große Gruppen','Equal groups'],arrayQ:['Punktefelder lesen','Read arrays'],factQ:['Malfakten','Multiplication facts'],skipQ:['In gleichen Schritten zählen','Skip-count'],shadedQ:['Bruchanteile ablesen','Read shaded fractions'],ofSetQ:['Bruchteil einer Menge','Fraction of a set'],unitCompareQ:['Stammbrüche vergleichen','Compare unit fractions'],areaQ:['Fläche bestimmen','Find area'],perimQ:['Umfang bestimmen','Find perimeter'],areaWhichQ:['Fläche und Umfang unterscheiden','Distinguish area and perimeter'],elapsedQ:['Zeitdauer bestimmen','Find elapsed time'],laterQ:['Spätere Uhrzeit bestimmen','Find a later time'],timeFactQ:['Zeiteinheiten kennen','Know time units'],massUnitQ:['Masse- und Hohlmaßeinheit wählen','Choose mass or capacity units'],kgQ:['Gramm und Kilogramm','Grams and kilograms'],kitchenScaleQ:['Waage ablesen','Read a scale']};
// Editorial neutralization is restricted to standalone example text, never product logic.
const protectedTerms=fs.readFileSync('werkzeug/verbotene-woerter.txt','utf8').split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith('#'));
const replacements=new Map([['Friction Frenzy','friction investigation'],['Persuade for the Park','the park campaign'],['Travel for Work','Travel data'],['Pantastic','the Peter Pan stage show']]);
const editStrings=value=>typeof value==='string'?[...replacements].reduce((s,[a,b])=>s.replaceAll(a,b),value):Array.isArray(value)?value.map(editStrings):value&&typeof value==='object'?Object.fromEntries(Object.entries(value).map(([k,v])=>[k,editStrings(v)])):value;
const clean=q=>{
 const original=JSON.stringify(q),neutral=get('neutralQ')(q);
 if(!neutral)throw new Error('Existing neutralizer cannot safely show a source example');
 const out=editStrings(JSON.parse(JSON.stringify(neutral)));
 // Preserve the learning-skills topic and answer position without an institution-specific acronym quiz.
 if(/\bATL\b/.test(out.prompt)){
  out.prompt='Which phrase describes thinking, communicating, researching and working together?';
  out.options=out.options.map((_,i)=>i===out.answer?'Learning skills':['School holiday dates','Musical instruments','Playground equipment','Story characters'][i]);
  out.explain='These are learning skills: finding out, thinking, communicating and working together.';
 }
 for(const word of protectedTerms)assert(!JSON.stringify(out).toLocaleLowerCase().includes(word.toLocaleLowerCase()),'Unneutralized protected wording in an example');
 assert(!/\b(?:IB|PYP|ATL)\b/.test(JSON.stringify(out)),'Institution-specific wording in an example');
 assert(['mc','type','order'].includes(out.kind));
 if(out.kind==='mc')assert(Number.isInteger(out.answer)&&out.options[out.answer]!==undefined);
 if(out.kind==='type')assert(/^\d{1,4}$/.test(out.answer));
 if(out.kind==='order')assert.equal(out.correct.length,out.items.length);
 return {...out,edited:JSON.stringify(out)!==original};
};
const add=(world,key,label,examples,refs,method)=>{
 const samples=[],models=[]; const seen=new Set();
 for(const q of examples){if(!q)throw new Error(`Empty sample ${world}:${key}`);const frozen=clean({...q,world,label:W[world].name});const id=JSON.stringify([frozen.prompt,frozen.visual,frozen.options,frozen.answer,frozen.items,frozen.correct]);if(!seen.has(id)){seen.add(id);samples.push(frozen);models.push(modelsFor(q));}}
 assert(samples.length,`No sample ${world}:${key}`);
 const subject=subjects.find(s=>s.items.includes(world));assert(subject);
 helpModels[`${world}:${key}`]=models;
 families.push({id:`${world}:${key}`,world,quest:W[world].name,subject:subject.key,subjectName:subject.name,status:W[world].archived?'archive':W[world].preview?'preview':'present',name:label,samples,source:refs,method});
};
const fn=(world,name,args=[],bank)=>{
 const f=get(name),rows=bank?get(bank):[null,null,null,null];const examples=[];
 for(const row of rows){S.ctx.__labForcedPick=row;try{examples.push(f(...(typeof args==='function'?args(row):args)));}finally{S.ctx.__labForcedPick=null;}}
 add(world,`generator:${name}${bank?':'+bank:''}`,friendly[name]||[name,name],examples,[sourceFor(name),...(bank?[sourceFor(bank)]:[])],bank?'finite-source-rows':'seeded-generator-samples');
};
const bank=(world,name,label,read=false)=>{
 const rows=get(name);assert(Array.isArray(rows)&&rows.length);
 const examples=rows.map(r=>read?get('mc')(r[1],r[2],r[3],r[4],{visual:get('quote')(r[0])}):get('bankMC')(rows,{})(r));
 add(world,`bank:${name}`,label,examples,[sourceFor(name)],'all-finite-bank-rows');
};
const orderBank=(world,name,label,oreo=false)=>{
 const rows=get(name),examples=rows.map(r=>oreo?get('orderQ')('Tap the sentences in OREO order to build the paragraph.',r,get('OREO_PARTS'),'Opinion first, then a Reason, then an Example, and finish by restating your Opinion.'):
 get('orderQ')(r[0],r[1],null,r[2]||'Use order words like first, next, then and finally to keep ideas in a logical sequence.'));
 add(world,`order:${name}`,label,examples,[sourceFor(name)],'all-finite-order-sets');
};
const fns={numbers:'clockRead clockPick ampm numberLine placeValue expandedZeroQ oddEven numberParts mental',round:'roundThousandQ nearestHundredQ benchmarkQ roundWordQ roundTenQ estimateQ threeAddendsQ distanceExplainQ halfwayQ tenVsHundredQ',combos:'combosQ missingAddendQ anotherWayQ reasonableQ',wordprob:'findTotalQ subtract4Q twoStepQ operationQ calcCheckQ partQ stickerMissingQ stickerComboQ funnyFaceQ roundTenAddQ missingAddendQ',detective:'travelTableQ estimateTotalQ betweenHundredsQ splitQ compareQ',forces:'frictionTableQ',units:'unitPickQ convertQ rulerQ massRecordQ',graphs:'barReadQ scaleStepQ lineGraphQ barMissingQ tableConclusionQ',times:'groupsQ arrayQ factQ skipQ',fractions:'shadedQ ofSetQ unitCompareQ',area:'areaQ perimQ areaWhichQ',elapsed:'elapsedQ laterQ timeFactQ',mass:'massUnitQ kgQ kitchenScaleQ'};
for(const [world,names]of Object.entries(fns))for(const name of names.split(' '))fn(world,name);
fn('detective','nearestHundredQ',[get('DET')]);
fn('forces','varCtrlQ',[],'VARCTRL');
bank('round','ROUND_MC',['Rundungsstrategien auswählen','Choose rounding strategies']);
for(const [world,name,label]of [ ['wordprob','WPR_MC',['Sachaufgaben verstehen','Understand word problems']],['wordprob','STK_MC',['Stickermengen und Strategien','Sticker quantities and strategies']],['forces','SCI',['Kräfte und Reibung verstehen','Understand forces and friction']],['forces','CHAMP_MC',['Versuchsplanung und Begründung','Experimental design and reasoning']],['graphs','COMPLETE_MC',['Vollständig dokumentieren','Record every part']],['opinion','OPINION_MC',['Meinungen begründen','Support opinions']],['examples','HYPO',['Prüfbare Vorhersagen erkennen','Identify testable predictions']],['anleitung','ANL_MC',['Anleitungen verstehen','Understand instructions']],['library','LIB_MC',['Bibliothek und Recherche','Library and research']],['poetry','POE_MC',['Gedichte und gemeinsame Gestaltung','Poetry and group work']],['finish','COMPLETE_MC',['Arbeit vollständig bearbeiten','Complete every part']],['finish','RESP_MC',['Verantwortung für Lernarbeit','Responsibility for learning']],['team','COOP_MC',['Zusammenarbeiten','Cooperate']],['team','TEAM_MC',['Im Team handeln','Work as a team']],['school','SCH_MC',['Über Lernen und Schulalltag nachdenken','Reflect on learning and school life']],['music','MUS_MC',['Musik und Bühnenarbeit','Music and stage work']],['trip','TRIP_MC',['Eine Fahrt vorbereiten','Prepare for a trip']] ])bank(world,name,label);
bank('forces','SCI_READ',['Versuchstexte verstehen','Understand experiment texts'],true);
bank('words','INFER',['Aus Texten folgern','Infer from text'],true);
orderBank('forces','SCI_ORDER',['Versuchs- und Methodenschritte ordnen','Sequence investigation and method steps']);
orderBank('opinion','OREO_SETS',['Einen OREO-Absatz ordnen','Sequence an OREO paragraph'],true);
orderBank('examples','SEQ_SETS',['Erzähl- und Methodenschritte ordnen','Sequence narrative and method steps']);
orderBank('anleitung','ANL_ORDER',['Eine Anleitung ordnen','Sequence instructions']);
fn('opinion','sentenceType',[],'SENT');fn('opinion','oreoMC',[],'OREO_MC');fn('opinion','opinionFact',[],'OPFACT');
fn('sentences','capitalFixQ',[],'SENTS');fn('sentences','properNounQ',[],'SENTS');fn('sentences','endMarkQ',[],'ENDS');fn('sentences','countCapsQ',[],'SENTS');
fn('examples','specificExampleQ',r=>[r],'SPECIFIC');
fn('words','affixQ',r=>[[r]],'PREFIX');families.at(-1).name=['Vorsilben verwenden','Use prefixes'];
fn('words','affixQ',r=>[[r]],'SUFFIX');families.at(-1).name=['Nachsilben verwenden','Use suffixes'];
fn('anleitung','trennbarQ',[],'TRENNBAR');fn('anleitung','zusammenQ',[],'ZUSAMMEN');fn('library','sourceQ',[],'SOURCES');
fn('trip','packQ',r=>[r],'PACK');families.at(-1).name=['Packliste anwenden','Use a packing list'];
for(const [world,name,n]of [['numbers','numbersBaseQ',6],['combos','combosBaseQ',5],['wordprob','wordprobBaseQ',4],['units','unitsBaseQ',4],['graphs','graphsBaseQ',3]])for(let i=0;i<n;i++)add(world,`foundation:${name}:${i}`,[`Grundlage ${i+1}: ${W[world].name}`,`Foundation ${i+1}: ${W[world].name}`],[get(name)(i),get(name)(i)],[sourceFor(name)],'explicit-foundation-index');
for(const [world,rows]of Object.entries(get('GRUNDLAGE')))rows.forEach((r,i)=>add(world,`foundation:GRUNDLAGE:${i}`,[`Grundlage ${i+1}: ${text(r[0])}`,`Foundation ${i+1}: ${text(r[0])}`],[get('mc')(r[0],r[1],r[2],r[3],{level:1,tip:r[5],foundationFamily:i,visual:r[6]?get('quote')(r[6]):''})],[{...sourceFor('GRUNDLAGE'),entry:`${world}[${i}]`}],'explicit-foundation-row'));
for(const [world,rows]of Object.entries(get('NEULAND_GRUNDLAGE')))add(world,'foundation:neuland',[`Neuland-Einstieg: ${W[world].name}`,`Discovery entry: ${W[world].name}`],rows.map((_,i)=>get('neulandEntry')(world,i)),[{...sourceFor('NEULAND_GRUNDLAGE'),entry:world}],'all-finite-discovery-rows');
assert.equal(new Set(families.map(f=>f.id)).size,families.length);
const inventory={source:SOURCE,date:'2026-11-29',definition:{de:'Technisches Inventar, kein offizieller pädagogischer Familienkatalog: Ein Eintrag ist eine vorhandene Generatorfamilie, eine endliche Bankgruppe oder eine ausdrücklich nummerierte Grundlage-Familie. Bankzeilen und Zufallswerte sind gezielt wählbare Varianten, keine zusätzlichen Familien.',en:'Technical inventory, not an official pedagogical taxonomy: an entry is an existing generator family, finite bank group, or explicitly indexed foundation family. Bank rows and random values are selectable variants, not additional families.'},subjects:subjects.map(s=>({key:s.key,name:s.name})),quests:subjects.flatMap(s=>s.items.filter(k=>W[k]).map(k=>({key:k,name:W[k].name,subject:s.key,status:W[k].archived?'archive':W[k].preview?'preview':'present'}))),studios:subjects.flatMap(s=>s.items.filter(k=>k.startsWith('studio:')).map(k=>({id:k,subject:s.key,name:[editStrings(get('STUDIOS')[k.slice(7)].name),editStrings(get('STUDIOS')[k.slice(7)].name)],source:sourceFor('STUDIOS')}))),families};
assert.equal([...new Set(families.map(f=>f.world))].sort().join('|'),inventory.quests.map(q=>q.key).sort().join('|'),'Every source quest must have playable inventory entries');
assert.equal(inventory.quests.length,25);assert.equal(inventory.subjects.length,7);assert.equal(inventory.studios.length,3);
const alternatives=buildAlternatives(inventory);
const sourceReview=JSON.parse(fs.readFileSync('docs/konzept/lernlabor-ontario-oxford-abgleich-2026-12-10.json','utf8'));
const implementationData=JSON.parse(fs.readFileSync('docs/konzept/lernlabor-umsetzungsstand-2026-12-10.json','utf8'));
validateImplementationSources(implementationData,(ref,path)=>execFileSync('git',['show',ref+':'+path],{encoding:'utf8'}),'43874bf2ec99beb4a04fd9cdc344bc865ea4c2bb');
const html=comparisonMarkup(inventory,alternatives,helpModels,sourceReview,implementationData);
for(const word of protectedTerms)assert(!html.toLocaleLowerCase().includes(word.toLocaleLowerCase()),'Protected wording remains in standalone HTML');
fs.writeFileSync(OUTPUT,html);
console.log(JSON.stringify({families:families.length,samples:families.reduce((n,f)=>n+f.samples.length,0),quests:25,subjects:7,studios:3,status:Object.fromEntries(['present','preview','archive'].map(k=>[k,families.filter(f=>f.status===k).length])),edited:families.flatMap(f=>f.samples).filter(q=>q.edited).length,htmlBytes:Buffer.byteLength(html)}));
