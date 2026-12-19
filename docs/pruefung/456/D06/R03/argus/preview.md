[BQ:456-D06-R03:RA:RA_REVIEW:V2] · 19.12.2026 UTC · PI07 E01 · QP04 R01 · Argus · 4b373df vs 03049abe. Unabhängige technische Gegenprobe am regulär erlaubten Elternkonto. Eigene Browserprüfung nach der Basisrückgabe. Keine App- oder Teständerung.

**FAIL · MAJOR bestätigt** · first.log · 390 × 844 Chromium 156.0.8078.79, Touch-Emulation, Node 24.22.3 lokaler Live-Bau. Alle Konten rein synthetisch, Anmeldung und Ersteinrichtung über UI, für die Gegenprobe ein synthetischer erfolgloser Zahlenversuch am Vortag, je Aktion frischer Kontext. 19.12.2026 10 Uhr UTC im Browser. Kind → Eltern → Maths → numbers → Vorschau bzw. Blatt. Soll für diese Eltern ohne Entzug und entsperrtes Thema je Aktion dasselbe Zielkind, Vorschau ohne Blatt, erstelltes Blatt genau einmal.

| Stand | Ausgangslage | Vorschau | Blatt |
|---|---|---|---|
| R02 a555cea4 | leer | BQ-2004 vor Fach | BQ-2004 vor Fach |
| R02 a555cea4 | 1 Versuch | geöffnet, kein Blatt | geöffnet, 1 Blatt |
| 4b373df / 70553516 | leer | Fach offen, dann BQ-2006 | Fach offen, dann BQ-2007 |
| 4b373df / 70553516 | 1 Versuch | geöffnet, kein Blatt | geöffnet, 1 Blatt |

8/8 richtiges Zielkind, keine Seitenfehler, je Stand 2/4 am Ende erfolgreich. R03 zeigt die Aktionen vor der ersten Übung, parentTaskAccess (index.html 3246) schließt sie weiter aus. Das ist eine direkte Folge der jetzt zugänglichen Fachansicht (6467, 8057). Codex über Atlas1-BQ. Prüfe nur die ausgewählte lokale Ersteinrichtung unter bestehender Identitäts- und Rollenbindung. D06-Alternativen, Entzug, Testkonto und Sync getrennt halten. Keine Prüfung auf echten Geräten, Safari, VoiceOver oder realem Netz. Kein Merge- oder Abnahmesignal.

Unverändert in den Prozess eingelesener Befehl für first.log

```sh
APPS=d06r03/work,d06r02/app CHROMIUM_PATH=/usr/bin/chromium node --input-type=module <<'JS'
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
for (const dir of process.env.APPS.split(',')){
 const path='/workspace/work/'+dir;
 const digest=()=>createHash('sha256').update(readFileSync(path+'/index.html')).digest('hex');
 const h=digest();
 const {browserStarten}=await import(path+'/tests/app-hilfen.mjs');
 const {konto,kontenServer,oeffnen,anmelden,passwortSetzen}=await import(path+'/tests/konten-hilfen.mjs');
 const browser=await browserStarten();
 const server=await kontenServer({users:[await konto('qa-child','student','CHLD-2345'),await konto('qa-parent','parent','PARN-2345',{kinder:['qa-child']})]},{bauart:'live'});
 const id=server.konten.users.find(x=>x.user==='qa-child').id;
 console.log(dir,h,browser.version(),process.version,new Date());
 try {
 for(const practice of [false,true])for(const action of ['preview','sheet']){
  const {ctx,page:p,fehler}=await oeffnen(browser,server,{viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try {
   p.setDefaultTimeout(7500);
   await p.clock.setFixedTime(new Date('2026-12-19T10:00:00Z'));
   await anmelden(p,'student','qa-child','CHLD-2345'); await passwortSetzen(p,'Synthetic-Lamp-7612');await p.locator('#home:not([hidden])').waitFor();
   if(practice)await p.evaluate(id=>localStorage.setItem('bq2_'+id+'__attempts',JSON.stringify([{day:'2026-12-18',skill:'numbers',level:2,attempt:1,ok:false,qid:'synthetic-countercheck'}])),id);
   await p.locator('#adultBtn').tap();await anmelden(p,'adult','qa-parent','PARN-2345');await passwortSetzen(p,'Synthetic-Moon-7643');await p.locator('#pMenu').waitFor();
   await p.locator('[data-psubj=maths]').first().tap();
   await p.locator('#pBack,#pRouteNoContent').first().waitFor();
   const subject=await p.locator('#pBack').isVisible();
   if(subject){
     await p.locator('#parent-quest-numbers > summary').tap();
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
