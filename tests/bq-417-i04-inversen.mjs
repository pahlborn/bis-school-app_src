import {withoutI05} from './bq-417-i05-inversen.mjs';
// #473 R56 · I04. Restore only the approved deltas to 0e5de0e before
// applying the unchanged I03 and E1 comparisons. No fuzzy matching.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const sha=text=>createHash('sha256').update(text).digest('hex');
const changes={
  kontoBlattHTML:[
    '9952f08243e0ef08266088006bb95725f7cc6ece85713d41b115ebb2d10b52d6',
    'c38693521e755b2a1301fce3816911b5fbc7d505b9d522497f1ab60b468dffa8',
    '${b.fertig||b.weg?\'\':`<button type="button" class="bq-button btn" id="kQrWeg">',
    '||b.weg',
  ],
  scopedSyncRejections:[
    'c7a1bc7de6b53f70dc1a816ff2a6cf2be25a6029c23d5fc9d32d1d96d3ab17b4',
    'cb576fdb5cdb7c77df7bb3bd7518afcc02aa3e1468e0b2ddb2785c266f1d33a5',
    'currentSyncRejections(localStorage,syncDiagnosticAreas(),true)',
    ',true',
  ],
};
function revert(text,[,,match,added]){
  assert.equal(text.split(match).length,2);
  return text.replace(match,()=>match.replace(added,''));
}
export function invertI04Functions(actual){
  const result={...actual};
  if(Object.hasOwn(actual,'syncRejectionsHTML'))
    result.syncRejectionsHTML=withoutI05('syncRejectionsHTML',actual.syncRejectionsHTML);
  for(const [name,edit] of Object.entries(changes)){
    const text=actual[name];
    if(typeof text!=='string'||sha(text)!==edit[0])continue;
    result[name]=revert(text,edit);
    assert.equal(sha(result[name]),edit[1],name);
  }
  return result;
}
export function withoutI04(file,source){
  if(file==='index.html')source=withoutI05(file,source);
  if(file==='index.html'&&sha(source)==='4e4fe99de46391b832f5e2a945151d754580315d50702caae43c50b10a4f6b58'){
    for(const edit of Object.values(changes))source=revert(source,edit);
    assert.equal(sha(source),'caa6e88ea03dbb2c9f0a229072a92b10d790bc6ec466cb138a922da55e43de2a');
  }
  if(file==='src/module/ansichtszustand.mjs'&&sha(source)==='1feae93c004f65c24e211d19a3a67871e3f614f536353b5d5493d182edcd1f71'){
    const lines=source.split('\n');
    // Exactly the changed two lines of currentSyncRejections and the
    // twelve inserted lines in observeSyncRejections. Keep every neighbour.
    lines.splice(162,8,'export function currentSyncRejections(storage,allowedAreas=new Set()){',
      "  const observed=syncObservationRead(storage);return observed?observed.aktuell.filter(v=>v&&typeof v==='object'&&allowedAreas.has(v.bereich)):[];");
    lines.splice(145,12);
    source=lines.join('\n');
    assert.equal(sha(source),'f68d272f1b6798cb7c7b93ccb8d4d4b6142464824717bec49f430740e0c11f1f');
  }
  return source;
}
