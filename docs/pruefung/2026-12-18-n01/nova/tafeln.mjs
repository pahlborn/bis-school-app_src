// Unskalierte Browserausschnitte. Beschriftung ausschließlich außerhalb der Screenshots.
import {readFileSync as read,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {chromium} from 'playwright';
const [base,out]=process.argv.slice(2).map(p=>resolve(p));
mkdirSync(out,{recursive:true});
const browser=await chromium.launch();
const style='body{margin:0;background:#f3f5f9;color:#142942;font:15px Arial,sans-serif}main{padding:21px;width:max-content}h1{margin:0 0 6px;font-size:21px}h2{font-size:15px;margin:17px 0 9px}p{margin:0;color:#46596c}section{display:flex;gap:21px}img{display:block;box-shadow:0 0 0 1px #cad2df}footer{margin-top:15px;color:#46596c;font-size:14px}.pair{flex:1}';
const col=(title,name,key)=>'<div><h2>'+title+'</h2><img src="data:image/png;base64,'+read(join(base,name,key+'.png')).toString('base64')+'"></div>';
const row=(key,label,guide=false)=>'<section>'+col(label+' · vorher',guide?'R07.25':'vor',key)+col(label+' · '+(guide?'CSS-Probe':'nachher'),guide?'R07.25-Neu':'ende',key)+'</section>';
const two=(test,label,guide=false)=>'<div class="pair">'+row(test+'-320-de-dark-150',label+' · DE 320',guide)+row(test+'-340-en-light-150',label+' · US 340',guide)+'</div>';
async function render(file,title,body,foot){
 const p=await browser.newPage({viewport:{width:1800,height:1800}});
 try{
  await p.setContent('<!doctype html><meta charset="utf-8"><style>'+style+'</style><main><h1>'+title+'</h1><p>N01 · Schrift 150 % · Synthetische Daten · Originalgröße</p>'+body+'<footer>'+foot+'</footer></main>');
  await p.locator('main').screenshot({path:join(out,file+'.png')});
 }finally{await p.close()}
}
const versions='App · K01 (3b911a6b) und N01 (202c2f69)';
try{
 await render('T01','Die 6 in der Hunderterspalte','<section>'+two('T01','App')+two('T01','R07.25',true)+'</section>',versions+' · Vorlage R07.25 mit separat geprüftem CSS-Vorschlag');
 await render('T02','Antworten und richtige Erstversuche','<section><div>'+row('T02-320-de-dark-150','DE 320 · 14 Antworten')+row('T02-340-en-light-150','US 340 · 14 Antworten')+'</div><div>'+row('missing-320-de-light-150','DE 320 · Unbekannt')+row('missing-320-en-dark-150','US 320 · Unbekannt')+'</div></section>'+row('limit-320-de-light-150','DE 320 · 200 Antworten'),versions+' · Rechts ist die Anzahl der beantworteten Aufgaben weiterhin ihrer Zeile zugeordnet.');
 await render('T03','Elternhilfe · Geometrie der Uhr',two('T03','Uhr'),versions);
}finally{await browser.close()}
