// #495 U03 R01 · Feed the historical guards only the exact prior revision.
import {without417,invert417Functions} from './bq-417-i03-inversen.mjs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

const sha=source=>createHash('sha256').update(source).digest('hex');
const base='8a83165d65d2b1b3935a3d399d0dcebde6d255e2';
const before='ef02c475ebdbc66ae443bbfb848c9ff409afca75eb8312b04fb4aa849426df18';
const after='0f40cd1885cb5453f6daba1ceb748828171e773b7d2378e28331a55d6b2646eb';
const r02Source='6fcff8f81e00123713faf98df41f49365c24a53f97d05c1090a28c19de2e62ef';
const r02Loading='7747a1b5bd0ef96d17e90ba6554ff3d449b607ae304c27fc938bcdfd7654ceaa';
const r02InfoClass="${loading&&!error&&!rejected?' class=\"phow bq-notice\"':''}";
const functions={
  parentSubjectHTML:'9a40845fddb6976eca4a44ab33cb6cc5023d565a6534b93e9483fb39d5675337',
  applyParentRoute:'c4d7655edba4b7437d31f486a0ed5bc85467c0b1f8e0a166bd2fb25dbbef5f16',
  returnToParentOverview:'1485e5add0a41fcac51d58c01f80dbba93e4081a6b73580d07fcad310b4e49af',
  renderSheets:'e4a79fce49b8a4dd96ceccf8ccdf9171e6c45330da794380764f537bb6d64b03',
  bindPracticeSettings:'082295bb0696ab6762380ea4ce9b834bab88bf933f82716ade7614aa635816a5',
  parentHeaderHTML:'a2d394ccaf93f991a29f9ab0c82ec5104a9308669a85aa132d61c4a4fae95040',
  kontoAbgleich:'87a103995b574cff8d7584b46643838f6f8ebbdcfc9c5a1737d3df6c661b8fc0',
  kontoZeileHTML:'ef5a81077f65b4cad0c622f683f813fc9731644806df5dbe30c584fea283c56e',
  kontoZeileBinden:'a07ada5990ee2ec3d056dd52d4b74c7047f4f6da86231565acf0c673b0ccf978',
  kontoElternStart:'2e192cafdd61d44df67a4969acd89eb9a4cfb2779f1ef26911c152360afc7fa5',
  parentLoadingAuffrischenInhalt:'016dd5c9ef9e4abbc0cd3a80dffaf6a8a1f7d4f941df9b30241cfd1dbfbf875d',
  parentLoadingHTML:'c478fd68fc084a50dc4bec66f3d6f8d860514c653aea07f1bc850c885a38efa6',
};
let baseline;
function reviewedU03(){
  if(baseline===undefined){
    baseline=execFileSync('git',['show',base+':index.html'],{
      cwd:new URL('../',import.meta.url),encoding:'utf8',maxBuffer:12e6,
    });
    assert.equal(sha(baseline),before,base);
  }
  return baseline;
}
function removeR02InfoClass(source,previous){
  const parts=source.split(r02InfoClass);
  assert.equal(parts.length,2,'BQ-BUG-010 exact class expression');
  const restored=parts.join('');
  assert.equal(sha(restored),previous,'BQ-BUG-010 restores every R01 byte');
  return restored;
}
export function withoutR01(file,source){
  source=without417(file,source);
  if(file!=='index.html')return source;
  if(sha(source)===r02Source)source=removeR02InfoClass(source,after);
  return sha(source)===after?reviewedU03():source;
}
export function invertR01Functions(actual){
  actual=invert417Functions(actual);
  const result={...actual};
  for(const [name,digest] of Object.entries(functions)){
    let fn=actual[name];
    if(typeof fn!=='string')continue;
    if(name==='parentLoadingHTML'&&sha(fn)===r02Loading)fn=removeR02InfoClass(fn,digest);
    if(sha(fn)!==digest)continue;
    const declaration=new RegExp('^(?:async )?function '+name+'[(].*?^}', 'ms');
    result[name]=reviewedU03().match(declaration)[0];
  }
  return result;
}
