// Pruefungen an der App-Datei selbst (ohne Browser).
//   node --test tests/app.test.mjs
//
// Anlass: bis 29.10. war index.html doppelt kodiert - UTF-8 einmal als
// Windows-1252 gelesen und erneut als UTF-8 gespeichert. Auf der Seite stand
// "Ã¼ben" statt "üben", "donâ€™t" statt "don’t", "âˆ’" statt "−".

import { test } from 'node:test';
import { appSandbox } from './app-sandbox.mjs';
import { appLesen } from '../werkzeug/module.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { WURZEL, QUELLEN } from '../werkzeug/bauen.mjs';

const roh = await appLesen();

test('index.html ist gueltiges UTF-8', () => {
  new TextDecoder('utf-8', { fatal: true }).decode(roh);
});

test('index.html enthaelt keine doppelt kodierten Zeichen', () => {
  const text = roh.toString('utf8');
  // Typische Folgen doppelter Kodierung: Ã + Folgezeichen (Umlaute), Â + Zeichen
  // (·, ×), â€ (’ ‘ … –), âˆ (−), â† (→), â‰ (≈), âŒ (⌫)
  const muster = /Ã[\u0080-\u00BF\u0152\u0153\u0160\u0161\u0178\u017D\u017E\u02C6\u02DC\u2013-\u203A\u20AC\u2122]|Â[\u00A0-\u00BF]|â€|âˆ|â†|â‰|âŒ/g;
  const treffer = text.split('\n')
    .map((z, i) => [i + 1, z.match(muster)])
    .filter(([, m]) => m)
    .map(([n, m]) => `Z. ${n}: ${[...new Set(m)].join(' ')}`);
  assert.deepEqual(treffer, []);
});

// Seit 29.10. ordnet die App nach Faechern und markiert Uebungsthemen mit
// "Focus". Noten, Notenbuchstaben und Bewertungstexte aus der Schulplattform
// gehoeren nicht mehr hinein - weder sichtbar noch im Code.
test('index.html enthaelt keine Noten', () => {
  const text = roh.toString('utf8');
  const noten = ['Bad marks', 'Good marks', 'Schlechte Noten', 'Gute Noten', 'ES (lowest)', 'needed help', 'misread numbers',
    'rubric 2 of 4', 'M (best)', 'M (rounding)', 'M (comparing)', "mark:'", 'Marks and tasks'];
  assert.deepEqual(noten.filter((n) => text.includes(n)), []);
});

test('Sandbox attributes retain a live iterable NamedNodeMap with native Attr access', () => {
  const S=appSandbox({}),e=S.holen('document').createElement('button');
  e.setAttribute('id','one');e.setAttribute('data-probe','before');e.setAttribute('aria-expanded','false');
  const map=e.attributes,values=()=>[...map].map(a=>[a.name,a.value]).sort();
  assert.equal(typeof map[Symbol.iterator],'function');assert.equal(e.attributes,map);
  assert.deepEqual(values(),[['aria-expanded','false'],['data-probe','before'],['id','one']]);
  e.setAttribute('data-probe','after');e.setAttribute('title','later');
  assert.equal(map.length,4);assert.equal(map.getNamedItem('data-probe').value,'after');
  assert.deepEqual(values(),[['aria-expanded','false'],['data-probe','after'],['id','one'],['title','later']]);
  const named=map.getNamedItem('data-probe');named.value='through-attr';assert.equal(e.getAttribute('data-probe'),'through-attr');assert.equal(named.ownerElement,e);
  e.removeAttribute('title');assert.equal(map.length,3);assert.equal(map.getNamedItem('title'),null);assert.equal(map.getNamedItem('missing'),null);assert.equal(map.item(99),null);assert.equal(map[99],undefined);assert.equal(map.item(0),map[0]);assert.equal(map.id.value,'one');
});
