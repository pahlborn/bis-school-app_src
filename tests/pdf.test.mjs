// Practice sheet as PDF (Peter, 30.10.): used on the go without a printer; home-screen apps cannot print.
//   node --test tests/pdf.test.mjs

import {withFocusProbe} from './startpaket-fixture.mjs';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { appServer, browserStarten, appOeffnen } from './app-hilfen.mjs';

let browser, server;
// No system share sheet in tests: the PDF is offered as a download instead.
const ohneTeilen = (page) => page.evaluate(() => { Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }); Object.defineProperty(navigator, 'canShare', { value: undefined, configurable: true }); });
before(async () => { server = await appServer({anpassen:withFocusProbe}); browser = await browserStarten(); });
after(async () => { await browser?.close(); server?.close(); });

/** Checks the PDF structure: header, objects at the xref offsets, page count, trailer. */
function pruefePdf(buf) {
  const s = buf.toString('latin1');
  assert.ok(s.startsWith('%PDF-1.4'), 'header');
  assert.ok(s.trimEnd().endsWith('%%EOF'), 'end');
  const start = Number(s.match(/startxref\n(\d+)\n%%EOF/)[1]);
  assert.equal(s.slice(start, start + 4), 'xref');
  const m = s.slice(start).match(/xref\n0 (\d+)\n/); const n = Number(m[1]);
  const eintraege = s.slice(start).split('\n').slice(3, 3 + n - 1);
  eintraege.forEach((e, i) => { const off = Number(e.slice(0, 10)); assert.equal(s.slice(off, off + `${i + 1} 0 obj`.length), `${i + 1} 0 obj`, 'xref offset of object ' + (i + 1)); });
  return { text: s, seiten: Number(s.match(/\/Type \/Pages \/Count (\d+)/)[1]), bilder: (s.match(/\/Subtype \/Image/g) || []).length };
}

// Bind the entire first prompt to its PDF text operators, in order. Unsupported
// source glyphs are reported separately; a replacement is not correct Maths.
function pdfPromptBinding(prompt, actual) {
  const replacement={'→':'->','☐':'[ ]','✓':'v','✔':'v','≈':'~','×':'x'}, win='€‚„…‘’“”•–—';
  const text=prompt.replace(/\bType\b/g,'Write').replace(/\btype\b/g,'write').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF\uFE0F\u200D]/gu,'').replace(/\s+/g,' ').trim();
  const unsupported=[];let pattern='^1\\. ';
  const escape=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  for(const c of text){if(replacement[c])pattern+=escape(replacement[c]);else if(c.codePointAt(0)<256||win.includes(c))pattern+=escape(c);else{unsupported.push({source:c,codepoint:'U+'+c.codePointAt(0).toString(16).toUpperCase()});pattern+='([^\\r\\n])';}}
  const match=actual.match(new RegExp(pattern+'(?=$| )'));
  return {matchesRepresentable:!!match,semanticComplete:unsupported.length===0,unsupported:unsupported.map((x,i)=>({...x,serialized:match?.[i+1]??null})),expectedSource:text,actual};
}
function pdfTextOperators(pdf) {
  return [...pdf.matchAll(/\(((?:\\.|[^\\)])*)\) Tj/g)].map(m=>{const unescaped=m[1].replace(/\\([0-7]{1,3}|[()\\])/g,(_,x)=>/^[0-7]/.test(x)?String.fromCharCode(parseInt(x,8)):x);return new TextDecoder('windows-1252').decode(Uint8Array.from(unescaped,c=>c.charCodeAt(0)));});
}

test('practice sheet: dialog with PDF first; PDF has tasks, writing task and the answer page; nothing sent', async t => {
  const { ctx, page, fehler } = await appOeffnen(browser, server.url, { acceptDownloads: true, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const anfragen = []; page.on('request', (q) => { if (!q.url().startsWith(server.url)) anfragen.push(q.url()); });
  await ohneTeilen(page);
  // Guarantee a genuine working-box example while keeping a mixed Maths/language focus.
  const selected=['numbers','sentences'];await page.evaluate(keys=>{localStorage.setItem('bq2_focusMode',JSON.stringify('manual'));localStorage.setItem('bq2_focusManual',JSON.stringify(keys));},selected);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('bq2_focusMode'))),'manual');assert.deepEqual(await page.evaluate(()=>window.__sheetFocus()),{manual:true,topics:selected});
  await page.locator('#sheetBtn').click();
  assert.ok(await page.isVisible('#sheetDlg'));
  assert.ok(await page.isVisible('#sheetPdf'));
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#sheetPdf').click()]);
  assert.match(download.suggestedFilename(), /^Practice sheet \d+ \d{4}-\d{2}-\d{2} [0-9A-F]{8}\.pdf$/);
  const buf = await fs.readFile(await download.path());
  const pdf = pruefePdf(buf);
  assert.ok(pdf.seiten >= 2, 'task page(s) and answer page: ' + pdf.seiten);
  for (const t of ['My Practice Sheet', 'Answers', 'Show your work', 'Check it another way', 'proud of', 'Be curious. Be brave. Keep growing.']) assert.ok(pdf.text.includes(t), t);
  const blatt = await page.evaluate(() => JSON.parse(localStorage.getItem('bq2_sheets')).slice(-1)[0]);
  assert.match(blatt.id,/^s-[0-9a-f]{32}$/);
  const code=blatt.id.slice(2,10).toUpperCase();
  assert.ok(download.suggestedFilename().endsWith(code+'.pdf'));
  assert.equal(pdfTextOperators(pdf.text).filter(s=>s.includes(code)).length,2,'task and answer headers match the selected sheet');
  assert.equal(blatt.items.length,6);assert.ok(blatt.items.some(i=>i.q.world==='numbers'),'non-vacuous Maths PDF fixture');assert.ok(blatt.items.some(i=>i.q.world==='sentences'),'actual language task alongside Maths');assert.ok(blatt.items.every(i=>selected.includes(i.q.world)),'PDF uses the actual Manual selection');
  const lines=pdfTextOperators(pdf.text),at=lines.findIndex(x=>x.startsWith('1. '));assert.ok(at>=0,'actual first task text operator exists');
  const promptLines=[lines[at]];for(let i=at+1;i<lines.length&&!/^(?:A |Answer: |\[ \]|Show your work|2\. )/.test(lines[i]);i++)promptLines.push(lines[i]);
  const binding=pdfPromptBinding(blatt.items[0].q.prompt,promptLines.join(' '));assert.equal(binding.matchesRepresentable,true,'full first task/order/operands/supported operators: '+JSON.stringify(binding));
  for(const actual of['1. 999 + 120 = ?','1. 140 + 999 = ?','1. 140 - 120 = ?','2. 140 + 120 = ?','1. 140 + = ?'])assert.equal(pdfPromptBinding('<b>140 + 120</b> = ?',actual).matchesRepresentable,false,'countercheck rejects missing/wrong operand, supported operator or task order');
  assert.equal(pdfPromptBinding('<b>140 × 120</b> = ?','1. 140 x 120 = ?').matchesRepresentable,true);assert.equal(pdfPromptBinding('<b>140 × 120</b> = ?','1. 140 + 120 = ?').matchesRepresentable,false,'multiplication mapping keeps its operator');
  if(!binding.semanticComplete)t.diagnostic('UNRESOLVED PRE-EXISTING PDF GLYPH DEFECT; no semantic PDF PASS: '+JSON.stringify(binding));
  assert.match(await page.textContent('#sheetMsg'), /PDF gespeichert/);
  assert.deepEqual(anfragen, []);
  assert.deepEqual(fehler, []);
  await ctx.close();
});

test('pictures of maths tasks (number lines, graphs) are embedded as images', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url, { acceptDownloads: true });
  await page.evaluate(() => { localStorage.setItem('bq2_focusMode', '"manual"'); localStorage.setItem('bq2_focusManual', JSON.stringify(['round', 'graphs'])); });
  await page.reload(); await page.waitForSelector('#home h1'); await ohneTeilen(page);
  let bilder = 0;
  for (let i = 0; i < 4 && !bilder; i++) {
    await page.locator('#sheetBtn').click();
    const [d] = await Promise.all([page.waitForEvent('download'), page.locator('#sheetPdf').click()]);
    bilder = pruefePdf(await fs.readFile(await d.path())).bilder;
    await page.locator('#sheetClose').click();
  }
  assert.ok(bilder >= 1, 'at least one embedded picture');
  await ctx.close();
});

test('umlauts and German writing task come out as WinAnsi text', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url, { acceptDownloads: true });
  await page.evaluate(() => { localStorage.setItem('bq2_focusMode', '"manual"'); localStorage.setItem('bq2_focusManual', JSON.stringify(['anleitung'])); });
  await page.reload(); await page.waitForSelector('#home h1'); await ohneTeilen(page);
  await page.locator('#sheetBtn').click();
  const [d] = await Promise.all([page.waitForEvent('download'), page.locator('#sheetPdf').click()]);
  const t = pruefePdf(await fs.readFile(await d.path())).text;
  assert.ok(t.includes('Traummaschine'));
  assert.ok(t.includes('f\\374r') || t.includes('für'), 'ü as WinAnsi octal escape');
  await ctx.close();
});

test('home-screen app: Print is hidden (iPad ignores printing there), PDF stays', async () => {
  const { ctx, page } = await appOeffnen(browser, server.url);
  await page.evaluate(() => { Object.defineProperty(window.navigator, 'standalone', { value: true, configurable: true }); });
  await page.locator('#sheetBtn').click();
  assert.equal(await page.isVisible('#sheetPrint'), false);
  assert.ok(await page.isVisible('#sheetPdf'));
  await page.locator('#sheetClose').click();
  assert.equal(await page.isVisible('#sheetDlg'), false);
  await ctx.close();
});
