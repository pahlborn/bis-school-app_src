import {invertUI010File,invertUI010Functions} from './ui-010-inversen.mjs';
// The historical source guards compare whole files, including unrelated bytes.
// Undo only the individually pinned #451 hunks on the exact authorized input.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
export const settingsPin=JSON.parse(readFileSync(new URL('./fixtures/settings-allowance.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');

export function invertSettingsFile(file,source){
  source=invertUI010File(file,source);
  const pin=settingsPin.files[file];
  if(!pin||sha(source)!==pin.afterSHA256)return source;
  const lines=source.match(/[^\n]*\n|[^\n]+$/g);
  for(const {start,count,before,digest} of [...pin.edits].reverse()){
    assert.equal(sha(lines.slice(start,start+count).join('')),digest,file+' exact settings hunk');
    lines.splice(start,count,before);
  }
  const prior=lines.join('');
  assert.equal(sha(prior),pin.beforeSHA256,file+' exact prior bytes');
  return prior;
}

export function invertSettingsFunctions(actual){
  actual=invertUI010Functions(actual);
  const prior={...actual};
  for(const [name,pin] of Object.entries(settingsPin.functions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===pin.afterSHA256)prior[name]=pin.before;
  }
  return prior;
}
