import {invertTeil2File,invertTeil2Functions} from './eltern-styleguide-teil2-inversen.mjs';
// Five exact Peter-authorized 11 December changes, before the unchanged Teil1 pins.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const pin = JSON.parse(readFileSync(new URL('./fixtures/eltern-styleguide-nachtrag-20261211.json', import.meta.url), 'utf8'));
const sha = value => createHash('sha256').update(value).digest('hex');
export function invertNachtragFile(file, source) {
  source=invertTeil2File(file,source);
  if (file !== 'index.html' || sha(source) !== pin.afterSHA256) return source;
  for (const edit of pin.edits) {
    assert.equal(source.split(edit.after).length, 2, 'one exact addendum hunk: ' + edit.name);
    source = source.replace(edit.after, () => edit.before);
  }
  assert.equal(sha(source), pin.beforeSHA256, 'every a072 byte restored');
  return source;
}
export function invertNachtragFunctions(actual) {
  actual=invertTeil2Functions(actual);
  if (!actual.parentConceptHTML) return actual;
  const previous = { ...actual };
  for (const [name, edit] of Object.entries(pin.functions)) {
    assert.equal(actual[name], edit.after, name + ' exact addendum presentation bytes');
    previous[name] = edit.before;
  }
  return previous;
}
