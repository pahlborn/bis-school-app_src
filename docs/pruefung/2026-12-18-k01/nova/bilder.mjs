// Reine Nebeneinanderstellung der Originalausschnitte. Beschriftung jeweils außerhalb.
import {readFileSync as read, mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {chromium} from 'playwright';
const [base,experiment,out]=process.argv.slice(2).map(p=>resolve(p));
const get=(dir,key)=>read(join(dir,key+'.png'));
const browser=await chromium.launch();
const style='body{margin:0;background:#f2f4f8;color:#142942;font:15px Arial,sans-serif}main{padding:22px;width:max-content}h1{margin:0 0 6px;font-size:21px}h2{font-size:15px;margin:17px 0 9px}p{margin:0;color:#46596c}section{display:flex;gap:22px;justify-content:space-between}img{display:block;box-shadow:0 0 0 1px #cad2df}footer{margin-top:15px;color:#46596c;font-size:14px}';
const col=(title,file)=>'<div><h2>'+title+'</h2><img src="data:image/png;base64,'+file.toString('base64')+'"></div>';
async function render(path,title,caption,contents,footer){
 const page=await browser.newPage({viewport:{width:2600,height:4800}});
 try{
  await page.setContent('<!doctype html><meta charset="utf-8"><style>'+style+'</style><main><h1>'+title+'</h1><p>'+caption+'</p>'+contents+'<footer>'+footer+'</footer></main>');
  await page.locator('main').screenshot({path});
 }finally{await page.close()}
}
mkdirSync(join(out,'css-probe'),{recursive:true});
try{
 for(const [key,title,caption,guide] of [
  ['D1-390-de-light-100','Eine offene Wiederholung','DE · 390 px · hell · Schrift 100 %',true],
  ['C1-390-de-dark-100','Uhrzeit ablesen','DE · 390 px · dunkel · Schrift 100 %',true],
  ['X1-390-en-dark-100','Ohne passenden Beleg bleibt die Hilfe allgemein','US · 390 px · dunkel · Schrift 100 %',true],
  ['D3-1280-en-dark-100','Drei offen, zwei Beispiele','US · 1280 px · dunkel · Schrift 100 %',false]
 ]){
  const sections=[['Vorher · 282e0082','vor'],['Gemeinsam · 594d8b75','nach']];
  if(guide)sections.push(['Styleguide R07.25','R07.25']);
  const content='<section>'+sections.map(([title,dir])=>col(title,get(join(base,dir),key))).join('')+'</section>';
  await render(join(out,key+'.png'),title,caption+' · Synthetische Daten',content,'U01 · K01 · Beide Rubriken offen · Bildausschnitte in Originalgröße');
 }
 // Für 04.1 die zweite Beispielkarte in den drei aufgenommenen PNGs als unvergrößerten Ausschnitt zeigen.
 const control=(name,label,dir)=>{
   const [start,height]=({worker:[3575,835],nach:[2018,835],'R07.25':[2615,775]})[dir];
   const file=get(join(base,dir),name);
   return '<div><h2>'+label+'</h2><div style="overflow:hidden;height:'+height+'px"><img style="margin-top:-'+start+'px" src="data:image/png;base64,'+file.toString('base64')+'"></div></div>';
 };
 const key='D3-320-de-dark-150';
 await render(join(out,'04.1-Bestand.png'),'04.1 · Stellenwerttafel','DE · 320 px · dunkel · Schrift 150 %','<section>'+control(key,'#479 · 4421d18c','worker')+control(key,'Gemeinsam · 594d8b75','nach')+control(key,'Styleguide R07.25','R07.25')+'</section>','U01 · K01 · Unveränderte Stände · Synthetische Daten');
 const probe=(prefix,label)=>'<section>'+col(label+' · 594d8b75',get(experiment,prefix+'-original'))+col(label+' · CSS-Probe',get(experiment,prefix+'-probe4'))+'</section>';
 await render(join(out,'css-probe','04.1-Probe.png'),'04.1 · Nur im lokalen Browser','320 px · Schrift 150 % · Synthetische Daten',probe('de-dark-320-150','DE')+probe('en-light-320-150','US'),'Links Original · Rechts 4 px je Seite, Zahlköpfe ohne Umbruch');
}finally{await browser.close()}
