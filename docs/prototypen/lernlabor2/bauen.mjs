import {WEGE_REGELN} from './wege-regeln.mjs';
import {ZUORDNUNG,ZUORDNUNG_STYLE,createZuordnung} from './zuordnung.mjs';
import {createBq20Auswahl} from './bq20-auswahl.mjs';
import {BQ20_VORSCHLAG,BQ20_VORSCHLAG_ANZAHL} from './bq20-vorschlag.mjs';
import {createAuswahl12Support} from './auswahl12.mjs';
import {createR2BAdapters,R2B_STYLE} from './r2-teil-b.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {placeValueMaterials} from '../lernlabor-stellenwertmaterial.mjs';
import {createHtmlHelpers} from './html-helfer.mjs';
import {createFamilyDispatcher} from './dispatcher.mjs';
import {createBqModule,createBqRenderer,currentBqHint,originalBqHint,BQ_TEXTS,BQ_STYLE} from './bq-module.mjs';
import {bindBqOpenHints,bindBqOriginalHints} from './bq-hinweisbindung.mjs';
import {composeCatalog} from './katalog.mjs';
import {mountLernlabor2} from './runtime.mjs';
import {COPY} from './texte.mjs';
import {fullShellCopy} from './texte-shell.mjs';
import {TEACHER_NOTES} from './lehrkraft-hinweise.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'../../..');
const ref='793b95c5291056023b617595c33992253082731e';
const source=p=>execFileSync('git',['show',`${ref}:${p}`],{cwd:root,encoding:'utf8',maxBuffer:5*1024*1024});
const read=p=>fs.readFile(path.join(root,p),'utf8'),hash=s=>createHash('sha256').update(s).digest('hex');
const stockBytes=await read('docs/prototypen/lernlabor2/bq-bestand-main793b95c.json'),stock=JSON.parse(stockBytes);
const studioData=JSON.parse(await read('docs/prototypen/lernlabor2/bq-studios-main793b95c.json'));
const matrixFile='docs/konzept/lernlabor2-grade3-quellenmatrix.json',matrixBytes=await read(matrixFile),matrix=JSON.parse(matrixBytes);
assert.equal(matrix.taskTypes.length,129);assert.equal(stock.families.length,177);assert.equal(stock.families.reduce((n,f)=>n+f.samples.length,0),708);
const requested=[
 {id:'numerik-geld',group:'IG-NUMBER-MONEY-PATTERNS',files:['familie-numerik-geld','renderer-numerik-geld','texte-numerik-geld','arten-numerik-geld'],model:'createNumerikGeldModule',renderer:'createNumerikGeldRenderer',texts:'NUMERIK_GELD_TEXTS',types:'NUMERIK_GELD_TYPES',style:'NUMERIK_GELD_STYLE'},
 {id:'raum-messen',group:'IG-GEOMETRY-MEASURE-TIME',files:['familie-raum-messen','renderer-raum-messen','texte-raum-messen','arten-raum-messen'],model:'createRaumMessenModule',renderer:'createRaumMessenRenderer',texts:'RAUM_MESSEN_TEXTS',types:'RAUM_MESSEN_TYPES',style:'RAUM_MESSEN_STYLE'},
 {id:'daten-logik',group:'IG-DATA-LOGIC-CODE-MODEL',files:['familie-daten-logik','renderer-daten-logik','texte-daten-logik','arten-daten-logik'],model:'createDatenLogikModule',renderer:'createDatenLogikRenderer',texts:'DATEN_LOGIK_TEXTS',types:'DATEN_LOGIK_TYPES',style:'DATEN_LOGIK_STYLE'}
];
const packages=[],pending=[];
for(const spec of requested){
 const files=spec.files.map(f=>path.join(here,f+'.mjs'));
 if(!(await Promise.all(files.map(f=>fs.access(f).then(()=>true,()=>false)))).every(Boolean)){pending.push(spec.id);continue;}
 const modules=await Promise.all(files.map(f=>import(pathToFileURL(f).href))),exports=Object.assign({},...modules);
 for(const key of [spec.model,spec.renderer,spec.texts,spec.types])assert(exports[key],spec.id+' missing export '+key);
 const ids=exports[spec.types].map(t=>t.id),expected=matrix.interactionGroups.find(g=>g.id===spec.group).taskTypeIds;
 assert.deepEqual([...ids].sort(),[...expected].sort(),spec.id+' must supply exact assigned type IDs');
 assert(exports[spec.types].every(t=>t.family===spec.id),'Wrong family metadata');
 packages.push({...spec,createModel:exports[spec.model],createRenderer:exports[spec.renderer],copy:exports[spec.texts],definitions:exports[spec.types],css:exports[spec.style]||'',fileHashes:await Promise.all(files.map(async f=>({file:path.relative(root,f),sha256:hash(await fs.readFile(f,'utf8'))})))});
}
if(process.argv.includes('--require-all'))assert.deepEqual(pending,[],'Module deliveries are incomplete');
const types=composeCatalog(matrix,stock,studioData,packages.map(p=>p.definitions));
assert.equal(types.length,309);assert.equal(new Set(types.map(t=>t.id)).size,309);assert(types.filter(t=>t.kind==='curriculum').every(t=>!t.origins.includes('BQ')),'Only actual BQ fixtures have BQ origin');
const bModuleFile='docs/prototypen/lernlabor2/r2-teil-b.mjs';
const selectionFile='docs/prototypen/lernlabor2/auswahl12.mjs';
const integration={selectedRework:{task:'BQ-LL2-NACHARBEIT-R2-20261217',part:'A',previousTask:'BQ-LL2-NACHARBEIT-AUSWAHL12-20261217',source:{file:selectionFile,sha256:hash(await read(selectionFile))}},partB:{task:'BQ-LL2-NACHARBEIT-R2-20261217',source:{file:bModuleFile,sha256:hash(await read(bModuleFile))}},version:'R2-gemeinsam',goal:'V2',sourceMatrix:{file:matrixFile,sha256:hash(matrixBytes),originalR1:'67839f6e88d696050d56482d8cf29f525782607d',correctionR2:'d4929a2b561efdb13ba15e55bbe304e671d98049'},bqSource:ref,catalog:{sourceTaskTypes:129,bqTechnicalGroups:177,bqExamples:708,studios:3},loadedPackages:packages.map(p=>p.id),pendingPackages:pending,moduleSourceHashes:packages.flatMap(p=>p.fileHashes),boundary:'Module presence is not independent approval or proof of learning.'};
const reviewFile='docs/prototypen/lernlabor2/bq-hinweis-freigaben.json';
const reviewBytes=await read(reviewFile).catch(e=>{if(e.code==='ENOENT')return null;throw e;}),review=reviewBytes?JSON.parse(reviewBytes):null;
const originalHintFile='docs/prototypen/lernlabor2/bq-originaltipps-main793b95c.json',originalHintBytes=await read(originalHintFile),originalHintBinding=JSON.parse(originalHintBytes);
const mainIndexForHints=source('index.html'),guidanceStart=mainIndexForHints.indexOf('function guidance('),guidanceEnd=mainIndexForHints.indexOf('\nfunction roundedQuestion(',guidanceStart);
const boundHints=bindBqOriginalHints(stockBytes,originalHintBinding,ref,mainIndexForHints.slice(guidanceStart,guidanceEnd)),embeddedStock=boundHints.inventory;
integration.bqOpenHints={bindingFile:originalHintFile,bindingSha256:hash(originalHintBytes),previousEditorialRecord:{file:reviewFile,sha256:reviewBytes?hash(reviewBytes):null},...boundHints.audit};
const currentIndex=source('index.html'),icons=Object.fromEntries([...currentIndex.match(/const ICONS=\{([\s\S]*?)\n\};/)[1].matchAll(/^\s*(\w+):'([^']+)'/gm)].map(m=>[m[1],m[2]]));
const currentSubjects=[...currentIndex.match(/const SUBJECTS=\[([\s\S]*?)\n\];/)[1].matchAll(/\{key:'([^']+)', name:'([^']+)', sub:'([^']+)', color:'([^']+)', icon:'([^']+)'/g)].map(m=>({key:m[1],name:m[2],sub:m[3],iconHtml:icons[m[5]]}));assert.equal(currentSubjects.length,7);assert(currentSubjects.every(s=>s.iconHtml?.startsWith('<svg')));
const linkFile='docs/prototypen/lernlabor2/bq-g3-verweise-r2b.json',linkBytes=await read(linkFile),linkData=JSON.parse(linkBytes),bqG3Links={};
assert.equal(linkData.sourceCommit,ref);assert.equal(linkData.inventorySha256,hash(stockBytes));assert.equal(linkData.sourceMatrixSha256,hash(matrixBytes));assert.equal(linkData.groups.length,stock.families.length);
const seenLinks=new Set();for(const row of linkData.groups){assert(!seenLinks.has(row.groupId));seenLinks.add(row.groupId);const group=stock.families.find(f=>f.id===row.groupId);assert(group);assert.deepEqual(row.sourceRefs,group.source);assert(row.rationale&&row.limits!==undefined);assert.equal(row.decision==='linked',row.typeIds.length>0);bqG3Links[row.groupId]=row.typeIds.map(id=>{const type=types.find(t=>t.id===id);assert(type&&type.kind==='curriculum');const texts=packages.find(p=>p.id===type.family).copy;return {typeId:id,title:Object.fromEntries(['de','en'].map(l=>[l,texts[l].types?.[id]?.title||type.title?.[l]||id])),relation:row.rationale,limits:row.limits};});}
integration.bqG3Links={file:linkFile,sha256:hash(linkBytes),decisions:seenLinks.size,linkedGroups:linkData.groups.filter(r=>r.typeIds.length).length,unlinkedGroups:linkData.groups.filter(r=>!r.typeIds.length).length,boundary:'Manually reviewed learning-action links open different lab data; partial relations do not claim identical difficulty or non-mathematics curriculum coverage.'};
for(const ids of Object.values(WEGE_REGELN))for(const id of ids)assert(types.some(t=>t.id===id),'Way rule for unknown type: '+id);
const mappedAreas=new Set(types.filter(t=>t.kind==='curriculum').map(t=>t.areaKey.replace(/^source:/,'')));
assert.deepEqual(Object.keys(ZUORDNUNG.themen).sort(),[...mappedAreas].sort(),'Every lab topic needs exactly one quest');
for(const q of ZUORDNUNG.quests)assert(q.neu||q.offen||types.some(t=>t.areaKey==='bq:'+q.key),'Unknown BQ quest: '+q.key);
for(const m of Object.values(ZUORDNUNG.themen))for(const k of [m.quest,m.auch].filter(Boolean))assert(ZUORDNUNG.quests.some(q=>q.key===k),'Unknown quest key: '+k);
assert.equal(BQ20_VORSCHLAG_ANZAHL,129,'Each task type once in the proposal');
assert.deepEqual(Object.keys(BQ20_VORSCHLAG).sort(),types.filter(t=>t.kind==='curriculum').map(t=>t.id).sort(),'Proposal must cover every task type');
for(const [id,p] of Object.entries(BQ20_VORSCHLAG)){if(p.ref)assert(BQ20_VORSCHLAG[p.ref]?.wahl!=='nein',id+' builds on a rejected type');if(p.grund==='einbuch'||p.grund==='neuquest')assert.equal(types.find(t=>t.id===id).origins.length,1,id+' has two sources');}
const data={bq20Proposal:BQ20_VORSCHLAG,teacherNotes:TEACHER_NOTES,wayRules:WEGE_REGELN,mapping:ZUORDNUNG,bqOriginalHints:boundHints.hints,bqG3Links,texts:fullShellCopy(COPY),familyTexts:{'bq-stock':BQ_TEXTS,...Object.fromEntries(packages.map(p=>[p.id,p.copy]))},types,subjects:currentSubjects,selectionIcon:icons.mix,inventory:embeddedStock,studioData,matrix,integration,fontLicense:source('werkzeug/schriften/OFL.txt'),oldLabUrl:'https://github.com/pahlborn/bis-school-app_src/blob/15a18394e37d24d6adcecf6ec0d1e30b6d5cecf2/docs/prototypen/lernaufgaben-ui-agnostisch.html'};
const css=source('styleguide/bausteine.css')+'\n'+await fs.readFile(path.join(here,'oberflaeche.css'),'utf8')+'\n'+ZUORDNUNG_STYLE+'\n'+BQ_STYLE+'\n'+R2B_STYLE+'\n'+packages.map(p=>p.css).join('\n');
const json=JSON.stringify(data).replace(/</g,'\\u003c');
const bqSpec=`{id:'bq-stock',texts:DATA.familyTexts['bq-stock'],createModel:()=>(${createBqModule.toString()})(DATA.inventory,DATA.studioData),createRenderer:(M,H,C)=>(${createBqRenderer.toString()})(M,H,C,((q,task)=>(${originalBqHint.toString()})(q,task,DATA.bqOriginalHints)),DATA.bqG3Links)}`;
const specs=[bqSpec,...packages.map(p=>`{id:${JSON.stringify(p.id)},texts:DATA.familyTexts[${JSON.stringify(p.id)}],createModel:(${p.createModel.toString()}),createRenderer:(${p.createRenderer.toString()})}`)].join(',');
const script=`'use strict';const createAuswahl12Support=(${createAuswahl12Support.toString()});const createR2BAdapters=(${createR2BAdapters.toString()});const createBq20Auswahl=(${createBq20Auswahl.toString()});const createZuordnung=(${createZuordnung.toString()});const DATA=JSON.parse(document.getElementById('ll2-data').textContent);const materials=(${placeValueMaterials.toString()})();const registry=(${createFamilyDispatcher.toString()})(DATA,[${specs}],(${createHtmlHelpers.toString()}),materials);(${mountLernlabor2.toString()})(DATA,registry);`.replace(/<\/script/gi,'<\\/script');
const html=`<!doctype html>\n<html lang="de" data-preset="peter" data-palette="honig" data-shadow="subtle" data-button="shadow" data-subjects="tiles" data-notice="strip"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'"><title>Lernlabor 2 · Mock</title><style>${css}</style></head><body class="bq"><noscript>Das Lernlabor braucht JavaScript. Lernlabor requires JavaScript.</noscript><div id="ll2-root"></div><script type="application/json" id="ll2-data">${json}</script><script>${script}</script></body></html>\n`;
const protectedTerms=source('werkzeug/verbotene-woerter.txt').split(/\r?\n/).map(s=>s.trim()).filter(s=>s&&!s.startsWith('#'));
const withoutFonts=html.replace(/url\(data:font\/woff2;base64,[A-Za-z0-9+/=]+\)/g,'url(data:font/woff2;base64,)');
for(const term of protectedTerms)assert(!withoutFonts.toLocaleLowerCase().includes(term.toLocaleLowerCase()),'Protected display wording remains in generated mock');
const target=path.resolve(here,'../lernlabor2.html');await fs.writeFile(target,html);
const manifest={...integration,html:{file:path.relative(root,target),bytes:Buffer.byteLength(html),sha256:hash(html)},cssSourceSha256:hash(source('styleguide/bausteine.css')),checks:{catalogIds:'PASS',sourceOriginSeparation:'PASS',protectedDisplayWording:'PASS'},functionalVerification:'NOT_YET_RUN for this generated artifact'};
await fs.writeFile(path.join(here,'build-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify(manifest,null,2));
