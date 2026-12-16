import {invertUI011File,invertUI011Functions} from './ui-011-inversen.mjs';
// #456 precedes #451 in the historical guard chain. Only undo the exact
// reviewed CSS selectors and decorative icon, never a partial or foreign edit.
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const sha=s=>createHash('sha256').update(s).digest('hex');
const selectors=':is(.login-help,.archive,#advent .advent-credits,#sheetDlg [data-parent-sheet-help],#aboutBody :is(.psrc,[data-sync-history],.pdiag>details))';
const icon='<span aria-hidden="true">❓</span> ';

export function invertUI010File(file,source){
  source=invertUI011File(file,source);
  if(file!=='index.html'||sha(source)!=='a626d081812ab09b84624b395812df029607d74672209805f8143bac142e0ef7')return source;
  for(const suffix of ['>summary','>summary::after','[open]>summary::after']){
    source=source.replace(selectors+suffix+',\n','');
  }
  source=source.replace('<h2>'+icon,'<h2>');
  assert.equal(sha(source),'46bcb0f3e6b66ff08afbebb8f8c2de18cd3bf8fe647e5e33333e5727e0c46c08','#456 exact prior file');
  return source;
}

export function invertUI010Functions(actual){
  actual=invertUI011Functions(actual);
  const help=actual.helpViewHTML;
  if(typeof help!=='string'||sha(help)!=='3acba45bf3c5c95b7e0c13867c7762f9a303435f427d19331f3f63613e41721a')return actual;
  const prior=help.replace(icon,'');
  assert.equal(sha(prior),'1eda8a3a8d39c63add5d5cc62e6b5e86e2f80d345d2d901dba5d1ee574d220ed','#456 exact prior help function');
  return {...actual,helpViewHTML:prior};
}
