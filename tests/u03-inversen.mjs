// #495 U03 · Only exact revisions can enter the historical comparisons.
import assert from 'node:assert/strict';
import {withoutR01,invertR01Functions} from './u03-r01-inversen.mjs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

const sha=source=>createHash('sha256').update(source).digest('hex');
const i02='a1c68a3178bd03ec739cebbd51409d001e1b621b';
const before='9ad513efd5a548dba7df3175fcdf8807e9bfe23f1226f5c0d7fd06462aedbbb3';
const after='ef02c475ebdbc66ae443bbfb848c9ff409afca75eb8312b04fb4aa849426df18';
const functions={
  gapJourneyHTML:'4833eeeab090f65172141608a5d8f69f9ee50f85bef842636fcea0d0c99f7621',
  parentQuestProof:'7d62ae5f3d6e8699e6b1ebf9459ccced4f0d3361fccde69ce3120576472e5e6a',
  d06Bind:'a50872e9c24932ffac792072d694e83f94536da47b68ea8abda16654c14c7b98',
  d06Issues:'5095360f16d2b8220ac9d2c8b7cd63d843b3d6058c0f1dbef500dd0171d6c434',
  syncRejectionsHTML:'5e1d32bde0de9ddb5e70ee0f4735c3dcec5356546ed6bef885188f20522a2d82',
  renderSheets:'2194477bcc66f37dc8b6afdcbee9bbe5ac647abc4022c254c72f97f90daa1c46',
  kontoAbgleich:'28e8cdc150120cc6e5b5d93ad2c51d1641384da59a65d89f2d845918fbb317da',
  kontoAbgleichLauf:'352be053cc57ffa539c1dee70982fc3e158b13d7113c71775c0fed86838eb7a8',
  kontoElternStart:'78e6026f66b8618753a17e8d03173ce7014ad3dc6eae85ba6d44f5d1d188967c',
  kontoNeuZeichnen:'6f2222734ecc25f0d951291ef1949e39c4f56f6acb36505d1ca881a7f890aad3',
  kontoZeileHTML:'0b6efef3f1f10ac86760470f8e10de5b5b97cba9f3c44dfa665614b47a9522bd',
  parentLoadingHTML:'b2c6ec7dd5b804a7023598bdb62753909dc4fa90213f16596f731b5eaa40ce3f',
  parentLoadingHelpHTML:'3acc844f7fe0e1879662fdbaba246328bd56dbac24876081f8b6d7db5032885d',
  kontoLetzterSync:'5140bf645f82a5c9b8b3270e356623aa510901b1f689180826e4d7f2455b0fac',
  kontoGeraeteHTML:'62da0c01a707c0cab97b4d005924ee85286ebd5bf0822ad24e9a77b4138b2fb6',
  schoolEvaluationFrameHTML:'a08ddb1a582a6cb7e4ea65337709a29a2c10d596b70d7560225de9a3b1d9d53c',
  bindParentSettings:'de3fa95ee9b2562228f3ddb0abdc1dc9d2697f38625ca260f79e218391f9098d',
};
let baseline;
function reviewedI02(){
  if(baseline===undefined){
    baseline=execFileSync('git',['show',i02+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6,
    });
    assert.equal(sha(baseline),before,i02);
  }
  return baseline;
}
export function withoutU03(file,source){
  source=withoutR01(file,source);
  return file==='index.html'&&sha(source)===after?reviewedI02():source;
}
export function invertU03Functions(actual){
  actual=invertR01Functions(actual);
  const result={...actual};
  for(const [name,digest] of Object.entries(functions)){
    const fn=actual[name];
    if(typeof fn!=='string'||sha(fn)!==digest)continue;
    const declaration=new RegExp('^(?:async )?function '+name+'[(].*?^}', 'ms');
    result[name]=reviewedI02().match(declaration)[0];
  }
  return result;
}
