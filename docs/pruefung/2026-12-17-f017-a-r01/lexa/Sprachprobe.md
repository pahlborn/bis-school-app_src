# LEXA · Sprachprobe zu #467

Die folgenden Konsolenaufrufe geben die verwendeten Prüfschritte wieder. Die Laufumgebung startete Node über einen lokalen Prozesswächter zur Bereinigung der Kindprozesse. Node 22.24.0, Playwright 1.56.1 und Chromium mit den im Projekt benötigten Paketen verwenden. Alle Konten und Lernstände sind synthetisch.

Aus einem Arbeitsverzeichnis neben der jeweiligen Arbeitskopie starten und `export APP=app` setzen. Für den Vergleich `APP` auf den Namen der anderen gleichrangigen Arbeitskopie setzen. Für L11 bis L16 aus der mitgelieferten F-017-Prüfung die Datei `f017-fixture.mjs` im gleichrangigen Verzeichnis `atlas` bereitstellen oder den Importpfad im jeweiligen Konsolenaufruf entsprechend setzen. Die LEXA-Probe nutzte die Fixture mit SHA-256 `4cf8ed38d2c673e5cd1f1e883236a1c780e493282498b1b262ad1d382326ceb0`.

Die fünf Blöcke sind getrennte Aufrufe. L11 bis L15 verwenden die neue Struktur und werden nur am Kandidaten und an der lokalen Integration ausgeführt. Die letzte Protokollzeile je Sprache unter L11 bis L15 trägt die anfängliche Arbeitseinschätzung „outside F01“. Der Koordinator ordnete die Singularangabe anschließend dem Auftrag zu. L16 prüft sie ausdrücklich.

### L1 bis L8

```sh
node --input-type=module <<'JS'
import {test} from 'node:test';
import assert from 'node:assert/strict';
const {evidenceFixture}=await import('../'+process.env.APP+'/tests/eltern-styleguide-teil1-hilfen.mjs');
const {expand}=await import('../'+process.env.APP+'/tests/paket-s-teil3-schritt1-hilfen.mjs');
const {elternMenueAktion}=await import('../'+process.env.APP+'/tests/app-hilfen.mjs');
for(const lang of ['en','de'])test(lang+' • synthetic parent at 390 CSS px',async t=>{
 const de=lang==='de',f=await evidenceFixture(t,390),p=f.page;
 await elternMenueAktion(p,'[data-plang="'+lang+'"]');
 const txt=async sel=>(await p.locator(sel).innerText()).replace(/\s+/gu,' ').trim();
 const failures=[];
 function check(caseID,ok,sample){if(!ok)failures.push(caseID); console.log(JSON.stringify({lang,caseID,status:ok?"PASS":"FAIL",sample}))}
 const math=p.locator('#pWhere [data-psubj=maths]'),german=await txt('#pWhere [data-psubj=deutsch]'),maths=await txt('#pWhere [data-psubj=maths]'),legend=await txt('#pWhere');
 check('L1',german.includes(de?'von 1 Quest zum Üben freigegeben':'of 1 quest available for practice')&&maths.includes(de?'von 10 Quests zum Üben freigegeben':'of 10 quests available for practice'),[german,maths]);
 check('L2',(de?['Jede Markierung steht für eine freigegebene Quest.','Grau · Noch keine Einstufung','Umrandet · Einstufung der Schule','Farbig ausgefüllt · Übungsstand in Big Quest']:['Each marker represents one quest available for practice.','Gray · Not yet rated','Outlined · School rating','Solid color · Big Quest practice level']).every(x=>legend.includes(x)),legend);
 const label=await math.ariaSnapshot();
 check('L3',label.includes('Time & Numbers')&&label.includes('Consolidating (C)')&&label.includes(de?'Schule':'School'),label);
 await math.click();const row=await p.locator('[data-parent-quest=numbers] summary').first().ariaSnapshot();
 check('L4',row.includes('Time & Numbers')&&row.includes('Consolidating (C)')&&row.includes(de?'Schule':'School'),row);
 await p.locator('#pBack').click();await p.locator('#pHelp').click();await expand(p,'#pQuickAnswers');await expand(p,'[data-faq="colors"]');
 const faq=await txt('[data-faq="colors"]');
 check('L5',!/(noch nicht geübt|not yet practiced|not practiced yet)/i.test(faq)&&(/(grau|gray)/i.test(faq))&&(/(Einstufung|rating)/i.test(faq))&&(/(sechs gewertete|six scored entries)/i.test(faq))&&(/(ausgefüllt|solid|filled)/i.test(faq)),faq);
 const link=p.locator('#pLearnMore [data-parent-manual=practice-focus]');await link.focus();await p.keyboard.press('Enter');
 const manual=await txt('[data-manual-chapter=practice-focus]');
 check('L6',/(grau|gray)/i.test(manual)&&/(Umrand|outline)/i.test(manual)&&/(ausgefüllt|solid|filled)/i.test(manual)&&/(Markierung|marker)/i.test(manual)&&/(ohne eigene Antwort|didn’t answer)/i.test(manual)&&/21/.test(manual),manual);
 check('L7',/(Zeile|row)/i.test(manual)&&/(schließen|close)/i.test(manual)&&/(darunter|below)/i.test(manual),manual);
 await p.goBack();await link.waitFor();check('L8',f.errors.length===0&&await link.evaluate(e=>document.activeElement===e),'focus on returning');
 assert.deepEqual(failures,[]);
});
JS
```

### L9

```sh
node --input-type=module <<'JS'
import {test} from 'node:test';
import assert from 'node:assert/strict';
const {evidenceFixture}=await import('../'+process.env.APP+'/tests/eltern-styleguide-teil1-hilfen.mjs');
const {expand}=await import('../'+process.env.APP+'/tests/paket-s-teil3-schritt1-hilfen.mjs');
const {elternMenueAktion}=await import('../'+process.env.APP+'/tests/app-hilfen.mjs');
for(const lang of ['en','de'])test(lang+' • synthetic parent at 390 CSS px',async t=>{
 const de=lang==='de',f=await evidenceFixture(t,390),p=f.page;
 await elternMenueAktion(p,'[data-plang="'+lang+'"]');
 const txt=async sel=>(await p.locator(sel).innerText()).replace(/\s+/gu,' ').trim();
 const failures=[];
 function check(caseID,ok,sample){if(!ok)failures.push(caseID); console.log(JSON.stringify({lang,caseID,status:ok?"PASS":"FAIL",sample}))}
 await p.locator('#pHelp').click();await expand(p,'#pQuickAnswers');await expand(p,'[data-faq="colors"]');
 const more=p.locator('[data-faq="colors"] [data-phelp-concept]');
 await more.click();await p.waitForURL(/#eltern\/konzept\/status/);
 const notes = await p.locator('[data-parent-concept] li').evaluateAll(xs => xs.filter(e=>/6 eigene[nr]? Antwort|6 own answers|6 gewertete|6 scored/i.test(e.innerText)).map(e=>[e.checkVisibility(),e.innerText.slice(0,400)]));
 check('L9',notes.length>0&&notes.every(x=>!/(6 eigene[nr]? Antwort|6 own answers)/i.test(x[1])),notes);
 assert.deepEqual(failures,[])
});
JS
```

### L10

```sh
node --input-type=module <<'JS'
import {test} from 'node:test';
import assert from 'node:assert/strict';
const {evidenceFixture}=await import('../'+process.env.APP+'/tests/eltern-styleguide-teil1-hilfen.mjs');
const {expand}=await import('../'+process.env.APP+'/tests/paket-s-teil3-schritt1-hilfen.mjs');
const {elternMenueAktion}=await import('../'+process.env.APP+'/tests/app-hilfen.mjs');
for(const lang of ['en','de'])test(lang+' • synthetic parent at 390 CSS px',async t=>{
 const de=lang==='de',f=await evidenceFixture(t,390),p=f.page;
 await elternMenueAktion(p,'[data-plang="'+lang+'"]');
 const txt=async sel=>(await p.locator(sel).innerText()).replace(/\s+/gu,' ').trim();
 const failures=[];
 function check(caseID,ok,sample){if(!ok)failures.push(caseID); console.log(JSON.stringify({lang,caseID,status:ok?"PASS":"FAIL",sample}))}
 for (const where of ['overview','subject']) {
  if(where==='subject')await p.locator('[data-psubj=maths]').click();
  console.log(lang,where,await p.locator('#aboutBody [data-help=school],#aboutBody [data-help=overview]').evaluateAll(xs => xs.map(x=>[x.dataset.help,x.checkVisibility(),x.closest('h2,h1')?.innerText])));
 }
 await p.locator('#pBack').click();await p.locator('#pHelp').click();await expand(p,'#pQuickAnswers');await expand(p,'[data-faq="colors"]');
 const more=p.locator('[data-faq="colors"] [data-phelp-concept]');
 await more.click();await p.waitForURL(/#eltern\/konzept\/status/);
 await p.locator('[data-parent-concept] > details > summary').evaluateAll(xs => xs.filter(e=>!e.parentElement.open).forEach(e=>e.click()));
 const notes = await p.locator('[data-parent-concept] li').evaluateAll(xs => xs.filter(e=>/6 eigene[nr]? Antwort|6 own answers|6 gewertete|6 scored/i.test(e.innerText)).map(e=>[e.checkVisibility(),e.innerText.slice(0,400)]));
 check('L10',notes.length===3&&notes.every(x=>!/(6 eigene[nr]? Antwort|6 own answers)/i.test(x[1])),notes);
 assert.deepEqual(failures,[])
});
JS
```

### L11 bis L15

```sh
node --input-type=module <<'JS'
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {openFixture} from '../atlas/f017-fixture.mjs';
test('DE/US • F01 synthetic fixture, 390 CSS px',async t=>{
 const f=await openFixture({root:'../'+process.env.APP,id:'Z01'}),p=f.page;t.after(f.close);
 const failures=[];
 for (const lang of ['en','de']){
   const de=lang==='de',show=async()=>f.show({lang,theme:de?'dark':'light',viewport:{width:390,height:900}});
   const check=(caseID,ok,sample)=>{if(!ok)failures.push(lang+caseID);console.log(JSON.stringify({lang,caseID,status:ok?"PASS":"FAIL",sample}))};
   const count=(n,total)=>de?n+' von '+total+' Quest'+(total===1?'':'s')+' zum Üben freigegeben':n+' of '+total+' quest'+(total===1?'':'s')+' available for practice';
   const txt=async sel=>(await p.locator(sel).innerText()).replace(/\s+/gu,' ').trim();
   const title=async key=>{await p.locator('#pWhere [data-psubj='+key+']').click();return await txt('h1.psubjtitle')};
   const back=async()=>{await p.locator('#pBack').click();await p.locator('#pWhere').waitFor()};
   await f.seed(f.data);await show();
   const numbers=[[5,10],[3,3],[4,4],[1,1],[0,2]],labels=await p.locator('#pWhere .psubject .pname .bq-muted').allTextContents();
   check('L11',JSON.stringify(labels)===JSON.stringify(numbers.map(pair=>count(...pair))),labels);
   const attrs=sel=>p.locator(sel+' .pmark').evaluateAll(ms=>ms.map(e=>e.getAttribute('aria-label')));
   const top=await attrs('[data-psubj=maths]'),src=await attrs('[data-psubj=english]');
   const mathsTitle=await title('maths'),row=await attrs('.pquests summary'),topics=await txt('.pquests > h2');
   const markers=['Meeting expectations (M)','Extending (E)','Requires support (RS)','Consolidating (C)',de?'Noch keine Einstufung':'Not yet rated'];
   check('L12',mathsTitle.includes(count(5,10))&&topics===(de?'Themen':'Topics')&&top.length===5&&markers.every((m,i)=>top[i].endsWith((i===4?'':'Big Quest · ')+m))&&src[0].includes(de?'Schule':'School')&&JSON.stringify(top)===JSON.stringify(row),{mathsTitle,topics,top,src,row});
   await back();
   const other=[];for(const key of ['learner','events']){other.push(await title(key));await back()}
   check('L13', JSON.stringify(other)===JSON.stringify(['Me as a Learner','Events']),other);
   const zero=await title('reading');check('L14',zero.includes(count(0,2))&&!await p.locator('.pquests summary').count(),zero);await back();
   await f.seed({locked:f.data.locked.concat(['anleitung']),unlocked:f.data.unlocked.filter(k=>k!=='anleitung')});
   const label=await txt('#pWhere [data-psubj=deutsch]'),one=await title('deutsch');
   check('L15',label.includes(count(0,1))&&one.includes(count(0,1)),{label,one});
   console.log('outside F01',lang,await txt('.ppreview > summary'));await back();
 }
 assert.deepEqual(f.errors,[]);assert.deepEqual(failures,[])
});
JS
```

### L16

```sh
node --input-type=module <<'JS'
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {openFixture} from '../atlas/f017-fixture.mjs';
test('DE/US • F01 synthetic fixture, 390 CSS px',async t=>{
 const f=await openFixture({root:'../'+process.env.APP,id:'Z01'}),p=f.page;t.after(f.close);
 const failures=[];
 for (const lang of ['en','de']){
   const de=lang==='de',show=async()=>f.show({lang,theme:de?'dark':'light',viewport:{width:390,height:900}});
   const check=(caseID,ok,sample)=>{if(!ok)failures.push(lang+caseID);console.log(JSON.stringify({lang,caseID,status:ok?"PASS":"FAIL",sample}))};
   const count=(n,total)=>de?n+' von '+total+' Quest'+(total===1?'':'s')+' zum Üben freigegeben':n+' of '+total+' quest'+(total===1?'':'s')+' available for practice';
   const txt=async sel=>(await p.locator(sel).innerText()).replace(/\s+/gu,' ').trim();
   const title=async key=>{await p.locator('#pWhere [data-psubj='+key+']').click();return await txt('h1.psubjtitle')};
   const back=async()=>{await p.locator('#pBack').click();await p.locator('#pWhere').waitFor()};
   await f.seed(f.data);await show();
   await f.seed({locked:f.data.locked.concat(['anleitung']),unlocked:f.data.unlocked.filter(k=>k!=='anleitung')});
   const label=await txt('#pWhere [data-psubj=deutsch]'),one=await title('deutsch');
   const more=await txt('.ppreview > summary');check('L16',more.includes(de?'1 Quest noch nicht freigegeben':'1 quest not available yet'),more);
   await back();
 }
 assert.deepEqual(f.errors,[]);assert.deepEqual(failures,[])
});
JS
```
