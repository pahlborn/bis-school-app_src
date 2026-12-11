import {invertNachtragFile,invertNachtragFunctions} from './eltern-styleguide-nachtrag-inversen.mjs';
// Exact author-bound inverse of the explicitly scoped parent presentation delta.
// This restores 7d494108 before the existing F011/E1/L6 guards; it never replaces their pins.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const pin=JSON.parse(readFileSync(new URL('./fixtures/eltern-styleguide-teil1-allowance.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');
export function invertTeil1File(path,source){
 source=invertNachtragFile(path,source);
 if(path!=='index.html'||sha(source)===pin.beforeSHA256)return source;
 // A mutation never qualifies for the inverse. The original guard downstream
 // rejects it, retaining all original adversarial source checks.
 if(sha(source)!==pin.afterSHA256)return source;
 for(const edit of pin.edits){assert.equal(source.split(edit.after).length,2,'one exact named Teil1 hunk: '+edit.name);source=source.replace(edit.after,()=>edit.before);}
 assert.equal(sha(source),pin.beforeSHA256,'every original index byte restored before prior guards');return source;
}
export function invertTeil1Functions(actual){
 actual=invertNachtragFunctions(actual);
 if(!actual.parentConceptHTML)return actual;
 const previous={...actual};for(const [name,edit]of Object.entries(pin.functions)){assert.equal(actual[name],edit.after,name+' exact bounded Teil1 parent presentation');previous[name]=edit.before;}
 return previous;
}
