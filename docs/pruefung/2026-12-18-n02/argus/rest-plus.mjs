// Actual old app events and backup paths. A late result must not alter another restored task at that index.
import {assert,vm,valid,key,derive,emit,now} from './basis.mjs';
for(const action of ['result','discard'])for(const distinct of [true,false]){
 const source=vm('test',476,0,{},true,{seite:true}),other=vm('test',477,+distinct,{},true);
 const a=source.g('buildSheet')(['numbers']),b=other.g('buildSheet')(['round']);
 assert.equal(a.id===b.id,!distinct);
 await source.uhr.vor(200);
 if(action==='result'){source.g('startSheetRound')(a.id);source.g('showWorked')();}
 else{source.app.ctx.confirm=()=>true;source.g('parentAccess=true;');source.g('discardSheet')(a.id);}
 const backup=other.g('backupData')();
 const parent=vm('test',478,100);
 parent.g('parentAccess=true;');
 parent.g('replaceBackupData')(backup);
 const log=valid([...source.events(),...parent.events()]),s=derive(log,{now});
 const restore=log.filter(e=>e.type==='restore_state').find(e=>e.payload.field==='learning');
 assert.equal(restore.payload.state.sheets[0].id,b.id);
 const row=s.attempts.find(e=>e.sheet),it=s.sheets[0]?.items[0];
 if(action==='discard'){emit('restoreDiscard',{distinct,order:log.map(e=>e.type),preserved:s.sheets.length===1});continue;}
 const visible=vm('test',479,5000,{bq2_events:JSON.stringify(log)});
 assert.equal(visible.get('sheets')[0].items[0].res,it.res);
 emit('restoreLate',{distinct,order:log.map(e=>e.type),a:a.items[0].q.world,b:b.items[0].q.world,restored:it.q.world,res:it.res,slot:row?.skill,
   due:s.due.map(d=>d.q.world),recIsOriginal:it.rec?.due===key(a.items[0].q),recIsRestored:it.rec?.due===key(it.q),ok:!it.res&&!row});
}
console.log('end',new Date().toISOString());
