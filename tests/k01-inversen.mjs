// #477 K01 · The #478 and #479 snapshots share #475, not each other.
// Recognise the combined file only by its full digest. Unrecognised bytes
// must reach the historical guards unchanged.
import {withoutF022,invertF022Functions} from './f022-inversen.mjs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {pinU01,invertU01File,invertU01Functions} from './u01-inversen.mjs';
import {helpPin,invertParentHelpFile,invertParentHelpFunctions} from './parent-help-inversen.mjs';

export const k01SHA256='4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2';
const sha=s=>createHash('sha256').update(s).digest('hex');
function reviewed(revision,digest){
  const html=execFileSync('git',['show',revision+':index.html'],{
    cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
  });
  assert.equal(sha(html),digest);
  return html;
}

let before,worker;
export function reviewedU01(){
  return before??=reviewed('282e0082fd0ab9bcaf782610d32a7aa04af31bcb',pinU01.files['index.html'].afterSHA256);
}
export function reviewedHelp(){
  return worker??=reviewed('4421d18c80e2c9c9aa6d558b1cf4a50b2b16ec6f',helpPin.afterSHA256);
}

export function withoutK01Help(file,source){
  source=withoutF022(file,source);
  return file==='index.html'&&sha(source)===k01SHA256?reviewedU01():source;
}

export function invertK01File(file,source){
  return invertU01File(file,invertParentHelpFile(file,withoutK01Help(file,source)));
}

export function invertK01Functions(actual){
  actual=invertF022Functions(actual);
  return invertU01Functions(invertParentHelpFunctions(actual));
}
