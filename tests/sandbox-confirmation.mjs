// A single explicit consent in an existing VM scenario. Never change the sandbox default.
import assert from 'node:assert/strict';
export function confirmedSandboxAction(S,action){
 const original=S.ctx.confirm;let count=0;
 S.ctx.confirm=message=>{count++;assert.match(message,/^(Sind Sie sich sicher\?|Are you sure\?)/);return true;};
 try{return action();}finally{S.ctx.confirm=original;assert.equal(count,1,'one fresh mode-change confirmation');}
}
