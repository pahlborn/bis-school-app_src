import {readFileSync} from 'node:fs';
import * as obs from '../ui010d/src/module/ansichtszustand.mjs';
import {anmAbschluss} from '../ui010d/src/module/anmeldung.mjs';
import {bereicheFuer} from '../ui010d/src/module/bereiche.mjs';
import {activeGrantFor} from '../ui010d/src/module/rechte.mjs';
const a=readFileSync('../ui010d/index.html','utf8').split('\n'),clip=(lo,hi)=>a.slice(lo-1,hi).join('\n');
const mem=new Map(),storage={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v)},now=Date.parse('2026-12-18T16:42:00Z');
const k={kennung:'p_T',art:'teacher',pub:{}},child={id:'p_A',role:'student'},g={id:'G',scope:['learning'],from:'2026-12-18',until:'2026-12-18',grantee:k.kennung},s={stand:'bestaetigt',letzter:now};
const env={pad:n=>String(n).padStart(2,"0"),...obs,activeGrantFor,bereicheFuer,accountsOn:()=>true,KONTO_UI:true,parentAccess:true,adultUser:{user:'t'},kontoIch:()=>k,accByRef:q=>q.id?child:{id:k.kennung},kontoVerb:()=>({kinder:[],eltern:[]}),APP_ACCOUNTS:{users:[child]},kidRead:()=>[g],dayKey:()=>'2026-12-18',localStorage:storage,PL:()=>'de',kontoStatus:s,kontoNeuAnmelden:()=>null,kontoKindPendingHinweise:()=>[],parentLoadNotice:null,parentSyncReason:()=>'(Grund)'};
const api=Function(...Object.keys(env),[clip(7095,7103),clip(7290,7312),clip(9367,9400),'return {syncDiagnosticAreas,scopedSyncRejections,kontoZeileHTML}'].join('\n'))(...Object.values(env));
const person='person:p_T',learn='kind:lern:p_A',school='schule:p_A';
const good={ok:true,vollstaendig:true,ohneSchluessel:0,verworfen:[]},r=(...ids)=>({bereiche:Object.fromEntries([person,...ids].map(x=>[x,{...good,verworfen:ids.filter(i=>i===x).map(bereich=>({bereich,grund:'format'}))}])),verworfen:ids.map(bereich=>({bereich,grund:'format'}))});
function run(...rs){const b=obs.beginSyncRejectionObservation(storage);for(const v of rs)obs.observeSyncRejections(storage,v,now);const out=obs.finishSyncRejectionObservation(storage,b,now,true),last=rs.at(-1),bericht={...last,verworfen:[...out.verworfen,...last.verworfen]};console.log({abschluss:anmAbschluss({konto:k,ablage:storage,bericht,now}),entries:out.verworfen.length});}
function log(label){const rows=api.scopedSyncRejections();console.log(label,rows.map(x=>x.bereich),obs.syncRejectionDetails(storage,api.syncDiagnosticAreas(),rows).length,api.kontoZeileHTML().split('<')[0]);}
console.log('synthetisch, UTC, Lehrer mit aktiver Lernfreigabe',api.syncDiagnosticAreas());
run(r());log('A');s.stand='laeuft';log('B');s.stand='bestaetigt';run(r(learn,school),r(learn,school));log('C');g.revokedAt='now';log('D');delete g.revokedAt;
run(r(person));s.fehler='unvollstaendig';log('E');const old=api.scopedSyncRejections()[0];obs.acknowledgeSyncRejections(storage,k.kennung,[old]);log('F');console.log('resolved',obs.syncRejectionResolved(storage,old));run(r(learn));delete s.fehler;log('G');console.log('resolved',obs.syncRejectionResolved(storage,old));const remain=api.scopedSyncRejections()[0];run(r());log('H');console.log('resolved learn',obs.syncRejectionResolved(storage,remain));
