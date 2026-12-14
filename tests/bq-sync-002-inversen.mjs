import {invertCorrectionFile,invertCorrectionFunctions} from './nacharbeit-433-inversen.mjs';
// The historical source guards compare whole files, including unrelated bytes.
// Undo only the individually pinned Phase 2 hunks on the exact authorized input.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const presentationPin=JSON.parse(readFileSync(new URL('./fixtures/bq-sync-002-allowance.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');

export function invertPresentationFile(file,source){
  source=invertCorrectionFile(file,source);
  const pin=presentationPin.files[file];
  if(!pin||sha(source)!==pin.afterSHA256)return source;
  const lines=source.match(/[^\n]*\n|[^\n]+$/g);
  for(const {start,count,before,digest} of [...pin.edits].reverse()){
    assert.equal(sha(lines.slice(start,start+count).join('')),digest,file+' exact presentation hunk');
    lines.splice(start,count,before);
  }
  const prior=lines.join('');
  assert.equal(sha(prior),pin.beforeSHA256,file+' exact prior bytes');
  return prior;
}

export function invertPresentationFunctions(actual){
  actual=invertCorrectionFunctions(actual);
  const prior={...actual};
  for(const [name,pin] of Object.entries(presentationPin.functions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===pin.afterSHA256)prior[name]=pin.before;
  }
  return prior;
}
