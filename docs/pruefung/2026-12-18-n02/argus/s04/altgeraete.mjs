// Alte Erzeuger und erster lokaler Stand ohne Protokoll. Kein erfundenes V1-Ereignis.
import {assert,mod,base,now,valid,derive,vm,emit} from '../abgabe/basis.mjs';
import {createHash} from 'node:crypto';
const {altStand,evProtokoll}=await mod('lesen');
const sha=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const original=vm('live',476,0,{},true),a=original.g('buildSheet')(['numbers']);
const init={sheets:original.get('sheets'),sheetNo:original.g('store').get('sheetNo',0)};
const raw={bq2_sheetNo:JSON.stringify(init.sheetNo),bq2_sheets:JSON.stringify(init.sheets)};
const makeLog=(seed,old=false)=>{const t=vm('test',seed,0,{},old),paper=t.g('buildSheet')(['numbers']);return {paper,log:t.events()};};
const same=makeLog(476,true),different=makeLog(477,true);
emit('initial',{sameId:a.id===same.paper.id,id:a.id,no:a.no,time:new Date(base).toISOString(),sameFields:sha(a)===sha(same.paper),sameHash:sha(a),newHash:sha(same.paper),otherHash:sha(different.paper)});
assert.equal(a.id,same.paper.id);assert.equal(a.id,different.paper.id);
const answer=vm('test',481,200,raw,true);
answer.g('startSheetRound')(a.id);answer.g('showWorked')();
assert(answer.events().some(e=>e.type==='sheet_result'));
function remove(t){t.g('parentAccess=true;');t.app.ctx.confirm=()=>true;t.g('discardSheet')(a.id);assert(t.events().some(e=>e.type==='sheet_discarded'));return t.events();}
const late=remove(vm('test',482,200,raw,true,{seite:true}));
const early=remove(vm('test',483,-100,raw,true,{seite:true}));
const shifted=vm('test',484,-100,raw,true);
for(let i=0;i<8;i++){shifted.g('buildSheet')(['round']);await shifted.uhr.vor(1);}
const shape=s=>({targets:s.sheets.filter(sh=>sh.id===a.id).map(sh=>sh.items[0].res??'-'),slots:s.attempts.filter(x=>x.sheet===a.id+':0').length});
for(const [kind,first] of [['discard',early],['evicted',shifted.events()]])for(const [scenario,other] of [['same',same],['different',different]])for(const [action,last] of [['discard',late],['result',answer.events()]]){
 const input=valid([...first,...other.log,...last]),basis=()=>altStand(init),opts={now,base:{upTo:'1970-01-01T00:00:00.000Z',state:basis()}};
 const read=ep=>shape(derive(ep,opts));
 const before=read(valid([...first,...other.log])),full=read(input);
 const p=evProtokoll({laden:()=>[],speichern:()=>{},basis,now:()=>now});p.stand();
 for(const ev of input){p.schreiben([...p.liste(),ev]);p.stand();}
 const inc=shape(p.stand());
 assert.deepEqual(full,inc);assert.deepEqual(full,read([...input,...input].reverse()));
 const t=vm('test',485,5000,{...raw,bq2_events:JSON.stringify(input)});
 const viaApp=shape({sheets:t.get('sheets'),attempts:t.get('attempts')});
 assert.equal(sha(viaApp),sha(full));
 const blocked=t.g('sheetHistory()').blocked.has(a.id);
 const trace=input.filter(ev=>['sheet_created','sheet_result','sheet_discarded'].includes(ev.type)&&ev.payload.sheet===a.id).map(ev=>[ev.type,ev.at,ev.device]);
 emit('trace',{kind,scenario,action,digest:sha([init,input]),trace,before,full,blocked,safe:sha(full)===sha(before)&&blocked});
}
console.log('end',new Date().toISOString());
