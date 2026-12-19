import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const [dir]=process.argv.slice(2);
const read=name=>JSON.parse(readFileSync(join(dir,name+'.json'),'utf8'));
const m=read('matrix'), exceptions=read('exceptions'),controls=read('controls');
const out=[];
for(const id of [...new Set(m.records.map(r=>r.id))]){
  const rec=m.records.filter(r=>r.id===id);
  const links=rec.flatMap(r=>r.lines);
  const dims=rec.filter(r=>r.lang==='de'&&r.theme==='light').map(r=>[r.width,r.font,r.closed.stages.map(s=>s.chip)]);
  const sample=rec[0].closed;
  out.push({id,zPassed:rec.filter(r=>r.z.length===0).length,sPassed:rec.filter(r=>r.s.length===0).length,variants:new Set(rec.map(r=>r.key)).size,
    connectedPaths:links.length,crossSections:links.reduce((n,l)=>n+l.pixels,0),missing:links.reduce((n,l)=>n+l.missing,0),
    partsOpened:rec.flatMap(r=>r.opened).filter(d=>d.ok).length,overflow:Math.max(...rec.map(r=>r.closed.overflow),...rec.flatMap(r=>r.opened.map(d=>d.overflow))),
    levels:sample.stages.map(s=>[s.key,s.label]),percentages:sample.percentages,sentence:sample.sentence,dims});
}
const summary={index:m.files['index.html'],checkoutHead:m.head,browser:m.browser,node:m.node,fixture:m.fixture,started:m.started,finished:m.finished,out,
  total:Object.fromEntries(['zPassed','sPassed','variants','connectedPaths','crossSections','missing','partsOpened'].map(k=>[k,out.map(o=>o[k]).reduce((a,b)=>a+b,0)])),
  exceptionsStarted:exceptions.started,exceptionsFinished:exceptions.finished,exceptions:exceptions.records.map(r=>({name:r.id,lang:r.lang,concerns:r.concerns})),controls:controls.map(({key,failure})=>({key,failure}))};
console.log('ID Z S Variants Connections Sections Missing Details Overflow(px)');
for(const row of out)console.log(row.id,row.zPassed,row.sPassed,row.variants,row.connectedPaths,row.crossSections,row.missing,row.partsOpened,row.overflow);
console.log(summary.total);
console.log('Exceptions',summary.exceptions.length,'failing',summary.exceptions.filter(r=>r.concerns.length).length);
writeFileSync(join(dir,'summary.json'),JSON.stringify(summary,null,2)+'\n');
