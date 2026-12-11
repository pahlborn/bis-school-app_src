// Run the existing state producers against one immutable current source snapshot.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const root = fileURLToPath(new URL('../../', import.meta.url));
const out = path.resolve(process.argv[2] || '/tmp/parent-styleguide-matrix');
assert.ok(!out.startsWith(root), 'Artifact must remain outside source tree');
await fs.mkdir(out, { recursive: true });
const sha = value => createHash('sha256').update(value).digest('hex');
const sourcePaths = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '--', 'index.html', 'package.json', 'src', 'tests', 'werkzeug', 'styleguide'], { cwd: root, encoding: 'utf8' }).trim().split('\n');
async function sourceHashes() { return Object.fromEntries(await Promise.all(sourcePaths.map(async file => [file, sha(await fs.readFile(root + file))]))); }
const binding = { commit: execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim(), filesSHA256: await sourceHashes() };
const started_at = new Date().toISOString();
const commands = [...[390, 530, 820].map(width => ['pages', String(width)]), ...['help', 'journey', 'preview', 'order', 'pdf-error', 'pdf-status'].map(group => [group])];
for (const [group, ...args] of commands) {
  console.log(JSON.stringify({ stage: 'capture', group, args }));
  execFileSync(process.execPath, [fileURLToPath(new URL(group + '.mjs', import.meta.url)), ...args], { cwd: root, env: { ...process.env, BQ_CAPTURE_OUTPUT: out }, stdio: 'inherit' });
}
assert.deepEqual(await sourceHashes(), binding.filesSHA256, 'No source changed during capture');
const pairs = new Map(), captures = new Map(), receipts = [];
for (const group of ['pages', 'help', 'journey', 'preview', 'order', 'pdf-error', 'pdf-status']) {
  for (const name of (await fs.readdir(path.join(out, group))).filter(name => /^receipt.*\.json$/.test(name)).sort()) {
    const file = group + '/' + name, receipt = JSON.parse(await fs.readFile(path.join(out, file), 'utf8'));
    assert.ok(!receipt.error, file + ' successful producer');
    assert.equal(receipt.sourceSHA256, binding.filesSHA256['index.html'], file + ' exact current index');
    assert.equal(receipt.sourceSHA256After, receipt.sourceSHA256, file + ' unchanged source');
    assert.ok(receipt.finished_at, file + ' finished');
    receipts.push({ file, sha256: sha(await fs.readFile(path.join(out, file))) });
    for (const cap of receipt.captures) {
      const image = group + '/' + cap.file, bytes = await fs.readFile(path.join(out, image));
      assert.equal(sha(bytes), cap.sha256, image + ' native output hash');
      assert.equal(bytes.readUInt16BE(0), 0xffd8, image + ' JPEG');
      captures.set(image, { ...cap, file: image, bytes: bytes.length, receipt: file });
    }
    for (const pair of receipt.pairs) {
      const p = { ...pair, width: pair.width || receipt.viewport?.width || Number(pair.app.split('-')[0]), app: group + '/' + pair.app, guide: group + '/' + pair.guide, receipt: file, freshness: 'fresh runtime capture on current source' };
      pairs.set([p.state, p.width, p.lang, p.theme].join('|'), p);
    }
  }
}
const states = [...new Set([...pairs.values()].map(pair => pair.state))].sort();
assert.equal(states.length, 39, 'All 37 original states plus two focused changed-copy states');
for (const state of states) for (const width of [390,530,820]) for (const lang of ['de','en']) for (const theme of ['light','dark']) assert.ok(pairs.has([state,width,lang,theme].join('|')), 'complete configuration ' + [state,width,lang,theme]);
assert.equal(pairs.size, 468);
for (const pair of pairs.values()) for (const file of [pair.app, pair.guide]) assert.ok(captures.has(file), 'actual referenced current capture ' + file);
const selected = [];
for (const [route, state] of [['overview','overview-populated'], ['subject','all-subjects-label'], ['help','help-handbook'], ['concept','concept-default']]) for (const width of [390,820]) for (const theme of ['light','dark']) {
  const pair = pairs.get([state,width,'de',theme].join('|'));
  for (const side of ['app','guide']) selected.push({ route, state, width, theme, side, artifactFile: pair[side], file: `${route}-${width}-${theme}-${side}.jpg` });
}
for (const theme of ['light','dark']) for (const side of ['app','guide']) { const pair = pairs.get(['all-seven-messages',530,'de',theme].join('|')); selected.push({ route:'help', state:'all-seven-messages', width:530, theme, side, artifactFile:pair[side], file:`help-badges-530-${theme}-${side}.jpg` }); }
assert.equal(selected.length, 36);
for (const item of selected) { const cap = captures.get(item.artifactFile); Object.assign(item, { sha256:cap.sha256, bytes:cap.bytes }); }
const manifest = { schema:1, task:'CODEX-BQ417-NACHTRAG-20261211-01', synthetic:true, physicalDevice:false, started_at, finished_at:new Date().toISOString(), source:binding, format:'native viewport JPEG quality80; fullPage:false; no DOM/reference/image editing', viewportHeight:1100, states, stateCount:states.length, pairCount:pairs.size, captures:[...captures.values()], pairs:[...pairs.values()], receipts, selected, originalStates:37, additionalFocusedStates:['all-subjects-label','help-handbook'], historyPolicy:'No historical image carried. Original822 files/provenance remain archived outside this source tree and in unchanged Git history.' };
await fs.writeFile(path.join(out,'manifest.json'), JSON.stringify(manifest,null,2)+'\n');
const rows = [...pairs.values()].map(p => `| ${p.state} | ${p.width} | ${p.lang} | ${p.theme} | [App](${p.app}) | [Original Guide](${p.guide}) |`);
await fs.writeFile(path.join(out,'README.md'), `# Current native parent screenshot matrix\n\nSource commit: ${binding.commit}. Synthetic product data only. All468 pairs /39 states freshly captured; Guide remains original DE. Browser/runtime and exact timestamps are in the receipts. No physical Safari/iPad approval.\n\n37 original states plus two focused views showing the changed all-subject label and handbook subtitle. The overview-populated viewport is anchored at the named feedback heading. Page20 is an Overview state, not a fifth route.\n\nEvery image is a visible native1100px-high browser viewport, JPEG quality80, fullPage:false. Longer content remains below/above the visible window. The unchanged App max-width and Guide Gallery host differ naturally; this is not a pixel-equality claim. No historical or edited reference images.\n\n| State | Width | App language | Theme | App | Guide |\n|---|---:|---|---|---|---|\n${rows.join('\n')}\n`);
console.log(JSON.stringify({ result:'PASS', pairs:pairs.size, states:states.length, captures:captures.size, selected:selected.length, commit:binding.commit }));
