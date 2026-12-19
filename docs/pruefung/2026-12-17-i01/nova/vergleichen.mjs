// Compare the runtime series. Sources come from the pinned guide HTML and I01.
import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
const [base,target]=process.argv.slice(2);
const phases=['R07.10','R07.11','I01'];
const all=phases.map(n=>JSON.parse(readFileSync(resolve(base,n+'.json'),'utf8')));
const [ten,eleven,app]=all.map(x=>x.rows);
const expected=[176,224,224];
for(const [i,s] of all.entries()){
  assert.equal(s.phase,phases[i]);
  assert.equal(Object.keys(s.rows).length,expected[i]);
  assert.equal(s.browser,all[0].browser);
}
const normal=t=>t.replace(/\s+/g,'');
const mark=m=>m[0]+(m[1]?'*':'');
const rows=[['Fall','Fenster','Sprache','Modus','Schrift %','Maths Übersicht','Themenzeilen','Verlauf','Linien','Mond','Rückkehr','Raster außen Vorlage/App','Zeilenhöhe Vorlage/App','Abstand Vorlage/App','Verlauf innen Vorlage/App','Überstand App','Verlaufstext gleich','R07.10=R07.11']];
for(const [key,g] of Object.entries(eleven)){
  const [id,w,lang,theme,scale]=key.split('-');
  const a=app[key],prior=ten[key];
  const check=(v,expected,what)=>assert.deepEqual(v,expected,key+' · '+what);
  if(id[0]==='Z')check(prior,g,'R07.10/R07.11');
  check(a.home.columns,2,'Spalten');
  check(a.home.gap,g.home.gap,'Abstand');
  check(a.home.names.map(normal),g.home.names.map(normal),'Fächer');
  check(a.home.counts,g.home.counts,'Freigabe');
  check(a.home.arrows,g.home.arrows,'Pfeile');
  check(a.home.marks.map(m=>m.length),[5,3,4,1,0],'Markenanzahl');
  check(normal(a.home.legend),normal(g.home.legend),'Legende');
  const palette=structuredClone(g.home.marks);
  // One common school evaluation E-W1 for three topics in the test account.
  palette[2][1]=palette[2][2]=palette[2][0];
  check(a.home.marks,palette,'Kürzel, Kontur und Farben');
  check(a.list.topic.map(normal),g.list.topic.map(normal),'Themennamen');
  check(a.list.marks,g.list.marks,'Themenmarkierungen');
  check(a.list.marks.map(mark),a.home.marks[0].map(mark),'Maths');
  check(a.list.underline,'none','Themenzeile');
  check(a.list.arrow,g.list.arrow,'Pfeilgröße');
  check(a.list.rotation,g.list.rotation,'Richtung geschlossen');
  assert(a.list.height>=44,key+' · Zeilenhöhe');
  check(a.open,g.open,'Geöffnete Zeile, Pfeil, Fokus und Abstand');
  check(a.ret,g.ret,'Rückkehr');
  check(a.card.text,g.card.text,'Verlaufstext');
  check(a.card.levels,g.card.levels,'Stufen');
  check(a.card.lines,g.card.lines,'Verbindungen');
  check(a.card.moons,g.card.moons,'Pausen');
  check(a.card.heading,false,'Wiederholte Überschrift');
  const overflow=Math.max(a.home.overflow,a.list.overflow,a.card.overflow);
  check(overflow,0,'Überlauf');
  rows.push([id,w,lang,theme,scale,a.home.marks[0].map(mark).join('/'),a.list.marks.map(mark).join('/'),
    a.card.levels.map(t=>t.match(/\(([A-Z]+)\)/)?.[1]||'–').join('/')||'–',
    a.card.lines,a.card.moons,a.ret.value,[g.home.width,a.home.width].join('/'),
    [g.list.height,a.list.height].join('/'),[g.open.gap,a.open.gap].join('/'),
    [g.card.width,a.card.width].join('/'),overflow,1,prior?1:'–']);
}
mkdirSync(resolve(target,'bilder'),{recursive:true});
for(const phase of phases){
  const cases=phase==='R07.10'?['Z10']:phase==='R07.11'?['A1']:['Z10','A1','A3-US','A3-150'];
  for(const id of cases)for(const stage of ['home','list','card']){
    const name=id+'-'+stage+'.png';
    copyFileSync(resolve(base,phase,name),resolve(target,'bilder',phase+'-'+name));
  }
}
copyFileSync(resolve(base,'I01','A1-all.png'),resolve(target,'bilder','I01-A1-all.png'));
const tsv=(name,table)=>writeFileSync(join(target,name+'.tsv'),table.map(v=>v.join('\t')).join('\n')+'\n');
tsv('Abgleich',rows);
tsv('Quellen',[['Stand','Commit','SHA-256 HTML','Chromium','Node','Profile'],
  ...all.map(({phase,digest,commit,browser,node,rows})=>[phase,commit||'siehe Bericht',digest,browser,node,Object.keys(rows).length])]);
console.log(all[2].commit,rows.length-1,'Profile geprüft.');
