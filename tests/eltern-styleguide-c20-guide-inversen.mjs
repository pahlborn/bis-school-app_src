// Reusable independently of all C20 App code. Old guide passes unchanged;
// only the COMPLETE exact approved c930 guide can restore its prior bytes.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
export const c20GuidePin=JSON.parse(readFileSync(new URL('./fixtures/eltern-styleguide-c20-guide-allowance.json',import.meta.url),'utf8'));
const sha=s=>createHash('sha256').update(s).digest('hex');
export function invertC20GuideFile(file,source){
 const pin=c20GuidePin.guideFiles[file];if(!pin||sha(source)===pin.beforeSHA256)return source;
 assert.equal(sha(source),pin.afterSHA256,file+' exact original approved c930 bytes');
 for(const edit of pin.edits){assert.equal(source.split(edit.after).length,2,file+' one exact approved C20 hunk');source=source.replace(edit.after,()=>edit.before);}
 assert.equal(sha(source),pin.beforeSHA256,file+' every main guide byte restored');return source;
}
export function assertC20ProtectedGuide(root,baseline){
 const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8',maxBuffer:12e6});
 const stages=Object.entries(c20GuidePin.guideFiles).map(([file,pin])=>{const hash=sha(readFileSync(new URL(file,root)));return hash===pin.beforeSHA256?'before':hash===pin.afterSHA256?'approved':'unauthorized';});assert.ok(stages.every(x=>x==='before')||stages.every(x=>x==='approved'),'only complete old or complete exact approved C20 three-file guide; mixed/unauthorized guide rejected');
 const paths=git('ls-tree','-r','--name-only',baseline,'--','styleguide/','docs/styleguide/').trim().split('\n');
 const actual=[...new Set(git('ls-files','-co','--exclude-standard','--','styleguide/','docs/styleguide/').trim().split('\n'))].sort();
 // #440: Stand 7 adds the consolidated guide and its comparison tools.
 // Pin all new files and the README preface to the approved plan commit.
 const seven='e0ada473d5e42cc9a87c2b423b99da4683074f63';
 const approved=git('ls-tree','-r','--name-only',seven,'--','styleguide/','docs/styleguide/').trim().split('\n');
 const additions=approved.filter(file=>!paths.includes(file));
 assert.deepEqual(actual,[...paths,...additions].sort(),'every protected guide path retained, no extra path');
 const bytes=(ref,file)=>execFileSync('git',['show',ref+':'+file],{cwd:root,maxBuffer:12e6});
 for(const file of additions)assert.ok(readFileSync(new URL(file,root)).equals(bytes(seven,file)),file+' exact Stand 7 file');
 for(const file of paths){
  let current=readFileSync(new URL(file,root));
  const prior=bytes(baseline,file);
  if(file==='styleguide/README.md'){
   assert.ok(current.equals(bytes(seven,file)),'exact Stand 7 introduction');
   current=current.subarray(current.length-prior.length);
  }
  assert.deepEqual(c20GuidePin.guideFiles[file]?Buffer.from(invertC20GuideFile(file,current.toString('utf8'))):current,prior,file+' every protected baseline byte after exact guide inverses');
 }
}
