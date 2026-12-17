#!/bin/sh
# R4 Negativkontrolle über dieselbe Konten-Testumgebung, beide früheren Funktionen nur im RAM.
set -eu
{
  cat <<'JS'
import assert from 'node:assert/strict';
import {invertU01File,invertU01Functions} from './tests/u01-inversen.mjs';
function previous(code){
 const current=readFileSync('index.html','utf8'),prior='3bf91a5b9a60051e4ad24611a45b1fd99c2f9345';
 const old=execFileSync('git',['show',prior+':index.html'],{encoding:'utf8',maxBuffer:12e6});
 const sha=x=>createHash('sha256').update(x).digest('hex');
 let reconstructed=current;
 for(const name of ['startParentPreview','applyParentRoute']){
   const select=source=>source.match(new RegExp('function '+name+'\\([\\s\\S]*?\\n\\}'))[0];
   const before=select(old),after=select(current);
   assert.ok(before!==after&&code.includes(after),name);
   assert.equal(invertU01Functions({[name]:before})[name],before,name);
   code=code.replace(after,()=>before);
   reconstructed=reconstructed.replace(after,()=>before);
 }
 assert.equal(sha(reconstructed),'c1ec040b771def7b41b2b44d5a5435e0dd7f85ee736c6b6e21e5efadd9ce1342');
 assert.equal(sha(reconstructed),sha(old));
 assert.ok(invertU01File('index.html',reconstructed)===reconstructed);
 console.log('NEGATIVKONTROLLE · im RAM App-Funktionen aus',prior,'index',sha(reconstructed),'globale Prüfungen ohne Rückführung');
 return code;
}
JS
  sed '1,/^node --input/d; /^   await direct(a)/,$d; s/const server=await kontenServer({users},{bauart/const server=await kontenServer({users},{anpassen:previous,bauart/' "$(dirname "$0")/rollen.sh"
  sed -n '/^   await elternMenueAktion(page,.*#parentClose/,$ { /^JS$/q; p; }' "$(dirname "$0")/ablauf-zurueck.sh"
} | node --input-type=module
