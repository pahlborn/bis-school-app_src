import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

export const revision = '770b59d4f024bfc03fd458d9a4b440beb1c834d0';
export const sha256 = obj => createHash('sha256').update(obj).digest('hex');
export const signature = 'd359759254f789220e7c543daefd2a3eb869a5c5c4d7bf684b550e9305d1cca2';
export const cases = ['Z01','Z02','Z03','Z04','Z05','Z07','Z08','Z09','Z10','Z11','Z12'];

export async function openReference(browser, source, viewport) {
  assert.equal(sha256(readFileSync(source)),signature,'R07.2');
  const page = await browser.newPage({ viewport, locale:'de-DE', timezoneId:'UTC' });
  await page.route(/^https?:/, req=>req.abort());
  await page.goto(pathToFileURL(source).href+'#seite-2');
  const iframe = page.locator('iframe[data-seven]');
  const frame = await (await iframe.elementHandle()).contentFrame();
  const card = frame.locator('#cards > article.card');
  await card.waitFor({state:'attached'});
  await frame.evaluate(()=>document.fonts.ready);
  return {
    page,frame,card,iframe,close:()=>page.close(),
    async configure(lang,theme){
      await frame.evaluate(([l,t])=>window.updateCard(l,t),[lang,theme]);
      await frame.evaluate(()=>document.fonts.ready);
    },
    async load(id){
      const i = cases.indexOf(id);
      assert(i>=0);
      await frame.locator('#caseGroup').selectOption(i<5?'0':i<8?'1':'2');
      await frame.locator('#switcher button[data-i="'+i+'"]').evaluate(b=>b.click());
      assert.equal(await frame.locator('#switcher [aria-pressed=true]').getAttribute('data-i'),String(i));
      await frame.evaluate(()=>document.fonts.ready);
      return card;
    }
  };
}
