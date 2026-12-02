# Paket 3, Schritt 3 · 0.163.0-beta

Prüfbarer Kandidat auf `01a998e1fc20453988b8a53641826ac83f0a27e5`. Implementiert A–G auf dem heutigen vorhandenen Freigabeweg, gemäß [Auftrag](../../konzept/auftrag-atlas-paket3-schritt3.md) und [Peters verbindlichen C-/D-Entscheidungen](decisions.md). Keine Aussage über bereits erfolgte Abnahme, Merge oder Veröffentlichung.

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
| G.1–G.4 | SUBJECTS-Namen beider Sprachen, x von y frei, kein hochgetragenes „neu“, Sammelschalter ein/teils/aus; einzelne Quests binär, manuelle Auswahl weiter Haken. Vorhandenes `.psw`-Trackelement; Sammelschalter ist zugänglicher nativer Toggle-Button mit `aria-pressed="mixed"`, keine ungültige gemischte Switch-Rolle; Space/Enter tatsächlich geprüft. Elternkopf ohne Kinderlogo/Motto. |

**Ausdrücklich offen:** Historische signierte Geburtsjahre bleiben unverändert und werden mit **Paket 6 / A4** bereinigt (Peters C-Bedingung 3). Kein Anspruch vollständiger historischer/entfernter Löschung. Die Rollenprüfung ist **BQ-SEC-ROLE-01**, Owner Atlas, spätestens **vor Stufe 2b**; siehe [konkreter Sicherheitsauftrag](../../konzept/backlog.md#bq-sec-role-01--rollenprüfung-für-freigabeempfänger). Kein „nur Lehrkräfte“-Versprechen im Formular.

**Bestehende Produktgrenze, getrennt von der Rollenentscheidung:** Das heutige Formular nutzt vorhandene bekannte/lokale Empfänger. Eine neue, bislang unbekannte entfernte Lehrkraft wird über diesen Weg noch nicht entdeckt und mit einer Freigabe versorgt. Keine neue entfernte Empfängerentdeckung oder Zustellung hinzugefügt; insbesondere keine frische entfernte D1-PASS-Behauptung. Peters enge Rollenentscheidung verschiebt nur die Rollenprüfung. Die heutigen Bedien-/Lesewege bleiben prüfbar; die vorhandene entfernte Produktgrenze ist ausdrücklich unbehoben.

Geburtstags-Snapshotgrenze: Die echte App liest in `index.html` über `evKindBasis`/`evKindLog` per-Kind-Basiswerte plus Ereignisse (`altStand`/`createEventReader`), nicht `stateFrom` eines alten Snapshot-Payloads. `geraeteabgleich.mjs:253–255,305` lässt `*`-Ereignisse einschließlich Snapshots nicht in das App-Protokoll einfließen. Ein ausschließlich in einem Snapshot liegendes Jahr kann deshalb keine aktuelle UI-Migration verhindern. Der zusätzliche reine Test deckt alte Snapshot-/Basisprojektion und neue Schnappschüsse ab; originale Bytes bleiben identisch.

Sicherungen behalten das Format `bq-sicherung-1` und lesen vorhandene Dateien. Alte Konto-, Sitzungs-, Freigabe- oder Administrationswerte werden nicht wiederbelebt. Neue Restore-Payloads sind begrenzt und anhand zulässiger Schlüssel/Datentypen pro Bereich validiert; vorhandene signierte Ereignisse werden nicht umgeschrieben. Vierstellige Antwort-Evidenzzeilen mit dem tatsächlich gespeicherten booleschen Selbständigkeitsmerkmal bleiben gültig.

## Gezielte Prüfung

Die Ergebnisse werden **nicht addiert**: Läufe überlappen und frühe Stände gehen späteren Korrekturen voraus. [Maschinenlesbarer Laufnachweis](test-results.json) enthält Befehle, Auswahl, ursprüngliche Ergebnisse und Log-SHA. Die entscheidenden Logkopien sind hier unter [logs/](logs/) enthalten (nur Leerzeichen am Zeilenende entfernt; Original- und Kopie-SHA dokumentiert); die übrigen frühen Rohlogs bleiben im lokalen Kontrollpaket. Tests und Bildbelege sind reproduzierbar.

- Letzter vollständiger bestehender Versionstest: 12/12 innerhalb der benannten Consumer-Regression nach Kalender-Linkkorrektur; zuvor ebenfalls 12/12 im 19/19-Lauf mit allen sieben `stufe1-p4`-Fällen nach finalem D-Produkttext.
- Unverkleideter moderner Ereignisbau + Restore-Modul + vollständige Versionstest-Datei: 19/19. Zusatzlauf Kind/ohne Anmeldung/abgelaufene Lehrkraft: 2/2.
- Geerbte Restore-/Titel-/Sterne-/Baum-/Zwei-Geräte-/Altlasten-Regression: 52/53 im ersten erweiterten Lauf; einziger Fehler war der falsch geformte neue Snapshot-Test (`base.upTo` fehlte), anschließend im 19/19-Lauf korrigiert und bestanden. Die anderen 52 Fälle wurden nicht als später erneut ausgeführt ausgegeben.
- Frühere gezielte Kernprüfung: 167/167; fokussierte Navigation/Schalter/Version: 54/54. Diese sind Vorstände des letzten D-Texts und kein Ersatz für finale CI.
- Moderner heutiger D2-Weg abschließend 1/1: echte bekannte Lehrkraft, Übersicht/Fach/Steuerung/Evaluations, Banner, gesperrte Steuerungen und altes Elternformular ohne neue Ereignisse; heutiger lokaler D1-Ersatz-/Widerrufsweg im 19/19-Lauf bestanden.
- Benannte abschließende Navigation/Consumer: 43/44 im ersten Lauf; einziger Restfehler war der direkte alte Gerätezugriff nach dem fokussierten Familienweg, anschließend beide Konto-Browserfälle 2/2. Historischer Upgrade-Browser 1/1. Diese Ergebnisse werden nicht zu einem künstlichen Gesamt-PASS addiert.
- Vollständige finale CI: **NOT_RUN vor diesem lokalen Freeze**. Unabhängige Sentinel-Abnahme und tatsächlicher Claude-Bildvergleich: **NOT_RUN hier**, Atlas führt ihre wirklichen Ergebnisse separat. Peters Abnahme/Merge/Deployment: ausstehend.

Keine komplette lokale npm-Suite zusätzlich zur finalen CI. Kein neuer nativer Code; keine Behauptung über physisches iPad, Safari, PWA oder entfernten Produktivspeicher.

## Bildschirmfotos neben Vorlage

Originale feste Browseransichten, keine neu gezeichnete Produktoberfläche und kein zusammengebautes Ganzseitenbild. Desktop 1280×900, Telefon 390×844; die beiden Gerätewahl-/Feedback-Nachweise 390×900. Weiter unten liegende Inhalte mit echten Scrollpositionen gesondert aufgenommen; Sticky-Kopf bleibt jeweils unverändert. [App-Manifest](app/manifest.json) hält Quell-SHA von index.html, Dokument-/Body-/App-Ausdehnung, tatsächliche geladene Fredoka/Nunito-Familien und `hover:none` vor/nach **jeder** Aufnahme fest. Alle 32 Ansichts-/Breitenprüfungen hatten keine horizontale Überbreite; 768×1024 und 1024×768 zusätzlich per Touch/Tap geprüft. Keine echten Geräte.

Die App nutzt unverändertes `appLesen(test)` mit dem vorhandenen `schriftenEinsetzen` und lokal verifizierten Produktfonts; kein externer testbauLeser für diese modernen Fotos. Synthetische lokale Konten und verschlüsselter Loopback-Transport. QR/Startcode/Verbindungslinks vor Aufnahme ausdrücklich verdeckt; keine echten Kinddaten oder Passwörter. Alle Fortsetzungen stehen als Original-PNGs unter [app/](app/).

Vorlagen: vorhandene gesicherte Quelle, Transportstand 200; **nicht** als bestätigte Designversion 197 ausgegeben. Ursprüngliches 820px-Design beibehalten, daher Überlauf bei der 390px-Vorlage; dies ist keine Freigabe für Überlauf in der App. Verifizierte lokale Fredoka/Nunito derselben Familien ersetzen die externe Googlefont-Ladung; keine Behauptung bytegleicher Googlefont-Versionen. Nur Plattformskripte/externes Fontladen für die statische Darstellung ersetzt. [Manifest A–E](mock/manifest-a-e.json), [Manifest G](mock/manifest-g.json), inklusive Original-/Bild-SHA; lediglich Dateipfade für dieses Paket relativiert. Illustrative QR-Muster der Familienvorlage ausdrücklich verdeckt. Historische unmaskierte Dateien nicht enthalten.

Funktionale Struktur: fokussierte Familie/Profil/Freigaben/Sicherungsansichten mit eigenem Titel und Rückweg zu Einstellungen; Extras/Kalender bleiben Settings-Accordion. Bestehende Karten, Details, Formulare, Buttons und `.psw` bleiben sichtbar; kein Anspruch Pixelidentität und kein 0.162-Restyling. In G nur G.1–G.4 vergleichen, nicht neue Produktnamen/Beispielzahlen aus der übrigen Vorlage. Für F gibt es keine zugeordnete eigene Mockseite.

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

Der bestehende Kalender-Hilfelink führte nach der Dialogaufteilung noch zu `kind` und damit zum Profil statt zum Kalender. Nur `supportGuideHTML` wurde auf den vorhandenen Weg `kalender` und dessen vorhandene Bezeichnung umgestellt. Die alten Reminder-Inhaltsprüfungen bleiben wirksam. [Quell-/Fotokorrelation](photo-correlation.json): Module und die in den bisherigen 56 Fotos gerenderten Funktionen bleiben unverändert; die einzige Produktänderung seit dem ersten Freeze betrifft diesen hier neu aufgenommenen Link. Kein vollständiger Fotoneustart und keine Aussage, die älteren Aufnahmen hätten die neue index.html-SHA.

| Tatsächlich geänderter Weg | Desktop | Telefon |
| --- | --- | --- |
| Kalender-Hilfelink im Unterstützungsblock | ![Calendar help desktop](calendar-fix/calendar-help-1280.png) | ![Calendar help phone](calendar-fix/calendar-help-390.png) |
| Tatsächliches Kalenderziel nach Tippen | ![Calendar destination desktop](calendar-fix/calendar-destination-1280.png) | ![Calendar destination phone](calendar-fix/calendar-destination-390.png) |

[Manifest des korrigierten Wegs](calendar-fix/manifest.json): echter Builder, verifizierte Fonts, feste Ansichten, tatsächliches Tippen/Scrollen und hover:none vor/nach Aufnahme. Zusätzlich wurden nur die konkret benannten bestehenden Formular-/Einladungs-/Extras-Testnavigationen an die fokussierten Ziele angepasst; ihre fachlichen Behauptungen bleiben erhalten.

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
7. Alte passende Sicherung nach Vorschau zurückspielen; Antworten/Blätter ersetzt, höhere Abzeichen/Titel/Sterne/Baum erhalten, Erstbonus nicht erneut; Undo einmal. Falsche Datei/Kind/SHA mit verständlicher Fehlerhilfe.
8. Daumen: Auswahl und kurzes Thanks!, zweiter gleicher Tipp ohne weiteres Ereignis; abgelehnter Witz bleibt verborgen.
9. Quest-Freigaben: Fach-/Gruppenschalter teils/ein/aus mit Tastatur und Touch, einzelne Quests, manuelle Haken; Fachnamen wie beim Kind, „neu“ nur bei Quest; Telefon/Tablet ohne horizontale Überbreite.

## English text inventory

[New or materially changed English UI text](english-texts.md). Existing neutral titles, field labels and controls reused by the focused routes are not new translations. EN/DE release notes and handbook/backlog/error statuses are updated; historical open items remain explicit.
