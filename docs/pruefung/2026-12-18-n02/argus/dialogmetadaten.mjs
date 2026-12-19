// Kleine Nachprüfung zum Sprachattribut und zur Beschriftung im N02-Dialog.
import {assert,vm,a,emit} from './basis.mjs';
const day='2026-12-18',id='2026-12-18-mxsxrpc0';
const one={id,day,no:1,writing:'en',items:[{q:a,res:null}]};
for(const bauart of ['live','test'])for(const lang of ['de','en']){
 const t=vm(bauart,476,10,{bq2_sheets:JSON.stringify([one])},false,{seite:true});
 t.g('parentAccess=true;');t.g('setLang')(lang);
 const parentLang=t.g('PL()');
 t.g('discardSheet')(id);
 const body=t.app.ctx.document.body,dlg=body.querySelector('dialog#discardSheetDlg');
 assert(dlg?.open);const ok=body.querySelector('dialog [data-confirm-discard]');
 assert.equal(dlg.lang,parentLang==='de'?'de':'en-US');
 const ids=[dlg.getAttribute('aria-labelledby'),...dlg.getAttribute('aria-describedby').split(' ')];
 assert.equal(ids.length,3);for(const anchor of ids)assert.equal(dlg.querySelectorAll('#'+anchor).length,1);
 ok.click();assert(!dlg.open&&!dlg.parentNode);
 const left=t.get('sheets').length;assert.equal(left,0);
 emit('meta',{bauart,parentLang,lang:dlg.lang,ids,left});
}
console.log('end',new Date().toISOString());
