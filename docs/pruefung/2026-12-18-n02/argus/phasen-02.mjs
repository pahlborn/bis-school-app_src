// S02. Ergänzend zum identischen Erstlauf die Projektion der anderen berechtigten Geräte separat berechnen.
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
const old=readFileSync(new URL('phasen.mjs',import.meta.url),'utf8');
const add=`
 for(const q of peers){
  const copy=derive(q.log(),{now:base+clock});
  const peer=sha({sheets:copy.sheets,attempts:copy.attempts,due:copy.due});
  emit('peer',{phase,at,device:q.read('bq2_evDevice'),peer,source:proof.projection});
  assert.equal(peer,proof.projection);
 }
`;
const source=old.replace("'./basis.mjs'",JSON.stringify(new URL('basis.mjs',import.meta.url).href))
 .replace("if(checkLanguages){",add+"if(checkLanguages){");
assert(source.includes(add));
await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
