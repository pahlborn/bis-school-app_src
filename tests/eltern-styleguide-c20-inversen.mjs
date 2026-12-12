import {invertDisplayNameFile,invertDisplayNameFunctions} from './anzeigenamen-inversen.mjs';
// Only Peter's exact C20 product presentation and unchanged original guide commit.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const c20Pin=JSON.parse(readFileSync(new URL('./fixtures/eltern-styleguide-c20-allowance.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');
export function invertC20File(file,source){
 source=invertDisplayNameFile(file,source);
 if(file!=='index.html'||sha(source)!==c20Pin.afterSHA256)return source;
 for(const edit of c20Pin.edits){assert.equal(source.split(edit.after).length,2,'one exact C20 hunk: '+edit.name);source=source.replace(edit.after,()=>edit.before);}
 assert.equal(sha(source),c20Pin.beforeSHA256,'every main index byte restored before all prior guards');return source;
}
export function invertC20Functions(actual){
 actual=invertDisplayNameFunctions(actual);
 const prior={...actual};for(const[name,edit]of Object.entries(c20Pin.functions))if(Object.hasOwn(actual,name)){assert.equal(actual[name],edit.after,name+' exact C20 renderer');prior[name]=edit.before;}return prior;
}
export {assertC20ProtectedGuide,invertC20GuideFile,c20GuidePin} from './eltern-styleguide-c20-guide-inversen.mjs';
