# Paket 3, Schritt 3 · 0.163.0-beta

Prüfbarer Kandidat auf `01a998e1fc20453988b8a53641826ac83f0a27e5`. Implementiert A–G auf dem heutigen vorhandenen Freigabeweg, gemäß [verbindlichem Auftrag einschließlich G.5–G.7 an fd23b81](https://github.com/pahlborn/bis-school-app_src/blob/fd23b81440469d37022a650170fdc3eb515ce224/docs/konzept/auftrag-atlas-paket3-schritt3.md) und [Peters verbindlichen C-/D-Entscheidungen](decisions.md). Keine Aussage über bereits erfolgte Abnahme, Merge oder Veröffentlichung.

## Funktionsnachweis und Grenzen

| Kriterium | Kandidat und entscheidender Nachweis |
| --- | --- |
| A | Kind/Familie getrennt; Extras je Kind standardmäßig ein, beim Ausschalten auch tatsächliche Kinder-/Elternangebote verborgen; Kalender verwendet die laufende URL ohne Einladungsfragment. Echte verschlüsselte Eltern-/Kind-Kontexte in `tests/paket3-schritt3.test.mjs`. |
| B | Drei bestehende Schritte Name → Benutzername → Gerätewahl; fokussierte Familienansicht, Rückwege und Browserhistorie erhalten. Lokale erste Anmeldung entfernt tatsächlich Elternsitzung und offene Elternschlüssel; angemeldetes Geschwister bleibt bis zur neuen Anmeldung erhalten und beide Konten bleiben in Who’s here?. „Schließen“ allein meldete das Elternkonto zuvor nicht ab. Der neue Weg ruft `parentAbmelden` vor dem vorhandenen ersten Anmeldeweg auf. |
| C | Nur Tag/Monat, sichtbare Geburtstag-Legende, beide zugänglichen Select-Namen, einzeln leere Felder und Emoji; Pflichtjahrgang. Tatsächlich alter aktueller signierter Eintrag → genau ein neuer signierter MM-DD-Eintrag beim Elternöffnen; danach kein weiterer, neueres null bleibt leer. Zweiter realer Fall für altes lokales Basisprofil ohne Profilereignis. JSON **und HTML** von 📄 Daten sowie neue Sicherung ohne Jahr. |
| D1 · heutiger Weg | Lernstand immer dabei; Evaluations freiwillig; 1–90 Tage; Tag/Monat im Einwilligungstext; neue Freigabe ersetzt dieselbe Person; Protokoll und Widerruf. Reale Formularschritte mit bekannten lokalen Empfängern (`stufe1-p4`); echte moderne Erstanmeldung derselben Lehrkraft im selben Browser und `grant_set` (`evaluation-eltern-browser`, EV6.2). |
| D2 | Moderne bekannte Lehrkraft sieht Übersicht/Fachansicht/Steuerung und mit Schulumfang dieselben Evaluationskriterien, ohne Einstellungen. Lesebanner mit Enddatum; Steuerungen deaktiviert, synthetische Aktivierung und altes Elternformular schreiben nichts. Kern-/Legacy-Fälle prüfen zwei Familien, Umfang, Ablauf und Widerruf. Diese Belege beweisen keine frische entfernte Empfängerentdeckung. |
| E | Ursprüngliche SHA vor Normalisierung alter bq-sicherung-1-Datei; drei elternberechtigte, bereichsgebundene `restore_state`-Ereignisse statt localStorage-Umgehung. Tatsächliche 8-Fragen-Runde, Restore auf null Antworten, Abgleich zum Kind und genau ein Undo zurück auf neun Antworten. Abzeichen je Maximum, höhere Titel/Sterne/Baum und Bonusbelege bleiben; derselbe Erstbonus zahlt nach Abgleich nicht erneut. Falsche Datei/Kind/SHA und verformte Zustände abgewiesen. Kind, unangemeldete Sitzung sowie aktive/abgelaufene Lehrkraft können auch mit alter Restore-Freigabe nichts schreiben. |
| F | Primärdarstellung des gewählten Daumens, kurz Thanks! als Status; gleiche zweite Wahl schreibt keinen neuen `content_vote`. Vorhandene Witzausblendung bleibt. |
| G.1–G.7 | SUBJECTS-Namen beider Sprachen, x von y frei, kein hochgetragenes „neu“, Sammelschalter ein/teils/aus; einzelne Quests binär, manuelle Auswahl weiter Haken. Vorhandenes `.psw`-Trackelement; Sammelschalter ist zugänglicher nativer Toggle-Button mit `aria-pressed="mixed"`, keine ungültige gemischte Switch-Rolle; Space/Enter tatsächlich geprüft. Elternkopf ohne Kinderlogo/Motto. Ladefortschritt folgt der gespeicherten Kontosprache; Sprachwechsel hält die sichtbare Quest; aktiver Fokusmodus nutzt die vorhandene `on`-Klasse. |

**Ausdrücklich offen:** Historische signierte Geburtsjahre bleiben unverändert und werden mit **Paket 6 / A4** bereinigt (Peters C-Bedingung 3). Kein Anspruch vollständiger historischer/entfernter Löschung. Die Rollenprüfung ist **BQ-SEC-ROLE-01**, Owner Atlas, spätestens **vor Stufe 2b**; siehe [konkreter Sicherheitsauftrag](../../konzept/backlog.md#bq-sec-role-01--rollenprüfung-für-freigabeempfänger). Kein „nur Lehrkräfte“-Versprechen im Formular.

**Bestehende Produktgrenze, getrennt von der Rollenentscheidung:** Das heutige Formular nutzt vorhandene bekannte/lokale Empfänger. Eine neue, bislang unbekannte entfernte Lehrkraft wird über diesen Weg noch nicht entdeckt und mit einer Freigabe versorgt. Keine neue entfernte Empfängerentdeckung oder Zustellung hinzugefügt; insbesondere keine frische entfernte D1-PASS-Behauptung. Peters enge Rollenentscheidung verschiebt nur die Rollenprüfung. Die heutigen Bedien-/Lesewege bleiben prüfbar; die vorhandene entfernte Produktgrenze ist ausdrücklich unbehoben.

Geburtstags-Snapshotgrenze: Die echte App liest in `index.html` über `evKindBasis`/`evKindLog` per-Kind-Basiswerte plus Ereignisse (`altStand`/`createEventReader`), nicht `stateFrom` eines alten Snapshot-Payloads. `geraeteabgleich.mjs:253–255,305` lässt `*`-Ereignisse einschließlich Snapshots nicht in das App-Protokoll einfließen. Ein ausschließlich in einem Snapshot liegendes Jahr kann deshalb keine aktuelle UI-Migration verhindern. Der zusätzliche reine Test deckt alte Snapshot-/Basisprojektion und neue Schnappschüsse ab; originale Bytes bleiben identisch.

Aufnahmen werden beim Zurückspielen als kompletter Satz des gewählten Kindes ersetzt (höchstens drei), einschließlich leerem Satz. Das einmalige Undo stellt auch die vorherigen Audio-Bytes und Metadaten nach einem Neuladen wieder her. Original-SHA, kanonisches Base64, Metadaten und Kapazität werden vor jeder Mutation geprüft; fehlgeschlagene Aufnahme-/Undo-/Ereignis-Speicherung hinterlässt im gezielten Fehlerfall den bisherigen Zustand. Ein nicht möglicher Audio-Rollback wird ausdrücklich gemeldet statt als Erfolg verschluckt. Aufnahmen bleiben lokal und werden nicht Teil des Familien-Ereignisprotokolls.

Profil-Speicherhinweise unterscheiden die Bauarten: im modernen Konto werden die Angaben auf den verbundenen Geräten der Familie abgeglichen; im lokalen/live Weg bleiben sie auf diesem Gerät. Tatsächliche EN-/DE-Dialogtexte und der Kinderprofil-Hinweis sind geprüft.

Sicherungen behalten das Format `bq-sicherung-1` und lesen vorhandene Dateien. Alte Konto-, Sitzungs-, Freigabe- oder Administrationswerte werden nicht wiederbelebt. Neue Restore-Payloads sind begrenzt und anhand zulässiger Schlüssel/Datentypen pro Bereich validiert; vorhandene signierte Ereignisse werden nicht umgeschrieben. Vierstellige Antwort-Evidenzzeilen mit dem tatsächlich gespeicherten booleschen Selbständigkeitsmerkmal bleiben gültig.

## Gezielte Prüfung

Die Ergebnisse werden **nicht addiert**: Läufe überlappen und frühe Stände gehen späteren Korrekturen voraus. [Maschinenlesbarer Laufnachweis](test-results.json) enthält Auswahl, Ergebnisse und Log-SHA; ursprüngliche Fehlbefunde bleiben erhalten. [Benannte Nacharbeit](recovery.md) trennt echte Produktfehler von veralteten Testnavigationen und engen, negativ geprüften Quellfreigaben.

- Erste vollständige CI an `3c1aeb67f65a26aafe44c73dbee5da8d6f39a7bd`: **1373 Tests, 1346 bestanden, 27 fehlgeschlagen, 0 übersprungen**, sechs tatsächliche Shards; [Original-Lauf](https://github.com/pahlborn/bis-school-app_src/actions/runs/46901723566). Kein finaler PASS. Build erfolgreich; zusätzliche Linux-Playgrounds erfolgreich, kein Nachweis nativer Geräte.
- Unabhängige Sentinel-Prüfung am vorherigen Produktstand fand zusätzlich den tatsächlichen Audiofehler: Restore mischte A+B, Undo ließ A+B zurück, ungültiges Base64 mit passender SHA wurde als gespeicherte Aufnahme gezählt. Diese Befunde wurden gezielt behoben; sie werden nicht in die 27 CI-Fehler eingerechnet.
- Aktueller vollständiger gezielter Lauf: **46/46 bestanden**, darin die ganze bestehende Schritt2-Datei **9/9**, die vorherige 37er-Auswahl und der vollständige Versionstest **12/12**. Enthält die **vollständige bestehende Versionstest-Datei**, echte moderne E-/G-/C-Wege, lokale Profilhinweise und tatsächliche eingebettete Produktfonts einschließlich 320×568-Modalgrenzen. Engine: offizielles CI HeadlessShell 141.0.7390.37 / Playwright 1.56.1.
- Weitere benannte Recovery-Läufe: ursprünglicher Live-Modul-Guard/Schul-Kriterien-Snapshot/Restore-Modul **15/15**; geschützter Advent-/Feedback-Quellnachweis einschließlich negativer Nachbarprobe **7/7**; aktuelle Familie/60-Aufgaben-Fälle **15/15**; deterministische echte Hinweis-/Beispiel-Zweige **2/2**. Die selektiven Läufe sind kein Ersatz für die folgende finale CI.
- Frühere gezielte Ergebnisse einschließlich der tatsächlichen heutigen D1-/D2-Rechte bleiben als **historische Vorstände** in [test-results.json](test-results.json). Keine Summierung zu einem künstlichen Gesamt-PASS.
- Vollständige Recovery-CI an `7a57e6a`: [46912340204](https://github.com/pahlborn/bis-school-app_src/actions/runs/46912340204), neuer Befund: vier unveränderte Lehrkraft-Fakebrowserfälle scheiterten am zusammengesetzten DOM-Selektor der Profilfußzeile. Derselbe ursprüngliche lokale Viererfall reproduziert 0/4. Die vorhandene Fußzeile erhält ausschließlich eine feste ID mit direktem Zugriff; sichtbare Texte/Layout unverändert, [exakte Fotokorrelation](photo-correlation.json). Vollständige tatsächliche Zähler: **1378 Tests, 1374 bestanden, 4 fehlgeschlagen, 0 übersprungen**; Build und fünf andere Shards bestanden.
- Gezielter Nachlauf nach ID-/G5-Korrektur: **37/37 bestanden, davon vollständiger Versionstest 12/12**. Zusätzlich unabhängiger G5-Befund am selben Kopf: vor dem abschließenden englischen Etikett wurden auf einem frischen Gerät sichtbar deutsche Zähler ausgegeben. Der bisherige eigene Last-Label-Test war dafür unzureichend. Nun bleibt die Zahl bei unbekannter Präferenz im vorhandenen neutralen Ladebild leer; nach gespeicherter Präferenz/erfolgreichem Abgleich ist jede echte Zahl sprachrichtig. Der Nachlauf hält den ersten echten Transport an, prüft zwei Animationsframes und alle nichtleeren numerischen DOM-Schreibvorgänge; die alte Last-Label-Prüfung bleibt zusätzlich erhalten. Der anschließende vollständige Lauf an `5f7d75b` ist unter [46914891947](https://github.com/pahlborn/bis-school-app_src/actions/runs/46914891947) erhalten: **1378 Tests, 1376 bestanden, 2 fehlgeschlagen, 0 übersprungen**, Build und fünf andere Shards bestanden. Die zwei alten Zählertests hielten sämtlichen Transport ohne jemals konfigurierte Kontosprache an; C scheiterte erst am abschließenden 2-von-2-Reload, nicht an den davor bestandenen Consent-/Negativfällen. Die Fixtures wählen nun über die wirkliche UI gespeichert DE bzw. EN, bevor die ursprünglichen Zähler-/15s-/Fehler-/Recovery-Behauptungen unverändert laufen. Frisch unbekannte Präferenz bleibt separat durch neutralen Wartezustand und alle Sprach-Schreibvorgänge geprüft. **Keine Produktänderung zu 5f7d75b**.
- Neue vollständige finale CI nach diesem Test-/Dokumentations-Freeze: **NOT_RUN**. Unabhängige QA wird separat gegen die unveränderten Produkteingaben korreliert. Tatsächlicher Claude-Bildvergleich A1: **vorläufiges enges FAIL wegen fehlender manueller Checkbox-/E-Zustandsfotos**; tatsächliche Zusatzbilder über separaten Bildbelegzweig und enger A2-Nachvergleich durch Atlas, hier kein PASS behauptet. Peters Abnahme/Merge/Deployment bleiben ausstehend.

Keine komplette lokale npm-Suite zusätzlich zur finalen CI. Kein neuer nativer Code; keine Behauptung über physisches iPad, Safari, PWA oder entfernten Produktivspeicher. Die alte SE-CI-Abweichung ließ sich lokal selbst mit der identischen Engine nicht exakt reproduzieren; die ursprünglichen Fehler bleiben erhalten. Der reduzierte vorhandene Geburtstags-Legendentext wird mit echten Fonts und strengeren Grenzen **innerhalb** des Modals geprüft, zusätzlich zu den unveränderten ursprünglichen Viewport-/44px-Behauptungen.

## Bildschirmfotos neben Vorlage

**Phasen beachten:** `app/` und `additional/` zeigen den ursprünglichen Produktstand; `calendar-fix/` den ersten Linkfix. Für die sichtbar geänderten Recovery-Flächen gelten die neuen Aufnahmen in `recovery/` und `profile-storage/` weiter unten. [Quellkorrelation](photo-correlation.json) benennt jede Phase und die unveränderten gerenderten Funktionen.

Originale feste Browseransichten, keine neu gezeichnete Produktoberfläche und kein zusammengebautes Ganzseitenbild. Desktop 1280×900, Telefon 390×844; die beiden Gerätewahl-/Feedback-Nachweise 390×900. Weiter unten liegende Inhalte mit echten Scrollpositionen gesondert aufgenommen; Sticky-Kopf bleibt jeweils unverändert. [App-Manifest](app/manifest.json) hält Quell-SHA von index.html, Dokument-/Body-/App-Ausdehnung, tatsächliche geladene Fredoka/Nunito-Familien und `hover:none` vor/nach **jeder** Aufnahme fest. Alle 32 Ansichts-/Breitenprüfungen hatten keine horizontale Überbreite; 768×1024 und 1024×768 zusätzlich per Touch/Tap geprüft. Keine echten Geräte.

Die App nutzt unverändertes `appLesen(test)` mit dem vorhandenen `schriftenEinsetzen` und lokal verifizierten Produktfonts; kein externer testbauLeser für diese modernen Fotos. Synthetische lokale Konten und verschlüsselter Loopback-Transport. QR/Startcode/Verbindungslinks vor Aufnahme ausdrücklich verdeckt; keine echten Kinddaten oder Passwörter. Alle Fortsetzungen stehen als Original-PNGs unter [app/](app/).

Vorlagen: vorhandene gesicherte Quelle, Transportstand 200; **nicht** als bestätigte Designversion 197 ausgegeben. Ursprüngliches 820px-Design beibehalten, daher Überlauf bei der 390px-Vorlage; dies ist keine Freigabe für Überlauf in der App. Verifizierte lokale Fredoka/Nunito derselben Familien ersetzen die externe Googlefont-Ladung; keine Behauptung bytegleicher Googlefont-Versionen. Nur Plattformskripte/externes Fontladen für die statische Darstellung ersetzt. [Manifest A–E](mock/manifest-a-e.json), [Manifest G](mock/manifest-g.json), inklusive Original-/Bild-SHA; lediglich Dateipfade für dieses Paket relativiert. Illustrative QR-Muster der Familienvorlage ausdrücklich verdeckt. Historische unmaskierte Dateien nicht enthalten.

Funktionale Struktur: fokussierte Familie/Profil/Freigaben/Sicherungsansichten mit eigenem Titel und Rückweg zu Einstellungen; Extras/Kalender bleiben Settings-Accordion. Bestehende Karten, Details, Formulare, Buttons und `.psw` bleiben sichtbar; kein Anspruch Pixelidentität und kein 0.162-Restyling. In G die genehmigten G.1–G.7 vergleichen, nicht neue Produktnamen/Beispielzahlen aus der übrigen Vorlage. Für F gibt es keine zugeordnete eigene Mockseite.

### Desktop · 1280px

| Ansicht | Vorlage | App (oben / Fortsetzungen) |
| --- | --- | --- |
| Einstellungen | ![Zahnrad 1280](mock/Zahnrad-1280.png) | ![settings 1280](app/settings-1280-top.png)<br>[bottom · y=284](app/settings-1280-bottom.png) |
| Extras | ![Zahnrad 1280](mock/Zahnrad-1280.png) | ![extras 1280](app/extras-1280-top.png)<br>[scroll-1 · y=715](app/extras-1280-scroll-1.png) · [bottom · y=755](app/extras-1280-bottom.png) |
| Familie | ![DialogFamilie 1280](mock/DialogFamilie-1280.png) | ![family 1280](app/family-1280-top.png)<br> |
| Gerätewahl | ![DialogFamilie 1280](mock/DialogFamilie-1280.png) | ![child-device-choice 1280](app/child-device-choice-1280-top.png)<br> |
| Profil und Schule | ![DialogProfil 1280](mock/DialogProfil-1280.png) | ![profile 1280](app/profile-1280-top.png)<br>[bottom · y=208](app/profile-1280-bottom.png) |
| Freigaben | ![DialogFreigabe 1280](mock/DialogFreigabe-1280.png) | ![grants 1280](app/grants-1280-top.png)<br> |
| Sicherung/Restore-Vorschau | ![DialogSicherung 1280](mock/DialogSicherung-1280.png) | ![backup 1280](app/backup-1280-top.png)<br> |
| Quest-Freigaben G | ![Einstellungen7 1280](mock/Einstellungen7-1280.png) | ![quest-access 1280](app/quest-access-1280-top.png)<br>[scroll-1 · y=715](app/quest-access-1280-scroll-1.png) · [scroll-2 · y=1430](app/quest-access-1280-scroll-2.png) · [scroll-3 · y=2145](app/quest-access-1280-scroll-3.png) · [bottom · y=2611](app/quest-access-1280-bottom.png) |

### Telefon · 390px

| Ansicht | Vorlage | App (oben / Fortsetzungen) |
| --- | --- | --- |
| Einstellungen | ![Zahnrad 390](mock/Zahnrad-390.png) | ![settings 390](app/settings-390-top.png)<br>[bottom · y=519](app/settings-390-bottom.png) |
| Extras | ![Zahnrad 390](mock/Zahnrad-390.png) | ![extras 390](app/extras-390-top.png)<br>[scroll-1 · y=526](app/extras-390-scroll-1.png) · [scroll-2 · y=1052](app/extras-390-scroll-2.png) · [bottom · y=1153](app/extras-390-bottom.png) |
| Familie | ![DialogFamilie 390](mock/DialogFamilie-390.png) | ![family 390](app/family-390-top.png)<br>[bottom · y=102](app/family-390-bottom.png) |
| Gerätewahl | ![DialogFamilie 390](mock/DialogFamilie-390.png) | ![child-device-choice 390](app/child-device-choice-390-top.png)<br>[bottom · y=305](app/child-device-choice-390-bottom.png) |
| Profil und Schule | ![DialogProfil 390](mock/DialogProfil-390.png) | ![profile 390](app/profile-390-top.png)<br>[scroll-1 · y=526](app/profile-390-scroll-1.png) · [bottom · y=529](app/profile-390-bottom.png) |
| Freigaben | ![DialogFreigabe 390](mock/DialogFreigabe-390.png) | ![grants 390](app/grants-390-top.png)<br>[bottom · y=446](app/grants-390-bottom.png) |
| Sicherung/Restore-Vorschau | ![DialogSicherung 390](mock/DialogSicherung-390.png) | ![backup 390](app/backup-390-top.png)<br>[bottom · y=352](app/backup-390-bottom.png) |
| Quest-Freigaben G | ![Einstellungen7 390](mock/Einstellungen7-390.png) | ![quest-access 390](app/quest-access-390-top.png)<br>[scroll-1 · y=526](app/quest-access-390-scroll-1.png) · [scroll-2 · y=1052](app/quest-access-390-scroll-2.png) · [scroll-3 · y=1578](app/quest-access-390-scroll-3.png) · [scroll-4 · y=2104](app/quest-access-390-scroll-4.png) · [scroll-5 · y=2630](app/quest-access-390-scroll-5.png) · [scroll-6 · y=3156](app/quest-access-390-scroll-6.png) · [bottom · y=3480](app/quest-access-390-bottom.png) |

### Ergänzungen · echter Builder und geöffnete Felder

Die übrigen Hauptfotos oben verwenden dieselbe index.html-/Modul-/Fontquelle, aber `appLesen` allein lässt die Versionsmarke ungebaut. Sie sind deshalb ausdrücklich **kein Versionsbeleg**. Für diese sechs ergänzenden Originalfotos wurden die echten vorhandenen Schritte `appZusammensetzen` (einschließlich `versionEinsetzen`, Release, Fontdaten) und `versionErmitteln` angewandt; kein Versions-DOM manipuliert. Das [Zusatzmanifest](additional/manifest.json) enthält den aus dem gebauten HTML zurückgelesenen Versionswert **0.163.0-beta**, tatsächliche Basis-Commit-/Entwurfsmetadaten, Quell- und zusammengesetzten HTML-SHA sowie geladene Fontfamilien. Der Entwurfsmarker ist wahrheitsgemäß: Aufnahme vor lokalem Commit. Transport-/Testhooks kommen danach ausschließlich für die synthetischen lokalen Konten dazu. Gleiche index.html-SHA wie die Hauptfotos korreliert die unveränderte UI.

| Ansicht | Vorlage | Desktop | Telefon |
| --- | --- | --- | --- |
| Version unter Über Big Quest | [Zahnrad](mock/Zahnrad-1280.png) | ![Actual builder version desktop](additional/about-version-1280.png) | ![Actual builder version phone](additional/about-version-390.png) |
| Geöffnetes Schulformular | [Dialog Profil](mock/DialogProfil-1280.png) | ![School form desktop](additional/school-form-1280.png) | ![School form phone](additional/school-form-390.png) |
| Gruppen- und einzelne Questschalter | [G Einstellungen](mock/Einstellungen7-1280.png) | ![Quest choices desktop](additional/quest-choices-1280.png) | ![Quest choices phone](additional/quest-choices-390.png) |

### Benannter Rückwegfehler vor finaler CI korrigiert

Der bestehende Kalender-Hilfelink führte nach der Dialogaufteilung noch zu `kind` und damit zum Profil statt zum Kalender. Nur `supportGuideHTML` wurde auf den vorhandenen Weg `kalender` und dessen vorhandene Bezeichnung umgestellt. Die alten Reminder-Inhaltsprüfungen bleiben wirksam. [Quell-/Fotokorrelation](photo-correlation.json): Diese vier Fotos belegen den ersten Linkfix an `3c1aeb6`; damals war dies die einzige Produktänderung zum ersten Freeze. Die folgende Recovery ändert zusätzlich die ausdrücklich benannten E-/G-/C-/Navigationsflächen. Ältere Aufnahmen erhalten ihren ursprünglichen Quellstand und sind kein Nachweis der neuen Funktionen.

| Tatsächlich geänderter Weg | Desktop | Telefon |
| --- | --- | --- |
| Kalender-Hilfelink im Unterstützungsblock | ![Calendar help desktop](calendar-fix/calendar-help-1280.png) | ![Calendar help phone](calendar-fix/calendar-help-390.png) |
| Tatsächliches Kalenderziel nach Tippen | ![Calendar destination desktop](calendar-fix/calendar-destination-1280.png) | ![Calendar destination phone](calendar-fix/calendar-destination-390.png) |

[Manifest des korrigierten Wegs](calendar-fix/manifest.json): echter Builder, verifizierte Fonts, feste Ansichten, tatsächliches Tippen/Scrollen und hover:none vor/nach Aufnahme. Zusätzlich wurden nur die konkret benannten bestehenden Formular-/Einladungs-/Extras-Testnavigationen an die fokussierten Ziele angepasst; ihre fachlichen Behauptungen bleiben erhalten.

### Recovery · tatsächlich betroffene Flächen

Echter vorhandener Builder mit zurückgelesener **0.163.0-beta**-Marke, lokal verifizierten Fredoka/Nunito, HeadlessShell 141 und originalen festen Ansichten. Alle Aufnahmen sind synthetisch und lokal; die spätere Footer-ID-Korrektur und G5-Initialisierung sind im Korrelationsmanifest exakt abgegrenzt; die aufgenommenen sichtbaren Texte/Layout bleiben identisch, die frühere falsche G5-Zwischenphase wird durch den funktionalen Nachlauf geprüft; `hover:none` vor/nach jeder Aufnahme, echte Taps sowie Dokument-/Body-/App-Ausdehnung stehen in den [17 Recovery-Messungen](recovery/manifest.json) und [2 Profilhilfe-Messungen](profile-storage/manifest.json). Die anfänglich falsch zentrierten Fokusfotos sowie die erste nicht bestätigte Auto-Umschaltung bleiben begrenzte lokale Vorbelege und werden hier nicht als aktuelle Mode-Beweise verwendet.

| Fläche | Vorlage / Bedeutung | Desktop 1280 | Telefon 390 |
| --- | --- | --- | --- |
| G7 Automatisch aktiv | [Einstellungen7](mock/Einstellungen7-1280.png), vorhandene aktive Komponente | ![Automatic active desktop](recovery/focus-auto-1280.png) | ![Automatic active phone](recovery/focus-auto-390.png) |
| G7 Manuell aktiv | [Einstellungen7](mock/Einstellungen7-390.png), gleiche Komponente | ![Manual active desktop](recovery/focus-manual-1280.png) | ![Manual active phone](recovery/focus-manual-390.png) |
| G6 Sprache vorher → nachher | gleiche echte Quest an ihrer Leseposition | [EN vorher](recovery/language-before-1280.png) · [DE nachher](recovery/language-after-1280.png) | [EN vorher](recovery/language-before-390.png) · [DE nachher](recovery/language-after-390.png) |
| G5 gespeichertes Englisch | tatsächlicher Ladefortschritt während pausiertem lokalem Transport, kein erzeugter Dialogtext | ![Saved English loading desktop](recovery/loading-english-1280.png) | ![Saved English loading phone](recovery/loading-english-390.png) |
| D2 heutige bekannte Lehrkraft | reales registriertes lokales Konto, echtes Elternformular; Banner/Ende/kein Zahnrad, keine entfernte Entdeckung behauptet | ![Read-only teacher desktop](recovery/teacher-overview-1280.png) | ![Read-only teacher phone](recovery/teacher-overview-390.png) |
| D2 Über Big Quest unter Hilfe | bestehender Inhalt bleibt lesend erreichbar | [Teacher About desktop](recovery/teacher-about-1280.png) | [Teacher About phone](recovery/teacher-about-390.png) |
| C Kinderprofil | Geburtstag-Hilfe in vorhandener Legende, moderner Familienabgleich-Hinweis, Schließen/Speichern im Modal | ![Child profile desktop](recovery/child-profile-1280.png) | ![Child profile phone](recovery/child-profile-390.png) · [320×568](recovery/child-profile-320.png) |
| C Profilhilfe | tatsächlicher moderner Speicherhinweis; lokaler Hinweis separat funktional geprüft | ![Profile sync help desktop](profile-storage/profile-information-1280.png) | ![Profile sync help phone](profile-storage/profile-information-390.png) |

**G6-Ursache:** Der bisherige Sprachwechsel öffnete die About-Fläche erneut und setzte damit die Scrollposition zurück. Zusätzlich konnte Chromium messbare Nachfahren geschlossener Details als vermeintliche Leseanker liefern. Die bestehende Leseposition wird jetzt ohne erneutes Öffnen wiederhergestellt; verborgene Details-Inhalte werden als Anker ausgeschlossen. Die konkrete Quest bleibt beim echten EN→DE→EN-Wechsel mit Produktfonts an derselben Stelle (Testgrenze unter 8px, unverändert). Keine neuen Stilwerte. Unabhängige Messung am vorherigen Kopf: Quests bei 1280/390/768/1024 maximal 0/0,0625/0,375/0px; Profil-Geburtstagsfeld bei 1024 im DE-Wechsel 4px versetzt und bei EN exakt zurück, unveränderte Feldhöhe und dieselbe sichtbare Stelle. Die unabhängige vorgeschlagene 2px-Probe ist keine zusätzliche Peter-Vorgabe; die eigene 8px-Beobachtungsgrenze wurde nicht erhöht.

### F · tatsächliche Rückmeldung, keine eigene Vorlage

| Desktop | Telefon |
| --- | --- |
| ![Content feedback desktop](app/content-feedback-1280-bottom.png) | ![Content feedback phone](app/content-feedback-390-bottom.png) |

[Alle Feedback-Fortsetzungen](app/manifest.json) · [G-Zustandsvorlage](mock/ZustaendeSteuerung-1280.png).

## Peters Prüfliste (9 Punkte)

1. ⚙️: Kind/Familie und Datum der letzten Sicherung prüfen; Profil/Familie/Freigaben/Sicherung öffnen und jeweils zurück.
2. Fünf Extras aus; beim Kind, nach einer echten Runde und in der Elternübersicht prüfen; beim Geschwister die eigenen Werte erhalten.
3. Kalenderdatei auf laufende Instanz prüfen; nur ein Abmelden im Elternkopf.
4. Neues Kind über alle drei Schritte; zurück/vor; auf demselben Gerät anmelden: Eltern abgemeldet, Geschwister weiter vorhanden. Zweiten Elternteil einladen; E-Mail-Entwurf bestätigen/abbrechen.
5. Profilfelder einzeln leeren, Emoji entfernen, Februar 29 ohne Jahr; Schule/Klasse leer mit Pflichtjahrgang speichern. Historischen aktuellen Geburtstag beim Elternöffnen einmal korrigieren; Datenexport und neue Sicherung ohne Jahr.
6. Heutiger bekannter Empfänger: Lernstand/Evaluations, Dauer 1/90, Zusammenfassung, Ersatz derselben Person und Protokoll; tatsächliche Lehrkraft nur lesend mit Ablaufleiste und ohne ⚙️. Offene Rollenprüfung und entfernte Produktgrenze beachten.
7. Alte passende Sicherung nach Vorschau zurückspielen; Antworten/Blätter ersetzt, höhere Abzeichen/Titel/Sterne/Baum erhalten, Erstbonus nicht erneut; Aufnahmen einschließlich leerem Satz ersetzen und nach Neuladen einmal per Undo wiederherstellen. Falsche Datei/Kind/SHA/Base64 mit verständlicher Fehlerhilfe; keine falsche Erfolgsmeldung.
8. Daumen: Auswahl und kurzes Thanks!, zweiter gleicher Tipp ohne weiteres Ereignis; abgelehnter Witz bleibt verborgen.
9. Quest-Freigaben: Fach-/Gruppenschalter teils/ein/aus mit Tastatur und Touch, einzelne Quests, manuelle Haken; Fachnamen wie beim Kind, „neu“ nur bei Quest; Automatisch/Manuell sichtbar aktiv; tief im Inhalt EN/DE wechseln ohne Positionssprung und gespeichertes Englisch beim Laden prüfen; Telefon/Tablet ohne horizontale Überbreite.

## English text inventory

[New or materially changed English UI text](english-texts.md). Existing neutral titles, field labels and controls reused by the focused routes are not new translations. EN/DE release notes and handbook/backlog/error statuses are updated; historical open items remain explicit.
