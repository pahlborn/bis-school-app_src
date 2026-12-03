// Consume the canonical stylesheet into the existing standalone HTML build.
// The source uses a normal link; no maintained second stylesheet is created.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

export const GESTALTUNG_LINK = '<link rel="stylesheet" href="styleguide/bausteine.css" data-bq-styleguide>';
export const GESTALTUNG_DATEI = fileURLToPath(new URL('../styleguide/bausteine.css', import.meta.url));

export function gestaltungEinsetzen(app) {
  const buffer = Buffer.isBuffer(app), text = String(app);
  if (!text.includes(GESTALTUNG_LINK)) return app; // small isolated assembly fixtures
  if (text.split(GESTALTUNG_LINK).length !== 2) throw new Error('Canonical stylesheet link must occur once.');
  const fontMarkers = text.split('/*BQ_SCHRIFTEN*/').length - 1;
  if (fontMarkers !== 1) throw new Error(`index.html: Marke /*BQ_SCHRIFTEN*/ ${fontMarkers}x statt 1x - Schriften nicht eingesetzt, nichts gebaut.`);
  const css = fs.readFileSync(GESTALTUNG_DATEI, 'utf8');
  // Keep the existing font-insertion/validation contract (including deliberate
  // missing-font counterchecks). Normal builds reconstruct the exact CSS bytes.
  const faces = [...css.matchAll(/^@font-face[^\n]+/gm)].map(m => m[0]);
  if (faces.length !== 2) throw new Error('Canonical stylesheet must contain both embedded fonts.');
  const template = css.replace(faces.join('\n'), '/*BQ_SCHRIFTEN*/');
  if (template === css) throw new Error('Canonical embedded font block is not contiguous.');
  const out = text.replace('<style>/*BQ_SCHRIFTEN*/</style>', '')
    .replace(GESTALTUNG_LINK, () => '<style data-bq-styleguide>\n' + template + '</style>');
  return buffer ? Buffer.from(out, 'utf8') : out;
}
