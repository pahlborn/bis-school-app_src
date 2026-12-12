import {invertDisplayNameFile,invertDisplayNameFunctions} from './anzeigenamen-inversen.mjs';
// Exact Part2 presentation layer; historical fixtures/pins remain unchanged.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const teil2Pin=JSON.parse(readFileSync(new URL('./fixtures/eltern-styleguide-teil2-allowance.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');
export function invertTeil2File(file,source){
 source=invertDisplayNameFile(file,source);
 if(file!=='index.html'||sha(source)!==teil2Pin.afterSHA256)return source;
 for(const edit of teil2Pin.edits){assert.equal(source.split(edit.after).length,2,'one exact Part2 hunk: '+edit.name);source=source.replace(edit.after,()=>edit.before);}
 assert.equal(sha(source),teil2Pin.beforeSHA256,'every merged Part1 byte restored');return source;
}
export function invertTeil2Functions(actual){
 actual=invertDisplayNameFunctions(actual);
 const prior={...actual};for(const[name,body]of Object.entries(teil2Pin.addedFunctions))if(Object.hasOwn(actual,name)){assert.equal(actual[name],body,name+' exact new presentation helper');prior[name]=null;}for(const[name,edit]of Object.entries(teil2Pin.functions))if(Object.hasOwn(actual,name)){assert.equal(actual[name],edit.after,name+' exact bounded Part2 presentation');prior[name]=edit.before;}return prior;
}
