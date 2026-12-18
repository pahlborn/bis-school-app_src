// R2 Part B: finite source-bound text extraction. Product code and question fixtures stay untouched.
// This executes the exact main showHint text call, guidance(q, null, false).
// Visual-only helper return values are not copied and are explicitly not a visual-hint proof.
import fs from 'node:fs/promises';import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';import vm from 'node:vm';import assert from 'node:assert/strict';
const ref='793b95c5291056023b617595c33992253082731e',dir=new URL('./',import.meta.url),hash=s=>createHash('sha256').update(s).digest('hex');
const source=execFileSync('git',['show',ref+':index.html'],{encoding:'utf8',maxBuffer:12e6});
const from=source.indexOf('function guidance('),to=source.indexOf('\nfunction roundedQuestion(',from);assert(from>=0&&to>from);
const fragment=source.slice(from,to),guidance=vm.runInNewContext('('+fragment+')',{roundingModel:()=>'',numberHops:()=>[],itemCard:()=>'',tableHTML:()=>''});
assert(source.includes('guidance(q,null,false)'),'Inspect the actual showHint call before regenerating.');
const bytes=await fs.readFile(new URL('bq-bestand-main793b95c.json',dir),'utf8'),stock=JSON.parse(bytes);assert.equal(stock.source,ref);
const cases=stock.families.flatMap(f=>f.samples.map((q,v)=>{const actual=guidance(q,null,false).text;assert(typeof actual==='string'||actual==null);return {caseId:'BQ:'+f.id+'@'+v,questionSha256:hash(JSON.stringify(q)),text:actual||null,textSha256:actual?hash(actual):null};}));
const data={contract:'BQ-LL2-NACHARBEIT-R2-20261217 Part B3',sourceCommit:ref,sourcePath:'index.html',sourceLine:2205,call:'guidance(q,null,false).text',sourceGuidanceSha256:hash(fragment),inventorySha256:hash(bytes),generatedAt:new Date().toISOString(),execution:'Exact source function in Node vm; visual-only helpers return empty values. No visual-hint or account proof.',cases};
await fs.writeFile(new URL('bq-originaltipps-main793b95c.json',dir),JSON.stringify(data,null,2)+'\n');
console.log(JSON.stringify({cases:cases.length,withHint:cases.filter(c=>c.text!==null).length,withoutHint:cases.filter(c=>c.text===null).length,sourceGuidanceSha256:data.sourceGuidanceSha256,clockRead:cases.find(c=>c.caseId==='BQ:numbers:generator:clockRead@0')},null,2));
