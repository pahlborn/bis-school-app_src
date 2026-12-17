// Nova, F-018-US01 N01. Prüft nur die sichtbare Quest-Karte im synthetischen Test.
import {join,resolve} from 'node:path';
import {mkdirSync,readFileSync,writeFileSync,copyFileSync} from 'node:fs';
import {isDeepStrictEqual as same} from 'node:util';
import assert from 'node:assert/strict';

const [path,result,pilot]=process.argv.slice(2);
const phases=['R07.10','R07.11','vorher','n01','lokal'];
const read=(dir,key)=>JSON.parse(readFileSync(join(dir,key+'.json'),'utf8'));
const records=phases.map(p=>read(path,p));
const [old,guide,before,after,both]=records.map(r=>r.list);
const output=resolve(result);
mkdirSync(join(output,'bilder'),{recursive:true});
const hash10='fae861f729e06feab12e1c292bde10e1a24f0bc0a0a56b5f13386fa3e118ce2b';
const hash11='0d08f49cf1ce4fff8bccf14f43b0eb1e471fc59267d6e6b1c552617e8d3b794c';
const hashBase='11cc4b867aa33c871e3a844aaa51920bf563ae4de16b35f148e64ec30593f4b3';
assert.deepEqual(records.slice(0,3).map(r=>r.digest),[hash10,hash11,hashBase]);
const controls=[['Stand','SHA-256 vor Protokollfilter','SHA-256 nach Protokollfilter','Varianten','Eindeutige Karten','HTML identisch']];
const sources=[['Stand','SHA-256 HTML','Chromium','Node','Varianten','Details einzeln geöffnet','Überlauf > 0']];
for(const [i,r] of records.entries()){
  assert.equal(r.phase,phases[i]);
  const all=Object.values(r.list);
  assert.equal(all.length,i===0?176:224);
  const disclosures=all.flatMap(v=>v.opened??[]);
  const overflow=[...all,...disclosures].filter(e=>e.overflow>0).length;
  assert.equal(overflow,0,r.phase);
  assert.equal(disclosures.length,[0,896,944,944,944][i],r.phase);
  sources.push([r.phase,r.digest,r.browser,r.node,all.length,disclosures.length,overflow]);
  if(pilot&&i>=3){
    const first=read(pilot,r.phase);
    assert.deepEqual(Object.keys(first.list).sort(),Object.keys(r.list).sort());
    for(const [key,v] of Object.entries(first.list))assert.equal(v.html,r.list[key].html,'Kontrolllauf '+r.phase+' '+key);
    const distinct=new Set(all.map(v=>v.html)).size;
    controls.push([r.phase,first.digest,r.digest,all.length,distinct,all.length]);
    console.log(r.phase,'HTML stimmt überein',all.length,first.digest);
  }
}
function history(v){
  const {image,natural,inside,html,opened,margin,native,...rest}=v;
  return rest;
}
const table=[['Fall','Fenster','Sprache','Modus','Schrift %','Breite','Höhe R07.11','Höhe Vorher','Höhe N01','Höhe lokal',
  'Gleicher Verlaufstext zur Vorlage (vorher/N01/lokal)','Gleiche Textrechtecke N01','Verbindungen (vorher/N01)','Details (Vorlage/N01)','R07.10=R07.11 HTML','N01=lokal Verlauf und geöffnete Details']];
let count100=0,sameText=0,oldCards=0,newCards=0;
for(const [key,g] of Object.entries(guide)){
  const [id,lang,w,mode,font]=key.split('-');
  const o=old[key],b=before[key],n=after[key],i=both[key];
  const time=id.startsWith('A');
  assert.equal(g.width,w==='390'?354:820);
  assert.equal(g.natural,w==='390'?374:820);
  assert.equal(i.natural,w==='390'?324:786);
  assert.equal(n.natural,w==='390'?354:824);
  assert.equal(n.text,g.text,key);
  assert.equal(i.native.text,n.text,key);
  assert.equal(i.native.overflow,0,key);
  assert.deepEqual(n.lines.map(t=>t.length),g.lines.map(t=>t.length),key);
  assert.deepEqual(history(n),history(i),key);
  assert.deepEqual(n.opened,i.opened,key);
  if(font==='100'){
    assert.deepEqual(n.history,g.history,key);
    assert.deepEqual(n.lines,g.lines,key);
    assert.deepEqual(n.stations.map(s=>s.badge.box),g.stations.map(s=>s.badge.box),key);
    for(const prop of ['marker','line','shape','label','date','moon'])
      assert.deepEqual(n.stations.map(s=>s[prop]),g.stations.map(s=>s[prop]),key+' '+prop);
    for(const prop of ['score','bar','fill'])assert.deepEqual(n[prop],g[prop],key+' '+prop);
    count100++;
  }
  sameText++;
  const connected=v=>v.stations.filter(s=>s.line).length;
  if(time){
    assert.notEqual(b.text,g.text,key);
    assert.equal(b.stations[0].name,g.stations[1].name,key);
    assert.equal(b.stations[1].when.length,id==='A3'?1:0,key);
    assert.equal(connected(b),1,key);
    assert.equal(connected(n),0,key);
    assert.equal(n.stations.length,2,key);
    assert.equal(!!n.stations[0].moon,id==='A3',key);
    assert.deepEqual(n.stations[0].symbol,g.stations[0].symbol,key);
    assert.deepEqual(n.stations[0].badge.paint,g.stations[0].badge.paint,key);
    assert.equal(n.stations[1].badge.paint[2],g.stations[1].badge.paint[2],key);
    assert.deepEqual(n.stations[1].badge.box.slice(2),n.stations[0].badge.box.slice(2),key);
    assert.deepEqual(n.details.find(d=>d[0]==='data'),g.details.find(d=>d[0]==='data'),key);
    assert(n.details.some(d=>d[0]==='proof'),key);
    newCards++;
  }else{
    assert.equal(o.html,g.html,key);
    assert.deepEqual(history(o),history(g),key);
    assert.deepEqual(history(b),history(n),key);
    assert.deepEqual(b.opened,n.opened,key);
    oldCards++;
  }
  table.push([id,w,lang,mode,font,g.width,...[g,b,n,i].map(v=>v.history[3]),
    [b,n,i].map(v=>Number(v.text===g.text)).join('/'),Number(same(n.lines,g.lines)),
    [b,n].map(connected).join('/'),g.opened.length+'/'+n.opened.length,time?'–':1,1]);
}
assert.deepEqual([oldCards,newCards,count100,sameText],[176,48,112,224]);
const sheets=[['Vergleich',table],['Quellen',sources]];
if(pilot)sheets.push(['Kontrolle',controls]);
for(const [name,data] of sheets)
  writeFileSync(join(output,name+'.tsv'),data.map(row=>row.join('\t')).join('\n')+'\n');
for(const phase of phases.slice(1)){
  const shots={'A1':'A1-de-390-light-100','A2':'A2-de-390-light-100','A3':'A3-de-390-light-100',
    'US':'A3-en-1280-dark-100','gross':'A3-en-390-dark-150'};
  for(const [title,src] of Object.entries(shots))
    copyFileSync(join(path,phase,src+'.png'),join(output,'bilder',title+'-'+phase+'.png'));
  const assembled=phase==='lokal'?'Nativ':'Ganz';
  copyFileSync(join(path,phase,assembled+'.png'),join(output,'bilder','Karte-'+phase+'.png'));
}
console.log({oldCards,newCards,count100,sameText});
