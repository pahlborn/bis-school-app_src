// #477 I02 · Project the exact additive integration to a reviewed branch.
import assert from 'node:assert/strict';
import {withoutU03,invertU03Functions} from './u03-inversen.mjs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {beforeF022,invertF022Functions,pin022} from './f022-inversen.mjs';
import {invertN02Functions} from './n02-inversen.mjs';
import {invertDU01Functions} from './d-u01-inversen.mjs';
import n02 from './fixtures/n02-allowance.json' with {type:'json'};
import d06 from './fixtures/d06-r03-allowance.json' with {type:'json'};

const sha=source=>createHash('sha256').update(source).digest('hex');
export const i02SHA256='9ad513efd5a548dba7df3175fcdf8807e9bfe23f1226f5c0d7fd06462aedbbb3';
const branches={
  482:['be361a53fadf478b4a5e0a49f8583643f83c3b5f',pin022.afterSHA256],
  486:['c5b714636d9e21ff93d8cf8c62690c4bc7630df6',n02.files['index.html'].after],
  499:['2b9339de696fd1146d98d5885503a94bad5e61d5',d06.after],
};
const cache=new Map();

export function projectI02(file,source,branch){
  source=withoutU03(file,source);
  if(file!=='index.html'||sha(source)!==i02SHA256)return source;
  assert.ok(Object.hasOwn(branches,branch),`Unknown I02 branch: ${branch}`);
  if(!cache.has(branch)){
    const [revision,digest]=branches[branch];
    const original=execFileSync('git',['show',revision+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6,
    });
    assert.equal(sha(original),digest,revision);
    cache.set(branch,original);
  }
  return cache.get(branch);
}

// Each of these bodies contains edits from two branches. Its original range
// is already pinned against #478 by F-022 or N02.
const combinedFunctions={
  parentHomeHTML:['6098c839e78117a4c320994eb490c190eb60da2169b8302d66f53714c17fccc3',n02.functions.parentHomeHTML.range],
  parentHelpBody:['905db4b4d7ca9ca9df8f0c3405cc763a436175c5376ae5e7f8da40865f452c5b',[
    pin022.functions.parentHelpBody.start,
    pin022.functions.parentHelpBody.start+pin022.functions.parentHelpBody.length,
  ]],
  renderSheets:['ca8eebe18cbab7f3fb2477604a920ab48f8ecf5a2ec6fe7c141e9ee5cfb70748',n02.functions.renderSheets.range],
};

export function invertI02Functions(actual){
  actual=invertU03Functions(actual);
  const result={...actual};
  for(const [name,[digest,range]] of Object.entries(combinedFunctions)){
    if(typeof actual[name]==='string'&&sha(actual[name])===digest)
      result[name]=beforeF022().slice(...range);
  }
  return invertF022Functions(invertN02Functions(invertDU01Functions(result)));
}
