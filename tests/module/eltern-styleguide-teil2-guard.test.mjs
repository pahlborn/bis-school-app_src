import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {invertTeil2File,teil2Pin} from '../eltern-styleguide-teil2-inversen.mjs';
import {invertLieferung6Source} from '../lieferung6-hilfen.mjs';
const root=new URL('../../',import.meta.url),raw=readFileSync(new URL('index.html',root),'utf8'),base=execFileSync('git',['show',teil2Pin.baseline+':index.html'],{cwd:root,encoding:'utf8',maxBuffer:12e6});
test('Teil2 exact additive presentation inverse retains every original pin and rejects every changed hunk and security neighbor',()=>{
 assert.doesNotMatch(raw,/\.pseval-document \.pseval-fields > fieldset\{/,'no private workbench-derived criterion recipe');assert.doesNotMatch(raw,/\.pseval-document \.pseval-fields > fieldset > \.bq-stack\{/,'no private workbench-derived8px inner stack override');
 assert.equal(invertTeil2File('index.html',raw),base);assert.doesNotThrow(()=>invertLieferung6Source(raw));
 assert.deepEqual(Object.keys(teil2Pin.functions).sort(),['bqPresent','renderSheets','bindSchoolEvaluation','practiceClosedGoalsHTML','practiceSettingsHTML','schoolDetailHTML','schoolDocumentHTML','schoolEvaluationHTML','schoolEvaluationHistory','schoolEvaluationRemapHTML','schoolEvaluationStepsHTML','evaluationsViewHTML','schoolEvaluationEffects','schoolNativeImportControl','schoolHTML','schoolListHTML','schoolSourceHTML','sheetsPageHTML'].sort());
 const binding=teil2Pin.functions.bindSchoolEvaluation;assert.equal(binding.after.replace('        presentationRemap:true,\n','').replace('  schoolEvaluationFrame(body);\n','').replace('    if(e.target.closest(\'[data-eval-back]\')){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;e.preventDefault();box.querySelector(\'[data-eval-action="cancel"]\')?.click();return;}\n',''),binding.before,'the entire original evaluation handler is byte-identical after only display-frame synchronization, forwarding Back to existing Cancel and the explicit Remap presentation flag');
 const rendered=teil2Pin.functions.renderSheets;assert.equal(rendered.after.replace("#pEvaluations > [data-eval-list-frame] > [data-practice-go]","#pEvaluations > [data-practice-go]"),rendered.before,'entire original parent renderer/action binding restored after only relocating its exact Page5 Back selector');
 const adapted=teil2Pin.functions.bqPresent;assert.equal(adapted.after.replace("  if(e.closest('[data-eval-remap-context]')){e.classList.add('bq-field');return;}\n",'').replace("&&!e.matches('[data-eval-remap-context] [data-eval-editor-actions] button[type=\"submit\"]')",''),adapted.before,'entire original adapter restored after only plain remap labels and remap editor secondary Preview');
 assert.deepEqual(Object.keys(teil2Pin.addedFunctions),['schoolEvaluationFrameHTML','schoolEvaluationFrame']);
 for(const edit of teil2Pin.edits){const mutant=raw.replace(edit.after,()=>edit.after+'/* unauthorized */');assert.notEqual(mutant,raw);assert.throws(()=>invertLieferung6Source(mutant),assert.AssertionError,edit.name);}
 for(const value of['function recordAnswer','function setFocusMode','function bindPracticeSettings','function schoolFiltered','function bindSchoolEvaluation','function schoolNativeCanSend','function schoolEvaluationTarget','function buildSheet','function sheetResult','function parentKidAccess']){
  assert.ok(raw.includes(value),value);assert.throws(()=>invertLieferung6Source(raw.replace(value,value+'FORBIDDEN')),assert.AssertionError,value+' remains pinned');
 }
 for(const folder of['src/module/','styleguide/','docs/styleguide/'])assert.equal(execFileSync('git',['diff',teil2Pin.baseline,'--',folder],{cwd:root,encoding:'utf8'}),'',folder+' every original byte');
 for(const file of['tests/fixtures/eltern-styleguide-teil1-allowance.json','tests/fixtures/eltern-styleguide-nachtrag-20261211.json','tests/fixtures/f011-allowance.json','tests/fixtures/lieferung6-functions.json'])assert.equal(execFileSync('git',['diff',teil2Pin.baseline,'--',file],{cwd:root,encoding:'utf8'}),'',file+' old pin unchanged');
});
