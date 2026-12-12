// Synthetic families only. Assertions deliberately print booleans/counts, never identities or secret material.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {lokalerSpeicher} from '../../src/module/speicher.mjs';
import {startcodeAusstellen,ersteAnmeldung,anmelden} from '../../src/module/konto.mjs';
import {kindAnlegen,abgleichMitVerbindungen,verbindungen} from '../../src/module/einladung.mjs';
import {newEvent} from '../../src/module/ereignisse.mjs';
import {derive} from '../../src/module/ableitung.mjs';
const PW='Puffin-Lake-Moss-4857', R=1000, DAY='2026-12-12';
export async function syntheticWorld(){
 let time=Date.UTC(2026,11,12,8), seq=0;
 const storage=lokalerSpeicher({now:()=>time}), now=()=>time+=60000;
 function device(account){
  const id='d_fixture'+(++seq), m=new Map(), a={getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v))};
  a.setItem('bq2_evDevice',JSON.stringify(id));
  const g={account,id,a,z:storage.geraet(id),
   sync:()=>abgleichMitVerbindungen({ablage:a,zugang:g.z,konten:[account],now:now(),heute:DAY}),
   connections:()=>verbindungen({ablage:a,konto:account,now:time}),
   childLog:child=>JSON.parse(a.getItem('bq2_'+child+'__events')||'[]'),
   ownLog:()=>JSON.parse(a.getItem('bq2_personEvents')||'{}')[account.kennung]||[],
   ownState:()=>derive(g.ownLog(),{now:time}),
   write(type,payload,child){
    const e=newEvent({type,payload,author:account.kennung,device:id,at:new Date(now()).toISOString()});
    if(type==='person_set'){const all=JSON.parse(a.getItem('bq2_personEvents')||'{}');all[account.kennung]=(all[account.kennung]||[]).concat(e);a.setItem('bq2_personEvents',JSON.stringify(all));}
    else{const k='bq2_'+child+'__events';a.setItem(k,JSON.stringify(g.childLog(child).concat(e)));}
    return e;
   }};
  return g;
 }
 async function redeem(qr){return device(await ersteAnmeldung({zugang:storage.geraet('d_register'),code:qr.code,passwort:PW,runden:R,now:now()}));}
 const admin=await redeem(await startcodeAusstellen({zugang:storage.geraet('d_tool'),art:'admin',anmeldename:'fixture.admin',now:now()}));
 async function family(suffix){
  const p=await redeem(await startcodeAusstellen({zugang:admin.z,aussteller:admin.account,art:'parent',anmeldename:'fixture.parent.'+suffix,now:now()}));await p.sync();
  const c=await redeem(await kindAnlegen({zugang:p.z,ablage:p.a,konto:p.account,anmeldename:'fixture.child.'+suffix,anzeigename:'Shared child',now:now()}));
  await c.sync();await p.sync();await c.sync();return{p,c};
 }
 return{family,device,admin,time:()=>time,now,storage,async other(g){return device(await anmelden({zugang:storage.geraet('d_second'),anmeldename:g.account.anmeldename,passwort:PW,runden:R}));}};
}
test('Synthetic baseline: two families with equal child labels retain boundaries and own metadata syncs to a second device',async()=>{
 const w=await syntheticWorld(), A=await w.family('a'), B=await w.family('b'), second=await w.other(A.p);await second.sync();
 const before=JSON.stringify(A.p.connections()), otherBefore=JSON.stringify(B.p.connections());
 assert.ok(A.p.childLog(A.c.account.kennung).some(e=>e.payload.value==='Shared child'));
 assert.ok(B.p.childLog(B.c.account.kennung).some(e=>e.payload.value==='Shared child'));
 A.p.write('profile_set',{field:'name',value:'Shared renamed child'},A.c.account.kennung);
 A.p.write('person_set',{field:'muted',value:true});await A.p.sync();await second.sync();await B.p.sync();
 assert.ok(JSON.stringify(A.p.connections())===before);assert.ok(JSON.stringify(B.p.connections())===otherBefore);
 assert.equal(second.ownState().muted,true);
 assert.equal(B.p.childLog(A.c.account.kennung).length,0);assert.equal(A.p.childLog(B.c.account.kennung).length,0);
 const foreign=A.p.write('profile_set',{field:'name',value:'Forbidden'},B.c.account.kennung);await A.p.sync();await B.p.sync();
 assert.equal(B.p.childLog(B.c.account.kennung).some(e=>e.id===foreign.id),false);
 assert.equal(B.p.childLog(B.c.account.kennung).some(e=>e.payload.value==='Shared child'),true);
});
test('Synthetic display names: equal adult labels, second-device rename/clear and unchanged family identity',async()=>{
 const w=await syntheticWorld(), A=await w.family('c'), B=await w.family('d'), second=await w.other(A.p);await second.sync();
 const aBefore=JSON.stringify(A.p.connections()),bBefore=JSON.stringify(B.p.connections());
 for(const g of[A.p,B.p])g.write('person_set',{field:'displayName',value:'Shared parent'});
 await A.p.sync();await B.p.sync();await second.sync();
 assert.equal(second.ownState().displayName==='Shared parent',true);
 A.p.write('person_set',{field:'displayName',value:'Admin <img src=x onerror=alert(1)> & "'});await A.p.sync();await second.sync();await B.p.sync();
 assert.equal(second.ownState().displayName===A.p.ownState().displayName,true);
 assert.equal(B.p.ownState().displayName==='Shared parent',true);
 assert.equal(JSON.stringify(A.p.connections())===aBefore,true);assert.equal(JSON.stringify(B.p.connections())===bBefore,true);
 assert.equal(A.p.childLog(A.c.account.kennung).some(e=>e.type==='person_set'),false);
 A.p.write('person_set',{field:'displayName',value:''});await A.p.sync();await second.sync();
 assert.equal(second.ownState().displayName,'');
 assert.equal(JSON.parse(B.p.a.getItem('bq2_personEvents')||'{}')[A.p.account.kennung]===undefined,true);
});
test('Synthetic invitation wrappers carry an optional label into the invited account, preserving username and family',async()=>{
 const {anmElternEinladen,anmAdminElternEinladen}=await import('../../src/module/anmeldung.mjs');
 const w=await syntheticWorld(),{p}=await w.family('e');
 const qr=await anmElternEinladen({zugang:p.z,ablage:p.a,konto:p.account,anmeldename:'fixture.invited',anzeigename:'Shared parent',now:w.now()});
 const invited=await ersteAnmeldung({zugang:w.storage.geraet('d_invited'),code:qr.code,passwort:PW,runden:R,now:w.now()});
 assert.equal(invited.displayName==='Shared parent',true);assert.equal(invited.anmeldename==='fixture.invited',true);assert.equal(invited.familie.person===p.connections().familie,true);
 const adminQr=await anmAdminElternEinladen({zugang:w.admin.z,ablage:w.admin.a,konto:w.admin.account,anmeldename:'fixture.founder',anzeigename:'Shared parent',now:w.now()});
 const founder=await ersteAnmeldung({zugang:w.storage.geraet('d_founder'),code:adminQr.code,passwort:PW,runden:R,now:w.now()});
 assert.equal(founder.displayName==='Shared parent',true);assert.equal(founder.anmeldename==='fixture.founder',true);
});
