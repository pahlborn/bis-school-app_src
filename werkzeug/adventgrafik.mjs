// Build-only guard for the exact approved gift illustrations and 24 story WebP originals.
// A complete quoted URI is eligible; unknown, mutated or suffixed values stay searchable.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { ADVENT_ART } from '../src/module/adventgrafik.mjs';
import {adventGeschichteDaten} from './adventgeschichte.mjs';

const manifest = JSON.parse(fs.readFileSync(new URL('../docs/lizenzen/advent-grafiken.json', import.meta.url), 'utf8'));
const approved = new Set();
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
if (Object.keys(ADVENT_ART).length !== manifest.assets.length) throw new Error('Advent artwork: asset count differs from the approved manifest.');
for (const asset of manifest.assets) {
  const uri = ADVENT_ART[asset.id]?.src;
  if (!/^data:image\/(?:svg\+xml|png);base64,[A-Za-z0-9+/]+={0,2}$/.test(uri || '') || sha(Buffer.from(uri.split(',')[1], 'base64')) !== asset.sha256) {
    throw new Error('Advent artwork: hash mismatch for ' + asset.id + '. Nothing built.');
  }
  approved.add(uri);
}
const story=adventGeschichteDaten(),storyUris=story.episodes.map(e=>e.illustration.src);
for(const uri of storyUris)approved.add(uri);
const URI = /(['"])(data:image\/(?:svg\+xml|png|webp);base64,[^'"\r\n]*)\1/g;

/** Reject modified artwork in assembled app input, including a copied build root. */
export function adventGrafikenPruefen(app) {
  const text = String(app);
  if(text.includes('const ADVENT_ART=')){
  const declarations = [...text.matchAll(/const ADVENT_ART=(\{[^\r\n]*\});/g)];
  if (declarations.length !== 1) throw new Error('Advent artwork: expected exactly one complete asset map. Nothing built.');
  const actual = JSON.parse(declarations[0][1]);
  if (Object.keys(actual).length !== manifest.assets.length || manifest.assets.some(a => actual[a.id]?.src !== ADVENT_ART[a.id].src)) {
    throw new Error('Advent artwork: asset map differs from the verified originals. Nothing built.');
  }
  }
  if(text.includes('const ADVENT_STORY_DATA=')){
    const declarations=[...text.matchAll(/const ADVENT_STORY_DATA=(\{[^\r\n]*\});/g)];
    if(declarations.length!==1)throw new Error('Advent story artwork: expected exactly one complete story map. Nothing built.');
    const actual=JSON.parse(declarations[0][1]);
    if(actual.episodes?.length!==24 || actual.episodes.some((e,i)=>e.day!==i+1 || e.illustration?.src!==storyUris[i]))throw new Error('Advent story artwork: map differs from the verified originals. Nothing built.');
  }
}

/** Only original byte-verified images are removed; the surrounding source is retained. */
export function ohneAdventGrafiken(text) {
  return String(text).replace(URI, (whole, quote, uri) => approved.has(uri) ? quote + '[verified Advent artwork]' + quote : whole);
}

/** Keep originals byte-for-byte intact during the test instance's name substitutions. */
export function adventGrafikenSchuetzen(text, transform) {
  adventGrafikenPruefen(text);
  if (/BQADVENTGRAFIK\d+x/.test(text)) throw new Error('Advent artwork: placeholder collision. Nothing built.');
  const originals = [];
  const protectedText = String(text).replace(URI, (whole, quote, uri) => {
    if (!approved.has(uri)) return whole;
    originals.push(whole);
    return quote + 'BQADVENTGRAFIK' + (originals.length - 1) + 'x' + quote;
  });
  const result = transform(protectedText);
  for (let i = 0; i < originals.length; i++) {
    if (result.split('BQADVENTGRAFIK' + i + 'x').length !== 2) throw new Error('Advent artwork: substitution damaged an image placeholder. Nothing built.');
  }
  return result.replace(/(['"])BQADVENTGRAFIK(\d+)x\1/g, (_, quote, i) => originals[Number(i)]);
}
