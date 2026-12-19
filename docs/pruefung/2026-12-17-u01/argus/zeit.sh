#!/bin/sh
# U01 · Zusatzproben mit simulierten Statuswerten und Uhr in einer lokalen VM.
set -eu
for zone in Europe/Berlin America/New_York; do
TZ=$zone node --input-type=module <<'JS'
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {titleApp} from './tests/module/titel-fixtures.mjs';
import {stellbareUhr} from './tests/app-sandbox.mjs';
const hash=x=>createHash('sha256').update(x).digest('hex');
const read=f=>readFileSync(f,'utf8');
console.log(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),hash(read('index.html')),process.version,process.env.TZ);
const questions=JSON.parse(read('docs/inhalte/explain-it-daily-365.json')).items;
const model=titleApp({},{seite:true}),status=model.holen('kontoStatus'),display=model.holen('kontoLetzterSync');
const fmt=(n)=>String(n).padStart(2,'0');
const us=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',hour12:true});
for(let i=0;i<1440;i++){
 const h=Math.floor(i/60),m=i%60,d=new Date(2026,1,1,h,m,0);
 status.letzter=+d;
 assert.equal(display(true),'Zuletzt synchronisiert um '+fmt(h)+':'+fmt(m)+' Uhr');
 assert.equal(display(false),'Last synced at '+us.format(d).replace(/\s/g,' '));
}
for(const v of [0,null,undefined,-1,NaN,Infinity,'10:15']){
 status.letzter=v;
 assert.equal(display(true),'');assert.equal(display(false),'');
}
status.letzter=Date.now();status.profil={};assert.equal(display(true),'');assert.equal(display(false),'');
status.neu=true;status.wartenBis=Date.now()+60000;const deadline=status.wartenBis;
model.holen('kontoKontextEnde')();
assert.equal(display(true),'');assert.equal(display(false),'');
assert.equal(status.letzter,0);assert.equal(status.neu,true);assert.equal(status.wartenBis,deadline);
console.log('DE/US je 1440 Minuten, 7 fehlende oder ungültige Werte, offener Entwurf, Kontextende und Warteschutz OK');
let count=0;
for(const child of [true,false]){
 const app=titleApp({},{seite:true});
 if(!child)app.holen('loginDone')(app.holen('APP_ACCOUNTS').users.find(u=>u.role==='parent'));
 const ui=app.holen('dailyUI');
 for(const year of [2026,2028]){
  let j=0;
  for(let d=new Date(year,0,1,12);d.getFullYear()===year;d.setDate(d.getDate()+1)){
   const date=year+'-'+fmt(d.getMonth()+1)+'-'+fmt(d.getDate());
   assert.equal(ui.explainQuestion(child,date),questions[j===365?0:j].question,date);
   j++;count++;
  }
  assert.equal(j,year===2028?366:365);
 }
}
console.log(count,'Rollen-Tageswerte inkl. Schaltjahr, Auswahl gegen Originalreihenfolge OK');
const days=process.env.TZ==='Europe/Berlin'?[[2,29],[9,25]]:[[2,8],[10,1]];
for(const [month,day] of days){
 const at=+new Date(2026,month,day),end=+new Date(2026,month,day+1),uhr=stellbareUhr(at);
 const app=titleApp({},{uhr,seite:true});
 const timer=uhr.timer.filter(t=>t.at===end);
 assert.equal(timer.length,1);assert.equal((end-at)/36e5,month===2?23:25);
 app.sichtbarkeit(false);assert.equal(uhr.timer.filter(t=>t.at===end).length,0);
 app.sichtbarkeit(true);assert.equal(uhr.timer.filter(t=>t.at===end).length,1);
 console.log('Mitternacht nach',(end-at)/36e5,'h, genau ein sichtbarer Tageswechsel-Timer OK');
}
JS
done
