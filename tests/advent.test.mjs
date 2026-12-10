// Authorized Christmas calendar integration; synthetic dates and no real child data.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {execFileSync} from 'node:child_process';
import { createHash } from 'node:crypto';
import { appServer, browserStarten, appOeffnen, klick, zurStart } from './app-hilfen.mjs';
import { distBauen, testinstanzBauen, familieBauen } from '../werkzeug/bauen.mjs';
import { testinstanzPruefen } from '../werkzeug/testinstanz.mjs';
import { adventGrafikenPruefen, ohneAdventGrafiken, adventGrafikenSchuetzen } from '../werkzeug/adventgrafik.mjs';
import { entschluesseln, tresorAusHuelle, ohneTresor } from '../werkzeug/kern.mjs';
import { ADVENT_ART, ADVENT_PICTURES } from '../src/module/adventgrafik.mjs';
import { TEST_PW } from './hilfen.mjs';
import {invertLieferung6Source,invertLieferung6CanonicalCSS} from './lieferung6-hilfen.mjs';

const questions = JSON.parse(await fs.readFile(new URL('./fixtures/advent-questions.json', import.meta.url)));
const provenance = JSON.parse(await fs.readFile(new URL('../docs/lizenzen/advent-grafiken.json', import.meta.url)));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
// STEP1 shared styling plus STEP2 retired parent-header CSS and the replaced About Info margin. Pin the complete new
// historical baseline; the versioned 0.165.1 literal allowance is reversed before the SAME complete-head/style hashes.
// L6 reverses its exact whole-source delta and the upstream-approved primary guide delta first.
// No CSS region is excluded; every current allowed literal and all original neighbors remain pinned. Advent is byte-identical.
const CANONICAL_LINK='<link rel="stylesheet" href="styleguide/bausteine.css" data-bq-styleguide>';
const canonicalCSS=await fs.readFile(new URL('../styleguide/bausteine.css',import.meta.url),'utf8');
const uiStyleAllowance=JSON.parse(await fs.readFile(new URL('./fixtures/ui-01651-style-allowance.json',import.meta.url),'utf8'));
const v4StyleAllowance=JSON.parse(await fs.readFile(new URL('./fixtures/ui-v4-style-allowance.json',import.meta.url),'utf8'));
function protectNonAdventStyles(source, canonical=canonicalCSS,{historical=false}={}){
  if(!historical)source=invertLieferung6Source(source);
  canonical=invertLieferung6CanonicalCSS(canonical);
  let head=source.slice(0,source.indexOf('</head>'));
  if(!historical){for(const {approved,original}of v4StyleAllowance.deltas){assert.equal(head.split(approved).length,2,'one exact named V4 local-style delta');head=head.replace(approved,original);}}
  if(!historical)for(const {approved,original}of uiStyleAllowance.deltas){assert.equal(head.split(approved).length,2,'one exact named 0.165.1 UI style delta');head=head.replace(approved,original);}
  const styles=[...head.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/g)].map(m=>m[0]);
  assert.equal(sha(head),'e2cd420cd41d9a9b9aa7cf63d5d97aa89cfa974cbe5650980c8d5e14196e6e00','entire source head pinned: no additional style or stylesheet can bypass the guard');
  assert.equal(styles.length,4,'all four complete source style blocks, including the font marker');
  assert.equal(sha(styles.join('\n')),'c24d589d335a2077a45207a007134b7888db5d95e4a76c076d1ab41c15a3cfda','exact complete STEP2 inline styles, no excluded region');
  assert.equal(source.split(CANONICAL_LINK).length,2,'one exact canonical stylesheet link');
  assert.ok(head.indexOf(CANONICAL_LINK)>head.lastIndexOf('</style>'),'canonical components follow app placement constraints');
  assert.equal(sha(canonical),'2962530e9bdde3d899611b760f00e45ade7acfae73d09696a85df0898de60b4d','exact canonical stylesheet bytes');
  assert.equal(source.split('<title>Big Quest</title>').length,2,'one unchanged product title');
  const start=head.indexOf('#advent{'),end=head.indexOf('.bday{',start);
  assert.ok(start>=0&&end>start,'complete original calendar style range');
  assert.equal(sha(head.slice(start,end)),'73e09f334ddb4bb1bef09d0090b0db1e7dde36e54dbe5ffc624b63b4f666e899','actual Advent CSS byte-identical to72b2eb4');
}
let browser, server;
before(async () => { server = await appServer(); browser = await browserStarten(); });
after(async () => { await browser?.close(); server?.close(); });
const open = (options = {}) => appOeffnen(browser, server.url, { zeit: '2026-12-24T12:00:00', ...options });

async function decode(page) {
  const result = await page.locator('#advent .door img').evaluateAll(async images => {
    await Promise.all(images.map(i => i.decode()));
    return images.map(i => ({ data: i.src.startsWith('data:image/'), width: i.naturalWidth, height: i.naturalHeight }));
  });
  assert.equal(result.length, 24);
  assert.ok(result.every(i => i.data && i.width > 0 && i.height > 0), 'all 24 images decode locally');
}

test('original question objects and approved artwork retain their exact provenance', async () => {
  const source = await fs.readFile(new URL('../index.html', import.meta.url), 'utf8');
  const chunk = source.slice(source.indexOf('const MYSTERY=['), source.indexOf('const dayNo ='));
  assert.equal(sha(chunk), 'f4c53d81fe94dc7dc232662a63eb41939d42183c32c5db96c21039c708a0b7da', 'question objects unchanged from a2caa486');
  protectNonAdventStyles(source);
  assert.equal(ADVENT_PICTURES.length, 24);
  assert.deepEqual(ADVENT_PICTURES, provenance.doors);
  assert.equal(Object.keys(ADVENT_ART).length, 18, 'only 17 used SVGs and the original PNG');
  for (const asset of provenance.assets) {
    const bytes = Buffer.from(ADVENT_ART[asset.id].src.split(',')[1], 'base64');
    assert.equal(sha(bytes), asset.sha256, asset.id + ' unchanged');
  }
  assert.equal(ADVENT_PICTURES[5], 'custom-nicholas');
  assert.equal(ADVENT_ART['custom-nicholas'].src.startsWith('data:image/png;base64,'), true);
});

test('STEP1/STEP2 complete style baseline rejects neighbor/title/link/canonical changes and keeps Advent provenance',async()=>{
 const source=await fs.readFile(new URL('../index.html',import.meta.url),'utf8');protectNonAdventStyles(source);protectNonAdventStyles(execFileSync('git',['show','0aa8c05:index.html'],{encoding:'utf8'}),canonicalCSS,{historical:true});
 assert.throws(()=>protectNonAdventStyles(source.replace('.bq .sr.bq-input{width:1px','.bq .sr.bq-input{width:44px')),assert.AssertionError,'new authorized UI styles are pinned too, not excluded');
 for(const [a,b]of [['<title>Big Quest</title>','<title>Other title</title>'],['body.bq{padding:0;height:auto','body.bq{padding:0;height:100%'],['.bday{','.bday{color:red;'],['#advent{--ink:#193f38','#advent{color:red;--ink:#193f38'],[CANONICAL_LINK,CANONICAL_LINK.replace('bausteine.css','other.css')]]){
  assert.equal(source.split(a).length,2,'one actual mutation target');assert.throws(()=>protectNonAdventStyles(source.replace(a,b)),assert.AssertionError,'rejects changed source style/title/link');
 }
 assert.throws(()=>protectNonAdventStyles(source,canonicalCSS.replace('--bq-ink: #1b2333','--bq-ink: #ffffff')),assert.AssertionError,'rejects changed canonical component bytes');
 const questionBank=s=>s.slice(s.indexOf('const MYSTERY=['),s.indexOf('const dayNo ='));
 assert.equal(source.split('const MYSTERY=[').length,2);
 assert.notEqual(sha(questionBank(source.replace('const MYSTERY=[',"const MYSTERY=[['changed question'],"))),'f4c53d81fe94dc7dc232662a63eb41939d42183c32c5db96c21039c708a0b7da','real question-bank mutation fails its original provenance hash');
});

test('privacy guard accepts only complete immutable originals and retains every adjacent text', () => {
  const original = ADVENT_ART['custom-nicholas'].src;
  const quoted = JSON.stringify(original);
  assert.ok(original.toLowerCase().includes('bhan'), 'reproduces the accidental binary substring');
  const adjacent = 'BQ_SYNTHETIC_PRIVATE ' + quoted + ' BQ_SYNTHETIC_PRIVATE';
  const stripped = ohneAdventGrafiken(adjacent);
  assert.equal(stripped.split('BQ_SYNTHETIC_PRIVATE').length, 3, 'both neighboring text hits remain');
  assert.equal(stripped.includes(original), false);
  for (const uri of [original + 'BQ_SYNTHETIC_PRIVATE', original + '_BQ_SYNTHETIC_PRIVATE', original.slice(0, -8) + 'BQ_SYNTHETIC_PRIVATE', original + ' BQ_SYNTHETIC_PRIVATE']) {
    assert.equal(ohneAdventGrafiken(JSON.stringify(uri)), JSON.stringify(uri), 'mutated/suffixed URI stays fully searchable');
  }
  assert.equal(ohneAdventGrafiken('"data:image/png;base64,QlFfU1lOVEhFVElDX1BSSVZBVEU="'), '"data:image/png;base64,QlFfU1lOVEhFVElDX1BSSVZBVEU="', 'unknown image gets no exception');
  assert.equal(adventGrafikenSchuetzen(adjacent, s => s.replace(/bhan/gi, 'SYNTHETIC_REPLACEMENT')), adjacent, 'name replacements never change original bytes');
  for (const src of [original + 'suffix', original.slice(0, -8) + 'AAAA']) {
    const changed = { ...ADVENT_ART, 'custom-nicholas': { ...ADVENT_ART['custom-nicholas'], src } };
    assert.throws(() => adventGrafikenPruefen('const ADVENT_ART=' + JSON.stringify(changed) + ';'), /differs from the verified originals/, 'changed asset map fails closed');
  }
});

test('date boundaries hide the calendar without a gap; future doors stay disabled', async () => {
  for (const [zeit, visible, unlocked] of [
    ['2026-11-30T23:59:59', false, 0], ['2026-12-01T00:00:00', true, 1],
    ['2026-12-06T12:00:00', true, 6], ['2026-12-24T23:59:59', true, 24],
    ['2026-12-25T00:00:00', false, 0], ['2027-01-01T00:00:00', false, 0]
  ]) {
    const { ctx, page, fehler } = await open({ zeit });
    try {
      assert.equal(await page.locator('#advent').isVisible(), visible, zeit);
      if (visible) {
        assert.equal(await page.locator('#advent .door').count(), 24);
        assert.equal(await page.locator('#advent .door:enabled').count(), unlocked);
        if (unlocked < 24) {
          await klick(page, `.door[data-door="${unlocked + 1}"]`);
          assert.equal(await page.locator('#doorBody').textContent(), '');
          assert.match(await page.locator(`.door[data-door="${unlocked + 1}"]`).getAttribute('aria-label'), /available December/);
        }
      } else assert.equal(await page.locator('#advent').evaluate(e => e.getBoundingClientRect().height), 0);
      assert.deepEqual(fehler, []);
    } finally { await ctx.close(); }
  }
});

test('all 24 original question/answer mappings; keyboard, feedback, reload and yearly state', async () => {
  const { ctx, page, fehler } = await open();
  try {
    const rewardKeys = ['total', 'starLedger', 'treeLedger', 'badges'];
    const rewards = () => page.evaluate(keys => keys.map(k => localStorage.getItem('bq2_' + k)), rewardKeys);
    const beforeRewards = await rewards();
    for (const q of questions.days) {
      const button = page.locator(`.door[data-door="${q.day}"]`);
      await button.focus();
      await page.keyboard.press(q.day % 2 ? 'Enter' : 'Space');
      assert.equal(await page.locator('#doorBody > p').textContent(), `Door ${q.day}: ${q.question}`);
      assert.deepEqual((await page.locator('#doorBody [data-a]').allTextContents()).sort(), [...q.options].sort());
      assert.equal(await page.locator('#doorBody [data-a]').first().evaluate(e => document.activeElement === e), true);
    }
    await klick(page, '.door[data-door="1"]');
    await page.locator('#doorBody [data-a]').filter({ hasText: /^More$/ }).click();
    assert.match(await page.locator('#doorBody').textContent(), /^Yes!/);
    assert.equal(await page.locator('.door[data-door="1"] .day').textContent(), '1');
    assert.equal(await page.locator('.door[data-door="1"] .advent-open').textContent(), '✓');
    assert.equal(await page.locator('#doorBody').evaluate(e => document.activeElement === e), true);
    const story = await page.locator('#doorBody .advent-story').textContent();
    await klick(page, '.door[data-door="2"]');
    await page.locator('#doorBody [data-a]').filter({ hasText: /^34$/ }).click();
    assert.match(await page.locator('#doorBody').textContent(), /^Good try! It is 37\./);
    assert.deepEqual(await rewards(), beforeRewards, 'calendar adds no stars, badges or tree rewards');
    await klick(page, '#aboutBtn');
    await zurStart(page);
    assert.equal(await page.locator('.door.open').count(), 2);
    await page.reload();
    await page.waitForSelector('#home h1');
    assert.equal(await page.locator('.door.open').count(), 2);
    await klick(page, '.door[data-door="1"]');
    assert.equal(await page.locator('#doorBody .advent-story').textContent(), story);
    assert.equal(await page.locator('#doorBody [data-content-vote]').count(),0,'calendar story replaces only the calendar joke; general feedback stays tested separately');
    await page.clock.setFixedTime(new Date('2027-12-01T12:00:00'));
    await page.reload();
    await page.waitForSelector('#home h1');
    assert.equal(await page.locator('.door.open').count(), 0);
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('bq2_advent2026'))), [1, 2]);
    assert.deepEqual(fehler, []);
  } finally { await ctx.close(); }
});

test('desktop, iPad portrait/landscape and 320px display 24 readable, separate gifts', async () => {
  for (const [name, width, height, touch] of [['desktop', 1440, 1000, false], ['ipad-portrait', 768, 1024, true], ['ipad-landscape', 1024, 768, true], ['mobile320', 320, 740, true]]) {
    const { ctx, page, fehler } = await open({ viewport: { width, height }, hasTouch: touch, isMobile: touch });
    try {
      await decode(page);
      const layout = await page.evaluate(() => {
        const box = document.querySelector('#advent').getBoundingClientRect();
        const doors = [...document.querySelectorAll('#advent .door')].map(e => {
          const r = e.getBoundingClientRect(), n = e.querySelector('.day').getBoundingClientRect();
          return { x: r.x, y: r.y, right: r.right, bottom: r.bottom, width: r.width, height: r.height, number: e.querySelector('.day').textContent, font: parseFloat(getComputedStyle(e.querySelector('.day')).fontSize), nx: n.x, ny: n.y, nr: n.right, nb: n.bottom };
        });
        return { box: { x: box.x, right: box.right }, viewport: innerWidth, scroll: document.documentElement.scrollWidth, doors };
      });
      assert.equal(layout.doors.length, 24);
      assert.ok(layout.box.x >= 0 && layout.box.right <= width, name + ' calendar in viewport');
      assert.ok(layout.scroll <= layout.viewport, name + ' no horizontal overflow');
      for (let i = 0; i < 24; i++) {
        const d = layout.doors[i];
        assert.equal(d.number, String(i + 1));
        assert.ok(d.font >= 25 && d.width >= 44 && d.height >= 44, name + ' readable/touch size');
        assert.ok(d.nx >= d.x && d.nr <= d.right && d.ny >= d.y && d.nb <= d.bottom, name + ' number inside gift');
        for (let j = i + 1; j < 24; j++) {
          const b = layout.doors[j];
          assert.ok(Math.min(d.right, b.right) <= Math.max(d.x, b.x) || Math.min(d.bottom, b.bottom) <= Math.max(d.y, b.y), name + ' no overlapping doors');
        }
      }
      assert.match(await page.locator('.door[data-door="6"]').getAttribute('aria-label'), /Saint Nicholas with mitre and crozier/);
      assert.equal(await page.locator('#advent input, #advent select, #advent dialog, #advent [data-art]').count(), 0);
      if (touch) {
        await page.locator('.door[data-door="6"]').tap();
        assert.match(await page.locator('#doorBody').textContent(), /A snail climbs up 3 cm/);
      }
      if (process.env.BQ_ADVENT_EVIDENCE) {
        await fs.mkdir(process.env.BQ_ADVENT_EVIDENCE, { recursive: true });
        await page.locator('#advent').screenshot({ path: path.join(process.env.BQ_ADVENT_EVIDENCE, name + '.png') });
      }
      assert.deepEqual(fehler, []);
    } finally { await ctx.close(); }
  }
});

test('light and dark themes keep calendar answers, supplied story, title and localized credit readable', async () => {
  for (const scheme of ['light', 'dark']) {
    const { ctx, page, fehler } = await open({ zeit: '2026-12-06T12:00:00', colorScheme: scheme, viewport: { width: 320, height: 740 }, hasTouch: true, isMobile: true });
    const measurements = [];
    try {
      assert.equal(await page.evaluate(() => matchMedia('(prefers-color-scheme: dark)').matches), scheme === 'dark');
      const check = async (label, required) => {
        for (const selector of required) assert.ok(await page.locator(selector).count() > 0, label + ': ' + selector + ' exists');
        const values = await page.locator('#doorBody > p, #doorBody .btn, #doorBody .advent-story h3, #doorBody .advent-story h4, #doorBody .advent-story p').evaluateAll(elements => elements.map(e => {
          const rgb = color => color.match(/[\d.]+/g).map(Number);
          const foreground = rgb(getComputedStyle(e).color);
          let ancestor = e, background;
          while (ancestor) {
            const color = rgb(getComputedStyle(ancestor).backgroundColor);
            if (color.length === 3 || color[3] === 1) { background = color; break; }
            ancestor = ancestor.parentElement;
          }
          if (!background) throw new Error('No opaque background for visible Advent text');
          const luminance = color => color.slice(0, 3).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }).reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
          const a = luminance(foreground), b = luminance(background);
          return { group: e.className || e.tagName, foreground, background, ratio: (Math.max(a, b) + .05) / (Math.min(a, b) + .05) };
        }));
        assert.ok(values.length > 0);
        for (const value of values) assert.ok(value.ratio >= 4.5, scheme + ' ' + label + ' ' + value.group + ' ratio ' + value.ratio);
        measurements.push({ label, values });
      };
      await page.locator('.door[data-door="6"]').tap();
      await check('question', ['#doorBody > p', '#doorBody [data-a]']);
      await page.locator('#doorBody [data-a]').first().tap();
      await check('day6 story', ['#doorBody .advent-story h3','#doorBody .advent-story h4','#doorBody [data-advent-story-text] p','#doorBody .advent-story-credit']);
      const story=await page.locator('#doorBody .advent-story').textContent();
      assert.equal(await page.locator('#doorBody [data-content-vote]').count(),0);
      await page.locator('.door[data-door="1"]').tap();await page.locator('#doorBody [data-a]').first().tap();
      await check('another supplied episode', ['#doorBody [data-advent-story-day="1"]','#doorBody .advent-story-credit']);
      if(process.env.BQ_ADVENT_EVIDENCE)await page.locator('#advent').screenshot({path:path.join(process.env.BQ_ADVENT_EVIDENCE,scheme+'-story-credit.png')});
      await page.locator('.door[data-door="6"]').tap();assert.equal(await page.locator('#doorBody .advent-story').textContent(),story,'opened episode is retained');await check('reopened day6 story',['#doorBody .advent-story h4']);
      assert.deepEqual(fehler, []);
      console.log('Advent contrast ' + scheme + ': ' + JSON.stringify(measurements));
    } finally { await ctx.close(); }
  }
});

test('encrypted one-file build unlocks and decodes all gifts with network offline', async () => {
  const target = await fs.mkdtemp(path.join(os.tmpdir(), 'bq-advent-local-'));
  const ctx = await browser.newContext({ viewport: { width: 768, height: 1024 }, hasTouch: true, isMobile: true });
  let local;
  try {
    await distBauen(TEST_PW, { ziel: target, konten: null, schule: null }); // synthetic account-free build
    const html = await fs.readFile(path.join(target, 'index.html'), 'utf8');
    const clear = Buffer.from(await entschluesseln(tresorAusHuelle(html), TEST_PW)).toString('utf8');
    assert.ok(clear.includes(ADVENT_ART['custom-nicholas'].src));
    assert.ok(!ohneTresor(html).includes('ADVENT_ART'), 'graphics and attribution remain in the private vault');
    for (const build of ['test', 'family']) {
      const output = path.join(target, build);
      if (build === 'test') await testinstanzBauen({ ziel: output });
      else await familieBauen(TEST_PW, { ziel: output });
      const built = await fs.readFile(path.join(output, 'index.html'), 'utf8');
      const app = build === 'test' ? built : Buffer.from(await entschluesseln(tresorAusHuelle(built), TEST_PW)).toString('utf8');
      const assets = JSON.parse(/const ADVENT_ART=(\{[^\r\n]*\});/.exec(app)[1]);
      for (const asset of provenance.assets) assert.equal(sha(Buffer.from(assets[asset.id].src.split(',')[1], 'base64')), asset.sha256, build + ': ' + asset.id);
      if (build === 'test') {
        const checks = testinstanzPruefen(app + '\nBQ_SYNTHETIC_PRIVATE', '{}', { woerter: ['BQ_SYNTHETIC_PRIVATE'] });
        assert.ok(checks.funde.some(f => f.startsWith('keine verbotenen Woerter') && f.includes('BQ_SYNTHETIC_PRIVATE')), 'real adjacent text is still rejected by the privacy search');
      }
    }

    assert.deepEqual((await fs.readdir(target)).sort(), ['family', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'index.html', 'manifest.webmanifest', 'test']);
    local = http.createServer((req, res) => { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(html); });
    await new Promise(resolve => local.listen(0, '127.0.0.1', resolve));
    const url = `http://127.0.0.1:${local.address().port}/`;
    const page = await ctx.newPage();
    const network = [], errors = [];
    page.on('request', r => { if (/^https?:/.test(r.url()) && !r.url().startsWith(url)) network.push(r.url()); });
    page.on('pageerror', e => errors.push(e.message));
    await page.clock.setFixedTime(new Date('2026-12-06T12:00:00'));
    await page.goto(url);
    await ctx.setOffline(true); // disconnect before decrypting or creating any Advent image
    await page.locator('#passwort').fill(TEST_PW);
    await page.locator('#oeffnen').click();
    await page.waitForSelector('#home h1');
    await decode(page);
    await page.locator('.door[data-door="6"]').tap();
    assert.match(await page.locator('#doorBody').textContent(), /A snail climbs/);
    await page.locator('#doorBody [data-a]').first().tap();
    assert.equal(await page.locator('.door[data-door="6"] .advent-open').textContent(), '✓');
    await klick(page, '.door[data-door="6"]');
    assert.equal(await page.locator('#doorBody [data-advent-story-day]').getAttribute('data-advent-story-day'),'6');assert.equal(await page.locator('#doorBody h4').innerText(),'When the clock struck');
    await decode(page);
    assert.deepEqual(network, []);
    assert.deepEqual(errors, []);
    if (process.env.BQ_ADVENT_EVIDENCE) await page.locator('#advent').screenshot({ path: path.join(process.env.BQ_ADVENT_EVIDENCE, 'local-encrypted-offline.png') });
  } finally { await ctx.close(); local?.close(); await fs.rm(target, { recursive: true, force: true }); }
});
