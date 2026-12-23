// #473 R56 · Synthetic observation and the existing per-parent reading receipt.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {withoutI04,invertI04Functions} from '../bq-417-i04-inversen.mjs';
import {observeSyncRejections,forgetSyncRejectionAreas,currentSyncRejections,
  unreadSyncRejections,acknowledgeSyncRejections,syncRejectionResolved} from '../../src/module/ansichtszustand.mjs';

const area='person:synthetic',other='kind:lern:synthetic';
const rejected={bereich:area,grund:'format',id:'synthetic'};
const ok={ok:true,vollstaendig:true,verworfen:[]};
const limited={ok:false,fehler:'limit',vollstaendig:false,verworfen:[]};
function fixture(){
  const data=new Map(),storage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)};
  const history=()=>storage.getItem('bq_abgleichVerworfen');
  storage.setItem('bq_abgleichVerworfen',JSON.stringify([{...rejected,id:'historical'}]));
  const observe=(areas,rows=[])=>observeSyncRejections(storage,{bereiche:areas,verworfen:rows},1800000000000);
  const unread=(allowed=[area],user='parent')=>unreadSyncRejections(storage,user,currentSyncRejections(storage,new Set(allowed),true));
  assert.deepEqual(unread(),[],'no import from admin history');
  const reject=()=>observe({[area]:{...ok,verworfen:[rejected]}},[rejected]).aktuell[0];
  const row=reject();
  return {storage,history,observe,unread,reject,row};
}
test('#495 F-007 · 429 and unrelated success keep exactly the unread authorized rejection',()=>{
  const {storage,history,observe,unread,row}=fixture(),saved=history();
  for(const outcomes of [{[area]:limited},{[other]:ok},{[area]:{...ok,vollstaendig:false}},
    {[area]:{...ok,ausgelassen:true}},{[area]:{...limited,fehler:'offline'}}]){
    observe(outcomes);
    assert.deepEqual(currentSyncRejections(storage,new Set([area])),[],'current transport had no new rejections');
    assert.deepEqual(unread(),[row]);
    assert.deepEqual(unread([other]),[]);
    assert.equal(syncRejectionResolved(storage,row),false);
    assert.equal(history(),saved);
  }
  observe({[area]:ok});
  assert.deepEqual(unread(),[]);
  assert.equal(syncRejectionResolved(storage,row),true);
  assert.equal(history(),saved);
});
test('#495 F-007 · Hide, permission loss, fresh observation and explicit removal stay distinct',()=>{
  const {storage,history,observe,unread,reject,row}=fixture(),saved=history();
  observe({[area]:limited});
  assert.equal(acknowledgeSyncRejections(storage,'parent',unread()),true);
  observe({[other]:ok});
  assert.deepEqual(unread(),[]);
  assert.deepEqual(unread([area],'other'),[row]);
  assert.deepEqual(unread([],'other'),[]);
  assert.equal(syncRejectionResolved(storage,row),false);
  assert.equal(history(),saved);
  const fresh=reject();
  assert.deepEqual(unread(),[fresh]);
  assert.notDeepEqual(fresh,row);
  observe({[area]:limited});
  assert.deepEqual(unread(),[fresh]);
  const retained=history();
  assert.equal(forgetSyncRejectionAreas(storage,[area]),true);
  assert.deepEqual(unread(),[]);
  assert.equal(history(),retained);
});
test('#473 I04 · reject mutations within and alongside both authorized changes',()=>{
  const read=file=>readFileSync(new URL('../../'+file,import.meta.url),'utf8');
  for(const [file,points] of [
    ['index.html',['b.fertig||b.weg?', 'id="kQrWeg"', 'syncDiagnosticAreas(),true)', 'function scopedRejectionCount(']],
    ['src/module/ansichtszustand.mjs',['delete status.offen;', 'if(includePending)', 'concat(aktuell).slice(-1000)', 'function syncRejectionResolved(']],
  ]){
    const source=read(file);
    assert.notEqual(withoutI04(file,source),source);
    assert.ok(withoutI04('other',source)===source);
    for(const point of points){
      const mutated=source.replace(point,point+' ');
      assert.ok(mutated!==source&&withoutI04(file,mutated)===mutated,point);
    }
  }
  for(const [name,point] of [['kontoBlattHTML','b.fertig||b.weg?'],['scopedSyncRejections','syncDiagnosticAreas(),true)']]){
    const body=read('index.html').match(new RegExp('^function '+name+'[(].*?^}', 'ms'))[0];
    const changed=body.replace(point,point+' ');
    assert.ok(invertI04Functions({[name]:body})[name]!==body);
    assert.ok(changed!==body&&invertI04Functions({[name]:changed})[name]===changed);
  }
});
