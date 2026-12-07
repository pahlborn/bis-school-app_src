// Exact, versioned adapter for the authorized A–E source delta. Historical byte
// guards still compare every prior byte after reversing these pinned changes.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const l6Pins=JSON.parse(readFileSync(new URL('./fixtures/lieferung6-functions.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');
export function invertLieferung6Source(source){
 assert.equal(sha(source),l6Pins.index.afterSHA256,'exact current L6 source, including every new behavior');
 for(const edit of l6Pins.index.edits){assert.equal(source.split(edit.after).length,2,'one exact authorized L6 edit');source=source.replace(edit.after,()=>edit.before);}
 assert.equal(sha(source),l6Pins.index.beforeSHA256,'every other byte matches the accepted0.165.2 source');return source;
}
export function invertLieferung6Functions(actual){
 const prior={...actual};for(const[name,pin]of Object.entries(l6Pins.functions)){assert.equal(actual[name],pin.after,name+' exact L6 bytes');prior[name]=pin.before;}return prior;
}
