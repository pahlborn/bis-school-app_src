import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const app = process.env.BQ_QA_APP;
const head = process.env.BQ_QA_HEAD;
assert.equal(execFileSync('git', ['-C', app, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), head);
const { browserStarten, elternMenueAktion } = await import(pathToFileURL(app + '/tests/app-hilfen.mjs'));
const { konto, kontenServer, oeffnen, anmelden, passwortSetzen } = await import(pathToFileURL(app + '/tests/konten-hilfen.mjs'));

test('synthetic file restore reaches busy and then preview, and preview changes no title', async () => {
  const server = await kontenServer({ users: [
    await konto('qa-child', 'student', 'CHLD-2345'),
    await konto('qa-parent', 'parent', 'PARN-2345', { kinder: ['qa-child'] }),
  ] }, { bauart: 'live' });
  let browser;
  try {
    browser = await browserStarten();
    const { ctx, page, fehler } = await oeffnen(browser, server);
    try {
      page.setDefaultTimeout(5000);
      await anmelden(page, 'student', 'qa-child', 'CHLD-2345');
      await passwortSetzen(page, 'Synthetic-Lamp-7612');
      await page.locator('#home:not([hidden])').waitFor();
      await page.locator('#adultBtn').click();
      await anmelden(page, 'adult', 'qa-parent', 'PARN-2345');
      await passwortSetzen(page, 'Synthetic-Moon-7643');
      await elternMenueAktion(page, '#pSettings');
      await page.locator('details[data-psec="backup"] > summary').click();
      await page.locator('[data-focus-setting="backup"]').first().click();
      const child = server.konten.users.find(user => user.user === 'qa-child').id;
      const titleKey = 'bq2_' + child + '__rankSeen';
      const readTitle = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), titleKey);
      const initialTitle = await readTitle();
      const data = { total: '130', rankSeen: '"Explorer"' }, audio = [];
      const sha256 = createHash('sha256').update(JSON.stringify({ data, audio })).digest('hex');
      const body = { format: 'bq-sicherung-1', child, user: 'qa-child', createdAt: '2026-11-20T08:00:00.000Z', data, audio, sha256 };
      await page.evaluate(() => {
        window.__sentinelRestoreStates = [];
        new MutationObserver(() => {
          const stage = {
            msg: document.querySelector('#pBackupMsg')?.textContent.trim(),
            confirm: !!document.querySelector('#pRestoreGo'),
          };
          if (JSON.stringify(stage) !== JSON.stringify(window.__sentinelRestoreStates.at(-1))) {
            window.__sentinelRestoreStates.push(stage);
          }
        }).observe(document.querySelector('#pRestoreFile').closest('[data-focused-setting="backup"]'), { childList: true, subtree: true, characterData: true });
      });
      await page.locator('#pRestoreFile').setInputFiles({ name: 'synthetic-backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(body)) });
      await page.locator('#pRestoreGo').waitFor();
      const states = await page.evaluate(() => window.__sentinelRestoreStates);
      console.log(JSON.stringify({ phase: 'observed-statuses', states }));
      assert.ok(states.some(stage => !stage.confirm && /Datei wird geprüft/.test(stage.msg)));
      assert.ok(states.at(-1).confirm);
      assert.equal(await readTitle(), initialTitle);
      await page.locator('#pRestoreGo').click();
      await page.locator('#pRestoreGo').waitFor({ state: 'detached' });
      assert.equal(await readTitle(), 'Professor');
      assert.deepEqual(fehler, []);
    } finally { await ctx.close(); }
  } finally { await browser?.close(); await new Promise(resolve => server.close(resolve)); }
});
