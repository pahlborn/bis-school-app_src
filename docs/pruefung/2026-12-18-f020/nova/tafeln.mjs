// Lokale Vergleichstafeln. Browser zeigt unveränderte PNGs im Originalmaß nebeneinander.
import {readFileSync as read} from 'node:fs';
import {resolve,join} from 'node:path';
import {chromium} from 'playwright';
const root=resolve(process.argv[2]||'.');
const browser=await chromium.launch();
try{
 for(const [key,subject,caption] of [
 ['D1-390-de-light-100','Eine offene Wiederholung','DE · 390 px · hell · Schrift 100 %'],
 ['D3-1280-en-dark-100','Drei offene Wiederholungen','US · 1280 px · dunkel · Schrift 100 %'],
 ['D2-820-en-light-150','Zwei offene Wiederholungen','US · 820 px · hell · Schrift 150 %']
 ]){
  const paths=['vor','nach'].map(side=>read(join(root,side,key+'.png')));
  const w=paths[0].readUInt32BE(16);
  const page=await browser.newPage({viewport:{width:2*w+72,height:980}});
  const col=(s,i)=>'<div><h2>'+s+'</h2><img src="data:image/png;base64,'+paths[i].toString('base64')+'"></div>';
  await page.setContent('<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#f2f4f8;color:#142942;font:15px Arial,sans-serif}main{padding:24px;width:max-content}h1{margin:0 0 6px;font-size:23px}h2{font-size:15px;margin:17px 0 9px}p{margin:0;color:#46596c}section{display:flex;gap:24px}img{display:block;box-shadow:0 0 0 1px #cad2df}footer{margin-top:15px;color:#46596c;font-size:14px}</style><main><h1>'+subject+'</h1><p>'+caption+' · Synthetische Daten</p><section>'+col('Vorher · a124646f',0)+col('Nachher · 6df312db',1)+'</section><footer>F-020 · Z01 · Details und Hilfe geöffnet · Vor der Integration von #479</footer></main>');
  await page.locator('main').screenshot({path:join(root,'Vergleich-'+key+'.png')});
  await page.close();
 }
}finally{await browser.close()}
