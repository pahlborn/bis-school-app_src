import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const repo='/workspace/work/bq-ui-mock-20261128',before='13f900b1e0d36d622b03c1b2accce6d821ca7516',after='61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9';
const prefix='docs/prototypen/lernlabor2/';
const read=(ref,file)=>execFileSync('git',['-C',repo,'show',ref+':'+prefix+file],{maxBuffer:6*1024*1024});
const sha=b=>createHash('sha256').update(b).digest('hex');
const mod=async(ref,file)=>import('data:text/javascript;base64,'+read(ref,file).toString('base64'));
const changes=[],files=[];
function diff(a,b,path,file){
 if(JSON.stringify(a)===JSON.stringify(b))return;
 if(a&&b&&typeof a==='object'&&typeof b==='object'){
  for(const k of new Set([...Object.keys(a),...Object.keys(b)]))diff(a[k],b[k],path+'.'+k,file);
 }else changes.push({file,key:path,before:a??null,after:b??null});
}
for(const [file,key] of [['texte-numerik-geld.mjs','NUMERIK_GELD_TEXTS'],['texte-raum-messen.mjs','RAUM_MESSEN_TEXTS'],['texte-daten-logik.mjs','DATEN_LOGIK_TEXTS'],['texte-shell.mjs','SHELL_TEXTS'],['arten-numerik-geld.mjs','NUMERIK_GELD_TYPES'],['arten-daten-logik.mjs','DATEN_LOGIK_TYPES']]){
 const a=(await mod(before,file))[key],b=(await mod(after,file))[key];
 const index=x=>Array.isArray(x)?Object.fromEntries(x.map(v=>[v.id,v])):x;
 diff(index(a),index(b),key,file);files.push({file,beforeSha256:sha(read(before,file)),afterSha256:sha(read(after,file))});
}
fs.writeFileSync(new URL('./text-delta.json',import.meta.url),JSON.stringify({before,after,files,changes},null,2));
for(const x of changes)console.log(JSON.stringify(x));
console.log('changedLeaves='+changes.length);
