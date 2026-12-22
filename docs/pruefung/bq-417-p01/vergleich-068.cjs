const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const [beforePath, candidatePath, buildPath, outputPath] = process.argv.slice(2);
assert.ok(beforePath && candidatePath && buildPath && outputPath,
  'node vergleich-068.cjs <R07.31.html> <R07.32.html> <Build-417-index.html> <Ausgabeverzeichnis>');
fs.mkdirSync(outputPath, { recursive: true });

const texts = {
  2: [
    '5 quests not available yet',
    'These quests follow the same order as for your child. Turn on a quest to include it in practice, even if it has not come up at school yet.',
    'Multiplication as equal groups and arrays.', 'Halves, thirds and quarters.',
    'Area (count the squares) and perimeter (once around).',
    'Elapsed time: how long does it take? Minutes and hours.', 'Mass in g and kg, capacity in ml and l.',
    'Turn on', 'All subjects: Evaluations & practice settings › Turn on quests ›',
    'is available and now appears with the open quests.', 'Undo',
    'You can see this summary – and, with your permission, a teacher.'
  ],
  6: ['‹ Overview', 'Settings for Mia', 'Profile and school', 'Calendar reminder', 'Change Mia’s password',
    'Access and grants', 'Backup and data', 'Delete Mia’s account'],
  21: ['‹ Overview', 'Personal details', 'Access and security', 'Delete my account']
};
const common = ['Help', 'Log out', 'Grown-ups area', 'Child'];
const cases = [{ page: 2, theme: 'dark', id: 'udark2' },
  { page: 6, theme: 'light', id: 'ustandard6' }, { page: 21, theme: 'light', id: 'ustandard21' }];

async function open(browser, file, width, colour, route, language = 'en', role = 'parent') {
  const page = await browser.newPage({ viewport: { width, height: 900 }, locale: 'en-US',
    timezoneId: 'UTC', colorScheme: colour });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(({ colour, role }) => {
    localStorage.setItem('big-quest-styleguide-l1', JSON.stringify({
      v: 2, preset: 'dummy', choices: { theme: colour, viewerRole: role, loadState: 'normal' }, overrides: {}
    }));
  }, { colour, role });
  await page.route('http://styleguide.local/**', request => request.fulfill({ path: file, contentType: 'text/html' }));
  await page.goto('http://styleguide.local/reference#' + route);
  if (language === 'en') {
    await page.locator('.sg-preview [data-language-toggle]').first().click();
  }
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('html').getAttribute('data-theme'), colour);
  assert.equal(await page.evaluate(() => innerWidth), width);
  return { page, errors };
}

(async () => {
  const appSource = fs.readFileSync(buildPath, 'utf8');
  const buildTexts = [...common, ...Object.values(texts).flat()].filter(text => ![
    '5 quests not available yet', 'Settings for Mia', 'Change Mia’s password', 'Delete Mia’s account'
  ].includes(text));
  buildTexts.push('not available yet', "'Settings for '+name", 'Change ${name}’s password', "'Delete '+name+'’s account'");
  for (const text of buildTexts) assert.ok(appSource.includes(text), `Build 417: ${text}`);

  const options = process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {};
  const browser = await chromium.launch(options);
  try {
    console.log(`Chromium ${browser.version()}`);
    for (const width of [390, 1024]) {
      for (const { page: number, theme, id } of cases) {
        const route = `seite-${number}`;
        const before = await open(browser, beforePath, width, theme, route);
        const after = await open(browser, candidatePath, width, theme, route);
        const oldPanel = before.page.locator(`[data-bq-page="${number}"]`);
        const newPanel = after.page.locator(`[data-bq-page="${number}"]`);
        const oldText = await oldPanel.innerText();
        const newText = await newPanel.innerText();
        assert.match(oldText, /Hilfe\nAbmelden/);
        for (const text of [...common, ...texts[number]]) assert.ok(newText.includes(text), `${id}: ${text}`);
        assert.equal(await newPanel.locator('[data-parent-trigger="menu"]').getAttribute('aria-label'), 'Menu');
        assert.deepEqual(await newPanel.locator('a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href'))),
          await oldPanel.locator('a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href'))));
        assert.deepEqual(await newPanel.locator('button').evaluateAll(nodes => nodes.map(n => n.getAttributeNames())),
          await oldPanel.locator('button').evaluateAll(nodes => nodes.map(n => n.getAttributeNames())));
        await oldPanel.screenshot({ path: path.join(outputPath, `${id}-${width}-vorher.png`) });
        await newPanel.screenshot({ path: path.join(outputPath, `${id}-${width}-nachher.png`) });
        if (number === 2) {
          assert.match(newText, /Nach „Freigeben“/);
          assert.match(newText, /Lernziele können in einer Evaluation auch ohne Einstufung stehen\./);
          assert.match(newText, /Mia: „We did this at school!“ · 26\.11\./);
          const button = newPanel.locator('[data-l2-unlock]').first();
          assert.equal(await button.getAttribute('aria-label'), 'Freigeben: Times Tables');
          await button.click();
          assert.equal(await button.getAttribute('aria-pressed'), 'true');
          assert.equal(await newPanel.locator('[data-l2-unlock-message]').innerText(), 'Times Tables');
          await newPanel.getByRole('button', { name: 'Undo', exact: true }).click();
          assert.equal(await button.getAttribute('aria-pressed'), 'false');
          assert.equal(await newPanel.locator('[data-l2-unlock-message]').innerText(), 'Time Passes');
        } else {
          await newPanel.locator('.e8row').first().click();
          assert.notEqual(new URL(after.page.url()).hash, '#' + route);
          await after.page.locator('.sg-preview').getByText('Hilfe', { exact: true }).waitFor({ timeout: 3000 });
          await after.page.locator('.sg-preview a[href="#' + route + '"]:visible').first().click({ timeout: 3000 });
          assert.equal(new URL(after.page.url()).hash, '#' + route);
        }
        if (number === 6) {
          await newPanel.locator('[data-parent-trigger="children"]').click();
          await newPanel.locator('[data-parent-child="Leo"]').click();
          assert.match(await newPanel.innerText(), /Settings for Leo[\s\S]*Change Leo’s password[\s\S]*Delete Leo’s account/);
        }
        assert.deepEqual(before.errors, []);
        assert.deepEqual(after.errors, []);
        await before.page.close();
        await after.page.close();
        console.log(`${id} · ${width}px · Text, Links und Bedienprobe`);
      }
    }
    const counterexamples = [
      ['seite-2', 'de'], ['seite-6', 'de'], ['seite-21', 'de'], ['seite-1', 'en'],
      ['seite-2?thema=units', 'en'], ['seite-6?weg=schule', 'en'], ['seite-21?weg=angaben', 'en'],
      ['seite-2', 'en', 'teacher']
    ];
    for (const [route, language, role] of counterexamples) {
      const before = await open(browser, beforePath, 390, 'light', route, language, role);
      const after = await open(browser, candidatePath, 390, 'light', route, language, role);
      assert.equal(await after.page.locator('.sg-preview').innerText(), await before.page.locator('.sg-preview').innerText(), route);
      assert.deepEqual(before.errors, []);
      assert.deepEqual(after.errors, []);
      await before.page.close();
      await after.page.close();
    }
    console.log(`${counterexamples.length} Gegenproben mit identischem Vorschautext`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
