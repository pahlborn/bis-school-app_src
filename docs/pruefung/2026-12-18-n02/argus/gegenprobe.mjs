// Eingrenzung des ersten fehlgeschlagenen Dialog-Tests mit zwei synthetischen Konten.
import {assert,vm,a,event,emit} from './basis.mjs';
const day='2026-12-18',id='2026-12-18-mxsxrpc0';
const creation=event('sheet_created',{sheet:id,day,no:1,writing:'en',items:[{q:a,res:null}]});
const accounts={version:2,users:[{id:'p_a',user:'synthetic-a',kind:'child'},{id:'p_b',user:'synthetic-b',kind:'child'},
 {id:'p_p',user:'synthetic-p',kind:'adult'}],guardians:[{child:'p_a',adult:'p_p'},{child:'p_b',adult:'p_p'}]};
const init={bq2_session:JSON.stringify({id:'p_a',user:'synthetic-a'}),bq2_p_a__events:JSON.stringify([creation]),bq2_p_b__events:JSON.stringify([creation])};
for(const adult of [false,true]){
 const t=vm('test',476,10,init,false,{seite:true,anpassen:h=>h.replace('/*BQ_KONTEN*/null',JSON.stringify(accounts))});
 t.g('parentAccess=true;');
 if(adult)t.g('adultUser=accByRef({id:"p_p"});');
 const acting=t.g('eventWho()')?.role??null;
 assert.equal(acting,adult?'parent':null);assert.equal(t.g('childNs()'),'p_a');
 const before=t.get('sheets');assert.equal(before[0].id,id);assert.equal(before.length,1);
 t.g('discardSheet')(id);
 const body=t.app.ctx.document.body;body.querySelector('dialog [data-confirm-discard]').click();
 const left=t.get('sheets').length,discards=t.events().filter(x=>x.type==='sheet_discarded').length;
 emit('actor',{adult,acting,sheet:id,at:creation.at,created:creation.id,left,discards});
 assert.equal(left,adult?0:1);assert.equal(discards,adult?1:0);
}
console.log('end',new Date().toISOString());
