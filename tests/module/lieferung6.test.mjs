import {test} from 'node:test';
import assert from 'node:assert/strict';
import {unreadSyncRejections,acknowledgeSyncRejections} from '../../src/module/ansichtszustand.mjs';
const storage=()=>{const data=new Map();return{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)};};
const record={bereich:'person:synthetic',grund:'unterschrift',id:'synthetic-entry',am:'2026-12-07T10:00:00.000Z'};
test('L6 reading receipt preserves history, actor boundary and new identities at unchanged count',()=>{
 const s=storage(),list=[record];s.setItem('bq_abgleichVerworfen',JSON.stringify(list));const saved=s.getItem('bq_abgleichVerworfen');
 assert.equal(unreadSyncRejections(s,'parent-a',list).length,1);assert.equal(acknowledgeSyncRejections(s,'parent-a',list),true);assert.equal(unreadSyncRejections(s,'parent-a',list).length,0);
 assert.equal(s.getItem('bq_abgleichVerworfen'),saved);assert.equal(unreadSyncRejections(s,'parent-b',list).length,1);
 for(const field of['id','grund','am']){const next=[{...record,[field]:record[field]+'-new'}];assert.equal(unreadSyncRejections(s,'parent-a',next).length,1,field+' replacement at unchanged count');}
 assert.equal(unreadSyncRejections(s,'parent-a',[record,record]).length,1,'each occurrence needs a receipt');
 assert.equal(acknowledgeSyncRejections(s,'parent-a',[record,record]),true);assert.equal(unreadSyncRejections(s,'parent-a',[record,record]).length,0);
 assert.equal(unreadSyncRejections(s,'parent-a',[record,record,record]).length,1);
});
test('L6 a denied local write cannot claim success; absent/malformed receipts remain unread',()=>{
 const s={getItem:()=>'{',setItem:()=>{throw Error('synthetic unavailable storage');}};
 assert.equal(acknowledgeSyncRejections(s,'parent',[record]),false);assert.equal(unreadSyncRejections(s,'parent',[record]).length,1);assert.equal(acknowledgeSyncRejections(s,null,[record]),false);
});
test('L6 capped history1000: rollover with one new row is unread despite the same total',()=>{
 const s=storage(),list=Array.from({length:1000},(_,i)=>({...record,id:'synthetic-entry-'+i,am:new Date(Date.UTC(2026,11,7,10,0,i)).toISOString()}));
 assert.equal(acknowledgeSyncRejections(s,'parent',list),true);assert.equal(unreadSyncRejections(s,'parent',list).length,0);
 const next=[...list.slice(1),{...record,id:'synthetic-entry-1000',am:'2026-12-07T10:17:00.000Z'}];assert.equal(next.length,list.length);assert.equal(unreadSyncRejections(s,'parent',next).length,1);assert.equal(acknowledgeSyncRejections(s,'parent',next),true);assert.equal(unreadSyncRejections(s,'parent',next).length,0);
});
