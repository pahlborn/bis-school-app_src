// N02 Z04. Gleiche Prüfungen wie vor dem Umstieg auf dialog. Die Steuerdateien bleiben unverändert.
// node klick.mjs STAND ALT ablauf|dialog|verwerfen
import {readFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
const test=process.argv[4];
assert(['ablauf','dialog','verwerfen'].includes(test));
const old=readFileSync(new URL(test+'.mjs',import.meta.url),'utf8');
const press=`
 const dlg=t.app.ctx.document.body.querySelector('dialog#discardSheetDlg');
 if (dlg) {
  assert(dlg.open);
  if (!t.app.ctx.confirm()) throw Error('Bestätigung fehlt');
  const button=t.app.ctx.document.body.querySelector('dialog [data-confirm-discard]');assert(button);
  button.click();assert(!dlg.open);assert(!dlg.parentNode);
 }
`;
const source=old.replace("'./basis.mjs'",JSON.stringify(new URL('basis.mjs',import.meta.url).href))
 .replace("t.g('discardSheet')(id);","t.g('discardSheet')(id);"+press);
assert.equal(source.split(press).length,2);
console.log(test,'Bestätigung bei vorhandenem dialog per Klick. Testdatenwechsel beim Bestätigen.');
await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
