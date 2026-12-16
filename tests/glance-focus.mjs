// #457 · a newly registered child has no topic link until a focus is known.
// Use the normal parent events in the synthetic local family.
export async function selectRoundingFocus(page){
  await page.evaluate(()=>{
    const api=window.__step2||window.__fixModern;
    api.eventHook('list_set',{list:'focusManual',item:'round',on:true});
    api.eventHook('setting_set',{setting:'focusMode',value:'manual'});
    api.renderSheets();
  });
  await page.locator('#pGlance a[data-pquest="round"]').waitFor();
}
