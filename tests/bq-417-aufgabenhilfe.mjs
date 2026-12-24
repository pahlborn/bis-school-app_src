import assert from 'node:assert/strict';

// 044 · The former three practice controls have one manual entry point.
// Test the actual route, not a direct link to a hidden Info panel.
export async function practiceManual(page,lang){
  const panel=page.locator('.pfmode');
  assert.equal(await panel.locator('.info-btn,[data-help]').count(),0);
  const link=panel.locator('#pPracticeManual');
  assert.equal(await link.innerText(),lang==='de'?'Mehr im Handbuch ›':'More in the manual ›');
  assert.equal(await link.getAttribute('data-parent-manual'),'practice-focus');
  await link.click();
  const chapter=page.locator('[data-manual-chapter="practice-focus"]');
  await chapter.waitFor();
  return chapter;
}

export async function returnFromPracticeManual(page){
  await page.locator('#pManualBack').click();
  await page.locator('.pfmode #pPracticeManual').waitFor();
}
