// Native synthetic App/unaltered Guide proof. No screenshots are written into the repo.
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { styledFixture } from '../../tests/paket-s-teil3-schritt1-hilfen.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const out = path.resolve(process.argv[2] || '/tmp/eltern-styleguide-probe');
assert.ok(!out.startsWith(root), 'Artifact output must stay outside the source tree');
const sha = data => createHash('sha256').update(data).digest('hex');
const cleanup = [];
const receipt = {
  schema: 1, purpose: 'Small real Actions artifact transport proof, not full matrix approval',
  task: 'CODEX-BQ417-NACHTRAG-20261211-01', synthetic: true, physicalDevice: false,
  started_at: new Date().toISOString(),
  commit: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(),
  sourceSHA256: sha(await fs.readFile(root + 'index.html')),
  producerSHA256: sha(await fs.readFile(fileURLToPath(import.meta.url))),
  viewport: { width: 390, height: 844 }, format: 'jpeg', quality: 80, fullPage: false,
  captures: [],
};
await fs.mkdir(out, { recursive: true });
try {
  const fixture = await styledFixture({ after: f => cleanup.push(f), diagnostic() {} }, {
    contextOptions: { viewport: receipt.viewport, isMobile: true, hasTouch: true, locale: 'de-DE' },
  });
  const app = fixture.page;
  receipt.node = process.version;
  receipt.chromium = app.context().browser().version();
  const server = http.createServer(async (req, res) => {
    const file = path.resolve(root, '.' + new URL(req.url, 'http://127.0.0.1').pathname);
    if (!file.startsWith(root + 'styleguide/')) { res.writeHead(404).end(); return; }
    try {
      res.setHeader('content-type', { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }[path.extname(file)] || 'application/octet-stream');
      res.end(await fs.readFile(file));
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  cleanup.push(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  const context = await app.context().browser().newContext({ viewport: receipt.viewport, isMobile: true, hasTouch: true, locale: 'de-DE' });
  cleanup.push(() => context.close());
  await context.route('**/*', route => route.request().url().startsWith(base + '/') ? route.continue() : route.abort());
  const guide = await context.newPage();
  const guideErrors = [];
  guide.on('pageerror', e => guideErrors.push(e.message));
  await guide.goto(base + '/styleguide/index.html#alle');
  for (const [name, value] of [['preset', 'peter'], ['parentHead', 'child'], ['theme', 'system'], ['device', 'desktop']]) {
    await guide.locator('[name="' + name + '"]').evaluate((el, value) => { el.value = value; el.dispatchEvent(new Event('input', { bubbles: true })); }, value);
  }
  for (const [page, selector, name] of [[app, '#aboutBody', 'app-de-light'], [guide, '[data-bq-page="1"]', 'guide-DE-light']]) {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('#recCode,#kCode,#kQr,#kontoNeuPw,#pwSuggestion').evaluateAll(xs => xs.some(e => e.checkVisibility())), false);
    const component = page.locator(selector);
    await component.scrollIntoViewIfNeeded();
    await component.evaluate(el => el.scrollIntoView({ block: 'start' }));
    const geometry = await component.evaluate(el => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, right: r.right, width: r.width, height: r.height, viewport: { width: innerWidth, height: innerHeight }, scrollWidth: el.scrollWidth, clientWidth: el.clientWidth }; });
    assert.ok(geometry.x >= -0.6 && geometry.right <= receipt.viewport.width + 0.6 && geometry.scrollWidth <= geometry.clientWidth + 1);
    const file = '390-overview-' + name + '.jpg';
    await page.screenshot({ path: path.join(out, file), type: 'jpeg', quality: 80, fullPage: false });
    const bytes = await fs.readFile(path.join(out, file));
    assert.equal(bytes.readUInt16BE(0), 0xffd8, 'Native JPEG output');
    receipt.captures.push({ file, sha256: sha(bytes), bytes: bytes.length, geometry, observed_at: new Date().toISOString() });
  }
  assert.deepEqual(fixture.errors, []);
  assert.deepEqual(guideErrors, []);
  assert.equal(receipt.captures.length, 2);
  assert.equal(sha(await fs.readFile(root + 'index.html')), receipt.sourceSHA256);
  receipt.finished_at = new Date().toISOString();
  receipt.result = 'PASS';
} finally {
  for (const finish of cleanup.reverse()) await finish();
  await fs.writeFile(path.join(out, 'receipt.json'), JSON.stringify(receipt, null, 2) + '\n');
}
console.log(JSON.stringify({ result: receipt.result, commit: receipt.commit, captures: receipt.captures.length }));
