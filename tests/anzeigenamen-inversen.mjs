import {invertSyncFile,invertSyncFunctions} from './bq-sync-001-inversen.mjs';
// Exact, bounded inverse of the authorized display-name delta. Historical pins stay intact.
// This protects every neighboring byte; behavioral family/security tests independently exercise the feature.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const displayNamePin=JSON.parse(readFileSync(new URL('./fixtures/anzeigenamen-allowance.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');
export function invertDisplayNameFile(file,source){
 source=invertSyncFile(file,source);
 const pin=displayNamePin.files[file];if(!pin||sha(source)===pin.beforeSHA256)return source;
 if(sha(source)!==pin.afterSHA256)return source;
 for(const edit of pin.edits){assert.equal(source.split(edit.after).length,2,'one exact display-name hunk');source=source.replace(edit.after,()=>edit.before);}
 assert.equal(sha(source),pin.beforeSHA256,'every prior byte retained');return source;
}
export function invertDisplayNameFunctions(actual){
 actual=invertSyncFunctions(actual);
 const prior={...actual};for(const[name,pin]of Object.entries(displayNamePin.functions))if(Object.hasOwn(actual,name)){
  if(actual[name]===pin.before)continue;
  assert.equal(actual[name],pin.after,name+' exact authorized display-name bytes');prior[name]=pin.before;
 }
 return prior;
}
