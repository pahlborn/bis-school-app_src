"""Generate variants for the replacement of native confirm with the sheet dialog."""
from pathlib import Path
src=Path(__file__).parent
for name in ['tab','tabraw','grades','sheets','late']:
 orig=(src/(name+'.mjs')).read_text()
 def section(b,e,code):
  return orig[:orig.index(b)]+code+'\n'+orig[orig.index(e,orig.index(b)):]
 if name=='tab':
  script=section(" const dlg=page.waitForEvent", " await page.reload();", """ await action.click();
 const real=el('#discardSheetDlg[open]');await real.waitFor();
 await other.locator('#answerBtn').click();
 saved=await loaded();
 assert.deepEqual(saved,[['no'],[sheet.id+':0']]);
 await real.locator('[data-confirm-discard]').click();
 await real.waitFor({state:'hidden'});await page.waitForTimeout(900);""")
 if name=='tabraw':
  script=section(" const dlg=page.waitForEvent", " await page.waitForTimeout(900);", """ await action.click();
 const real=el('#discardSheetDlg[open]');
 const opened=await real.isVisible();
 if(opened){
   if(!early)await save();
   evidence.visibleDialog=(await real.innerText()).slice(0,240);
   await real.locator(cancel?'[data-cancel-discard]':'[data-confirm-discard]').click();
   await real.waitFor({state:'hidden'});
 }else assert.ok(early);""").replace('dialog:!!real,after,...evidence','dialog:opened,reloaded:after,...evidence')
 if name=='late':
  script=section(' // A real native confirmation.', ' const result=await read(),expected=',""" await button.click();
 const dialog=el('#discardSheetDlg[open]');await dialog.waitFor();
 const dialogs=await dialog.count();
 if(name!=='cancel')await put(a,{sheets:update});
 await dialog.locator(name==='cancel'?'[data-cancel-discard]':'[data-confirm-discard]').click();
 await dialog.waitFor({state:'hidden'});await page.waitForTimeout(350);
 if(name==='confirm-added')await button.waitFor({state:'detached'});""")
 if name=='sheets':
  script=section(" page.on('dialog'",' const next=await rec();',""" const previous=await rec();
 if(action){
   await drop.click();
   const dialog=el('#discardSheetDlg[open]');await dialog.waitFor();
   dialogs=await dialog.count();await dialog.locator('[data-confirm-discard]').click();
   await dialog.waitFor({state:'hidden'});await page.waitForTimeout(350);
   if(!dupe)await drop.waitFor({state:'detached'});
 }""")
 if name=='grades':
  script=section("  page.on('dialog'",'  const after=await state();',"""  await drop.click();
  const dialog=el('#discardSheetDlg[open]');
  if(await dialog.isVisible()){
    dialogs=await dialog.count();await dialog.locator('[data-confirm-discard]').click();await dialog.waitFor({state:'hidden'});
  }
  await page.waitForTimeout(350);
  if(name==='same-child-id')await drop.waitFor({state:'detached'});""")
 assert script!=orig
 (src/(name+'-dialog.mjs')).write_text(script)
