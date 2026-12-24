// F-007 / R62 · Exactly the nonempty BQ-3002 explanation and row status.
// Undo only on the approved whole file or whole function, then verify every I04 byte.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const sha=s=>createHash('sha256').update(s).digest('hex');
const copy=[
  ["Hier sehen Sie, was nicht übernommen wurde.", "Beim zuletzt beobachteten Abgleich wurden Einträge nicht übernommen."],
  ["This shows what wasn’t accepted.", "Entries were not accepted during the last observed sync."],
  ["Beim Abgleich zurückgewiesen.", "Beim zuletzt beobachteten Abgleich zurückgewiesen."],
  ["Rejected during sync.", "Rejected during the last observed sync."],
];
const references={
  'index.html':['4b2bb70e91673b2270cc0d6cba82bce7ce8c35732db86b4e7b4de0439f3cddb4','4e4fe99de46391b832f5e2a945151d754580315d50702caae43c50b10a4f6b58'],
  syncRejectionsHTML:['feb0e3a5bc523d985bd07fe8dc0d0a0aa114e990bf0b60a8c060aa5a4a02d6c9','5e1d32bde0de9ddb5e70ee0f4735c3dcec5356546ed6bef885188f20522a2d82'],
};

export function withoutI05(key,source){
  const pair=Object.hasOwn(references,key)&&references[key];
  if(!pair||typeof source!=='string'||sha(source)!==pair[0])return source;
  for(const [approved,previous] of copy){
    assert.equal(source.split(approved).length,2);
    source=source.replace(approved,previous);
  }
  assert.equal(sha(source),pair[1],'exact I04 '+key);
  return source;
}
