import { chromium } from 'playwright';
import { mkdirSync,readFileSync,writeFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { cases,sha256,signature } from './cards.mjs';

// node compare.mjs REPORT REFERENCE BEFORE AFTER [additional AFTER directories]
const [out,guide,before,...after]=process.argv.slice(2);
const read=(...p)=>JSON.parse(readFileSync(join(...p)));
const write=(file,data)=>writeFileSync(join(out,file),data);
const hash=v=>sha256(v).slice(0,12);
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const n=x=>Math.round(x*100)/100;
mkdirSync(out,{recursive:true});
function group(name,dirs){
  let base=null;
  const rows=new Map();
  for(const dir of dirs){
    const {records,at,...origin}=read(dir,'manifest.json');
    assert.equal(origin.mode,name);
    if(base)assert.deepEqual(origin,base);
    base=origin;
    for(const row of records){
      assert(!rows.has(row.key));
      rows.set(row.key,{...row,dir});
    }
  }
  return {origin:base,rows};
}
const sets=[group('guide',[guide]),group('before',[before]),group('after',after)];
assert.equal(sets[0].origin.signature,signature);
assert.equal(sets[1].origin.fixture,sets[2].origin.fixture);
for(const set of sets)assert.equal(set.origin.browser,sets[0].origin.browser);
const metrics=['Variante\tBreite\tNativ S/V/N\tKartenhöhe S/V/N\tVerlauf S xywh\tVerlauf N xywh\tStufen S xywh\tStufen N xywh\tLinien S/V/N\tBalken S/N w\tSegmente S/N\tDifferenzen N zu S'];
const states=['Variante\tStand\tZustand\tKarte w×h\tDetail y×h\tÜberlauf px\tText SHA-256/12\tPNG SHA-256/12'];
const totals=[0,0,0],mismatch={},overflow=[];
const details=(m)=>m.details.map(d=>[d.part,d.heading.text,d.box]);
const levels=m=>m.stations.map(s=>s.level.box);
const lines=m=>m.stations.filter(s=>s.line).length;
const fills=m=>m.bars.map(b=>b.fill.box[2]).join(',');
const paint=e=>e&&[e.style.backgroundColor,e.style.color,e.style.borderTop];
const typography=e=>e&&[e.style.fontFamily.split(',')[0],e.style.fontSize,e.style.fontWeight,e.style.lineHeight];
const fonts=m=>m.stations.map(s=>[s.label,...s.notes,s.level].map(typography));
const levelColors=m=>m.stations.map(s=>paint(s.level));
const positions=m=>m.stations.map(s=>[s.box,s.label.box,s.notes.map(v=>v.box),s.moon?.box]);
const decoration=m=>m.stations.map(s=>[s.marker,s.line]);
const meters=m=>m.bars.map(b=>[b.box,b.fill.box,paint(b.fill),b.ticks.map(t=>t.box)]);
const format=m=>m.stations.map(s=>s.level.box.slice(2).join('×'));
const relativeBars=m=>m.bars.map(b=>[b.box.slice(2),b.fill.box.slice(2),paint(b.fill),b.ticks.map(t=>[t.text,t.box[0],...t.box.slice(2)])]);
const segments=m=>m.segments.map(i=>[i.box,i.style.backgroundColor]);
const wraps=m=>{
  // Only fragments inside the visible history, before the first disclosure.
  const [,y,,h]=m.history.box;
  return m.text.filter(t=>t.lines[0][1]>=y&&t.lines[0][1]<y+h).map(t=>[t.value.trim(),t.lines.length]);
};
const samples=[];
const opened={};
const disclosure=(r,key,state)=>{
  const data=read(r.dir,key,state+'.json');
  return data.details.find(d=>d.open);
};
const normalize=s=>s.replace(/\s+/gu,' ').trim();
for(const [key,record] of sets[0].rows){
  const rows=sets.map(s=>s.rows.get(key));
  if(process.env.PARTIAL&&!rows[2])continue;
  const [s,v,a]=rows.map(({dir,width,states:parts},i)=>{
    assert.equal(width,record.width);
    for(const part of parts){
      const data=read(dir,key,part+'.json');
      assert.equal(data.card.box[2],record.width);
      assert.equal(data.theme,record.theme);
      if(!i)assert(data.lang.startsWith(record.lang));
      if(i===2)assert.equal(data.cardLang,record.lang==='de'?'de':'en-US');
      assert(data.card.text.includes(record.lang==='de'?'LERNVERLAUF':'LEARNING JOURNEY'),key+' language');
      assert(data.title,key+' title');
      assert.equal(data.image.sha256,sha256(readFileSync(join(dir,key,part+'.png'))));
      const d=data.details.filter(x=>x.open);
      if(part!=='initial')assert.equal(d.length,Number(part!=='closed'));
      const over=data.overflow;
      if(over||data.outside.length)overflow.push([key,i,part,over,data.outside]);
      states.push([key,['S','V','N'][i],part,data.card.box.slice(2).join('×'),
        d.map(x=>[x.box[1],x.box[3]].join('×')).join(','),over,hash(data.card.text),data.image.sha256.slice(0,12)].join('\t'));
      totals[i]++;
    }
    const closed=read(dir,key,'closed.json');
    if(i===2){
      assert(closed.history,key+' history');
      assert(closed.stations.every(x=>x.level),key+' ratings');
    }
    return closed;
  });
  for(const state of record.states.filter(state=>/^\d+-/.test(state))){
    const ref=disclosure(rows[0],key,state);
    assert(rows[2].states.includes(state),key+' '+state);
    const app=disclosure(rows[2],key,state);
    assert.equal(ref.part,app.part);
    const result=opened[ref.part]??={checked:0,sameText:0,regular:0,sameStartRegular:0,minHeightDelta:Infinity,maxHeightDelta:-Infinity};
    result.checked++;
    if(normalize(ref.text)===normalize(app.text))result.sameText++;
    if(record.fontScale===1){
      result.regular++;
      if(ref.box[1]===app.box[1])result.sameStartRegular++;
    }
    const delta=n(app.box[3]-ref.box[3]);
    result.minHeightDelta=Math.min(result.minHeightDelta,delta);
    result.maxHeightDelta=Math.max(result.maxHeightDelta,delta);
  }
  const changes=[];
  if(new Set(format(a)).size>1){
    changes.push('unequal');
    (mismatch.unequal??=[]).push(key);
  }
  const own=m=>m.stations.filter((_,i)=>a.stations[i]?.kind!=='school').map(item=>paint(item.level));
  for(const [name,get] of Object.entries({
    text:m=>m.history.text,box:m=>m.history.box,position:positions,levels,fonts,levelColors,
    own,decoration,meters,relativeBars,segments,wraps,
    parts:m=>m.details.slice(0,s.details.length).map(d=>[d.part,d.heading.text]),
    details:m=>details(m).slice(0,s.details.length)
  })){
    if(!eq(get(s),get(a))){
      changes.push(name);
      (mismatch[name]??=[]).push(key);
    }
  }
  const triplet=f=>[s,v,a].map(f).join('/');
  metrics.push([key,record.width,rows.map(r=>n(r.natural)).join('/'),triplet(m=>m.card.box[3]),s.history.box,a.history.box,
    levels(s).join(' '),levels(a).join(' '),triplet(lines),[fills(s),fills(a)].join('/'),
    [s,a].map(m=>m.segments.length).join('/'),changes.join(',')||'–'].join('\t'));
  if(key.endsWith('-de-820-light-100'))samples.push({key,rows});
}
if(!process.env.PARTIAL){
  for(const set of sets)assert.equal(set.rows.size,cases.length*24);
  assert.equal(samples.length,11);
}
write('Messungen.tsv',metrics.join('\n')+'\n');
write('Zustaende.tsv',states.join('\n')+'\n');
write('Pruefung.json',JSON.stringify({sources:sets.map(s=>s.origin),variants:metrics.length-1,totals,opened,mismatch,overflow},null,2));
console.log('Vergleiche',metrics.length-1,'Zustände',totals,'Überlauf',overflow.length);
for(const [k,v] of Object.entries(mismatch))console.log(k,v.length,[...new Set(v.map(o=>o.slice(0,3)))].join('/'));
if(process.env.PARTIAL&&process.env.PARTIAL!=='SAMPLES')process.exit();
const browser=await chromium.launch();
try{
  const page=await browser.newPage({viewport:{width:2320,height:1200}});
  for(const {key,rows} of samples){
    const name=key.slice(0,3).replace('Z','S');
    const labels=['R07.2 · Vorlage','Vorher · main 227c78e','Nachher · Korrektur F-018'];
    const columns=rows.map(({dir},i)=>{
      const url='data:image/png;base64,'+readFileSync(join(dir,key,'closed.png')).toString('base64');
      return '<section><h2>'+labels[i]+'</h2><img src="'+url+'"></section>';
    });
    await page.setContent('<style>body{margin:0;background:#e8edf1;color:#182a38;font:18px system-ui}main{padding:16px}article{display:flex;gap:16px}h2{font-size:20px;margin:12px 0 10px}img{display:block}</style><main><b>F-018 · '+name+'</b>　DE · hell · 100 % · Fenster 820 px · Karte 752 px · synthetische Daten · Details geschlossen<article>'+columns.join('')+'</article></main>');
    await page.locator('main').screenshot({path:join(out,name+'.png')});
  }
}finally{await browser.close()}
