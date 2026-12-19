import assert from 'node:assert/strict';
import {readFileSync as read, writeFileSync as write} from 'node:fs';
import {createHash} from 'node:crypto';
const hash=v=>createHash('sha256').update(v).digest('hex');
const json=file=>JSON.parse(read(file));
const ids={vor:'0950d3b49ab1875939fa012a6770863e1f69c7dc',nach:'6a1a20462814e1e2db6bd4ca51d77344257bd3f2',ende:'492a1801f14191a1ca708602b54a31200a5239c8'};
const stages=Object.keys(ids).map(k=>{
 const r=json(k+'/sicht.json');
 assert(r.complete);assert.equal(r.sha,ids[k]);assert.equal(r.script,hash(read('sicht.mjs')));
 assert.equal(r.geometry.length,96);assert.equal(r.help.length,4);assert.equal(r.flow.length,12);
 assert.deepEqual(r.errors,[]);assert.deepEqual(r.findings,[]);
 for(const [file,sha] of Object.entries(r.images))assert.equal(hash(read(k+'/'+file)),sha);
 for(const p of r.pdf){
  assert.equal(p.pages,3);
  assert.deepEqual(p.labels.map(h=>h.page),[1,3]);
  assert.equal(p.codePages,k==='vor'?0:2);
 }
 const gids=r.inputs.live.map(s=>s.itemsHash);
 assert.deepEqual(gids,r.inputs.test.map(s=>s.itemsHash));
 for(const row of r.help)assert.deepEqual(row.answers,k==='vor'?['346']:[]);
 return {name:k,start:r.start,end:r.end,gids,values:r};
});
const [a,b,c]=stages;
assert.deepEqual(a.gids,b.gids);assert.deepEqual(a.gids,c.gids);
for(const k of ['inputs','flow','pdf','geometry','help'])assert.deepEqual(b.values[k],c.values[k],k);
const identicalPictures=Object.keys(c.values.images).filter(k=>c.values.images[k]===b.values.images[k]);
const compared={runs:stages.map(({values,...fields})=>fields),images:identicalPictures,finalImageCount:Object.keys(c.values.images).length,comparison:'Z03 und Z04 identisch für inputs, flow, pdf, geometry, help'};
console.log(compared);write('vergleich.json',JSON.stringify(compared,null,2)+'\n');
