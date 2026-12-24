import {invertDisplayNameFile} from '../anzeigenamen-inversen.mjs';
import {assertC20ProtectedGuide} from '../eltern-styleguide-c20-inversen.mjs';
import{test}from'node:test';import assert from'node:assert/strict';import{readFileSync}from'node:fs';import{execFileSync}from'node:child_process';
import{invertTeil1File}from'../eltern-styleguide-teil1-inversen.mjs';import{invertF011File}from'../f011-inversen.mjs';
const root=new URL('../../',import.meta.url),raw=readFileSync(new URL('index.html',root),'utf8'),baseline=execFileSync('git',['show','7d494108:index.html'],{cwd:root,encoding:'utf8',maxBuffer:12e6});
test('Teil1 exact parent presentation inverse restores7d4; question, F012, storage/security and neighbor mutations still fail',()=>{
 assert.equal(invertTeil1File('index.html',raw),baseline,'every original index byte restored, not just a replaced hash');assert.doesNotThrow(()=>invertF011File('index.html',raw));
 for(const [name,before,after]of[['question','function recordAnswer','function forbiddenRecordAnswer'],['gap data','function gapData','function forbiddenGapData'],['permissions','function parentKidAccess','function forbiddenAccess'],['F012','content:"›"','content:"!"'],['neighbor','function focusAuto','function forbiddenFocusAuto'],['parent body','function parentHomeHTML','function forbiddenParentHome']]){
  assert.ok(raw.includes(before),'real source mutation point: '+name);const mutant=raw.replace(before,after);assert.notEqual(mutant,raw);assert.throws(()=>invertF011File('index.html',mutant),assert.AssertionError,name+' remains rejected by exact inverse chain');
 }
 assertC20ProtectedGuide(root,'7d494108');
 const displayModules=['src/module/ableitung.mjs','src/module/anmeldung.mjs','src/module/ansichtszustand.mjs','src/module/einladung.mjs','src/module/ereignisse.mjs','src/module/geraeteabgleich.mjs','src/module/github.mjs','src/module/inhaltsfeedback.mjs','src/module/kinddaten.mjs','src/module/konto.mjs','src/module/lesen.mjs','src/module/parent-loading.mjs','src/module/tagesinhalte.mjs'];assert.deepEqual(execFileSync('git',['diff','7d494108','--name-only','--','src/module/'],{cwd:root,encoding:'utf8'}).trim().split('\n').filter(Boolean),displayModules,'only the exactly pinned I04, N02, display-name, feedback, sync and daily-content modules');for(const file of displayModules)assert.equal(invertDisplayNameFile(file,readFileSync(new URL(file,root),'utf8')),execFileSync('git',['show','7d494108'+':'+file],{cwd:root,encoding:'utf8'}),'every original module byte after only the exact authorized inverse');
});

test('Teil1 previously protected helpers allow only exact presentation edits; child worksheet markup and adjacent logic remain pinned',()=>{
 const pin=JSON.parse(readFileSync(new URL('../fixtures/eltern-styleguide-teil1-allowance.json',import.meta.url),'utf8'));
 const help=pin.functions.helpHTML;assert.equal(help.after.replace('class="phelpq${need?\' need\':\'\'}" open','class="phelpq${need?\' need\':\'\'}"').replace("esc(x).replaceAll('[Name]',nm)",'esc(x)').replace("${de?'Quelle':L.src}",'${L.src}'),help.before,'only Guide default, source-label copy and escaped child placeholder integration');
 const basis=pin.functions.basisHTML;assert.equal(basis.after.replaceAll('class="pbasis" open','class="pbasis"').replace('Noch keine Aufgaben in dieser Quest.','Noch nicht geübt.'),basis.before,'only two Guide open defaults and the Guide DE empty-state words');
 const sheet=pin.functions.printSheet;assert.equal(sheet.after.replace('  parentSheetPresentation();\n',''),sheet.before,'original worksheet generation, output, storage, standalone and open behavior unchanged');
 const dialog=s=>s.slice(s.indexOf('<dialog id="sheetDlg"'),s.indexOf('</dialog>',s.indexOf('<dialog id="sheetDlg"'))+9);assert.equal(dialog(raw),dialog(baseline),'every original shared child worksheet markup byte unchanged');
 for(const point of['const helpPart =','function assessQuest','function parentFirstAnswer','function parentRecordedDay','T.due(a.due)','function helpHTML','function buildSheet','function renderSheet','function sheetResult']){
  assert.ok(raw.includes(point));assert.throws(()=>invertF011File('index.html',raw.replace(point,point+'FORBIDDEN')),assert.AssertionError,'adjacent/protected mutation rejected: '+point);
 }
});

test('Teil1 retains the exact baseline native capability predicate and iPad/Toddle visibility guards',()=>{
 for(const exact of['native=!!window.bigQuestNativeImport',"faq.filter(([key])=>key!=='ipad'||native)","${native?' oder auf dem iPad „Aus Toddle“ holen':''}","${native?' or choose “From Toddle” on the iPad':''}"]){assert.ok(raw.includes(exact),'current actual capability expression');assert.ok(baseline.includes(exact),'the identical expression existed on baseline');}
});
