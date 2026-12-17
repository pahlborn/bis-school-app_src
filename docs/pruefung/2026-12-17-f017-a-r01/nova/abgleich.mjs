// Compare observed browser profiles. Run after nova.mjs has captured all three inputs.
import {isDeepStrictEqual as same} from 'node:util';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
const [base='.',output='Messungen.tsv']=process.argv.slice(2);
const sources=['guide','before','after'].map(d=>JSON.parse(readFileSync(resolve(base,d,'measurements.json'))));
const [guide,before,after]=sources;
for(const s of sources){
  assert.equal(s.rows.length,44);
  assert.equal(s.browser,guide.browser);
  console.log(s.mode,s.sourceSha256,s.browser);
}
assert.equal(guide.sourceSha256,'fae861f729e06feab12e1c292bde10e1a24f0bc0a0a56b5f13386fa3e118ce2b');
assert.equal(before.sourceSha256,'c8aa775b87de281b4a584f64d2bc75efa38d0f174fe74c3c1236173577d39ba8');
const profile=({id,width,lang,theme,fontScale})=>[id,width,lang,theme,fontScale];
const palette=m=>[m.backgroundColor,m.borderColor,m.outline];
const mark=m=>m.text+(m.outline?'*':'');
const display=m=>[mark(m),...palette(m),m.color,m.fontSize];
const seq=arr=>arr.map(mark).join('/');
const norm=t=>t?.replace(/\s/g,'');
const issues={},details=[];
function record(test,profile,actual,expected){
  if(!same(actual,expected)){
    issues[test]=(issues[test]||0)+1;
    if(issues[test]===1)console.warn(test,profile,JSON.stringify({actual,expected}));
    details.push(test);
  }
}
function lum(rgb){
  return rgb.match(/\d+/g).slice(0,3).map(n=>n/255).map(t=>t<=0.04045?t/12.92:((t+0.055)/1.055)**2.4)
    .reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
}
function contrast(m,canvas){
  const [a,b]=[lum(m.color),lum(m.outline?canvas:m.backgroundColor)].sort((u,v)=>u-v);
  return (b+.05)/(a+.05);
}
const rows=[['Fall','px','Sprache','Modus','Skala','Vorlagenwahl','Maths Guide','Maths alt (Farbcodes)','Maths neu','Zeilen neu','offen neu','zurück Guide','Rasterbreite Guide/alt/neu','Zeilenhöhe Guide/alt/neu','kleinster Schriftkontrast Meter neu','Abweichungen außerhalb dokumentierter Grenzen']];
for(let i=0;i<guide.rows.length;i++){
  const [ref,old,current]=sources.map(s=>s.rows[i]);
  const key=profile(ref),check=(test,a,b=true)=>record(test,key,a,b);
  const a=ref.overview,b=old.overview,c=current.overview;
  details.length=0;
  check('Stand alt',profile(old),key);check('Stand neu',profile(current),key);
  check('Spalten',c.columns,2);
  check('Fächer',c.cards.map(x=>norm(x.name)),a.cards.map(x=>norm(x.name)));
  check('Freigabetexte',c.cards.map(x=>x.count),a.cards.map(x=>x.count));
  check('Segmente',c.cards.map(x=>x.marks.length),[5,3,4,1,0]);
  check('Rasterabstand',c.grid.gap,a.grid.gap);check('Kacheln',c.tile,a.tile);check('Zähltext',c.count,a.count);
  check('Meterabstand',c.meter,a.meter);check('Legende',norm(c.key),norm(a.key));check('Legendenstil',c.keyStyle,a.keyStyle);
  const colors=a.cards[0].marks.concat(a.cards[1].marks,a.cards[2].marks);
  const code=m=>mark(colors.find(r=>same(palette(m),palette(r))));
  const minContrast=Math.min(...c.cards.flatMap(card=>card.marks.map(m=>contrast(m,c.tile.backgroundColor))));
  check('Schriftkontrast',minContrast>=4.5);
  for(const [j,card] of c.cards.entries())for(const [k,m] of card.marks.entries()){
    // E-W1 in the product applies to three topics. Only the first has an outline in the guide.
    const expected=j===2&&[1,2].includes(k)?a.cards[j].marks[0]:a.cards[j].marks[k];
    check('Kürzel, Herkunft und Farbwerte',display(m),display(expected));
    check('Farbwerte vor und nach',palette(m),palette(b.cards[j].marks[k]));
    check('Markierungshöhe',parseFloat(m.height)>=23);
  }
  for(const view of ['maths','open']){
    const e=ref[view],r=current[view],tag=view+' · ';
    check(tag+'Aufklappstatus',r.expanded,e.expanded);
    check(tag+'Fachtitel',norm(r.heading),norm(e.heading));
    check(tag+'Pfeil',r.arrow,e.arrow);
    check(tag+'Höhe',parseFloat(r.row.height)>=44);
    for(const k of ['gap','fontSize','fontWeight','fontFamily','textDecorationLine'])check(tag+k,r.row[k],e.row[k]);
    if(view==='maths'){
      check('Themen',r.sub,e.sub);
      check('Themennamen und Reihenfolge',r.rows.map(t=>norm(t.label)),e.rows.map(t=>norm(t.label)));
      check('Themenmarkierungen',r.rows.map(t=>t.marks.map(display)),e.rows.map(t=>t.marks.map(display)));
    }
    check(tag+'Time & Numbers',r.rows[0].marks.map(display),e.rows[0].marks.map(display));
  }
  check('Überstand',['overview','maths','open'].flatMap(v=>current[v].defects),[]);
  check('Guide-Rückweg',ref.back,a.cards[0].marks[0].text);
  rows.push([...key,ref.testControl,seq(a.cards[0].marks),b.cards[0].marks.map(code).join('/'),seq(c.cards[0].marks),seq(current.maths.rows.flatMap(r=>r.marks)),seq(current.open.rows[0].marks),ref.back,[a,b,c].map(x=>x.grid.width).join('/'),[ref,old,current].map(x=>x.maths.row.height).join('/'),minContrast.toFixed(2),[...new Set(details)].join(', ')||'–']);
}
writeFileSync(output,rows.map(r=>r.join('\t')).join('\n')+'\n');
console.log(rows.length-1,'Profile',issues);
if(Object.keys(issues).length)process.exitCode=1;
