import {invertGlanceFile,invertGlanceFunctions} from './glance-inversen.mjs';
// The historical source guards compare whole files, including unrelated bytes.
// Undo only the individually pinned #440 hunks on the exact authorized input.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const stand7Pin=JSON.parse(readFileSync(new URL('./fixtures/stand7-allowance.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');

export function invertStand7File(file,source){
  source=invertGlanceFile(file,source);
  const pin=stand7Pin.files[file];
  if(!pin||sha(source)!==pin.afterSHA256)return source;
  const lines=source.match(/[^\n]*\n|[^\n]+$/g);
  for(const {start,count,before,digest} of [...pin.edits].reverse()){
    assert.equal(sha(lines.slice(start,start+count).join('')),digest,file+' exact Stand 7 hunk');
    lines.splice(start,count,before);
  }
  const prior=lines.join('');
  assert.equal(sha(prior),pin.beforeSHA256,file+' exact prior bytes');
  return prior;
}

export function invertStand7Functions(actual){
  actual=invertGlanceFunctions(actual);
  const prior={...actual};
  for(const [name,pin] of Object.entries(stand7Pin.functions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===pin.afterSHA256)prior[name]=pin.before;
  }
  return prior;
}
