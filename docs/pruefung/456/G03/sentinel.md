# Sentinel · D-06 R03 · G03/A03

[BQ:456:D06-A03:QA:QA_REPORT:V1]

## 1 · Prüfstand und Auftrag

PI 07 Orientierung und Hilfe › BQ-PI07-E01 › D-06 Elternnavigation. Auftrag Atlas0-BQ an Atlas-4-Test-BQ, Prüfung durch die getrennte Instanz `/root/sentinel`. Keine Vorbefassung an Entwicklung, G01/G02 oder R02/R03. Die A02-Fixtures wurden als veröffentlichte Eingabe verwendet und auf G03 erneut ausgeführt. Tatsächliches Modell und Denktiefe sind in dieser Instanz nicht unabhängig nachweisbar.

- **Quellstand:** #499, Zweig `atlas1-bq/d06-meldungen-r03`, Übergabe-SHA `2b9339de696fd1146d98d5885503a94bad5e61d5`. Produktänderung `fe222c9047286450541a7308538de87206e24dff` laut Arbeitsregister. Bereitgestelltes `G03.html` mit SHA-256 `b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d` deckt sich mit dem dort gebundenen `index.html`. Rücksetzpunkt und historische Gegenbelege #496 bei `03049abe7029518dd2a8ded8fade35686468b18e`, dokumentiert in #498. [Auftrag #456](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7864842975) · [R03-Arbeitsregister](https://github.com/pahlborn/bis-school-app_src/blob/2b9339de696fd1146d98d5885503a94bad5e61d5/docs/pruefung/456/D06/R03/README.md)
- **Prüfgrundlage:** Sentinel-Basis 16.10.2026 mit Nachtrag 21.10.2026 und QA-Vertrag, Big-Quest-Profil Sentinel Revision 1, QP01 R01 vollständig. R06 `ea193865469d6e7c0e9a3d9f08ff92a510b2b075` hat Vorrang vor dem älteren R03-Verweis. Leitbild 4, 11 und 12, Gesamtstyleguide R07.30, die Entscheidungen aus D-U01 und der D-06-R03-Auftrag wurden für die Prüfschritte herangezogen. [Register R06](https://github.com/pahlborn/bis-school-app_src/blob/ea193865469d6e7c0e9a3d9f08ff92a510b2b075/docs/kompetenzen/REGISTER.md) · [QP01](https://github.com/pahlborn/bis-school-app_src/blob/ea193865469d6e7c0e9a3d9f08ff92a510b2b075/docs/kompetenzen/BQ-Testprofile-R01.md#bq-qp01-r01--sentinel--prozessketten-und-regression) · [Leitbild](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/konzept/leitbild.md#L22-L45) · [Gesamtstyleguide](https://github.com/pahlborn/bis-school-app_src/blob/bab4dd58e0b95371cc9b6c62252e0dc566e3abb7/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.30.html) · [D-U01](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7840405798)

## 2–4 · Urteil, Abdeckung und Abnahmematrix

**FAIL für die beauftragte funktionale Gegenprüfung.** BQ-BUG-004 bleibt bei beiden Aktualisierungswerten und in beiden Sprachen reproduzierbar.

50 getrennte Prüfpunkte in synthetischen Elternkontexten, davon 46 bestanden, 4 fehlgeschlagen und 0 innerhalb dieser Stichprobe blockiert. Die überlappenden Zeilen aus dem ersten Auswahl-Lauf und dem instrumentierten Nachlauf zählen nur einmal. Die unten aufgeführten Bereiche außerhalb dieser Stichprobe gehen nicht in die 50 ein. Im Vorlauf waren unvollständige Varianten des Legacy-Harness ungültig. 

| Kriterium | Prüf-ID | Ergebnis | Beobachtung und Gegenprobe |
| --- | --- | --- | --- |
| D06-04 · Rechte, Meldung, Hilfe, Entwurf | QP01-DRAFT-DE/US | 26/26 bestanden | Synthetischen Titel `QA-A-17` über das Evaluationsformular von alt0 eingeben. Entzug verdeckt Formular und Namen, bewahrt den Entwurf intern und zeigt BQ-2007. Neu prüfen stellt den Fokus auf die Meldung. Meldungshilfe öffnet und fokussiert den passenden sichtbaren Eintrag. Zurück führt zum Ausfallzustand. Beim abgebrochenen Kindwechsel bleiben Titel, Route und Fokus alt1 erhalten. Kopfzeilenhilfe nach Wiederfreigabe fragt nach. Abbruch erhält Titel, Route und Fokus `pHelp`, Bestätigung verwirft den Entwurf und öffnet die Hilfe. Bestätigter Kindwechsel öffnet alt1 genau einmal, fokussiert H2 und verwirft den alten Entwurf. Auf Evaluationsrouten mit und ohne Kindparameter blendet Rechteentzug das Formular aus. Wiederfreigabe samt erneuter Prüfung bringt den Titel ins Eingabefeld von alt0 zurück. |
| D06-03/05 · Alternativen 0/1/2 | QP01-COUNT-DE/US | 6/6 bestanden | Die Zahl der Schaltflächen entspricht den verfügbaren Alternativen. Nur bei zwei Alternativen gibt es einen Klappbereich. |
| D06-05 · Begonnene Auswahl | QP01-SELECT-DE/US | 8/12 bestanden, 4 fehlgeschlagen | Ohne Aktualisierung genau eine Navigation. Bei Entzug mit und ohne Aktualisierung 0 Navigationen. Bei Aktualisierung ohne Auswahl ebenfalls 0. Bei gleicher Berechtigung und Aktualisierung zwischen Drücken und Loslassen sowohl mit `false` als auch `true` jeweils 0 statt der erwarteten 1. |
| R03 · Fach und Hilfe vor/nach Lernbeleg, G02-16 Teilprüfung | QP01-LEGACY-DE/US | 6/6 bestanden | Im eingerichteten, berechtigten lokalen Altprofil führt die sichtbare Fachschaltfläche DE/US bei 0 und bei 1 hinterlegten Lernversuchen nach `#eltern/fach/maths?kind=selected`. Das Thema Numbers und seine eingebettete Hilfe lassen sich öffnen, der Hilfeinhalt ist sichtbar. Über den Rücklink ist bei unveränderter Kind-ID wieder die Übersicht erreichbar. Ohne Ersteinrichtung und ohne Lernbeleg bleibt die Route trotz vorhandener Berechtigung und Lernstand im Nachbarprofil bei BQ-2004. Dieser Teilfall umfasst keinen Rückweg aus den Einstellungen. |

## 5 · Durchführung und Rohbelege

19.12.2026, rund 09:47–09:52 UTC laut Ausführungsumgebung. Python 3.12.16, Playwright 1.62.0, Chromium 153.0.8010.0 über `/tmp/chromium`. DE hell 390×844, US dunkel 820×844 bei Entwurf und Lernstand. Auswahl 960×1400, DE hell und US dunkel, vom Browser erzeugte Eingabeereignisse per Playwright. Im ursprünglichen Entwurfs-Harness fokussiert der Locator das DE-Ziel vor Enter. Dies belegt die anschließende Tastaturaktivierung und beobachteten Ziel-Fokus. US per simuliertem Touch. Die Auswahlbewegung erfolgt per Maus.

Befehle aus dem bereitgestellten Arbeitsverzeichnis. Die Eingabedatei wird gelesen, die Interzeption des Seitenaufrufs liefert eine modifizierte Kopie im Speicher aus. Die Auswahlproben lassen Mausklicks einschließlich trusted-Ereignissen im Browser erzeugen. Das Skript ruft gezielt die App-Funktion zur Neuzeichnung genau zwischen Drücken und Loslassen auf.

| Befehl | Rohbeleg | Austritt und fachliches Ergebnis |
| --- | --- | --- |
| `BQ_CHROMIUM=/tmp/chromium python sentinel/draft.py G03.html` | `sentinel/draft.first.log` | 0, 26/26 |
| `BQ_CHROMIUM=/tmp/chromium python sentinel/selection.py G03.html` | `sentinel/selection.first.log` | 0, Auswertung am Logende 12/14, darunter sechs Fälle für 0/1/2 Alternativen |
| `BQ_CHROMIUM=/tmp/chromium python sentinel/selection-events.py G03.html` | `sentinel/selection-events.log` | 1 aufgrund 8/12, 4 fehlgeschlagen, Erstbefund bestätigt |
| `BQ_CHROMIUM=/tmp/chromium python sentinel/learning.py G03.html` | `sentinel/learning.eleventh.log` | 0, 6/6, je DE/US zwei Positivfälle und ein Negativfall |

Der Systemstarter `/usr/bin/chromium` hatte keine verfügbare Binärdatei. Das freigegebene `/tmp/chromium` startete. Der Legacy-Harness wurde nach doppelter Startmarke und fehlenden Modulabhängigkeiten angepasst. Seine ersten zehn Logs sind erhalten. Sie enthalten einen ersten bestandenen DE-Vorher-Fall im zehnten Lauf. Die sechs Fälle des vollständigen elften Laufs sind die gewertete Stichprobe.

## 6 · BQ-BUG-004 · D06-05 · mittel

1. DE oder US, Elternkontext, `#eltern?kind=dead`, zwei zugelassene Alternativen. BQ-2007 erscheint. Andere Lernstände öffnen.
2. Auf alt1 drücken. Der Browser liefert `pointerdown` mit `isTrusted=true`, Fokus alt1 und Verlaufslänge 2.
3. Ohne Daten- oder Rechtewechsel `kontoNeuZeichnen(false)` bzw. `kontoNeuZeichnen(true)` auslösen. Die Liste klappt zu. Vor dem Loslassen ist der Zielknoten abgetrennt, Fokus BODY. Die App ermittelt weiterhin `["alt0","alt1"]` als berechtigt.
4. Loslassen. `pointerup` trifft ein DIV, kein Klick erreicht alt1. Der Verlauf bleibt bei zwei Einträgen und die Route bleibt auf `dead`. Erwartet war ein Wechsel auf alt1 mit genau einem zusätzlichen Verlaufseintrag.

Ohne Neuzeichnung erreichen Drücken, Loslassen und Klick denselben Knopf. Der Verlauf wächst von 2 auf 3, die Route bindet alt1. Nach Entzug ohne Neuzeichnung erreicht der trusted Klick nochmals denselben Knoten, der Handler prüft die Berechtigung und verwirft die Aktion. Der Fokus springt auf die Ausfallmeldung. Mit Neuzeichnung nach Entzug findet ebenfalls kein Wechsel statt. Ohne begonnene Auswahl findet beim Neuzeichnen kein Wechsel statt. Die vier Fehlschläge betreffen eine verlorene Eingabe bei unverändert erlaubtem Ziel. Das Fehlerregister enthält denselben Befund für #496. [BQ-BUG-004](https://github.com/pahlborn/bis-school-app_src/issues/495#issuecomment-7851650351) · [G03-Quellpfad ab Zeile 9593](https://github.com/pahlborn/bis-school-app_src/blob/2b9339de696fd1146d98d5885503a94bad5e61d5/index.html#L9593)

## 7–9 · Regression, Integrität und Grenzen

Synthetische Elternkonten und Kinddatensätze. Die bereitgestellte HTML-Quelldatei enthält einen Modulplatzhalter. Der Harness ergänzt gezielte Doubles für Module, Kontodaten und Anwendungsstart. Die Draft- und Auswahl-Fixtures vereinfachen zusätzlich die reguläre Elternübersicht und die Auswahl des Evaluationsziels. Die Legacy-Probe verwendet die tatsächliche Übersichts-, Fach-, Routen- und Hilfe-Implementierung mit benannten Doubles für Nachbarfunktionen. Der synthetische Lernversuch ist ein vorgegebener Speichereintrag, der Abschluss einer echten Kinderaufgabe wurde in dieser Stichprobe nicht ausgeführt. Fokus der einzelnen Schritte ist protokolliert. Tab-Reihenfolge, vollständige visuelle Fokusabdeckung und Leseposition sind nicht bewertet. Beim reproduzierten Auswahlfehler sind laufende Touch- und Tastaturinteraktionen ungetestet.

R03-Arbeitsregister und G02-Matrix sind Referenzen. Build, CI, Bildmatrizen, alle 19 früheren G02-Fälle, G01 39/39, die vollständigen 14 R02-Proben, E4/E6, K11, BQ-BUG-006, Wiederherstellung und Lehrkraft wurden in dieser Instanz nicht eigenständig ausgeführt. Die Prüfung deckt keine echte Freigabe, transportseitige Ablehnung, echte Geräte, Safari, VoiceOver oder Live-Auslieferung ab. Der direkte Funktionsaufruf belegt den Redraw-Effekt im Browser.

Die Umgebung ist kein Git-Checkout. Der SHA-256-Wert der HTML-Quelldatei war vor und nach den Läufen identisch. Angelegt wurden nur die lokalen QA-Skripte, Protokolle und dieser Bericht. Lokale Browserkontexte sind geschlossen. Externe Requests des Testinhalts wurden unterbunden. Keine Produktänderung, kein CI-Start, kein GitHub-Schreibzugriff.

## 10 · Rückgabe an Atlas-4-Test-BQ

BQ-BUG-004 in #495 für G03 bei `2b9339de696fd1146d98d5885503a94bad5e61d5` offen führen. D06-03/04 und die enge R03-Legacy-Gegenprobe haben in der geprüften Umgebung positive Belege. D06-05 bleibt wegen der verlorenen Auswahl offen. Eine Folgerevision benötigt erneut die vier positiven Wechsel bei gleichbleibendem Zugriff sowie die Kontrollen ohne Auswahl und bei Entzug. Separat ausstehende G03-Nachweise laufen über die Koordination. Fehlerbehebung und Freigabe liegen beim zuständigen Entwicklungs- und Abnahmeweg.


## Prüfsätze und Rohbelege

### sentinel/draft.first.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
de init https://localhost/#eltern/evaluations?kind=alt0 BODY None ☰HilfeAbmelden|👪 Elternbereich|KindAnna Mustermann ▾||Parent (undefined)||Noch nicht synchronisiert|ⓘ||‹ Evaluations & AufgabensteuerungAnna Mustermann|Evaluations ⓘ|Evaluation übernehmen|Evaluation übernehmen|1 · Text holen||Text der Evaluation aus 
de entry 0 ['#eltern/evaluations?kind=alt0', 'INPUT', 'QA-A-17', 'QA-A-17', '', 2]
de blocked 0 ['#eltern?kind=alt0', 'pRouteUnavailable', 'QA-A-17', None, 'BQ-2007 · Ansicht nicht verfügbarBig Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen ›', 3]
de retry 0 ['#eltern?kind=alt0', 'pRouteUnavailable', 'QA-A-17', None, 'BQ-2007 · Ansicht nicht verfügbarBig Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen › Erneut geprüft. Die Ansicht ist weiterhin nicht verfügbar.', 3]
de help 0 ['#eltern/hilfe/BQ-2007?rueckweg=1', 'SUMMARY', 'QA-A-17', None, None, 4]
de cancel alt 1 ['#eltern?kind=alt0', 'alt1', 'QA-A-17', None, 'BQ-2007 · Ansicht nicht verfügbarBig Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen ›', 4]
de restored 1 ['#eltern?kind=alt0', 'P', 'QA-A-17', None, 'Die Ansicht ist wieder verfügbar.', 4]
de abort help 2 ['#eltern?kind=alt0', 'pHelp', 'QA-A-17', None, 'Die Ansicht ist wieder verfügbar.', 4]
de confirm help 3 ['#eltern/hilfe?kind=alt0', 'BODY', None, None, None, 4]
de init https://localhost/#eltern/evaluations?kind=alt0 BODY None ☰HilfeAbmelden|👪 Elternbereich|KindAnna Mustermann ▾||Parent (undefined)||Noch nicht synchronisiert|ⓘ||‹ Evaluations & AufgabensteuerungAnna Mustermann|Evaluations ⓘ|Evaluation übernehmen|Evaluation übernehmen|1 · Text holen||Text der Evaluation aus 
de entry 3 ['#eltern/evaluations?kind=alt0', 'INPUT', 'QA-A-17', 'QA-A-17', '', 4]
de blocked 3 ['#eltern?kind=alt0', 'pRouteUnavailable', 'QA-A-17', None, 'BQ-2007 · Ansicht nicht verfügbarBig Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen ›', 5]
de confirm alt 4 ['#eltern?kind=alt1', 'H2', None, None, None, 6]
de init https://localhost/#eltern/evaluations?kind=alt0 BODY None ☰HilfeAbmelden|👪 Elternbereich|KindAnna Mustermann ▾||Parent (undefined)||Noch nicht synchronisiert|ⓘ||‹ Evaluations & AufgabensteuerungAnna Mustermann|Evaluations ⓘ|Evaluation übernehmen|Evaluation übernehmen|1 · Text holen||Text der Evaluation aus 
de entry 4 ['#eltern/evaluations?kind=alt0', 'INPUT', 'QA-A-17', 'QA-A-17', '', 6]
de rights 4 ['#eltern/evaluations?kind=alt0', 'pRouteUnavailable', 'QA-A-17', None, 'BQ-2007 · Ansicht nicht verfügbarBig Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen ›', 6]
de resume 4 ['#eltern/evaluations?kind=alt0', 'P', 'QA-A-17', 'QA-A-17', 'Die Ansicht ist wieder verfügbar.', 6]
de init https://localhost/#eltern/evaluations BODY None ☰HilfeAbmelden|👪 Elternbereich|KindAnna Mustermann ▾||Parent (undefined)||Noch nicht synchronisiert|ⓘ||‹ Evaluations & AufgabensteuerungAnna Mustermann|Evaluations ⓘ|Evaluation übernehmen|Evaluation übernehmen|1 · Text holen||Text der Evaluation aus 
de entry 4 ['#eltern/evaluations', 'INPUT', 'QA-A-17', 'QA-A-17', '', 6]
de rights 4 ['#eltern/evaluations?kind=alt0', 'pRouteUnavailable', 'QA-A-17', None, 'BQ-2007 · Ansicht nicht verfügbarBig Quest kann die gewünschte Seite zurzeit nicht öffnen. Meldungen und Lösungen ›', 6]
de resume 4 ['#eltern/evaluations?kind=alt0', 'P', 'QA-A-17', 'QA-A-17', 'Die Ansicht ist wieder verfügbar.', 6]
['Ungespeicherte Eingaben zur Evaluation verwerfen und die Übersicht öffnen?', 'Ungespeicherte Eingaben zur Evaluation verwerfen?', 'Ungespeicherte Eingaben zur Evaluation verwerfen?', 'Ungespeicherte Eingaben zur Evaluation verwerfen und die Übersicht öffnen?']
en init https://localhost/#eltern/evaluations?kind=alt0 BODY None ☰HelpLog out|👪 Grown-ups area|ChildAnna Mustermann ▾||Parent (undefined)||Not synced yet|ⓘ||‹ Evaluations & Practice SettingsAnna Mustermann|Evaluations ⓘ|Bring in an evaluation|Bring in an evaluation|1 · Get the text||Paste the evaluation text from 
en entry 0 ['#eltern/evaluations?kind=alt0', 'INPUT', 'QA-A-17', 'QA-A-17', '', 2]
en blocked 0 ['#eltern?kind=alt0', 'pRouteUnavailable', 'QA-A-17', None, 'BQ-2007 · View unavailableBig Quest can’t open the requested page right now. Messages and solutions ›', 3]
en retry 0 ['#eltern?kind=alt0', 'pRouteUnavailable', 'QA-A-17', None, 'BQ-2007 · View unavailableBig Quest can’t open the requested page right now. Messages and solutions › Checked again. The view is still unavailable.', 3]
en help 0 ['#eltern/hilfe/BQ-2007?rueckweg=1', 'SUMMARY', 'QA-A-17', None, None, 4]
en cancel alt 1 ['#eltern?kind=alt0', 'alt1', 'QA-A-17', None, 'BQ-2007 · View unavailableBig Quest can’t open the requested page right now. Messages and solutions ›', 4]
en restored 1 ['#eltern?kind=alt0', 'P', 'QA-A-17', None, 'The view is available again.', 4]
en abort help 2 ['#eltern?kind=alt0', 'pHelp', 'QA-A-17', None, 'The view is available again.', 4]
en confirm help 3 ['#eltern/hilfe?kind=alt0', 'BODY', None, None, None, 4]
en init https://localhost/#eltern/evaluations?kind=alt0 BODY None ☰HelpLog out|👪 Grown-ups area|ChildAnna Mustermann ▾||Parent (undefined)||Not synced yet|ⓘ||‹ Evaluations & Practice SettingsAnna Mustermann|Evaluations ⓘ|Bring in an evaluation|Bring in an evaluation|1 · Get the text||Paste the evaluation text from 
en entry 3 ['#eltern/evaluations?kind=alt0', 'INPUT', 'QA-A-17', 'QA-A-17', '', 4]
en blocked 3 ['#eltern?kind=alt0', 'pRouteUnavailable', 'QA-A-17', None, 'BQ-2007 · View unavailableBig Quest can’t open the requested page right now. Messages and solutions ›', 5]
en confirm alt 4 ['#eltern?kind=alt1', 'H2', None, None, None, 6]
en init https://localhost/#eltern/evaluations?kind=alt0 BODY None ☰HelpLog out|👪 Grown-ups area|ChildAnna Mustermann ▾||Parent (undefined)||Not synced yet|ⓘ||‹ Evaluations & Practice SettingsAnna Mustermann|Evaluations ⓘ|Bring in an evaluation|Bring in an evaluation|1 · Get the text||Paste the evaluation text from 
en entry 4 ['#eltern/evaluations?kind=alt0', 'INPUT', 'QA-A-17', 'QA-A-17', '', 6]
en rights 4 ['#eltern/evaluations?kind=alt0', 'pRouteUnavailable', 'QA-A-17', None, 'BQ-2007 · View unavailableBig Quest can’t open the requested page right now. Messages and solutions ›', 6]
en resume 4 ['#eltern/evaluations?kind=alt0', 'P', 'QA-A-17', 'QA-A-17', 'The view is available again.', 6]
en init https://localhost/#eltern/evaluations BODY None ☰HelpLog out|👪 Grown-ups area|ChildAnna Mustermann ▾||Parent (undefined)||Not synced yet|ⓘ||‹ Evaluations & Practice SettingsAnna Mustermann|Evaluations ⓘ|Bring in an evaluation|Bring in an evaluation|1 · Get the text||Paste the evaluation text from 
en entry 4 ['#eltern/evaluations', 'INPUT', 'QA-A-17', 'QA-A-17', '', 6]
en rights 4 ['#eltern/evaluations?kind=alt0', 'pRouteUnavailable', 'QA-A-17', None, 'BQ-2007 · View unavailableBig Quest can’t open the requested page right now. Messages and solutions ›', 6]
en resume 4 ['#eltern/evaluations?kind=alt0', 'P', 'QA-A-17', 'QA-A-17', 'The view is available again.', 6]
['Discard unsaved evaluation changes and open the overview?', 'Discard unsaved evaluation changes?', 'Discard unsaved evaluation changes?', 'Discard unsaved evaluation changes and open the overview?']
26 []

~~~~

### sentinel/draft.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmZugangscode=()=>"";const anmGeraetEntfernt=()=>false,evProtokoll=()=>[];const anmPunkteErsetzen=()=>{};
const evUebRemapCandidates=()=>[];const schoolEvaluationNeedsPractice=()=>false;const schoolStandardInfo=()=>null;const schoolEvaluationStandards=()=>[];const SCHOOL_EVALUATION_TARGETS={},SCHOOL_EVALUATION_CRITERIA_MAX=10;function visibleKids(users){return users.slice(1).filter(u=>!u.blocked)} function isParentOf(){return true} function activeGrantFor(){return null}
const SCI=new Proxy(()=>[],{get:()=>[]});
const createRoundingQuestions=new Proxy(()=>[],{get:()=>[]});
const createNumberQuestions=new Proxy(()=>[],{get:()=>[]});
const createLanguageQuestions=new Proxy(()=>[],{get:()=>[]});
const OREO_MC=new Proxy(()=>[],{get:()=>[]});
const OPFACT=new Proxy(()=>[],{get:()=>[]});
const INFER=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC_EXPLAIN=new Proxy(()=>[],{get:()=>[]});
const HYPO=new Proxy(()=>[],{get:()=>[]});
const schoolStandardsByQuest=new Proxy(()=>[],{get:()=>[]});
const KNOWLEDGE_LIMITS=new Proxy(()=>[],{get:()=>[]});
const meetsYearLevel=new Proxy(()=>[],{get:()=>[]});
const createNeulandFoundation=new Proxy(()=>[],{get:()=>[]});
const createTodayRound=new Proxy(()=>[],{get:()=>[]});
const ohneDoppelte=new Proxy(()=>[],{get:()=>[]});
const createStarRewards=new Proxy(()=>[],{get:()=>[]});
const createKnowledgeTree=new Proxy(()=>[],{get:()=>[]});
const createContentFeedbackUI=new Proxy(()=>[],{get:()=>[]});
const JOKE_LIST=new Proxy(()=>[],{get:()=>[]});
const STORY_LIST=new Proxy(()=>[],{get:()=>[]});
const DAILY_WORD_DATA=new Proxy(()=>[],{get:()=>[]});
const createDailyContentUI=new Proxy(()=>[],{get:()=>[]});
const GAP_TEXT={de:{help:{text:""}},en:{help:{text:""}}};
const PARENT_PRACTICE_NAME=[];
const SCHOOL_STANDARD_CATALOG=new Proxy(()=>[],{get:()=>[]});
const PT=new Proxy(()=>[],{get:()=>[]});
const readingState=()=>null;
const unreadSyncRejections=new Proxy(()=>[],{get:()=>[]});
const currentSyncRejections=new Proxy(()=>[],{get:()=>[]});
const BQ_SUPPORT_EMAIL="test@example.invalid";
const syncRejectionDetails=new Proxy(()=>[],{get:()=>[]});
const expireGrants=new Proxy(()=>[],{get:()=>[]});
function normAccounts(){return {konto:true,users:[{id:'p',role:'parent',user:'Parent'},{id:'missing',user:'TestKid',role:'student'}]}}
"""
setup="""
parentHomeHTML=()=>"<section>Fixture: overview</section>";
kontoEigenerName=()=>"Parent";kontoIch=()=>({art:"parent",kennung:"p"});kontoVerb=()=>({eltern:["p"],kinder:APP_ACCOUNTS.users.slice(2).filter(c=>!c.blocked).map(c=>({id:c.id,name:c.user}))});
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.refresh=()=>refreshUnavailableRoute();window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"total",i+1);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
}
"""
html=src.replace('/*BQ_MODULE*/',fixture).replace('const hot=window.claude',setup+'return;const hot=window.claude').replace('myKidsFixture=true;', '')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BQ_CHROMIUM'))
 print('Chromium',b.version)
 errors=[]; total=0
 def check(label,ok,details=''):
  global total
  total+=1
  if not ok: errors.append((lang,label,details));print('FAIL',lang,label,details)
 def start(hash,n=0):
  p.evaluate('go',[hash,lang,n])
 def active():
  return p.evaluate("document.activeElement.id||document.activeElement.tagName")
 def issue(code):
  el=p.locator('[data-issue="'+code+'"][open]>summary')
  return el.count()==1 and el.is_visible() and code in el.inner_text() and el.evaluate('e=>e===document.activeElement&&e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight')
 for lang in ['de','en']:
  p=b.new_page(viewport=dict(width=390 if lang=='de' else 820,height=844),has_touch=True,color_scheme='dark' if lang=='en' else 'light')
  p.set_default_timeout(3500)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  def show(tag):
   print(lang,tag,p.url,active(),p.evaluate("readDraft()"),p.locator('#aboutBody').inner_text()[:250].replace('\n','|'))
  def action(sel):
   l=p.locator(sel)
   if lang=='de':
    l.focus();p.keyboard.press("Enter")
   else:l.tap()
  dialogs=[]
  yes=False
  p.on('dialog',lambda d:(dialogs.append(d.message),d.accept() if yes else d.dismiss()))
  title='#pSchoolEvaluation input[name="title"]'
  def obs(tag):
   r=p.evaluate("""()=>[location.hash,document.activeElement.id||document.activeElement.dataset.d06Child||document.activeElement.tagName,readDraft()?.title,document.querySelector('[name="title"]')?.value,document.querySelector('#aboutBody [role="status"]')?.textContent,history.length]""")
   print(lang,tag,len(dialogs),r)
   return r
  def enter(legacy=False):
   p.evaluate("window.draft?.(null)")
   start('#eltern/evaluations'+('' if legacy else '?kind=alt0'),2)
   show("init")
   action('[data-eval-action="open"]')
   p.locator(title).fill('QA-A-17')
   obs('entry')
  def deny():
   p.evaluate("block();location.hash='#eltern?kind=alt0'")
   p.wait_for_function('()=>document.querySelector("#pRouteUnavailable")')
   r=obs("blocked")
   check('hidden',not p.locator(title).count() and 'Anna' not in p.locator('#aboutBody').inner_text() and r[2]=='QA-A-17')
  enter()
  deny()
  action('#pRouteRetry')
  check('unavailable',obs('retry')[1]=='pRouteUnavailable')
  action('#pRouteHelp')
  p.wait_for_selector('#pHelpBack')
  check('help',issue('BQ-2007') and obs('help')[2]=='QA-A-17')
  action('#pHelpBack')
  p.wait_for_selector('#pRouteUnavailable')
  alt='[data-d06-child="alt1"]'
  action(alt)
  r=obs('cancel alt')
  check('cancel alt',len(dialogs)==1 and r[1]=='alt1' and r[2]=='QA-A-17' and '2007' in r[4])
  p.evaluate("toggle(0,false)")
  action('#pRouteRetry')
  r=obs('restored')
  check('restored',r[2]=='QA-A-17' and r[0].endswith('alt0'))
  action('#pHelp')
  s=obs('abort help')
  check('abort help',len(dialogs)==2 and r[0]==s[0] and s[1]=='pHelp' and s[2]=='QA-A-17')
  yes=True
  action('#pHelp')
  check('confirm help',len(dialogs)==3 and obs('confirm help')[2]==None and '#eltern/hilfe' in p.url)
  enter()
  deny()
  h=p.evaluate('history.length')
  action(alt)
  r=obs('confirm alt')
  check('confirm alt',len(dialogs)==4 and r[0].endswith('alt1') and r[1]=='H2' and r[2]==None and r[-1]==h+1)
  yes=False
  for legacy in [False,True]:
   enter(legacy)
   p.evaluate("block();refresh()")
   r=obs('rights')
   check('rights'+str(legacy),not p.locator(title).count() and 'Anna' not in p.locator('#aboutBody').inner_text() and r[2]=='QA-A-17')
   p.evaluate("toggle(0,false)")
   action('#pRouteRetry')
   r=obs('resume')
   check('resume'+str(legacy),r[3]=='QA-A-17' and r[0].endswith('alt0'))
  print(dialogs)
 print(total,errors)


~~~~

### sentinel/learning.eighth.log

~~~~
{"utc": "2026-12-19T09:50:04.366279+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Chromium 153.0.8010.0
{"lang": "de", "ready": true, "practice": false, "phase": "overview", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
ReferenceError: practiceFallback is not defined
    at focusAuto (https://localhost/:2807:21)
    at focusTopics (https://localhost/:3038:104)
    at parentSubjectHTML (https://localhost/:6502:3)
    at renderSheets (https://localhost/:8118:30)
    at applyParentRoute (https://localhost/:7421:81)
    at navigateParent (https://localhost/:7306:74)
    at HTMLButtonElement.<anonymous> (https://localhost/:6262:243)
Traceback (most recent call last):
  File "/workspace/scratch/36449e67c89a/sentinel/learning.py", line 105, in <module>
    p.wait_for_function("()=>document.querySelector('#pBack,#pRouteNoContent')")
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/sync_api/_generated.py", line 12761, in wait_for_function
    self._sync(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_sync_base.py", line 115, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_page.py", line 1151, in wait_for_function
    return await self._main_frame.wait_for_function(**locals_to_params(locals()))
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_frame.py", line 940, in wait_for_function
    await self._channel.send("waitForFunction", self._timeout, params)
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.TimeoutError: Page.wait_for_function: Timeout 3000ms exceeded.

~~~~

### sentinel/learning.eleventh.log

~~~~
{"utc": "2026-12-19T09:50:41.900949+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Chromium 153.0.8010.0
{"lang": "de", "ready": true, "practice": false, "phase": "overview", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": true, "practice": false, "phase": "subject", "route": "#eltern/fach/maths?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": false, "back": true, "topic": true, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": true, "practice": false, "phase": "help", "route": "#eltern/fach/maths?kind=selected", "focus": "SUMMARY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": false, "back": true, "topic": true, "topicOpen": true, "helpOpen": true, "helpVisible": true}
{"lang": "de", "ready": true, "practice": false, "phase": "back", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": true, "practice": false, "pass": true, "pageerrors": []}
{"lang": "de", "ready": true, "practice": true, "phase": "overview", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": true, "attempts": 1, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": true, "practice": true, "phase": "subject", "route": "#eltern/fach/maths?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": true, "attempts": 1, "selected": "selected", "notice": null, "subject": false, "back": true, "topic": true, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": true, "practice": true, "phase": "help", "route": "#eltern/fach/maths?kind=selected", "focus": "SUMMARY", "setup": true, "permission": true, "learning": true, "attempts": 1, "selected": "selected", "notice": null, "subject": false, "back": true, "topic": true, "topicOpen": true, "helpOpen": true, "helpVisible": true}
{"lang": "de", "ready": true, "practice": true, "phase": "back", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": true, "attempts": 1, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": true, "practice": true, "pass": true, "pageerrors": []}
{"lang": "de", "ready": false, "practice": false, "phase": "overview", "route": "#eltern?kind=selected", "focus": "pRouteNoContent", "setup": false, "permission": true, "learning": false, "attempts": 0, "selected": null, "notice": "BQ-2004 · Lernstand auf diesem Gerät nicht verfügbar", "subject": false, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": false, "practice": false, "phase": "direct subject without setup", "route": "#eltern/fach/maths?kind=selected", "focus": "pRouteNoContent", "setup": false, "permission": true, "learning": false, "attempts": 0, "selected": null, "notice": "BQ-2004 · Lernstand auf diesem Gerät nicht verfügbar", "subject": false, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": false, "practice": false, "pass": true, "pageerrors": []}
{"lang": "en", "ready": true, "practice": false, "phase": "overview", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "en", "ready": true, "practice": false, "phase": "subject", "route": "#eltern/fach/maths?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": false, "back": true, "topic": true, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "en", "ready": true, "practice": false, "phase": "help", "route": "#eltern/fach/maths?kind=selected", "focus": "SUMMARY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": false, "back": true, "topic": true, "topicOpen": true, "helpOpen": true, "helpVisible": true}
{"lang": "en", "ready": true, "practice": false, "phase": "back", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "en", "ready": true, "practice": false, "pass": true, "pageerrors": []}
{"lang": "en", "ready": true, "practice": true, "phase": "overview", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": true, "attempts": 1, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "en", "ready": true, "practice": true, "phase": "subject", "route": "#eltern/fach/maths?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": true, "attempts": 1, "selected": "selected", "notice": null, "subject": false, "back": true, "topic": true, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "en", "ready": true, "practice": true, "phase": "help", "route": "#eltern/fach/maths?kind=selected", "focus": "SUMMARY", "setup": true, "permission": true, "learning": true, "attempts": 1, "selected": "selected", "notice": null, "subject": false, "back": true, "topic": true, "topicOpen": true, "helpOpen": true, "helpVisible": true}
{"lang": "en", "ready": true, "practice": true, "phase": "back", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": true, "attempts": 1, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "en", "ready": true, "practice": true, "pass": true, "pageerrors": []}
{"lang": "en", "ready": false, "practice": false, "phase": "overview", "route": "#eltern?kind=selected", "focus": "pRouteNoContent", "setup": false, "permission": true, "learning": false, "attempts": 0, "selected": null, "notice": "BQ-2004 · Learning record unavailable on this device", "subject": false, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "en", "ready": false, "practice": false, "phase": "direct subject without setup", "route": "#eltern/fach/maths?kind=selected", "focus": "pRouteNoContent", "setup": false, "permission": true, "learning": false, "attempts": 0, "selected": null, "notice": "BQ-2004 · Learning record unavailable on this device", "subject": false, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "en", "ready": false, "practice": false, "pass": true, "pageerrors": []}
6/6

~~~~

### sentinel/learning.fifth.log

~~~~
{"utc": "2026-12-19T09:49:31.987796+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Chromium 153.0.8010.0
Traceback (most recent call last):
  File "/workspace/scratch/36449e67c89a/sentinel/learning.py", line 89, in <module>
    p.evaluate('seedRoute',dict(lang=lang,kind="selected",ready=ready,practice=practice,route="#eltern"))
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/sync_api/_generated.py", line 9385, in evaluate
    self._sync(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_sync_base.py", line 115, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_page.py", line 472, in evaluate
    return await self._main_frame.evaluate(expression, arg)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_frame.py", line 345, in evaluate
    await self._channel.send(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.Error: Page.evaluate: TypeError: Cannot read properties of null (reading 'secure')
    at glanceHTML (https://localhost/:6206:42)
    at parentHomeHTML (https://localhost/:6294:48)
    at renderSheets (https://localhost/:8116:63)
    at applyParentRoute (https://localhost/:7419:81)
    at window.seedRoute (https://localhost/:12502:3)
    at UtilityScript.evaluate (<anonymous>:318:18)
    at UtilityScript.<anonymous> (<anonymous>:1:44)

~~~~

### sentinel/learning.first.log

~~~~
{"utc": "2026-12-19T09:48:36.837063+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Traceback (most recent call last):
  File "/workspace/scratch/36449e67c89a/sentinel/learning.py", line 68, in <module>
    assert src.count("const hot=window.claude") == 1
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError

~~~~

### sentinel/learning.fourth.log

~~~~
{"utc": "2026-12-19T09:49:12.485049+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Chromium 153.0.8010.0
Traceback (most recent call last):
  File "/workspace/scratch/36449e67c89a/sentinel/learning.py", line 87, in <module>
    p.evaluate('seedRoute',dict(lang=lang,kind="selected",ready=ready,practice=practice,route="#eltern"))
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/sync_api/_generated.py", line 9385, in evaluate
    self._sync(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_sync_base.py", line 115, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_page.py", line 472, in evaluate
    return await self._main_frame.evaluate(expression, arg)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_frame.py", line 345, in evaluate
    await self._channel.send(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.Error: Page.evaluate: ReferenceError: RANK_POLICY is not defined
    at shownRank (https://localhost/:3115:49)
    at glanceNow (https://localhost/:5945:137)
    at glanceBase (https://localhost/:5952:63)
    at glanceHTML (https://localhost/:6203:35)
    at parentHomeHTML (https://localhost/:6292:48)
    at renderSheets (https://localhost/:8114:63)
    at applyParentRoute (https://localhost/:7417:81)
    at window.seedRoute (https://localhost/:12500:3)
    at UtilityScript.evaluate (<anonymous>:318:18)
    at UtilityScript.<anonymous> (<anonymous>:1:44)

~~~~

### sentinel/learning.ninth.log

~~~~
{"utc": "2026-12-19T09:50:11.564052+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Chromium 153.0.8010.0
{"lang": "de", "ready": true, "practice": false, "phase": "overview", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
ReferenceError: practiceHierarchy is not defined
    at practiceData (https://localhost/:8242:24)
    at focusAuto (https://localhost/:2808:45)
    at focusTopics (https://localhost/:3039:104)
    at parentSubjectHTML (https://localhost/:6503:3)
    at renderSheets (https://localhost/:8119:30)
    at applyParentRoute (https://localhost/:7422:81)
    at navigateParent (https://localhost/:7307:74)
    at HTMLButtonElement.<anonymous> (https://localhost/:6263:243)
Traceback (most recent call last):
  File "/workspace/scratch/36449e67c89a/sentinel/learning.py", line 106, in <module>
    p.wait_for_function("()=>document.querySelector('#pBack,#pRouteNoContent')")
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/sync_api/_generated.py", line 12761, in wait_for_function
    self._sync(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_sync_base.py", line 115, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_page.py", line 1151, in wait_for_function
    return await self._main_frame.wait_for_function(**locals_to_params(locals()))
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_frame.py", line 940, in wait_for_function
    await self._channel.send("waitForFunction", self._timeout, params)
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.TimeoutError: Page.wait_for_function: Timeout 3000ms exceeded.

~~~~

### sentinel/learning.py

~~~~
from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path
import ast
import json
import os
import sys
from playwright.sync_api import sync_playwright

root = Path(__file__).parent
draft_ast = ast.parse((root / "draft.py").read_text())
module = next(ast.literal_eval(stmt.value) for stmt in draft_ast.body
              if isinstance(stmt, ast.Assign) and isinstance(stmt.targets[0], ast.Name)
              and stmt.targets[0].id == "fixture")
module = module.replace("konto:true", "konto:false")
module = module.replace("const createDailyContentUI=new Proxy(()=>[],{get:()=>[]});",
                        "const createDailyContentUI=()=>({explainHTML:()=>''});")
module = module.replace("const createContentFeedbackUI=new Proxy(()=>[],{get:()=>[]});",
                        "const createContentFeedbackUI=()=>({parentHTML:()=>'',bind:()=>{}});")
module += """
const readingPath=()=>[],readingNode=()=>null;
const parentNoticeOrder=items=>items;
const restoreReading=()=>{};
const KNOWLEDGE_YEAR_WINDOW=12;
const RANK_POLICY="fixture";
const rankIdx=()=>0;
const RANKS=[[0,"Explorer",0,0]], RANK_META={Explorer:{icon:""}};
const practiceHierarchy=()=>[];
const practiceFallback=()=>["numbers"];
const parentQuestCounts=(items,open)=>({free:items.filter(open).length,total:items.length});
const higherRank=(a,b)=>a||b||"Explorer",legacyRankFor=()=>"Explorer",titleKnowledge=()=>({secure:0}),knowledgeRankFor=()=>"Explorer";
window.fixtureError=[];
window.addEventListener('error',e=>fixtureError.push(e.error?.stack||e.message));
"""
setup = """
window.seedRoute=({lang,kind,ready,practice,route})=>{
  localStorage.clear();
  APP_ACCOUNTS.users.length=1;
  APP_ACCOUNTS.users.push({id:'selected',user:'selected',role:'student'},
                          {id:'other',user:'other',role:'student'});
  parentAccess=true;
  adultUser=APP_ACCOUNTS.users[0];
  ID_STORAGE=true;
  parentEntry=null;
  parentReadings.clear();
  viewUser=null;
  store.set('parentLang', lang);
  const selected=APP_ACCOUNTS.users[1], other=APP_ACCOUNTS.users[2];
  kidWrite(selected,'name','QA Claire');
  kidWrite(other,'name','QA Other');
  kidWrite(other,'total',3);
  if(ready) store.set(pwKey(selected),{salt:Array(16).fill(1),hash:'a'.repeat(64)});
  if(practice) kidWrite(selected,'attempts',[{day:'2026-12-18',skill:'numbers',level:2,attempt:1,ok:true,qid:'synthetic-sentinel-first'}]);
  state.screen='about';
  state.aboutTab='sheets';
  document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
  history.replaceState(null,'',route+'?kind='+kind);
  applyParentRoute();
};
window.readState=()=>{
 const child=APP_ACCOUNTS.users[1], named=parentKidAccess(child.id), loc=location.hash;
 const visible=selector=>!!document.querySelector(selector)?.getClientRects().length;
 return {route:loc, focus: document.activeElement.id||document.activeElement.tagName,
         setup:legacyChildOnDevice(child), permission:!!named, learning:kidHasData(child),
         attempts:kidRead(child,'attempts',[]).length, selected:viewedKid(),
         notice:document.querySelector('#pRouteNoContent strong,#pRouteUnavailable strong')?.textContent,
         subject:visible('[data-psubj=maths]'), back:visible('#pBack'),
         topic:visible('#parent-quest-numbers'),
         topicOpen:!!document.querySelector('#parent-quest-numbers')?.open,
         helpOpen:!!document.querySelector('#parent-quest-numbers details.phelpq')?.open,
         helpVisible:visible('#parent-quest-numbers details.phelpq[open] .phelpq-body')};
};
"""
artifact = Path(sys.argv[1]).read_bytes()
print(json.dumps({"utc": datetime.now(timezone.utc).isoformat(),
                  "sha256": sha256(artifact).hexdigest(),
                  "mode": "synthetic local profiles"}), flush=True)
src = artifact.decode()
assert src.count("/*BQ_MODULE*/") == 1
assert src.count("\nconst hot=window.claude") == 1
html = src.replace('/*BQ_MODULE*/', module).replace('\nconst hot=window.claude', setup+'return;const hot=window.claude')
checks = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ["BQ_CHROMIUM"])
    print("Chromium", browser.version, flush=True)
    for lang in ("de", "en"):
        for ready, practice in ((True, False), (True, True), (False, False)):
            p = browser.new_page(viewport={"width":390 if lang=="de" else 820,"height":844},
                                 has_touch=lang=="en", color_scheme="dark" if lang=="en" else "light")
            p.set_default_timeout(3000)
            p.clock.set_fixed_time(datetime(2026, 12, 19, 10, tzinfo=timezone.utc))
            errors = []
            p.on("pageerror", lambda error: (errors.append(str(error)), print(error.stack, flush=True)))
            p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
            p.goto('https://localhost/')
            p.evaluate('seedRoute',dict(lang=lang,kind="selected",ready=ready,practice=practice,route="#eltern"))
            def observe(phase):
                result = p.evaluate('readState()')
                print(json.dumps({"lang":lang,"ready":ready,"practice":practice,"phase":phase,**result},ensure_ascii=False), flush=True)
                return result
            def activate(selector):
                control = p.locator(selector)
                if lang == "en": control.tap()
                else: control.click()
            start = observe("overview")
            if ready:
                activate('[data-psubj=maths]')
                p.wait_for_function("()=>document.querySelector('#pBack,#pRouteNoContent')")
                subject = observe("subject")
                activate('#parent-quest-numbers > summary')
                activate('#parent-quest-numbers details.phelpq > summary')
                help_state = observe("help")
                activate('#pBack')
                p.wait_for_function("()=>location.hash==='\x23eltern?kind=selected'")
                back = observe("back")
                ok = (start["subject"] and start["selected"]=="selected"
                      and subject["route"]=="#eltern/fach/maths?kind=selected"
                      and subject["topic"] and subject["back"] and subject["notice"] is None
                      and help_state["topicOpen"] and help_state["helpOpen"] and help_state["helpVisible"]
                      and back["subject"] and back["selected"]=="selected"
                      and all(x["setup"] and x["permission"] and x["learning"]==practice
                              and x["attempts"]==int(practice) for x in (start, subject, help_state, back)))
            else:
                p.evaluate('seedRoute',dict(lang=lang,kind="selected",ready=ready,practice=practice,route="#eltern/fach/maths"))
                check = observe("direct subject without setup")
                ok = all(x["permission"] and not x["setup"] and not x["learning"]
                         and x["attempts"]==0 and not x["subject"] and not x["topic"]
                         and (x.get("notice") or "").startswith("BQ-2004") for x in (start, check))
            print(json.dumps({"lang":lang,"ready":ready,"practice":practice,"pass":ok,"pageerrors":errors}), flush=True)
            checks.append(ok and not errors)
            p.close()
    browser.close()
print(f"{sum(checks)}/{len(checks)}")
sys.exit(0 if all(checks) else 1)

~~~~

### sentinel/learning.second.log

~~~~
{"utc": "2026-12-19T09:48:46.736190+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Chromium 153.0.8010.0
Traceback (most recent call last):
  File "/workspace/scratch/36449e67c89a/sentinel/learning.py", line 84, in <module>
    p.evaluate('seedRoute',dict(lang=lang,kind="selected",ready=ready,practice=practice,route="#eltern"))
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/sync_api/_generated.py", line 9385, in evaluate
    self._sync(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_sync_base.py", line 115, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_page.py", line 472, in evaluate
    return await self._main_frame.evaluate(expression, arg)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_frame.py", line 345, in evaluate
    await self._channel.send(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.Error: Page.evaluate: ReferenceError: parentNoticeOrder is not defined
    at parentHomeHTML (https://localhost/:6284:17)
    at renderSheets (https://localhost/:8111:63)
    at applyParentRoute (https://localhost/:7414:81)
    at window.seedRoute (https://localhost/:12497:3)
    at UtilityScript.evaluate (<anonymous>:318:18)
    at UtilityScript.<anonymous> (<anonymous>:1:44)

~~~~

### sentinel/learning.seventh.log

~~~~
{"utc": "2026-12-19T09:49:54.665200+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Chromium 153.0.8010.0
{"lang": "de", "ready": true, "practice": false, "phase": "overview", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
Traceback (most recent call last):
  File "/workspace/scratch/36449e67c89a/sentinel/learning.py", line 105, in <module>
    p.wait_for_function("()=>document.querySelector('#pBack,#pRouteNoContent')")
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/sync_api/_generated.py", line 12761, in wait_for_function
    self._sync(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_sync_base.py", line 115, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_page.py", line 1151, in wait_for_function
    return await self._main_frame.wait_for_function(**locals_to_params(locals()))
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_frame.py", line 940, in wait_for_function
    await self._channel.send("waitForFunction", self._timeout, params)
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.TimeoutError: Page.wait_for_function: Timeout 3000ms exceeded.

~~~~

### sentinel/learning.sixth.log

~~~~
{"utc": "2026-12-19T09:49:41.707673+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Chromium 153.0.8010.0
Traceback (most recent call last):
  File "/workspace/scratch/36449e67c89a/sentinel/learning.py", line 90, in <module>
    p.evaluate('seedRoute',dict(lang=lang,kind="selected",ready=ready,practice=practice,route="#eltern"))
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/sync_api/_generated.py", line 9385, in evaluate
    self._sync(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_sync_base.py", line 115, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_page.py", line 472, in evaluate
    return await self._main_frame.evaluate(expression, arg)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_frame.py", line 345, in evaluate
    await self._channel.send(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.Error: Page.evaluate: ReferenceError: parentQuestCounts is not defined
    at parentCounts (https://localhost/:6264:26)
    at parentCountsText (https://localhost/:6266:22)
    at tile (https://localhost/:6282:110)
    at Array.map (<anonymous>)
    at parentHomeHTML (https://localhost/:6295:237)
    at renderSheets (https://localhost/:8117:63)
    at applyParentRoute (https://localhost/:7420:81)
    at window.seedRoute (https://localhost/:12503:3)
    at UtilityScript.evaluate (<anonymous>:318:18)
    at UtilityScript.<anonymous> (<anonymous>:1:44)

~~~~

### sentinel/learning.tenth.log

~~~~
{"utc": "2026-12-19T09:50:28.739742+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Chromium 153.0.8010.0
{"lang": "de", "ready": true, "practice": false, "phase": "overview", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": true, "practice": false, "phase": "subject", "route": "#eltern/fach/maths?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": false, "back": true, "topic": true, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": true, "practice": false, "phase": "help", "route": "#eltern/fach/maths?kind=selected", "focus": "SUMMARY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": false, "back": true, "topic": true, "topicOpen": true, "helpOpen": true, "helpVisible": true}
{"lang": "de", "ready": true, "practice": false, "phase": "back", "route": "#eltern?kind=selected", "focus": "BODY", "setup": true, "permission": true, "learning": false, "attempts": 0, "selected": "selected", "notice": null, "subject": true, "back": false, "topic": false, "topicOpen": false, "helpOpen": false, "helpVisible": false}
{"lang": "de", "ready": true, "practice": false, "pass": true, "pageerrors": []}
Traceback (most recent call last):
  File "/workspace/scratch/36449e67c89a/sentinel/learning.py", line 95, in <module>
    p.evaluate('seedRoute',dict(lang=lang,kind="selected",ready=ready,practice=practice,route="#eltern"))
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/sync_api/_generated.py", line 9385, in evaluate
    self._sync(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_sync_base.py", line 115, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_page.py", line 472, in evaluate
    return await self._main_frame.evaluate(expression, arg)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_frame.py", line 345, in evaluate
    await self._channel.send(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.Error: Page.evaluate: ReferenceError: RANKS is not defined
    at glanceTitle (https://localhost/:6169:29)
    at glanceHTML (https://localhost/:6226:16)
    at parentHomeHTML (https://localhost/:6298:48)
    at renderSheets (https://localhost/:8120:63)
    at applyParentRoute (https://localhost/:7423:81)
    at window.seedRoute (https://localhost/:12506:3)
    at UtilityScript.evaluate (<anonymous>:318:18)
    at UtilityScript.<anonymous> (<anonymous>:1:44)

~~~~

### sentinel/learning.third.log

~~~~
{"utc": "2026-12-19T09:48:57.853745+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d", "mode": "synthetic local profiles"}
Chromium 153.0.8010.0
Traceback (most recent call last):
  File "/workspace/scratch/36449e67c89a/sentinel/learning.py", line 86, in <module>
    p.evaluate('seedRoute',dict(lang=lang,kind="selected",ready=ready,practice=practice,route="#eltern"))
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/sync_api/_generated.py", line 9385, in evaluate
    self._sync(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_sync_base.py", line 115, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_page.py", line 472, in evaluate
    return await self._main_frame.evaluate(expression, arg)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_frame.py", line 345, in evaluate
    await self._channel.send(
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 76, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/opt/codex/runtimes/codex-primary-runtime/dependencies/python/lib/python3.12/site-packages/playwright/_impl/_connection.py", line 632, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.Error: Page.evaluate: ReferenceError: KNOWLEDGE_YEAR_WINDOW is not defined
    at standOf (https://localhost/:2556:35)
    at assessQuest (https://localhost/:5898:12)
    at Array.map (<anonymous>)
    at focusNeed (https://localhost/:2799:52)
    at activeGap (https://localhost/:2864:46)
    at glanceHTML (https://localhost/:6202:11)
    at parentHomeHTML (https://localhost/:6291:48)
    at renderSheets (https://localhost/:8113:63)
    at applyParentRoute (https://localhost/:7416:81)
    at window.seedRoute (https://localhost/:12499:3)

~~~~

### sentinel/selection-events.log

~~~~
{"utc": "2026-12-19T09:51:21.219899+00:00", "sha256": "b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d"}
Chromium 153.0.8010.0
{"lang": "de", "mode": "click", "expected": 1, "actual": 1, "pass": true, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "same_node": true, "final": {"route": "#eltern?kind=alt1", "history": 3, "eligible": ["alt0"], "open": null, "focus": "H2"}, "events": [{"type": "pointerdown", "trusted": true, "target": "alt1"}, {"type": "pointerup", "trusted": true, "target": "alt1"}, {"type": "click", "trusted": true, "target": "alt1"}], "errors": []}
{"lang": "de", "mode": "same-data-redraw-false", "expected": 1, "actual": 0, "pass": false, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "same_node": false, "final": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "events": [{"type": "pointerdown", "trusted": true, "target": "alt1"}, {"type": "pointerup", "trusted": true, "target": "DIV"}], "errors": []}
{"lang": "de", "mode": "same-data-redraw-true", "expected": 1, "actual": 0, "pass": false, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "same_node": false, "final": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "events": [{"type": "pointerdown", "trusted": true, "target": "alt1"}, {"type": "pointerup", "trusted": true, "target": "DIV"}], "errors": []}
{"lang": "de", "mode": "withdraw", "expected": 0, "actual": 0, "pass": true, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0"], "open": true, "focus": "alt1"}, "same_node": true, "final": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0"], "open": null, "focus": "pRouteUnavailable"}, "events": [{"type": "pointerdown", "trusted": true, "target": "alt1"}, {"type": "pointerup", "trusted": true, "target": "alt1"}, {"type": "click", "trusted": true, "target": "alt1"}], "errors": []}
{"lang": "de", "mode": "withdraw-with-redraw", "expected": 0, "actual": 0, "pass": true, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0"], "open": null, "focus": "BODY"}, "same_node": false, "final": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0"], "open": null, "focus": "BODY"}, "events": [{"type": "pointerdown", "trusted": true, "target": "alt1"}, {"type": "pointerup", "trusted": true, "target": "DIV"}], "errors": []}
{"lang": "de", "mode": "redraw-with-no-selection", "expected": 0, "actual": 0, "pass": true, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "same_node": false, "final": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "events": [], "errors": []}
{"lang": "en", "mode": "click", "expected": 1, "actual": 1, "pass": true, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "same_node": true, "final": {"route": "#eltern?kind=alt1", "history": 3, "eligible": ["alt0"], "open": null, "focus": "H2"}, "events": [{"type": "pointerdown", "trusted": true, "target": "alt1"}, {"type": "pointerup", "trusted": true, "target": "alt1"}, {"type": "click", "trusted": true, "target": "alt1"}], "errors": []}
{"lang": "en", "mode": "same-data-redraw-false", "expected": 1, "actual": 0, "pass": false, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "same_node": false, "final": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "events": [{"type": "pointerdown", "trusted": true, "target": "alt1"}, {"type": "pointerup", "trusted": true, "target": "DIV"}], "errors": []}
{"lang": "en", "mode": "same-data-redraw-true", "expected": 1, "actual": 0, "pass": false, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "same_node": false, "final": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "events": [{"type": "pointerdown", "trusted": true, "target": "alt1"}, {"type": "pointerup", "trusted": true, "target": "DIV"}], "errors": []}
{"lang": "en", "mode": "withdraw", "expected": 0, "actual": 0, "pass": true, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0"], "open": true, "focus": "alt1"}, "same_node": true, "final": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0"], "open": null, "focus": "pRouteUnavailable"}, "events": [{"type": "pointerdown", "trusted": true, "target": "alt1"}, {"type": "pointerup", "trusted": true, "target": "alt1"}, {"type": "click", "trusted": true, "target": "alt1"}], "errors": []}
{"lang": "en", "mode": "withdraw-with-redraw", "expected": 0, "actual": 0, "pass": true, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "alt1"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0"], "open": null, "focus": "BODY"}, "same_node": false, "final": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0"], "open": null, "focus": "BODY"}, "events": [{"type": "pointerdown", "trusted": true, "target": "alt1"}, {"type": "pointerup", "trusted": true, "target": "DIV"}], "errors": []}
{"lang": "en", "mode": "redraw-with-no-selection", "expected": 0, "actual": 0, "pass": true, "initial": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "started": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": true, "focus": "SUMMARY"}, "before_release": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "same_node": false, "final": {"route": "#eltern?kind=dead", "history": 2, "eligible": ["alt0", "alt1"], "open": false, "focus": "BODY"}, "events": [], "errors": []}
8/12

~~~~

### sentinel/selection-events.py

~~~~
from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path
import ast
import json
import os
import sys
from playwright.sync_api import sync_playwright

source = Path(sys.argv[1]).read_bytes()
fixture = Path(__file__).with_name("selection.py").read_text()
parts = {}
for stmt in ast.parse(fixture).body:
    if isinstance(stmt, ast.Assign) and isinstance(stmt.targets[0], ast.Name):
        if stmt.targets[0].id in ("fixture", "setup"):
            parts[stmt.targets[0].id] = ast.literal_eval(stmt.value)
setup = parts["setup"] + """
window.update=changed=>kontoNeuZeichnen(changed);
window.eligible=()=>d06Choices().map(c=>c.id);
window.inputEvents=[];
for(const type of ['pointerdown','pointerup','click'])
 document.addEventListener(type,e=>inputEvents.push({type, trusted:e.isTrusted,
   target:e.target.closest('[data-d06-child]')?.dataset.d06Child||e.target.tagName}),true);
"""
page_source = source.decode().replace('/*BQ_MODULE*/', parts["fixture"]).replace(
    '\nconst hot=window.claude', setup+'return;\nconst hot=window.claude')
print(json.dumps({"utc":datetime.now(timezone.utc).isoformat(),"sha256":sha256(source).hexdigest()}))
modes = (
    ("click", True, None, False, 1),
    ("same-data-redraw-false", True, False, False, 1),
    ("same-data-redraw-true", True, True, False, 1),
    ("withdraw", True, None, True, 0),
    ("withdraw-with-redraw", True, True, True, 0),
    ("redraw-with-no-selection", False, True, False, 0),
)
results = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ["BQ_CHROMIUM"])
    print("Chromium",browser.version, flush=True)
    for lang in ("de", "en"):
        for mode, pressed, redraw, withdraw, expected in modes:
            page = browser.new_page(viewport={"width":960,"height":1400},
                                    color_scheme="dark" if lang=="en" else "light")
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.route("**/*",lambda r:r.fulfill(body=page_source,content_type="text/html")
                       if r.request.is_navigation_request() else r.abort())
            page.goto("https://localhost/")
            page.evaluate("go",["#eltern?kind=dead",lang,2])
            page.locator("[data-d06-list]>summary").click()
            button = page.locator("[data-d06-child=alt1]").element_handle()
            box = button.bounding_box()
            page.evaluate("inputEvents.length=0")
            def snap():
                return page.evaluate("""() => ({route:location.hash, history:history.length,
                   eligible:eligible(), open:document.querySelector('[data-d06-list]')?.open??null,
                   focus:document.activeElement?.dataset.d06Child||document.activeElement?.id||document.activeElement?.tagName})""")
            initial = snap()
            if pressed:
                page.mouse.move(box["x"]+box["width"]/2,box["y"]+box["height"]/2)
                page.mouse.down()
            started = snap()
            if withdraw:
                page.evaluate("toggle(1,true)")
            if redraw is not None:
                page.evaluate("update",redraw)
            before_release = snap()
            same_node = button.evaluate("e=>e.isConnected&&e===document.querySelector('[data-d06-child=alt1]')")
            if pressed:
                page.mouse.up()
            final = snap()
            events = page.evaluate("inputEvents")
            actual = final["history"]-initial["history"]
            pass_ = (not errors and initial["eligible"]==["alt0","alt1"]
                     and before_release["eligible"]==(["alt0"] if withdraw else ["alt0","alt1"])
                     and actual==expected and final["route"]==("#eltern?kind=alt1" if expected else "#eltern?kind=dead"))
            print(json.dumps({"lang":lang,"mode":mode,"expected":expected,"actual":actual,"pass":pass_,
                              "initial":initial,"started":started,"before_release":before_release,
                              "same_node":same_node,"final":final,"events":events,"errors":errors}), flush=True)
            results.append(pass_)
            page.close()
    browser.close()
print(f"{sum(results)}/{len(results)}")
sys.exit(0 if all(results) else 1)

~~~~

### sentinel/selection.first.log

~~~~
b676ac3ba0b13b6afb396ba8cf82991c92e63272fc1018c038cf7e6b758c0b6d
Chromium 153.0.8010.0
before mouseup [True, 'BUTTON', 0]
de control 2 ['#eltern?kind=alt1', 3, None, '', 0] False
before mouseup [True, 'BUTTON', 0]
de block 3 ['#eltern?kind=dead', 3, None, 'pRouteUnavailable', 1] False
before mouseup [False, 'BODY', 0]
de update 3 ['#eltern?kind=dead', 3, False, '', 2] False
FAIL de update 
before mouseup [False, 'BODY', 0]
de updateBlock 3 ['#eltern?kind=dead', 3, None, '', 1] False
before mouseup [True, 'BUTTON', 0]
en control 2 ['#eltern?kind=alt1', 3, None, '', 0] False
before mouseup [True, 'BUTTON', 0]
en block 3 ['#eltern?kind=dead', 3, None, 'pRouteUnavailable', 1] False
before mouseup [False, 'BODY', 0]
en update 3 ['#eltern?kind=dead', 3, False, '', 2] False
FAIL en update 
before mouseup [False, 'BODY', 0]
en updateBlock 3 ['#eltern?kind=dead', 3, None, '', 1] False
14 [('de', 'update', ''), ('en', 'update', '')]

~~~~

### sentinel/selection.py

~~~~
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,hashlib,os
src=Path(sys.argv[1]).read_text()
print(hashlib.sha256(src.encode()).hexdigest())
fixture="""
const anmZugangscode=()=>"";const anmGeraetEntfernt=()=>false,evProtokoll=()=>[];const anmPunkteErsetzen=()=>{};
const evUebRemapCandidates=()=>[];const schoolEvaluationNeedsPractice=()=>false;const schoolStandardInfo=()=>null;const schoolEvaluationStandards=()=>[];const SCHOOL_EVALUATION_TARGETS={},SCHOOL_EVALUATION_CRITERIA_MAX=10;function visibleKids(users){return users.slice(1).filter(u=>!u.blocked)} function isParentOf(){return true} function activeGrantFor(){return null}
const SCI=new Proxy(()=>[],{get:()=>[]});
const createRoundingQuestions=new Proxy(()=>[],{get:()=>[]});
const createNumberQuestions=new Proxy(()=>[],{get:()=>[]});
const createLanguageQuestions=new Proxy(()=>[],{get:()=>[]});
const OREO_MC=new Proxy(()=>[],{get:()=>[]});
const OPFACT=new Proxy(()=>[],{get:()=>[]});
const INFER=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC=new Proxy(()=>[],{get:()=>[]});
const SPECIFIC_EXPLAIN=new Proxy(()=>[],{get:()=>[]});
const HYPO=new Proxy(()=>[],{get:()=>[]});
const schoolStandardsByQuest=new Proxy(()=>[],{get:()=>[]});
const KNOWLEDGE_LIMITS=new Proxy(()=>[],{get:()=>[]});
const meetsYearLevel=new Proxy(()=>[],{get:()=>[]});
const createNeulandFoundation=new Proxy(()=>[],{get:()=>[]});
const createTodayRound=new Proxy(()=>[],{get:()=>[]});
const ohneDoppelte=new Proxy(()=>[],{get:()=>[]});
const createStarRewards=new Proxy(()=>[],{get:()=>[]});
const createKnowledgeTree=new Proxy(()=>[],{get:()=>[]});
const createContentFeedbackUI=new Proxy(()=>[],{get:()=>[]});
const JOKE_LIST=new Proxy(()=>[],{get:()=>[]});
const STORY_LIST=new Proxy(()=>[],{get:()=>[]});
const DAILY_WORD_DATA=new Proxy(()=>[],{get:()=>[]});
const createDailyContentUI=new Proxy(()=>[],{get:()=>[]});
const GAP_TEXT={de:{help:{text:""}},en:{help:{text:""}}};
const PARENT_PRACTICE_NAME=[];
const SCHOOL_STANDARD_CATALOG=new Proxy(()=>[],{get:()=>[]});
const PT=new Proxy(()=>[],{get:()=>[]});
const readingState=()=>null;
const unreadSyncRejections=new Proxy(()=>[],{get:()=>[]});
const currentSyncRejections=new Proxy(()=>[],{get:()=>[]});
const BQ_SUPPORT_EMAIL="test@example.invalid";
const syncRejectionDetails=new Proxy(()=>[],{get:()=>[]});
const expireGrants=new Proxy(()=>[],{get:()=>[]});
function normAccounts(){return {konto:true,users:[{id:'p',role:'parent',user:'Parent'},{id:'missing',user:'TestKid',role:'student'}]}}
"""
setup="""
parentHomeHTML=()=>"<section>Fixture: overview</section>";
kontoEigenerName=()=>"Parent";kontoIch=()=>({art:"parent",kennung:"p"});kontoVerb=()=>({eltern:["p"],kinder:APP_ACCOUNTS.users.slice(2).filter(c=>!c.blocked).map(c=>({id:c.id,name:c.user}))});
schoolEvaluationTarget=()=>({id:'alt0',author:'p',name:'Anna'});window.update=()=>kontoNeuZeichnen(false);window.refresh=()=>refreshUnavailableRoute();window.go=([hash,lang,n])=>{
history.replaceState(null,'',hash)
parentAccess=true;adultUser=APP_ACCOUNTS.users[0];store.set('parentLang',lang);
state.screen='about';state.aboutTab='sheets';
document.querySelectorAll('#about').forEach(e=>{e.hidden=false;e.classList.add('active')});
ID_STORAGE=true;parentEntry=null;parentReadings.clear();localStorage.clear();store.set("parentLang",lang);APP_ACCOUNTS.users.length=2;for(let i=0;i<n;i++){let c={id:"alt"+i,user:"Alias"+i,role:"student"};APP_ACCOUNTS.users.push(c);kidWrite(c,"total",i+1);kidWrite(c,"name",["Anna Mustermann","Joe Example"][i]);store.set(pwKey(c),"demo")} window.toggle=(i,v)=>APP_ACCOUNTS.users[2+i].blocked=v;window.readDraft=()=>schoolEvaluationDraft;window.block=()=>APP_ACCOUNTS.users[2].blocked=true;window.draft=(v)=>v===undefined?!!schoolEvaluationDraft:!!(schoolEvaluationDraft=v);
let revoked={id:"revoked",role:"student",user:"Hidden",blocked:true};APP_ACCOUNTS.users.push(revoked);kidWrite(revoked,"name","Hidden Secret");kidWrite(revoked,"grants",[{id:"grant",grantee:"p",revokedAt:"2024-01-01T10:00:00Z"}]);
applyParentRoute()
}
"""
html=src.replace('/*BQ_MODULE*/',fixture).replace('const hot=window.claude',setup+'return;const hot=window.claude').replace('myKidsFixture=true;', '')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('BQ_CHROMIUM'))
 print('Chromium',b.version)
 errors=[]; total=0
 def check(label,ok,details=''):
  global total
  total+=1
  if not ok: errors.append((lang,label,details));print('FAIL',lang,label,details)
 def start(hash,n=0):
  p.evaluate('go',[hash,lang,n])
 def active():
  return p.evaluate("document.activeElement.id||document.activeElement.tagName")
 def issue(code):
  el=p.locator('[data-issue="'+code+'"][open]>summary')
  return el.count()==1 and el.is_visible() and code in el.inner_text() and el.evaluate('e=>e===document.activeElement&&e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight')
 for lang in ['de','en']:
  p=b.new_page(viewport=dict(width=960,height=1400),has_touch=True,color_scheme='dark' if lang=='en' else 'light')
  p.set_default_timeout(3500)
  p.on('pageerror',lambda e:check('JS',False,e.stack[:500]))
  p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.is_navigation_request() else r.abort())
  p.goto('https://localhost/')
  def show(tag):
   print(lang,tag,p.url,active(),p.evaluate("readDraft()"),p.locator('#aboutBody').inner_text()[:250].replace('\n','|'))
  def action(sel):
   l=p.locator(sel)
   if lang=='de':
    l.focus();p.keyboard.press("Enter")
   else:l.tap()
  for n in range(3):
   start('#eltern?kind=dead',n)
   check('choices'+str(n),p.locator('[data-d06-child]').count()==n and p.locator('[data-d06-list]').count()==int(n==2))
  for mode in ['control','block','update','updateBlock']:
   start('#eltern?kind=dead',2)
   action('[data-d06-list]>summary')
   l=p.locator('[data-d06-child=alt1]')
   l.wait_for(state="visible")
   x=l.bounding_box()
   p.mouse.move(x['x']+x['width']/2,x['y']+x['height']/2)
   p.mouse.down()
   old=l.element_handle()
   h=p.evaluate('history.length')
   if mode in ['block','updateBlock']:p.evaluate("toggle(1,true)")
   if mode.startswith('update'):p.evaluate('update()')
   print("before mouseup", old.evaluate("e=>[e.isConnected,document.activeElement.tagName,window.scrollY]"))
   p.mouse.up()
   r=p.evaluate('''()=>[location.hash,history.length,document.querySelector('[data-d06-list]')?.open,document.activeElement.id,document.querySelectorAll('[data-d06-child]').length]''')
   print(lang,mode,h,r,old.evaluate('e=>e.isConnected'))
   check(mode,r[0]=='#eltern?kind='+('alt1' if mode in ['control','update'] else 'dead') and r[1]-h==int(mode in ['control','update']))
 print(total,errors)


~~~~
