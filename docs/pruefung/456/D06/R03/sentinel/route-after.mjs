import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const [app, expectedHead, expectedIndex] = process.argv.slice(2);
const appDigest = () => createHash('sha256').update(readFileSync(app + '/index.html')).digest('hex');
assert.equal(appDigest(), expectedIndex);
console.log(JSON.stringify({ date: new Date().toISOString(), app, expectedHead, expectedIndex, node: process.version }));
assert.equal(execFileSync('git', ['-C', app, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), expectedHead);
const { browserStarten, elternKindWaehlen, elternMenueAktion } = await import(pathToFileURL(app + '/tests/app-hilfen.mjs'));
const { konto, kontenServer, oeffnen, anmelden, passwortSetzen } = await import(pathToFileURL(app + '/tests/konten-hilfen.mjs'));
const childCode = 'CHLD-2345', parentCode = 'PARN-2345';
const server = await kontenServer({ users: [
  await konto('qa-child', 'student', childCode),
  await konto('qa-sibling', 'student', 'SIBL-6789'),
  await konto('qa-parent', 'parent', parentCode, { kinder: ['qa-child', 'qa-sibling'] }),
] });
const browser = await browserStarten();
const parentPass = 'Synthetic-Moon-7643';
const childId = server.konten.users.find(user => user.user === 'qa-child').id;
const target = '[data-psubj="maths"]';
try {
  for (const practice of [false, true]) {
    const { ctx, page, fehler } = await oeffnen(browser, server, { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    try {
      await page.clock.setFixedTime(new Date('2026-12-19T10:00:00Z'));
      await anmelden(page, 'student', 'qa-sibling', 'SIBL-6789');
      await passwortSetzen(page, 'Synthetic-Sibling-7142');
      await page.locator('#home:not([hidden])').waitFor({ timeout: 5000 });
      await page.locator('#logoutBtn').tap();
      await anmelden(page, 'student', 'qa-child', childCode);
      await passwortSetzen(page, 'Synthetic-Lamp-7612');
      await page.locator('#home:not([hidden])').waitFor({ timeout: 5000 });
      const attemptKey = 'bq2_' + childId + '__attempts';
      const attempt = { day: '2026-12-18', skill: 'numbers', level: 2, attempt: 1, ok: true, qid: 'synthetic-countercheck' };
      await page.evaluate(({ key, rows }) => {
        if (rows.length) localStorage.setItem(key, JSON.stringify(rows));
      }, { key: attemptKey, rows: practice ? [attempt] : [] });
      await page.locator('#adultBtn').tap();
      await anmelden(page, 'adult', 'qa-parent', parentCode);
      await passwortSetzen(page, parentPass);
      await page.locator('#pMenu').waitFor({ timeout: 5000 });
      const state = () => page.evaluate(({ childId, attemptKey }) => {
        const route = location.hash;
        const [path, params] = route.split('?');
        const title = document.querySelector('#pRouteNoContent strong')?.textContent;
        const control = document.querySelector('[data-psubj="maths"]');
        const help = document.querySelector('#parent-quest-numbers details.phelpq');
        return {
          path,
          rightChild: new URLSearchParams(params).get('kind') === childId,
          active: document.activeElement?.id,
          notice: title?.split(' · ')[0] || null,
          back: Boolean(document.querySelector('#pBack')),
          target: !!control?.getClientRects().length,
          openTopicHelp: !!help?.open,
          numbers: Boolean(document.querySelector('#parent-quest-numbers')),
          attempts: JSON.parse(localStorage.getItem(attemptKey) || '[]').length,
        };
      }, { childId, attemptKey });
      console.log(JSON.stringify({ practice, phase: 'overview-before', ...(await state()) }));
      await page.locator(target).tap({ timeout: 5000 });
      await page.waitForFunction(() => !!document.querySelector('#pBack,#pRouteNoContent'), null, { timeout: 5000 });
      const subject = await state();
      console.log(JSON.stringify({ practice, phase: 'subject-after-tap', ...subject }));
      assert.equal(subject.path, '#eltern/fach/maths');
      assert.equal(subject.rightChild, true);
      assert.equal(subject.back, true);
      assert.equal(subject.numbers, true);
      assert.equal(subject.notice, null);
      await page.locator('#parent-quest-numbers > summary').tap({ timeout: 5000 });
      await page.locator('#parent-quest-numbers details.phelpq > summary').tap({ timeout: 5000 });
      const topicHelp = await state();
      console.log(JSON.stringify({ practice, phase: 'authorized-topic-help', ...topicHelp }));
      assert.equal(topicHelp.openTopicHelp, true);
      assert.equal(topicHelp.attempts, Number(practice));
      await page.goBack();
      await page.locator(target).waitFor({ timeout: 5000 });
      await elternKindWaehlen(page, 'qa-child');
      await page.waitForFunction(() => new URLSearchParams(location.hash.split('?')[1]).has('kind'), null, { timeout: 5000 });
      const overview = await state();
      console.log(JSON.stringify({ practice, phase: 'overview-after-child-selection', ...overview }));
      assert.equal(overview.rightChild, true);
      assert.equal(overview.target, true);
      assert.equal(overview.notice, null);
      assert.deepEqual(fehler, []);
      await elternMenueAktion(page, '#parentClose');
    } finally { await ctx.close(); }
  }
} finally { await browser.close(); await new Promise(resolve => server.close(resolve)); }

assert.equal(appDigest(), expectedIndex);
