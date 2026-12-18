// T03 R01 · Deriving both hands from the line coordinates, not from the app's labels.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
const roots=process.argv.slice(2);
assert.equal(roots.length,2);
const pair=[];
for(const [i,p] of roots.entries()){
 const sha=createHash('sha256').update(read(resolve(p,'index.html'))).digest('hex');
 assert.equal(sha,['4cae3f4dc16bec8318fb2c0692afd166d38aabaafb18c8f24fcb945092f3f0c2','b0a2c7a0936305be42d33213a5f0f3a9b752a595d674334bb7c33acb1302c206'][i]);
 console.log(sha,new Date().toISOString());
 const {appSandbox,stellbareUhr}=await import(pathToFileURL(resolve(p,'tests/app-sandbox.mjs')));
 pair.push(appSandbox({bauart:'live',seed:478,uhr:stellbareUhr(Date.parse('2026-12-18T12:00Z'))}).holen);
}
const [prior,g]=pair;
const ord=(n,max)=>n%max||max;
function readClock(svg){
 const hands=Array.from(svg.matchAll(/<line x1="100" y1="100" x2="([\d.]+)" y2="([\d.]+)"/g),m=>{
  const x=+m[1]-100,y=100-Number(m[2]);
  return {r:Math.round(Math.hypot(x,y)),angle:(Math.atan2(x,y)*180/Math.PI+360)%360};
 }).sort((l,r)=>l.r-r.r);
 assert.deepEqual(hands.map(h=>h.r),[40,62]);
 const m=Math.round(hands[1].angle/6)%60;
 const total=Math.round(hands[0].angle*2),h=ord(Math.floor(total/60),12);
 assert.equal(total%60,m);assert.equal(m%5,0);
 return {h,m};
}
function label(h,m,de){
 const next=ord(h+1,12),minutes=ord(m/5,12),near=m<30?h:next;
 const special={
  0:['points to '+h,'zeigt auf die '+h],
  5:['is just past '+h,'steht knapp nach der '+h],
  30:['is halfway between '+h+' and '+next,'steht genau in der Mitte zwischen der '+h+' und der '+next],
  55:['is just before '+next,'steht knapp vor der '+next]
 };
 const by=[...special[m]||['is between '+h+' and '+next+', closer to '+near,'steht zwischen der '+h+' und der '+next+', näher an der '+near]];
 return (de?'Analoge Uhr. Der lange Zeiger zeigt auf die '+minutes+'. Der kurze Zeiger ':'Analog clock. The long hand points to '+minutes+'. The short hand ')+by[+de]+'.';
}
const clock=(h,m)=>h+':'+String(m).padStart(2,'0');
function checkMath(q,h,m){
 const right=q.kind==='mc'?q.options[q.answer]:q.answer;
 if(q.world==='numbers'){
  const words={0:h+' o’clock',15:'quarter past '+h,30:'half past '+h,45:'quarter to '+ord(h+1,12)};
  assert.equal(right,right.includes(':')?clock(h,m):words[m]);
 }else{
  const nums=q.prompt.match(/\d+/g).map(Number);
  assert.deepEqual(nums.slice(0,2),[h,m]);
  const [,,d,e]=nums;
  assert.equal(right,e!==undefined?String((d-h)*60+e-m):clock(ord(h+Math.floor((m+d)/60),12),(m+d)%60));
 }
}
function render(get,q,de){
 const id=get('qId')(q),d={id,q,box:0,at:'2026-12-21'};
 const row={skill:q.world,level:get('levelOf')(q),family:q.coach?.family||q.label,
   qid:id,attempt:1,ok:false,response:q.kind==='mc'?q.options[(q.answer+1)%q.options.length]:String(Number(q.answer)+1)};
 return get('parentPracticeExample')(d,[row],de);
}
let n=0,neg=0;
for(const [f,size] of [['clockRead',192],['numbersBaseQ',24],['elapsedQ',330],['laterQ',720],['neulandEntry',3]]){
 const seen=new Set(),generate=g(f);
 for(let i=0;i<13000&&seen.size<size;i++){
  const q=generate(...({numbersBaseQ:[1],neulandEntry:['elapsed',i%3]}[f]??[]));
  const {h,m}=readClock(q.visual),key=q.prompt+'|'+q.options?.[q.answer]+'|'+h+'/'+m;
  if(seen.has(key))continue;
  seen.add(key);checkMath(q,h,m);
  const old=JSON.stringify(q);
  for(const de of [true,false]){
   const html=render(g,q,de),before=render(prior,q,de),ref=label(h,m,de);
   assert.ok(html.includes('data-ueh-clock="" lang="'+(de?'de':'en-US')+'" aria-label="'+ref+'"'),[f,h,m,ref].join(' '));
   assert(!ref.includes(':'));assert.equal(html.match(/<text aria-hidden="true"/g)?.length,12);
   const canonical=html.replace(/data-ueh-clock="" lang="[^"]+" aria-label="[^"]+"/,'aria-label="Analogue clock"').replaceAll('<text aria-hidden="true" ','<text ');
   assert.equal(canonical===before,true);
   if(f==='clockRead'&&((h===10&&m===5)||(h===12&&m===55)||(h===11&&m===45)))console.log(h,m,ref);
   if(seen.size===1){
    for(const visual of ['',undefined,q.visual.replace('x1="100" y1="100"','x1="101" y1="100"'),g('clockSVG')(ord(h+1,12),m,170)]){
     assert.equal(render(g,{...q,visual},de),'');neg++;
    }
   }
   n++;
  }
  assert.equal(JSON.stringify(q),old);
 }
 console.log(f,seen.size);assert.equal(seen.size,size);
}
for(const de of [true,false]){assert.equal(render(g,g('clockPick')(),de),'');neg++;}
console.log('PASS',n,'names',neg,'excluded',new Date().toISOString());
