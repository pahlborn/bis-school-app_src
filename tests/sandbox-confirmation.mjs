// Existing VM journeys exercise the actual custom confirmation, never an auto-confirm default.
import assert from 'node:assert/strict';
export async function confirmedSandboxAction(S,action){
 assert.equal(S.holen('parentAccess'),true,'actual scenario has already authenticated its parent context');
 const before=S.ctx.document.querySelectorAll('[data-focus-question]').length;assert.equal(before,0);
 const pending=action(),questions=S.ctx.document.querySelectorAll('[data-focus-question]');assert.equal(questions.length,1,'one fresh mode-change confirmation');
 const q=questions[0];assert.equal(q.getAttribute('role'),'alertdialog');assert.match(q.textContent,/Sind Sie sich sicher\?|Are you sure\?/);
 const confirm=q.querySelector('[data-focus-confirm]');assert.ok(confirm&&!confirm.disabled);confirm.click();const result=await pending;assert.equal(S.ctx.document.querySelectorAll('[data-focus-question]').length,0);return result;
}
