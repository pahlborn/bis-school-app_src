// S02. Nachträglicher Abgleich der vorhandenen Rohdaten. Kein neuer App-Lauf.
// Aus dem Belegordner mit node S02-stand.mjs /pfad/zum/git-checkout ausführen.
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync as exec} from 'node:child_process';
import assert from 'node:assert/strict';
const start=new Date().toISOString();
const hash=v=>createHash('sha256').update(v).digest('hex');
const git=(...args)=>exec('git',['--no-optional-locks','-C',process.argv[2],...args],{maxBuffer:8000000});
const file=(sha,path='index.html')=>git('show',sha+':'+path);
const data=k=>JSON.parse(read(k+'.json'));
const list=read('S02-vorher.sha256');
assert.equal(hash(list),'0caa956b744ca645f1b5b376c77a7c9bff1e20aadfc6ef2341ce963c4192e348');
const manifest=list.toString().trim().split('\n');
assert.equal(manifest.length,78);
for(const line of manifest){const [sha,path]=line.split('  ');assert.equal(hash(read(path)),sha,path)}
const inputs=['vor','nach','ende'].map(k=>data(k+'/sicht'));
const fixture=[
 ['ee2c81f73c6a5ba2151ae0e5899438439b787b3717ff45e93bb5c42c01193881','even'],
 ['bc1c2cfc15599a3e96a0fb3ee6e2ad3375940d44a4378a9024bde0711d7c4152','odd']
];
const first=inputs[0].sha;
const ids=inputs.map(r=>r.sha).concat('153e918ff99ae3b8e1a2752ac1da6b0c8be80a8e','89899af0eae9b2ad0a4b28cc75f337e0e8116b89','b189a8e51f0d7e352d37032bd6920dbaf105e973');
const versions=ids.map(sha=>({sha,html:hash(file(sha)),css:hash(file(sha,'styleguide/bausteine.css')),modules:git('rev-parse',sha+':src/module').toString().trim()}));
for(const [i,r] of inputs.entries()){
 assert(r.complete);assert.deepEqual(r.errors,[]);assert.deepEqual(r.findings,[]);
 assert.equal(versions[i].html,r.html);assert.equal(r.script,hash(read('sicht.mjs')));
 for(const mode of ['live','test']){
  assert.equal(r.inputs[mode].length,2);
  for(const [j,s] of r.inputs[mode].entries()){
   const [digest,word]=fixture[j];assert.equal(s.itemsHash,digest);
   assert.equal(s.day,'2026-12-18');assert.equal(s.no,1);assert(s.prompt.includes('<b>'+word+'</b>'));
   assert.equal(s.code,r.sha===first?'':['A20FBC65','DBD2BDBB'][j]);
  }
 }
}
const sg=data('vorlage');
assert.equal(sg.input,sg.reversed);assert.equal(sg.patch,hash(read('R07.30-N02.patch')));
const dialog=data('dialog/dialog'),lang=data('dialog/sprache');
for(const [i,obj] of [[3,dialog],[4,lang]]){
 assert.equal(versions[i].sha,obj.sha);
 assert.equal(versions[i].html,i===3?'acb5ab9cb12e8907bc99bda196785f09fa0fcab62ac2d5a1854114b96ca6bb97':'9b48a0e215a3d645e0dc1dcfa2f12b1b300fa41b51dda3d47a896a155d4555ce');
 assert(obj.complete);
}
for(const v of versions.slice(3)){
 assert.equal(v.css,versions[2].css);assert.equal(v.modules,versions[2].modules);
}
const outside=sha=>{
 const html=file(sha).toString(),start=html.indexOf('function discardSheet(sheetId){'),end=html.indexOf('const EXCITE_DE=',start);
 assert(start>0&&end>start);
 return hash(html.slice(0,start)+html.slice(end));
};
for(const id of ids.slice(3))assert.equal(outside(id),outside(ids[2]));
assert.equal(versions[4].html,versions[5].html);
// Erst nach Bestätigung von Quellen und synthetischen Eingaben Ergebnisse vergleichen.
const views=inputs.map(r=>{
 const seen=new Set(),help=new Set();
 for(const g of r.geometry){
  assert.equal(g.color,g.theme==='dark'?'rgb(238, 243, 250)':'rgb(27, 35, 51)');
  seen.add([g.tag,g.lang,g.w,g.theme,g.size].join('/'));
 }
 assert.equal(seen.size,96);
 for(const h of r.help){
  assert.equal(h.events,14);assert.deepEqual(h.answers,r.sha===first?['346']:[]);
  help.add([h.order,h.lang].join('/'));
 }
 assert.equal(help.size,4);
 return {start:r.start,end:r.end,geometry:seen.size,help:[...help],attemptsSheetsDue:r.help[0].counts};
});
for(const k of ['inputs','geometry','flow','pdf','help','images'])assert.deepEqual(inputs[1][k],inputs[2][k]);
assert.equal(Object.keys(inputs[1].images).length,14);
assert.equal(dialog.measure.length,24);
for(const m of dialog.measure)assert(m.inside&&m.modal&&!m.over&&!m.vertical&&m.codeLines===1&&m.controls.every(c=>c[1][3]>=44));
for(const d of lang.checks){assert.equal(d.axName,d.name);assert.equal(d.axDescription,d.description);assert(d.description.includes('DBD2BDBB'))}
console.log(JSON.stringify({start,end:new Date().toISOString(),manifest:manifest.length,versions,fixture,views,outsideDiscard:outside(ids[2]),dialogStart:dialog.start,dialogEnd:dialog.end,languageStart:lang.start,languageEnd:lang.end,synthetic:true,complete:true},null,2));
