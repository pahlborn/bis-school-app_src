import assert from 'node:assert/strict';

// 003 · Regular Help opens compactly. Deep links and Back have their own reading state.
export async function compactHelp(page){
  for(const id of ['pFirstSteps','pLearnMore']){
    const section=page.locator('#'+id);
    assert.equal(await section.evaluate(e=>e.matches('details.phelp-section:not([open])')),true,id);
    assert.equal(await section.locator(':scope > summary').isVisible(),true,id);
    assert.equal(await section.locator('a').first().isVisible(),false,id);
  }
}

export async function openHelpSection(page,id){
  const section=page.locator('details.phelp-section#'+id);
  if(!await section.evaluate(e=>e.open))await section.locator(':scope > summary').click();
  assert.equal(await section.evaluate(e=>e.open),true,id);
  assert.equal(await section.locator('a').first().isVisible(),true,id);
}
