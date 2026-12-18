// N02 Z03. Vorherige Kontrollen bleiben als Dateien unverändert. Nur auf den neuen Timer nach Bestätigung warten.
// node zeit.mjs STAND ALT ablauf|dialog|verwerfen
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
const test=process.argv[4];
assert(['ablauf','dialog','verwerfen'].includes(test));
const old=readFileSync(new URL(test+'.mjs',import.meta.url),'utf8');
let source=old.replace("'./basis.mjs'",JSON.stringify(new URL('basis.mjs',import.meta.url).href))
 .replace("t.g('discardSheet')(id);","t.g('discardSheet')(id);await t.uhr.vor(1);");
assert.equal(source.split('await t.uhr.vor(1)').length,2);
if(test==='ablauf')source=source.replace('discard=(t,id)=>','discard=async (t,id)=>').replaceAll(')discard(',')await discard(').replaceAll(';discard(',';await discard(');
if(test==='verwerfen')source=source.replace('function remove(','async function remove(').replaceAll('=remove(','=await remove(');
console.log(test,'Wartezeit nach discardSheet +1ms');
await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
