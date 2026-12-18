// PI 07 D-US05. A visible screen is not evidence that local and peer
// revisions match. Use the actual encrypted synthetic transport once.
import assert from 'node:assert/strict';
import {actualSync} from './lieferung6-e1-hilfen.mjs';

export async function confirmed(page){
  const result=await actualSync(page);
  assert.ok(result?.bericht,'a completed exchange is required');
  assert.deepEqual(result.bericht.verworfen||[],[],'no rejected entries');
  const areas=result.bericht.bereiche;
  const revision=await page.evaluate(()=>window.__step2.syncRevision());
  // a4e59f2 and 0aa8c05 predate anmAbschluss and its completeness
  // flag. Check their concrete error/counter fields and the shared event IDs.
  const {legacy,keys}=await page.evaluate(()=>window.__step2.requiredAreas());
  assert.ok(keys.length>=4,'one family with at least one child');
  const scope=legacy?new Set([...keys,...Object.keys(areas)]):keys;
  for(const name of scope){
    const a=areas[name];
    assert.ok(a,'missing required '+name.split(':')[0]);
    assert.ok(a.ok&&!a.fehler&&!a.ausgelassen&&!a.ohneSchluessel&&!a.zurueckgehalten&&
      !a.veraltet&&!a.erneuerungOffen&&!a.verworfen.length&&
      (legacy?!Object.hasOwn(a,'vollstaendig'):a.vollstaendig===true),JSON.stringify({name:name.split(':')[0],a,revision}));
  }
  assert.ok(legacy||revision.state==='bestaetigt',JSON.stringify(revision));
  assert.ok(revision.at>0&&!revision.error&&!revision.busy&&!revision.pending,JSON.stringify(revision));
  return revision;
}

async function childFacts(page,id){
  return page.evaluate(id=>{
    const f=window.__step2,log=JSON.parse(localStorage.getItem('bq2_'+id+'__events')||'[]');
    return {name:f.read('name',''),mode:f.read('focusMode','auto'),selection:f.manualSelection(),
      school:f.schoolData()?.tasks.map(t=>t.std),
      events:log.filter(e=>['profile_set','school_evaluation','setting_set','list_set'].includes(e.type)).map(e=>e.id).sort()};
  },id);
}

export async function sameChildRevision(parent,child){
  await confirmed(parent);
  const id=await parent.evaluate(()=>window.__step2.selectedId());
  assert.ok(id);
  const expected=await childFacts(parent,id);
  assert.equal(expected.name,'Synthetic Child');
  assert.equal(expected.mode,'manual');
  assert.deepEqual(expected.school,[{'M-N1':'C'}]);
  assert.ok(expected.events.length>=4,'profile, assessment and manual choice');
  await confirmed(child);
  assert.equal(await child.evaluate(()=>window.__step2.activeChild()),id);
  assert.deepEqual(await childFacts(child,id),expected,'same child, settings and assessment events');
  return expected;
}

export const cardProperties=['display','gap','paddingTop','paddingBottom','paddingLeft','paddingRight','fontFamily','fontSize','fontWeight','lineHeight','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopColor','backgroundColor','color','borderRadius','boxShadow','marginTop','marginBottom'];
