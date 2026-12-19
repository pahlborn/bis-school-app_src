// #477 N01 · Project only the exact presentation revision back onto K01.
// Unknown changes must reach the historical whole-file and function checks.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {withoutF022} from './f022-inversen.mjs';
import {withoutN02} from './n02-inversen.mjs';
import {withoutDU01} from './d-u01-inversen.mjs';
import {invertI02Functions,projectI02} from './i02-inversen.mjs';

export const k01SHA256='4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2';
export const n01SHA256='b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206';
const sha=s=>createHash('sha256').update(s).digest('hex');
let prior;
export function reviewedK01(){
  if(!prior){
    prior=execFileSync('git',['show','3b911a6b56adae6a566331e56f6b4e3c76630be4:index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6
    });
    assert.equal(sha(prior),k01SHA256);
  }
  return prior;
}

export function withoutN01(file,source){
  source=withoutI02(file,source);
  return file==='index.html'&&sha(source)===n01SHA256?reviewedK01():source;
}

export function withoutI02(file,source){
  return withoutF022(file,withoutN02(file,withoutDU01(file,projectI02(file,source,499))));
}

export const n01Functions={
  "parentMathVariant": "c426fc975eb27bb964183c6f45704fb1dd37d08eec4497c1db74110b937b2a89",
  "parentClockLabel": "fcc1663febeb1161e24b59495e3491b4bbe701a3250c55619e3db691e9803989",
  "parentPracticeExample": "80fb9b392aea3d31b6cc69c8b06266645c6de11c7fd4d9a65e9ea2d2199116d4",
  "parentHelpTitle": "2fe1c088a7387e557e4f2c4e85833294883f86c97dd2a12b3ba912c77724fbb9",
  "helpHTML": "48256be59caf8dd5ce72faf0785033844fd330c9b762ff6a476cd69b91e997ec",
  "supportGuideHTML": "5c82e78a3e3da61571b5beed39906552183566d66d84b389823c6cf1aa397a1b"
};

export function invertN01Functions(actual){
  actual=invertI02Functions(actual);
  const result={...actual};
  for(const [name,digest] of Object.entries(n01Functions)){
    if(typeof actual[name]!=='string'||sha(actual[name])!==digest)continue;
    if(name==='parentClockLabel'||name==='parentHelpTitle')result[name]=null;
    else result[name]=reviewedK01().match(new RegExp('^function '+name+'[(].*?^}', 'ms'))[0];
  }
  return result;
}
