[BQ:456-D06-R03:RA:RA_AGREED:V3] · PI 07 › BQ-PI07-E01 · D-06 R03 · 19.12.2026 UTC · /root/argus_d06r03 für Atlas1-BQ. Quellen, Rollen und Grenzen in basis.md. Keine Entwicklungsbeteiligung, Vorbefassung nur eigene Prüfung V1/V2.

**PASS_WITH_NOTES im Teilauftrag** · Vergleich 03049abe7029518dd2a8ded8fade35686468b18e → fe222c9047286450541a7308538de87206e24dff · 11 Dateien · Index-Blob a2e18fcef62a1023bf45d065742883370ac6fe4e · SHA256 b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d.

- D06-03/05, Legacy-Ersteinrichtung und Rechte · bestanden. Eltern 4/4 im lokalen Browser (corrected.log, wie preview.md nur mit APPS=d06r03/work). MAJOR 4b373df behoben. 0 oder 1 erfolgloser Versuch, freigegebene Vorschau öffnet ohne Anlage eines Blatts, Blatt öffnet und schreibt genau 1 in das richtige Profil. Lehrkraft mit synthetischer eintägiger Lernfreigabe 2/2 (teacher.log), korrekte Vorschau und keine Blattschaltfläche, keine Blätter. Keine Seitenfehler, keine zusätzlichen Versuche. Kein Urteil zu allen gespeicherten Schlüsseln. 390 × 844 Chromium 156.0.8078.79, UTC 19.12.2026 10 Uhr simuliert, Node 24.22.3.
- D06-03/05 · bestanden im Quellvergleich. index.html 3246 verlangt Berechtigung, Identität, Namespace und passendes Leserecht. Explizites null schließt die bloße Namenssonderregel der Evaluation aus. Zeilen 7095–7121, 7155–57, 8057, 8377 trennen Sichtbarkeit von Alternativen und Zugriff. Zweitprüfung bei Auswahl bleibt erhalten. Der übernommene Helfer src/module/anmeldung.mjs 50–51 validiert ausschließlich das reguläre Log mit leerer zweiter Liste. Kein neuer Speicherpfad. Die Form einer Einrichtung belegt keine Berechtigung.
- D06-04 und Rollen · 9/9 eigene Modulprüfungen erneut bestanden auf fe222c9 (final-rights-consent.tap). Dialogänderungen geprüft, Zustimmungsmechanismus unverändert. flow-final-draft.tap als fremder Entwicklungsbeleg, kein eigener UI-Lauf der Einwilligung. Abbruch lässt exakten laufenden Auftrag bestehen. Bestätigtes Verwerfen beendet ihn. Legacy-Ansicht und moderner Evaluationspilot sind getrennt (10819,11013).
- E4/E6 · bestanden im Quellvergleich. Beide fordern vor Übung konkretes empfangenes Namensereignis mit 0 Antworten am Elternstand. Initialer synthetischer Autor ist das Kind wie bei einer Namensänderung (4121), die reguläre Einladung hat den Elternteil als Autor (src/module/einladung.mjs 393). Bestehende Ergebnis-, Freigabe- und Widerrufsprüfungen bleiben. Kein unabhängiger eigener Geräteabgleich.
- NOTE · bestätigt. Der zusätzliche Prüfumfang vor der ersten Antwort an Vorschau und Blatt ist in diesen Arbeitsbelegen dokumentiert. Die U01-Aktionsprobe tests/module/ueh-browser.test.mjs 120 deckt nur n=3 ab. Atlas1-BQ kann den eigenständigen Nachweis für die Regression weitergeben.

Keine neue Grundsatzentscheidung oder Migration, keine App-Gesamtprüfung, Auslieferung, reale Geräte, Safari oder VoiceOver. RA_AGREED nur zur genannten Teilmenge auf fe222c9. Atlas1-BQ übergibt die vollständige Regression an Atlas-4-Test-BQ. Produktänderung erfordert Delta-Prüfung.

Ablauf teacher.log

```sh
APPS=d06r03/work CHROMIUM_PATH=/usr/bin/chromium node --input-type=module <<'JS'
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
for (const dir of process.env.APPS.split(',')){
 const path='/workspace/work/'+dir;
 const digest=()=>createHash('sha256').update(readFileSync(path+'/index.html')).digest('hex');
 const h=digest();
 const {browserStarten}=await import(path+'/tests/app-hilfen.mjs');
 const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await import(path+'/tests/konten-hilfen.mjs');
 const browser=await browserStarten();
 const server=await kontenServer({users:[await konto('qa-child','student','CHLD-2345'),await konto('qa-teacher','teacher','TEAC-2345'),await konto('qa-parent','parent','PARN-2345',{kinder:['qa-child']})]},{bauart:'live'});
 const id=server.konten.users.find(x=>x.user==='qa-child').id;
 console.log(dir,h,browser.version(),process.version,new Date());
 try {
 for(const practice of [false,true])for(const action of ['preview']){
  const {ctx,page:p,fehler}=await oeffnen(browser,server,{viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try {
   p.setDefaultTimeout(7500);
   await p.clock.setFixedTime(new Date('2026-12-19T10:00:00Z'));
   await anmelden(p,'student','qa-child','CHLD-2345'); await passwortSetzen(p,'Synthetic-Lamp-7612');await p.locator('#home:not([hidden])').waitFor();
   if(practice)await p.evaluate(id=>localStorage.setItem('bq2_'+id+'__attempts',JSON.stringify([{day:'2026-12-18',skill:'numbers',level:2,attempt:1,ok:false,qid:'synthetic-countercheck'}])),id);
   const [by,grantee]=['qa-parent','qa-teacher'].map(user=>server.konten.users.find(x=>x.user===user).id);
   await p.evaluate(({id,by,grantee})=>localStorage.setItem('bq2_'+id+'__grants',JSON.stringify([{id:'g-one',by,grantee,scope:['learning'],from:'2026-12-19',until:'2026-12-19'}])),{id,by,grantee});
   await p.locator('#adultBtn').tap();await anmelden(p,'adult','qa-teacher','TEAC-2345');await passwortSetzen(p,'Synthetic-Moon-7643');await p.locator('#pMenu').waitFor();
   await p.locator('[data-psubj=maths]').first().tap();
   await p.locator('#pBack,#pRouteNoContent').first().waitFor();
   const subject=await p.locator('#pBack').isVisible();
   if(subject){
     await p.locator('#parent-quest-numbers > summary').tap();
     console.log('teacher worksheet count',await p.locator('[data-psheetq]').count());
     await p.locator(action==='preview'?'[data-ppreview=numbers]':'[data-psheetq=numbers]').tap();
     await p.locator('#pRouteUnavailable,#pRouteNoContent,[data-parent-task-preview] #qPrompt,#sheetDlg[open]').first().waitFor();
   }
   console.log(JSON.stringify({practice,action,subject,errors:fehler.length,...await p.evaluate(id=>({correct:new URLSearchParams(location.hash.split('?')[1]).get('kind')===id,notice:document.querySelector('#pRouteNoContent,#pRouteUnavailable')?.innerText.match(/BQ-\d+/)?.[0],preview:!!document.querySelector('[data-parent-task-preview] #qPrompt'),sheet:!!document.querySelector('#sheetDlg[open]'),sheets:JSON.parse(localStorage.getItem('bq2_'+id+'__sheets')||'[]').length,attempts:JSON.parse(localStorage.getItem('bq2_'+id+'__attempts')||'[]').length}),id)}));
  } finally {await ctx.close()}
 }
 }finally {await browser.close();server.close();console.log('stable',h===digest())}
}
JS
```
