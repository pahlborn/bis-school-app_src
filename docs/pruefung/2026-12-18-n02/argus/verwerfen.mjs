// V1-Grenze. Beabsichtigtes und verspätetes Verwerfen mit den echten Schreibfunktionen erzeugen.
import {assert,vm,valid,derive,emit,now} from './basis.mjs';
function remove(t,id){
 t.app.ctx.confirm=()=>true;
 t.g('parentAccess=true;');t.g('discardSheet')(id);
 return t.events().findLast(e=>e.type==='sheet_discarded');
}
for(const shift of [1,0]){
 const offline=vm('test',476,0,{},true,{seite:true}),backup=vm('test',477,shift,{},true);
 const a=offline.g('buildSheet')(['numbers']),b=backup.g('buildSheet')(['round']);
 const parent=vm('test',478,100);
 parent.g('parentAccess=true;');parent.g('replaceBackupData')(backup.g('backupData')());
 const e=valid([...offline.events(),...parent.events()]);
 assert.equal(derive(e,{now}).sheets[0].items[0].q.world,'round');
 await offline.uhr.vor(200);
 const old=remove(offline,a.id);
 const refreshed=vm('test',480,200,{bq2_events:JSON.stringify(e),bq2_evDevice:JSON.stringify(old.device)},false,{seite:true});
 const intended=remove(refreshed,b.id);
 const state=derive(valid([...e,old]),{now});
 const withoutID=x=>{const y=structuredClone(x);delete y.id;return y;};
 const same=intended&&JSON.stringify(withoutID(old))===JSON.stringify(withoutID(intended));
 emit('discardAfterRestore',{shift,sameSheetId:a.id===b.id,payload:Object.keys(old.payload),differentEventIds:intended?.id!==old.id,
  identicalExceptEventId:same??null,lateLeaves:state.sheets.length,intentionalLeaves:refreshed.get('sheets').length,
  beforeRestoreKnown:e.some(x=>x.type==='sheet_created'&&x.payload.sheet===b.id)});
}
console.log('end',new Date().toISOString());
