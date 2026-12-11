import assert from 'node:assert/strict';
export const criterionProperties=['display','gap','margin','padding','borderWidth','borderStyle','borderColor','borderRadius','backgroundColor','color','boxShadow','minWidth'];
const paint=(loc,props)=>loc.evaluate((e,props)=>Object.fromEntries(props.map(k=>[k,getComputedStyle(e)[k]])),props);
export async function assertC20Criterion(actual,reference){
 assert.equal(await actual.count(),1);assert.equal(await actual.evaluate(e=>e.tagName==='FIELDSET'&&e.classList.contains('bq-fieldset')),true,'actual semantic fieldset uses shared product component');
 assert.deepEqual(await paint(actual,criterionProperties),await paint(reference,criterionProperties),'executed original Guide fieldset recipe');
 const legend=actual.locator(':scope > legend'),refLegend=reference.locator(':scope > legend');
 assert.equal(await legend.count(),1);assert.deepEqual(await paint(legend,['fontWeight','padding','fontFamily','fontSize','lineHeight','color']),await paint(refLegend,['fontWeight','padding','fontFamily','fontSize','lineHeight','color']),'executed original Guide legend recipe');
 assert.deepEqual(await paint(actual,['gap','margin','padding']),{gap:'8px',margin:'0px',padding:'10px'});assert.deepEqual(await paint(legend,['fontWeight','padding']),{fontWeight:'800',padding:'0px 2px'});
}
