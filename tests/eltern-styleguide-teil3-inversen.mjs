import {invertC20File,invertC20Functions} from './eltern-styleguide-c20-inversen.mjs';
// Exact Part3 presentation inverse before the unchanged historical pins.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const teil3Pin=JSON.parse(readFileSync(new URL('./fixtures/eltern-styleguide-teil3-allowance.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');
export function invertTeil3File(file,source){
 source=invertC20File(file,source);
 if(file!=='index.html'||sha(source)!==teil3Pin.afterSHA256)return source;
 for(const edit of teil3Pin.edits){assert.equal(source.split(edit.after).length,2,'one exact Part3 hunk: '+edit.name);source=source.replace(edit.after,()=>edit.before);}
 assert.equal(sha(source),teil3Pin.beforeSHA256,'every merged Part2 baseline byte restored');return source;
}
export function invertTeil3Functions(actual){
 actual=invertC20Functions(actual);
 const prior={...actual};for(const[name,body]of Object.entries(teil3Pin.addedFunctions||{}))if(Object.hasOwn(actual,name)){assert.equal(actual[name],body,name+' exact new Part3 renderer');prior[name]=null;}for(const[name,edit]of Object.entries(teil3Pin.functions))if(Object.hasOwn(actual,name)){assert.equal(actual[name],edit.after,name+' exact bounded Part3 presentation');prior[name]=edit.before;}return prior;}
