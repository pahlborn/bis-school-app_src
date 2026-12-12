// No DOM/reference edits. Scroll only through the browser's native viewport.
import assert from 'node:assert/strict';
export async function nativeViewport(page, component, file) {
  const theme = file.match(/-(light|dark)(?:-|\.jpg$)/)?.[1];
  assert.ok(theme, 'capture name binds requested theme');
  await page.waitForFunction(theme => document.documentElement.dataset.theme === theme, theme);
  assert.equal(await page.locator('#recCode,#recPw,#kCode,#kQr,#kontoNeuPw,#pwSuggestion').evaluateAll(xs => xs.some(e => e.checkVisibility())), false, 'secret-bearing UI refused');
  await page.evaluate(() => document.fonts.ready);
  const settings=await page.evaluate(()=>({preset:document.documentElement.dataset.preset,parentHead:document.documentElement.dataset.parentHead,palette:document.documentElement.dataset.palette}));
  assert.deepEqual(settings,{preset:'peter',parentHead:'child',palette:'honig'},'actual unchanged Honey/child-header preset');
  assert.equal(await component.count(), 1, 'unique actual target');
  assert.ok(await component.isVisible(), 'actual target visible');
  let anchor=component, anchorReason='named original component';
  if (/preview-(help|feedback)-.*-app-/.test(file)) { anchor=page.locator('#feedback');anchorReason='actual retained Help/feedback state';await anchor.scrollIntoViewIfNeeded();if(/preview-feedback-/.test(file))await page.locator('#nextBtn').scrollIntoViewIfNeeded(); }
  if (/worksheet-PDF-/.test(file) && await page.locator('#sheetMsg').count()) { anchor=page.locator('#sheetMsg');anchorReason='actual PDF status';await anchor.scrollIntoViewIfNeeded(); }
  if (/evidence-(numbers|round|wordprob)-/.test(file)) { anchor=component.locator('.bq-journey-stages');anchorReason='actual opened four-stage journey';await anchor.evaluate(el=>el.scrollIntoView({block:'start'})); }
  if (/advice-.*-app-/.test(file)) { anchor=component.locator('.phelpq');anchorReason='actual opened advice';await anchor.evaluate(el=>el.scrollIntoView({block:'start'})); }
  if (/advice-.*-guide-/.test(file)) { anchor=component.locator('summary').filter({hasText:'So können Sie'});anchorReason='original opened Guide advice';await anchor.evaluate(el=>el.scrollIntoView({block:'start'})); }
  const anchorRect=await anchor.boundingBox(), viewport=page.viewportSize();
  assert.ok(anchorRect&&anchorRect.y<viewport.height&&anchorRect.y+anchorRect.height>0,'named state intersects actual viewport');
  let badgeGeometry=null;
  if (/all-seven-messages-/.test(file)) {
    const app=/-app-/.test(file);
    const entries=app?component.locator('[data-issue] > summary'):component.locator('summary .bq-badge').filter({hasText:/^BQ-/});
    const badges=await entries.evaluateAll(xs=>xs.map(el=>{
      const r=el.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(el);
      return {text:el.textContent,code:el.closest('[data-issue]')?.dataset.issue,top:r.top,bottom:r.bottom,
        lines:new Set([...range.getClientRects()].filter(r=>r.width).map(r=>Math.round(r.top))).size};
    }));
    assert.equal(badges.length,7);
    assert.ok(badges.every(b=>b.top>=0&&b.bottom<=viewport.height),'all seven actual messages in viewport');
    if(app){
      assert.deepEqual(badges.map(b=>b.code).sort(),['BQ-1001','BQ-2001','BQ-3001','BQ-3002','BQ-5001','BQ-5002','BQ-5003']);
      assert.ok(badges.every(b=>b.text.trim()&&!/BQ-\d{4}/.test(b.text)),'readable headings, internal codes only');
    }
    badgeGeometry=badges; // Original Guide wrapping is evidence, never corrected by the harness.
  }
  const box = await component.boundingBox();
  assert.ok(box && box.width > 0 && box.height > 0, 'rendered actual target');
  await page.screenshot({ path: file, type: 'jpeg', quality: 80, fullPage: false });
  const paint=await page.evaluate(() => ({ actualTheme:document.documentElement.dataset.theme, actualPreset:document.documentElement.dataset.preset || null, actualParentHead:document.documentElement.dataset.parentHead,actualPalette:document.documentElement.dataset.palette,viewport:{ width:innerWidth,height:innerHeight } }));
  return {...paint,anchorReason,anchorRect,componentRect:box,badgeGeometry};
}
