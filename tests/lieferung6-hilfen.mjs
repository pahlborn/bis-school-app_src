import {invertE1File,invertE1Functions} from './lieferung6-e1-inversen.mjs';
// Exact, versioned adapter for the authorized A–E source delta. Historical byte
// guards still compare every prior byte after reversing these pinned changes.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const l6Pins=JSON.parse(readFileSync(new URL('./fixtures/lieferung6-functions.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');
export function invertLieferung6Source(source){
 source=invertE1File('index.html',source);
 assert.equal(sha(source),l6Pins.index.afterSHA256,'exact current L6 source, including every new behavior');
 for(const edit of l6Pins.index.edits){assert.equal(source.split(edit.after).length,2,'one exact authorized L6 edit');source=source.replace(edit.after,()=>edit.before);}
 assert.equal(sha(source),l6Pins.index.beforeSHA256,'every other byte matches the accepted0.165.2 source');return source;
}
export function invertLieferung6Functions(actual){
 actual=invertE1Functions(actual);
 const prior={...actual};for(const[name,pin]of Object.entries(l6Pins.functions)){assert.equal(actual[name],pin.after,name+' exact L6 bytes');prior[name]=pin.before;}return prior;
}

// The approved primary guide already changed upstream before the app alignment.
// Reverse only its exact pinned changes before the original Advent whole-
// stylesheet guard; every neighbor and every negative mutation still fails.
const l6CanonicalStylePins=JSON.parse(readFileSync(new URL('./fixtures/lieferung6-canonical-style-allowance.json',import.meta.url),'utf8'));
export function invertLieferung6CanonicalCSS(source){
 assert.equal(sha(source),l6CanonicalStylePins.approvedSHA256,'exact approved original c930 canonical CSS, all bytes before unchanged historical inverses');
 for(const edit of l6CanonicalStylePins.deltas){assert.equal(source.split(edit.approved).length,2,'one exact primary guide CSS delta');source=source.replace(edit.approved,()=>edit.original);}
 assert.equal(sha(source),l6CanonicalStylePins.originalSHA256,'every prior canonical CSS byte retained after the approved inverse');return source;
}
