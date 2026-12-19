// N02 Z04. Kontrollierter Wechsel während des App-Dialogs in den VM-Bauarten.
import {assert,vm,a,b,event,key,valid,emit} from './basis.mjs';
const day='2026-12-18',id='2026-12-18-mxsxrpc0';
const creation=event('sheet_created',{sheet:id,day,no:1,writing:'en',items:[{q:a,res:null}]});
const one={id,day,no:1,writing:'en',items:[{q:a,res:null}]};
const accounts={version:2,users:[{id:'p_a',user:'synthetic-a',kind:'child'},{id:'p_b',user:'synthetic-b',kind:'child'},
 {id:'p_p',user:'synthetic-p',kind:'adult'}],guardians:[{child:'p_a',adult:'p_p'},{child:'p_b',adult:'p_p'}]};
const who=k=>({id:'p_'+k,user:'synthetic-'+k});
for(const bauart of ['live','test'])for(const kind of ['normal','cancel','escape','noAccess','preview','switch','answered','restore']){
 if(kind==='restore'&&bauart==='live')continue;  // Live hat kein Protokoll
 const test=bauart==='test',field=test?'events':'sheets',init=test?[creation]:[one];
 const keyA='bq2_p_a__'+field,keyB='bq2_p_b__'+field;
 const t=vm(bauart,476,10,{bq2_session:JSON.stringify(who('a')),[keyA]:JSON.stringify(init),[keyB]:JSON.stringify(init)},false,
  {seite:true,anpassen:h=>h.replace('/*BQ_KONTEN*/null',JSON.stringify(accounts))});
 assert.equal(t.g('childNs()'),'p_a');
 t.g('parentAccess=true;adultUser=accByRef({id:"p_p"});state.routeKidId="p_a";syncViewUser();');
 assert(t.g('parentTaskAccess')('p_a'));t.g('discardSheet')(id);
 const body=t.app.ctx.document.body,dlg=body.querySelector('dialog#discardSheetDlg');
 assert(dlg?.open);const ok=body.querySelector('dialog [data-confirm-discard]'),cancel=body.querySelector('dialog [data-cancel-discard]');
 assert(ok&&cancel);
 if(kind==='noAccess')t.g('parentAccess=false');
 if(kind==='preview')t.g('parentPreview={}');
 if(kind==='switch'){t.g('state.routeKidId="p_b";syncViewUser();');assert.equal(t.g('childNs()'),'p_b');}
 if(kind==='answered'){
  const updated=test?valid([creation,event('sheet_result',{day,sheet:id,qid:key(a),index:0,res:'no'},2)]):[{...one,items:[{q:a,res:'no'}]}];
  t.app.setzen(keyA,updated);
 }
 if(kind==='restore'){
  const two={...one,items:[{q:b,res:null}]};
  const restore=event('restore_state',{field:'learning',state:{sheets:[two]}},2);
  t.app.setzen(keyA,valid([creation,restore]));
 }
 if(kind==='cancel')cancel.click();else if(kind==='escape')dlg.dispatchEvent({type:'cancel',preventDefault(){}});else ok.click();
 assert(!dlg.open&&!dlg.parentNode);
 ok.click(); // alter Handler eines bereits geschlossenen Dialogs
 if(kind==='preview')t.g('parentPreview=null');
 const leftB=kind==='switch'?t.get('sheets').length:null;
 if(kind==='switch')t.g('state.routeKidId="p_a";syncViewUser();');
 const left=t.get('sheets'),discards=test?t.events().filter(e=>e.type==='sheet_discarded').length:null;
 emit('modal',{bauart,kind,left:left.length,leftB,discards,result:left[0]?.items?.[0]?.res??null});
 assert.equal(left.length,kind==='normal'?0:1);
 if(test)assert.equal(discards,kind==='normal'?1:0);
 if(kind==='switch')assert.equal(leftB,1);
 if(kind==='answered')assert.equal(left[0].items[0].res,'no');
 if(kind==='restore'){assert.equal(left[0].items[0].q.prompt,b.prompt);assert.equal(t.g('waitingSheets')().length,0);assert(t.g('sheetsPageHTML')().includes('data-sheet-conflict'));}
}
console.log('end',new Date().toISOString());
