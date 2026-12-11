import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {invertTeil2File,teil2Pin} from '../eltern-styleguide-teil2-inversen.mjs';
import {invertLieferung6Source} from '../lieferung6-hilfen.mjs';
const root=new URL('../../',import.meta.url),raw=readFileSync(new URL('index.html',root),'utf8'),base=execFileSync('git',['show',teil2Pin.baseline+':index.html'],{cwd:root,encoding:'utf8',maxBuffer:12e6});
test('Teil2 exact additive presentation inverse retains every original pin and rejects every changed hunk and security neighbor',()=>{
 assert.equal(invertTeil2File('index.html',raw),base);assert.doesNotThrow(()=>invertLieferung6Source(raw));
 assert.deepEqual(Object.keys(teil2Pin.functions).sort(),['bindSchoolEvaluation','practiceClosedGoalsHTML','practiceSettingsHTML','schoolDetailHTML','schoolDocumentHTML','schoolEvaluationHTML','schoolEvaluationHistory','schoolEvaluationRemapHTML','schoolEvaluationStepsHTML','schoolHTML','schoolListHTML','schoolSourceHTML'].sort());
 const binding=teil2Pin.functions.bindSchoolEvaluation;assert.equal(binding.after.replace('  schoolEvaluationFrame(body);\n','').replace('    if(e.target.closest(\'[data-eval-back]\')){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;e.preventDefault();box.querySelector(\'[data-eval-action="cancel"]\')?.click();return;}\n',''),binding.before,'the entire original evaluation handler is byte-identical after only display-frame synchronization and forwarding Back to existing Cancel');
 for(const edit of teil2Pin.edits){const mutant=raw.replace(edit.after,()=>edit.after+'/* unauthorized */');assert.notEqual(mutant,raw);assert.throws(()=>invertLieferung6Source(mutant),assert.AssertionError,edit.name);}
 for(const value of['function recordAnswer','function setFocusMode','function bindPracticeSettings','function schoolFiltered','function bindSchoolEvaluation','function schoolNativeCanSend','function schoolEvaluationTarget','function buildSheet','function sheetResult','function parentKidAccess']){
  assert.ok(raw.includes(value),value);assert.throws(()=>invertLieferung6Source(raw.replace(value,value+'FORBIDDEN')),assert.AssertionError,value+' remains pinned');
 }
 for(const folder of['src/module/','styleguide/','docs/styleguide/'])assert.equal(execFileSync('git',['diff',teil2Pin.baseline,'--',folder],{cwd:root,encoding:'utf8'}),'',folder+' every original byte');
 for(const file of['tests/fixtures/eltern-styleguide-teil1-allowance.json','tests/fixtures/eltern-styleguide-nachtrag-20261211.json','tests/fixtures/f011-allowance.json','tests/fixtures/lieferung6-functions.json'])assert.equal(execFileSync('git',['diff',teil2Pin.baseline,'--',file],{cwd:root,encoding:'utf8'}),'',file+' old pin unchanged');
});
