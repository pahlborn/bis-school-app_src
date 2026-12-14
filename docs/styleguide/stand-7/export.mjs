// Portabler Stand 7. Nur lokale Dateien aus demselben Checkout einbetten.
import { readFileSync, writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
const root = new URL('../../../styleguide/stand-7/', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const output = new URL('Big-Quest-Styleguide-7.html', import.meta.url);
const images = {};
for (let n = 1; n <= 15; n++) {
  const name = 'soll-' + String(n).padStart(2, '0') + '-voll.jpg';
  const file = new URL('../bilder/' + name, import.meta.url);
  images[n] = 'data:image/jpeg;base64,' + readFileSync(file).toString('base64');
}
const scripts = [];
let page = read('index.html').replace(/^[ 	]*<script src="([^"]+)" defer><\/script>/gm, (_, path) => {
  let code = read(path);
  if (path === 'styleguide.js') {
    const source = "../../docs/styleguide/bilder/soll-'+String(n).padStart(2,'0')+'-voll.jpg";
    assert.ok(code.includes(source));
    code = 'const sgImages=' + JSON.stringify(images) + ';\n' + code.replace(source, "'+sgImages[n]+'");
  }
  if (path === 'stand7.js') {
    const target = 'frame.srcdoc=cardDocument;';
    assert.ok(code.includes(target));
    code = code.replace(target, `frame.srcdoc=cardDocument.replace('<link rel="stylesheet" href="../bausteine.css">',()=>'<style>'+document.querySelector('style').textContent+'</style>');`);
  }
  assert.doesNotMatch(code, /<\/script/i);
  scripts.push('<script>' + code + '</script>');
  return '';
});
page = page.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, path) => '<style>' + read(path) + '</style>');
assert.equal(scripts.length, 11);
assert.ok(page.includes('</body>'));
page = page.replace('</body>', () => scripts.join('\n') + '</body>');
if (process.argv.includes('--check')) {
  assert.ok(page === readFileSync(output, 'utf8'), 'HTML-Ausgabe stimmt nicht mit den Quellen überein');
} else {
  writeFileSync(output, page);
}
