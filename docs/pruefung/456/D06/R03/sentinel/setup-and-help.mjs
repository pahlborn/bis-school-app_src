import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const app = process.env.BQ_QA_APP;
const head = process.env.BQ_QA_HEAD;
assert.equal(execFileSync('git', ['-C', app, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), head);
const { modern } = await import(pathToFileURL(app + '/tests/paket3-schritt2-hilfen.mjs'));
const { elternSeite } = await import(pathToFileURL(app + '/tests/app-hilfen.mjs'));

test('regular initial setup enables first evaluation; Help asks before discarding synthetic draft', async t => {
  const { page, errors } = await modern(t);
  page.setDefaultTimeout(5000);
  const authorizedBefore = await page.evaluate(() => {
    const child = window.__step2.schoolEvaluationTarget();
    const attempts = window.__step2.read('attempts', []);
    return { hasTarget: !!child?.id, attempts: attempts.length };
  });
  console.log(JSON.stringify({ phase: 'initialized-profile', ...authorizedBefore }));
  assert.deepEqual(authorizedBefore, { hasTarget: true, attempts: 0 });
  await elternSeite(page, 'school');
  await page.locator('[data-eval-action="open"]').click();
  const title = page.locator('#pSchoolEvaluation [name="title"]');
  await title.fill('Synthetic initial evaluation');
  const route = () => page.evaluate(() => location.hash.split('?')[0]);
  const dialogs = [];
  page.once('dialog', async d => { dialogs.push(d.type()); await d.dismiss(); });
  await page.locator('#pHelp').click();
  const afterCancel = { route: await route(), draft: await title.inputValue(), dialogs: dialogs.length };
  console.log(JSON.stringify({ phase: 'cancel-leaving-for-help', ...afterCancel }));
  assert.deepEqual(afterCancel, { route: '#eltern/evaluations', draft: 'Synthetic initial evaluation', dialogs: 1 });
  page.once('dialog', async d => { dialogs.push(d.type()); await d.accept(); });
  await page.locator('#pHelp').click();
  await page.locator('#pHelpBack').waitFor();
  const afterAccept = { route: await route(), draftVisible: await title.isVisible(), dialogs: dialogs.length };
  console.log(JSON.stringify({ phase: 'confirm-leaving-for-help', ...afterAccept }));
  assert.deepEqual(afterAccept, { route: '#eltern/hilfe', draftVisible: false, dialogs: 2 });
  await elternSeite(page, 'school');
  await page.locator('[data-eval-action="open"]').click();
  assert.equal(await title.inputValue(), '');
  assert.deepEqual(dialogs, ['confirm', 'confirm']);
  assert.deepEqual(errors, []);
});
