#!/bin/sh
# R5 · exakte Textänderungen, getrennte Mutationen und Erkennung des früheren Modulaufrufs im Arbeitsspeicher
set -eu
node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pinU01,invertU01File,invertU01Functions} from './tests/u01-inversen.mjs';
const first='3967a661cf022ccc6b5e02f78a620fac4f1bfd63',r4='c1f9c37518fe4d9a7ed665f64efb16584de57266',r5='d8718d8c601c563aa15064992bf77150c78e9a16';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:12e6});
const get=(rev,path='index.html')=>git('show',rev+':'+path),sha=x=>createHash('sha256').update(x).digest('hex');
const original=get(first),before=get(r4),after=get(r5);
assert.ok(after===readFileSync('index.html','utf8'));
assert.equal(sha(after),'4981c26322f691ccf54b5d6e04c00b0ec1ec37d277bae63bc10853b6608c446a');
assert.equal(git('diff','--name-only',r4,r5,'--','src','werkzeug','styleguide','index.html','package.json','docs/inhalte').trim(),'index.html');
const fn=text=>text.match(/function parentLoadingHelpHTML\([\s\S]*?\n\}/)[0];
const terms=[['Der angezeigte Stand kann älter sein.','Der lokale Speicher kann ältere Daten enthalten.'],['This device may show older progress.','Local storage may contain older progress.']];
let text=fn(before);
for(const [a,b] of terms){
 assert.ok(fn(original).includes(b));assert.equal(text.split(a).length,2);
 text=text.replace(a,b);
 const changed=fn(after).replace(b,a);
 assert.equal(invertU01Functions({parentLoadingHelpHTML:changed}).parentLoadingHelpHTML,changed);
 const source=after.replace(fn(after),()=>changed);
 assert.ok(invertU01File('index.html',source)===source);
}
assert.ok(text===fn(after)&&before.replace(fn(before),()=>text)===after);
assert.equal(invertU01Functions({parentLoadingHelpHTML:text}).parentLoadingHelpHTML,fn(original));
const oldPin=JSON.parse(get(r4,'tests/fixtures/u01-allowance.json'));
oldPin.files['index.html'].afterSHA256=sha(after);
oldPin.functions.parentLoadingHelpHTML.afterSHA256=sha(text);
assert.deepEqual(oldPin,pinU01);
console.log(r5,sha(after),'ausschließlich zwei sprachabhängige Sätze, vier Einzelmutationen erkannt, nur zwei Hashwerte erneuert');
const helper=get(r5,'tests/paket-s-teil3-schritt1-hilfen.mjs');
const call=helper.match(/const legacyDailyCall="([^"]+)";/)[1];
assert.ok(helper.includes('if(source&&!moduleRoot&&source.includes(legacyDailyCall))'));
assert.ok(original.includes(call)&&!before.includes(call)&&!after.includes(call));
assert.ok(!after.replace('canChildRead:contentCanVote','canChildRead: contentCanVote').includes(call));
console.log('Modulaufruf in #475 erkannt, in R4 und R5 sowie nach Umformatieren des aktuellen Aufrufs kein Altpfad');
JS
