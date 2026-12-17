// Fresh source census in real Chromium. No product file or storage is changed.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {moduleEinsetzen} from '../../../werkzeug/module.mjs';
import {collectCurrentInventory} from './bq-gruppen-katalog.mjs';
import {chromium} from '/workspace/work/big-quest-ev13/node_modules/playwright/index.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../..');
const destination=path.dirname(fileURLToPath(import.meta.url));
const SOURCE='793b95c5291056023b617595c33992253082731e';
const readSource=p=>execFileSync('git',['show',`${SOURCE}:${p}`],{cwd:root,encoding:'utf8',maxBuffer:50*1024*1024});
const scratch=await fs.mkdtemp(path.join(os.tmpdir(),'ll2-bq-census-'));
const moduleList=JSON.parse(readSource('src/module/module.json')).module;
const sourcePaths=['index.html','src/module/zahlenfragen.mjs','src/module/rundungsfragen.mjs','src/module/sprachfragen.mjs','src/module/aufgabenbanken.mjs','src/module/textfragen.mjs','src/module/grundlage.mjs','src/module/neuland-grundlage.mjs'];
const sources=Object.fromEntries(sourcePaths.map(p=>[p,readSource(p)]));
const files=['src/module/module.json',...moduleList.filter(m=>m.bau==='live').map(m=>`src/module/${m.name}.mjs`),'docs/inhalte/words-trivia-365.json','docs/inhalte/explain-it-daily-365.json'];
for(const p of files){await fs.mkdir(path.dirname(path.join(scratch,p)),{recursive:true});await fs.writeFile(path.join(scratch,p),readSource(p));}
let html=moduleEinsetzen(sources['index.html'],{ordner:path.join(scratch,'src/module')});
const pick='const pick = a => a[rnd(a.length)];';
if(!html.includes(pick))throw new Error('Current pick function changed: inspect census instrumentation');
html=html.replace(pick,'const pick = a => globalThis.__labForcedPick && a.includes(globalThis.__labForcedPick) ? globalThis.__labForcedPick : a[rnd(a.length)];');
for(const name of ['clockSVG','numberLineSVG','rulerSVG','barChartSVG','tableHTML','scaleSVG','lineSVG','partWholeSVG','arraySVG','fracSVG','rectSVG']){
 const declaration=`function ${name}(`;
 if(!html.includes(declaration))throw new Error(`Missing current visual helper: ${name}`);
 html=html.replace(declaration,`function ${name}(...args){const html=__labOriginal_${name}(...args);(globalThis.__labVisuals||(globalThis.__labVisuals={}))[html]={kind:'${name}',args:JSON.parse(JSON.stringify(args))};return html;}function __labOriginal_${name}(`);
}
const boot="if(hot&&hot.ready) hot.ready(boot); else boot((hot&&hot.data)||{});";
if(!html.includes(boot))throw new Error('Current boot changed: inspect census scope');
html=html.replace(boot,'window.__LL2_GET=(name)=>eval(name);');
html=html.replace('<head>','<head><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; connect-src \'none\'"><script>Math.random=(()=>{let seed=29112026;return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}})();</script>');
const probe=path.join(scratch,'source-census.html');await fs.writeFile(probe,html);
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try{
 const context=await browser.newContext();
 await context.route(/^https?:/,route=>route.abort());
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 // Managed Chromium blocks file: URLs. setContent still uses its real DOM/JS engine,
 // with the same serialized source and no hosting or external accounts.
 await page.setContent(html,{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>typeof window.__LL2_GET==='function');
 const result=await page.evaluate(collectCurrentInventory,{sources,protectedText:readSource('werkzeug/verbotene-woerter.txt'),SOURCE});
 if(errors.length)throw new Error(errors.join('\n'));
 const summary={displayNeutralization:{source:'werkzeug/verbotene-woerter.txt@793b95c',sourceTermIndices:[9,10,11,12],boundary:'Protected display labels neutralized; stable group identifiers and exact source references retained.'},source:SOURCE,version:'0.166.12-beta',technicalGroups:result.inventory.families.length,samples:result.inventory.families.reduce((n,f)=>n+f.samples.length,0),subjects:result.inventory.subjects.length,quests:result.inventory.quests.length,studios:result.inventory.studios.length,status:Object.fromEntries(['present','preview','archive'].map(k=>[k,result.inventory.families.filter(f=>f.status===k).length])),bySubject:Object.fromEntries(result.inventory.subjects.map(s=>[s.key,result.inventory.families.filter(f=>f.subject===s.key).length])),execution:'Real Chromium setContent, isolated context, network blocked; file: URL is blocked by managed browser policy.',boundary:'Current source groups and generated examples. Does not prove curriculum completeness, interaction coverage, child usability or product integration.'};
 await fs.writeFile(path.join(destination,'bq-bestand-main793b95c.json'),JSON.stringify({...result.inventory,census:summary},null,2)+'\n');
 await fs.writeFile(path.join(destination,'bq-bildmodelle-main793b95c.json'),JSON.stringify(result.helpModels,null,2)+'\n');
 console.log(JSON.stringify(summary,null,2));
}finally{await browser.close();await fs.rm(scratch,{recursive:true,force:true});}
