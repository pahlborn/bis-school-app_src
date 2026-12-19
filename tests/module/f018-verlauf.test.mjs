import {test} from 'node:test';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {evidenceFixture} from '../eltern-styleguide-teil1-hilfen.mjs';
import {expand} from '../paket-s-teil3-schritt1-hilfen.mjs';

// #440 F-018-Z01/S01 · R07.2, Seite 2, „M bestätigt“. Keine nachgebaute Karte.
async function confirmed(t){
  const schoolDay='2026-10-27',reached='2026-11-28',held='2026-12-04',rule='independent-first.v1';
  const tasks=[{day:schoolDay,area:'math',title:'Synthetic rating',std:{'M-N1':'C'},
    quests:['numbers'],focusNext:['numbers'],good:{de:'Synthetische Rückmeldung.',en:'Synthetic feedback.'}}];
  const {page,gapsKey,errors}=await evidenceFixture(t,820,{tasks});
  await page.clock.setFixedTime(new Date('2026-12-13T12:00:00Z'));
  const rows=Array.from({length:12},(_,i)=>[i<6?reached:held,2,+(i!==5),i!==5]);
  const answers=rows.map(([,level,ok,independent])=>({ok:!!ok,independent,level}));
  const trace={rule,total:12,complete:true,first:answers.slice(0,6),recent:answers.slice(6),
    checks:answers.slice(6),groups:[],reached:{day:reached,kind:'reached'},held:{day:held,rule}};
  const gaps={closed:{'M-N1':{by:'app',at:held,schoolDay}},hold:{},active:null,
    journey:{'M-N1':{schoolDay,usedAfter:'',quests:{numbers:trace}}}};
  const attempts=rows.map(([day,level,ok],i)=>({day,level,ok:!!ok,skill:'numbers',attempt:1,qid:'synthetic-'+i,help:false}));
  await page.evaluate(({prefix,data})=>{
    for(const [key,value] of Object.entries(data))localStorage.setItem(prefix+key,JSON.stringify(value));
  },{prefix:gapsKey.slice(0,-4),data:{name:'Mia',ev:{numbers:rows},gaps,attempts,due:[]}});
  await page.locator('[data-psubj=maths]').click();
  await expand(page,'#parent-quest-numbers');
  assert.deepEqual(errors,[]);
  return page.locator('#parent-quest-numbers');
}

// Check every node, not just the sequence produced by a milestone selector.
async function sequence(card){
  const stages=card.locator('[data-milestone]');
  const state=await stages.evaluateAll(nodes=>{
    const container=nodes[0].parentElement;
    const children=[...container.childNodes].filter(n=>n.nodeType===1||n.nodeType===3&&n.textContent.trim());
    return {shared:nodes.every(e=>e.parentElement===container),
      contents:children.map(e=>e.dataset?.milestone||e.nodeName+' '+e.textContent.trim().slice(0,48))};
  });
  assert.deepEqual(state,{shared:true,contents:['school','reached','held','current']},
    'Unterbrochene Stationsfolge: '+JSON.stringify(state));
  assert.equal(await card.locator('ol > li[data-milestone]:visible').count(),4);
  const items=await stages.allInnerTexts();
  for(const [i,label] of ['Evaluation der Schule','In Big Quest erreicht','Lernziel bestätigt','Aktueller Übungsstand'].entries()){
    assert.equal(items[i].split('\n')[0].trim(),label);
    assert.ok(items[i].includes(i?'Meeting expectations (M)':'Consolidating (C)'));
  }
}

// Measure the actual image, including the final connection. Ignore the narrow
// halo immediately around each marker, but never a gap in the middle.
async function connection(card){
  const markers=await card.evaluate(root=>{
    const box=root.getBoundingClientRect();
    return [...root.querySelectorAll('[data-milestone]')].map(e=>{
      const r=e.getBoundingClientRect(),s=getComputedStyle(e,'::before');
      const size=parseFloat(s.width)+(s.boxSizing==='border-box'?0:2*parseFloat(s.borderLeftWidth));
      return {x:r.x-box.x+parseFloat(s.left)+size/2,y:r.y-box.y+parseFloat(s.top)+size/2,size};
    });
  });
  assert.ok(markers.every(m=>m.size>=8&&Math.abs(m.x-markers[0].x)<=2),'Keine gemeinsame Markerspur');
  const bytes=await card.screenshot({animations:'disabled',scale:'css'});
  const faults=await card.evaluate(async(root,{image,markers})=>{
    const png=await createImageBitmap(new Blob([Uint8Array.from(atob(image),c=>c.charCodeAt(0))],{type:'image/png'}));
    const canvas=document.createElement('canvas');
    canvas.width=png.width;canvas.height=png.height;
    const ctx=canvas.getContext('2d');ctx.drawImage(png,0,0);
    const {data,width}=ctx.getImageData(0,0,canvas.width,canvas.height);
    const failures=[];
    for(let i=1;i<markers.length;i++){
      const a=markers[i-1],b=markers[i],x=Math.round(a.x);
      const start=Math.ceil(a.y+a.size/2+5),end=Math.floor(b.y-b.size/2-5);
      if(end<=start)failures.push([i,'Reihenfolge']);
      for(let y=start;y<end;y++){
        const offset=4*(width*y+x),bg=offset-24;
        if(![-8,-4,0,4,8].some(dx=>[0,1,2].some(c=>Math.abs(data[offset+dx+c]-data[bg+c])>=5))){
          failures.push([i,y]);break;
        }
      }
    }
    return failures;
  },{image:bytes.toString('base64'),markers});
  assert.deepEqual(faults,[],'Unterbrochene sichtbare Verbindung: '+JSON.stringify(faults));
}

test('F-018-Z01/S01 · zusammenhängende Stationen bis zum aktuellen Übungsstand',async t=>{
  const card=await confirmed(t);
  if(process.env.BQ_F018_IMAGES)await card.screenshot({path:join(process.env.BQ_F018_IMAGES,'Z01.png'),animations:'disabled'});
  assert.match(await card.locator('[data-grade-score]').innerText(),/11 von 12/);
  assert.equal(await card.locator('[data-grade-percent]').innerText(),'92 %');
  assert.deepEqual(await card.locator('[data-milestone]').evaluateAll(xs=>xs.map(e=>e.dataset.milestone)),
    ['school','reached','held','current']);
  await sequence(card);
  await connection(card);

  // Negative controls in this browser context only. Each must trip its own assertion.
  const held=card.locator('[data-milestone=held]');
  await held.evaluate(e=>e.after('Eingeschobener Schultext'));
  await assert.rejects(sequence(card),/Unterbrochene Stationsfolge/);
  await held.evaluate(e=>e.nextSibling.remove());
  await sequence(card);
  const style=await card.page().addStyleTag({content:'#parent-quest-numbers [data-milestone=held]::after{visibility:hidden!important}'});
  await assert.rejects(connection(card),/Unterbrochene sichtbare Verbindung/);
  await style.evaluate(e=>e.remove());
  await connection(card);
});
