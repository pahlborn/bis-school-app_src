// Gleiches Material im selben Lauf über die drei Lesestände. Die Erstbelege bleiben unverändert.
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
const old=readFileSync(new URL('wechsel.mjs',import.meta.url),'utf8');
const add=`
const midD=history('ableitung',null,middle),midL=history('lesen',midD,middle);
const mid={...await import(midD),...await import(midL)};
`;
const source=old.replace("'../abgabe/basis.mjs'",JSON.stringify(new URL('../abgabe/basis.mjs',import.meta.url).href))
 .replace("function history(name,prev){","const middle='7f35de65d8d64ca7f614283eef71fc69f88b3221';function history(name,prev,version=before){")
 .replace("git('show',before+","git('show',version+")
 .replace("const {newEvent}",add+"const {newEvent}")
 .replace("const left=compare(former,list,initial),","const middleResult=compare(mid,list,initial),left=compare(former,list,initial),")
 .replace("digest,old:left.full","digest,middle:middleResult.full,midBlocked:middleResult.blocked,old:left.full");
assert(source.includes(add)&&source.includes('middleResult.full'));
await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
