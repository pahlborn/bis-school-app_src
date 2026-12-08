# Lieferung 6 · 0.166.0-beta

**Aktuell, 08.12.2026:** [Nachtrag A–D mit Messungen und frischen Originalen](nachtrag-20261208/README.md). Der freigegebene Main `ead8dbc` ist normal gemergt; C2 ist nach sichtbaren Kontur- und nativen Pixelmessungen geschlossen. 35 gezielte Fälle bestanden auf `6b0f59b`. Nach der zusätzlich gefundenen und behobenen schmalen Schultabelle bestehen weitere 12 gezielte Fälle auf dem aktuellen Produkt-/Test-Freeze `d05273e`; vier frische moderne Fachbilder bleiben bytegleich. Die vollständige neue Standard-CI folgt in der Integration. **E1 / F-007: tatsächlich gespeicherter Zeitpunkt und Grund bleiben ausdrücklich offen.** Keine Veröffentlichung oder eigene Abnahme.

## Historischer Ausgangsbericht vom 07.12.2026

Die folgenden damaligen Befunde, Messungen und Aufnahmebindungen bleiben als Historie erhalten. Frühere Aussagen „C2 offen“ beschreiben diesen früheren Stand; die aktuelle Entscheidung und Messung stehen im verlinkten Nachtrag.

Codex-Implementierung von A, B, C1, D und E2 aus dem [vollständigen Auftrag](../../konzept/auftrag-atlas-app-angleich-lieferung6.md). Ausgangsstand: `8feee34eff071988706a019e6eda03354a639a71` / 0.165.2-beta. Maßgebliche Ansicht: Styleguide `e7e6b16fa75702c983b3b2d52375b0c13c70573b`, **Auswahl Peter (02.12.)**, `headerVariantA`, Seite 19 und Seite 20. `styleguide/` und `docs/styleguide/` bleiben unverändert; die 520 geschützten Dateien sind einzeln hashgebunden.

**Damals noch offen (07.12.):** E1 benötigt den tatsächlich gespeicherten Zeitpunkt und Grund von Peters Zurückweisung. C2 benötigt eine Entscheidung zu den nachgewiesenen schwachen Konturen aktiver Eingabefelder und ungecheckter Kästchen im vorgeschriebenen gemeinsamen Baustein. Es gibt weder eine behauptete Geräteursache noch ein vollständiges WCAG-AA-Urteil. Kein Merge, keine Veröffentlichung und keine eigene Claude-/Peter-Abnahme.

## Umsetzung und Quellenbindung

| Auftrag | Konkreter Verbraucher | Verbindliche Quelle / Ergebnis |
| --- | --- | --- |
| A | `index.html`: `parentHeaderHTML`, `bindParentHeader`, bestehende Popup-/Escape-/Fokusbehandlung | `styleguide/styleguide.js`: `parentHeader`, `FLAG`, `languageToggle`; `bausteine.css`: `.bq-parent-bar`, `.bq-parent-title`, `.bq-parent-kid`, `.bq-parent-flag`, `.bq-parent-menu`. Eine grafische Flagge bietet die andere Sprache. Abmelden/Sperren steht sichtbar oben. Bestehende echte Kindauswahl einschließlich Testkindern bleibt erhalten. |
| A | `parentHeaderHTML`, `kontoZeileHTML`, `kontoZeileAuffrischen`, `kontoZeileBinden` | Ein `kSync[role=status]` auf allen kontogestützten Elternrouten. Reihenfolge von Testdatenzeile, Abgleich und Lehrkraftbanner wie bisher. Legacy ohne Konten erhält keine erfundene Abgleichzeile. Kapitelrechte, Hilfe- und Wiederanmeldeaktionen bleiben bestehen. |
| B | `renderSheets`, `myKidsNote`, `schoolYearLine`, `settingsViewHTML`, `practiceSettingsHTML` | `lieferung6-meldungen.js`: alle 14 Familien unten; `styleguide.js`: Seite 4 und 20. Nur beauftragte Texte und Darstellung geändert; dynamische Namen/Jahre/Stufen und bestehende Dateneffekte bleiben erhalten. |
| B | `parentTopicRequestNotice`, `glanceHTML` | Kanonischer kleiner Nebenknopf `.bq-button--secondary.bq-button--small`; Symbol und Text sind echte getrennte Zellen von `.bq-icon-line`. |
| C1 | Root-Attribut `data-palette="honig"`; bestehende Theme-/Kindersicht-Bindung | Unverändertes `bausteine.css`, `:root[data-palette="honig"]:not([data-theme="dark"])`. Keine neue Palette oder Kontrollgestaltung. |
| D | Tatsächliche Übersicht `#pWhere .psubjects > .psubject` | Bestehendes `data-subjects="tiles"` und kanonisches `repeat(2,minmax(0,1fr))` bleiben. Bei 820 und 390 px gemessen; eine injizierte Einspalten-Abweichung wird erkannt. |
| E2 | `scopedSyncRejections`, `scopedRejectionCount`, `syncRejectionsHTML`, `bindSyncRejectionAck`; `src/module/ansichtszustand.mjs` | Lokale Lesebestätigung im vorhandenen Personen-Namensraum `bq2_<Person>__syncRejectionsRead`; beim Entfernen dieser Person greift die vorhandene lokale Bereinigung. Identität berücksichtigt Bereich, Bündelkennung, Eintrags-ID, Grund, Typ und Zeitpunkt, einschließlich mehrfacher gleicher Vorkommen. Der eigentliche Verlauf wird nicht verändert. |

Die Lesebestätigung ist kein Abgleichereignis und keine Reparatur-/Wiederholungsaktion. Der originale `anmVerworfen`-Filter für zählbare Gründe und entfernte Geräte bleibt maßgeblich; die breitere, berechtigungsgeschützte Diagnose wird nicht als Zähler verwendet. „Erledigt“ bestätigt nur die beim Binden angezeigten, weiterhin erlaubten Einträge. Alte Knöpfe aus einer anderen oder beendeten Sitzung können nichts quittieren. Neue Einträge erscheinen auch bei gleicher Zahl und bei einem vollen Verlauf mit 1.000 Einträgen wieder. Neuladen erhält den Lesestand. Die bestehende technische Diagnose und ihre Zugriffsgrenzen bleiben erhalten.

## Alle 14 Meldungen von Seite 19

Dynamische Namen, Zahlen, Zeiten, Schuljahre und Stufen sind Daten, keine aus dem Beispiel übernommene Konstanten. EN ist die amerikanisch-englische Leitfassung. Kleine Navigationsknöpfe behalten ihre bisherigen Ziel-/Zurück-/Lesefunktionen, auch wenn der statische Guide sie als Link illustriert.

| Nr. | Ausgangsstand → geforderter Stand → Ergebnis | Ort, Auslöser und Aktion in der App |
| --- | --- | --- |
| 1 | „⚠️ Datenumzug nicht abgeschlossen“ + Ansehen passte bereits → unverändert. | `migrLine`; Übersicht oben, unvollständiger älterer Datenumzug. Ansehen führt zur vorhandenen Sicherung. Ohne Sicherungsrecht bleibt der bisherige volle aktuelle Hinweis mit seiner berechtigten Aktion erhalten. |
| 2 | „👋 Neu hier?“ + Erste Schritte passte bereits → unverändert. | `newHereLine`, `conceptSeen`, `markConceptSeen`; Übersicht oben bis zum bisherigen ersten Öffnen/Lesen. Knopf öffnet die vorhandene Hilfe. |
| 3 | Einzelnes offenes Blatt bzw. Anzahl mehrerer Blätter; Erklärung Startseite → My sheets; Stand ansehen passte bereits → unverändert. | `parentHomeHTML`; Übersicht oben, unvollständiges Blatt. Echte Blattnummer/Datum/Anzahl und bestehender Sprung zum Blatt bleiben. |
| 4 | Ladehinweis mit Erneut versuchen passte bereits → unverändert. | `parentLoadingHTML`, `kontoElternStart`; alle betroffenen Elternseiten direkt nach der Kopfzeile. Tatsächlicher Ladezustand, bestehende Wiederholung und Sitzungsgrenzen bleiben. |
| 5 | BQ-3001, Erneut versuchen und Meldungen und Lösungen › passten bereits → unverändert. | Dieselben Ladebinder; Fehlerzustand direkt nach der Kopfzeile, `role=status`. Bestehender Hilfesprung BQ-3001 und erneuter Versuch bleiben. |
| 6 | „Dieses Kind ist in dieser Ansicht nicht verfügbar. Wählen Sie ein Kind, auf das Sie Zugriff haben.“ passte bereits → unverändert. | `renderSheets`, `parentKidAccess`, `state.routeKidUnavailable`; statt unberechtigter Kindansicht. Die vorhandene berechtigte Kindauswahl ist der Weg weiter, kein Freigabe-Bypass. |
| 7 | Generischer „dieses Kindes“-Text plus zusätzliche Navigationskarte → benannter Satz und Textlink → **angeglichen**: „Der Lernstand von [Name] ist auf diesem Gerät nicht verfügbar. Meldungen und Lösungen ›“. | `renderSheets`, `parentKidContentAvailable`, `#pRouteNoContent`; erlaubte Kindroute, Lernstand lokal nicht verfügbar. Der Inline-Link führt zur bestehenden Hilfe; nur diese zusätzliche Karte entfällt. |
| 8 | Testdatenzeile mit Spielen und ggf. Zurück zu echten Daten passte bereits → unverändert. | `parentHeaderHTML`, `isTestUser`, `playTest`, `restoreRealChild`; bisheriger Platz unter Kindzeile und vor Abgleich. Testkinder bleiben in der echten Auswahl. „Zurück“ erscheint weiterhin nur bei bestehender Rückkehrmöglichkeit. |
| 9 | Elterntext ohne Kind passte. Lehrkraft/Admin hatten „seine Eltern … – auf dem Gerät …“ → exakter neuer Text → **angeglichen**: „Noch keine Freigabe: Den Lernstand eines Kindes sehen Sie, sobald die Eltern Ihnen Einblick geben. Das tun sie auf dem Gerät, auf dem ihr Kind übt.“ | `myKidsNote`; statt Übersicht bei fehlender Zuordnung/Freigabe. Eigene Eltern- und Lehrkraft/Admin-Varianten; keine neue Berechtigung und kein zusätzlicher Knopf. |
| 10 | Meine-Kinder-Karte vorhanden, Text „Daten auf dem Gerät …“ → „[Name] übt auf einem eigenen Gerät. Den Lernstand sehen Sie dort.“ → **angeglichen**, Karte erhalten. | `myKidsNote`, `kidChipLabel`; zugeordnete Kinder, deren Lernstand nur auf dem Kindgerät liegt. Die Karte ist ausdrücklich von Nr. 7 verschieden. |
| 11 | Passwort geändert, Speichern-/Datei-/Später-Aktionen und Wiederherstellungshinweise passten bereits → unverändert. | `kontoCodeHinweisHTML`, `kontoCodeHinweisBinden`, `renderKontoCode`; nach tatsächlicher Wiederherstellung unter der Kopfzeile. Keine neuen Geheimnisse, Speicher- oder Anmeldeeffekte. Kein credentialhaltiger Zustand im Bilderpaket. |
| 12 | Offline, Gerätezugang, Limit, entferntes Gerät, erneuerter Zugang und alle vier Aufnahmevarianten passten bereits. BQ-3002-Link ohne Pfeil → „Details und Lösung ›“ als Textlink in der Statuszeile → **angeglichen**; E2 ergänzt die nicht löschende Quittung. | `kontoZeileHTML`, `kontoZeileBinden`, `kontoKindPendingHinweise`; alle kontogestützten Elternseiten. Letzter Abgleich/Info und bestehende Neu-anmelden-/Neu-verbinden-/Familie-Aktionen bleiben. Allein eine neue zählbare Zurückweisung beendet die Lesebestätigung. |
| 13 | Frage mit „Ihr Kind“; Knöpfe und höchste-Stufe-Variante bereits vorhanden → benannter neuer Schuljahr-Satz → **angeglichen**. „Ja, Jahrgangsstufe [n]“ und „Nein, bleibt [n−1]“, höchste Stufe nur „Ja“. | `schoolYearLine`, `answerSchoolYear`; Übersicht bei altem gespeichertem Schuljahr. Das echte aktuelle Jahr und die vorhandene nächste/höchste Stufe gelten. Ja erhöht und leert nur wie bisher die Klasse; Nein erhält die Stufe und Klasse. Beide bestätigen das Jahr. Lesefreigaben ändern weiterhin nichts. |
| 14 | Zugang-verloren-Erklärung, Benutzername-/Wiederherstellungscode-Form und neues Passwort passten bereits → unverändert. | `lostAccessParts`, `lostAccessLoginHTML`, vorhandene Forgot-/Wiederherstellungsbinder; Anmeldeseite nach Passwort vergessen. Auch der bestehende Legacy-Startcode-Weg bleibt wahrheitsgemäß. Keine Änderung der Sicherheits-/Anmeldeabläufe. Keine Passwort-/Codewerte im Bilderpaket. |

## Neue englische Oberfläche

- `Child` (Kindzeile); `Done` (lokale Lesebestätigung).
- `Applies only to [Name].`
- `[Name]’s learning record is not available on this device.`
- `Messages and solutions ›` (neuer Inline-Verbraucher bei Nr. 7; bekannte Bezeichnung).
- `No access granted yet: You can see a child’s learning record once the parents give you access. They do this on the device where their child practices.`
- `[Name] practices on a separate device. You can see the learning record there.`
- `Details and solution ›` (Pfeil ergänzt).
- `Is [Name] in grade [n] now?` / `Is [Name] staying in grade [n]?`

English/Deutsch, Log out/Lock, Help, View › und die bestehenden Ja-/Nein-/Yes-/No-Texte werden weiterverwendet. Die EN/DE-Releasehinweise stehen in `werkzeug/releases.mjs`; die bisherigen 0.165.2-Hinweise bleiben in der Historie.

## Historischer Kontrastbefund und Grenzen (07.12.)

Die Honig-Werte stammen vollständig aus der geschützten CSS-Quelle: Hintergrund und Kinderhintergrund `#FAF1D9`, Karten `#FFFCF1`, weiche Flächen `#FDF6E2`, Linien `#E8DBB3`, Knopfrahmen `#DCCB98`. Das Datenattribut besitzt ausdrücklich keinen dunklen Override.

Textkontrast wurde mit sRGB-Linearisierung und relativer Leuchtdichte `(Lhell+0,05)/(Ldunkel+0,05)` gemessen. 4,5:1 gilt für normalen Text, 3:1 für großen Text; die automatischen Textprüfungen verwenden durchgehend den strengeren Wert 4,5:1. Repräsentative Honig-Paare: Text/Hintergrund **13,97:1**, Nebentext/Hintergrund **6,68:1**, Link/Karte **5,52:1**, Fokus/Hintergrund **5,03:1**. Die betroffenen bestehenden 108 Darstellungszustände erreichten als Zwischenstand mindestens **4,55:1**; exakte finale Messungen stehen im Nachweisarchiv.

**Historischer C2-Konflikt vom 07.12., am 08.12. durch zentrale Freigabe und Nachtragsmessungen geschlossen:** Aktive, selbst gestaltete Eingabefelder (`#ppLast`, vor dem abschließenden Lauf zusätzlich `#ppFirst`) und ungecheckte Kalenderkästchen (`[data-native-check="reminderDay-MO"] .bq-check__box`) haben dieselbe Füllung wie ihre Umgebung. Ihr vorgeschriebener Rahmen erreicht nur **1,568:1** hell bzw. **2,525:1** dunkel. Dieselben Werte sind am kanonischen Guide nachgewiesen. Es gibt bei diesen ungecheckten/leeren Zuständen keinen anderweitigen erforderlichen 3:1-Indikator und keine Ausnahme für unveränderte Browsergestaltung; sie sind authored controls. Die niedrigen Werte werden nicht als dekorativ umgedeutet. Der Schalter hat zusätzlich eine Knopfkontur und eine sichtbare Ein-/Aus-Beschriftung; diese Indikatoren werden getrennt aufgeführt. Die Entscheidung über eine zentrale Bausteinkorrektur oder die konkret benannte Abweichung liegt bei Peter/Styleguide-Verantwortung. Sie ist noch ausstehend.

## Peters Prüfliste (8 Punkte)

1. Auf 820 und 390 px Menü, Flagge, Hilfe und sichtbares Abmelden prüfen; ohne Konten steht Sperren. Flagge schaltet auf die bezeichnete andere Sprache.
2. Menü öffnen, mit Tastatur bedienen, Escape und Klick außerhalb prüfen; Kind und Testkind wie bisher auswählen. Lehrkraft sieht keine Einstellungen, nur Admins sehen Administration.
3. Übersicht, Fach, Aufgabensteuerung, Evaluations, Einstellungen, Profil/Schule, Sicherung und Hilfe öffnen: Abgleichzeile und ihre bisherigen Aktionen bleiben erreichbar.
4. Benannte Hinweise und Geltungsbereiche prüfen; bei fehlendem lokalen Lernstand nur Text und Meldungslink, die getrennte Meine-Kinder-Karte bleibt vorhanden.
5. Schulmeldung Ansehen als kleinen Knopf prüfen; umgebrochene Symbolzeilen unter dem Text; Fächer jeweils zwei nebeneinander.
6. Neues Schuljahr mit Ja, Nein und höchster Stufe prüfen: bestehende Speicherung und Klassenbehandlung bleiben richtig.
7. BQ-3002 öffnen, Erledigt wählen, neu laden: Kopfzeilenmeldung bleibt ausgeblendet und Diagnose erhalten. Eine neue Zurückweisung muss erneut erscheinen. Tatsächlichen Zeitpunkt/Grund des ursprünglichen Eintrags noch nachreichen.
8. Honig hell und dunkel vergleichen: Nur die am 08.12. zentral freigegebenen Feldkonturen sind zusätzlich geändert. Die tatsächlichen Konturmessungen stehen im Nachtrag. Danach folgen unabhängiger Vergleich und Peters Ja; Veröffentlichung ist eine eigene Freigabe.

## Prüfung und sichtbare Originalvergleiche

Produkt und Tests sind unter **`8316a06e719aba3dfb5ffe40cd6ec2281fc85473`** eingefroren. Die begrenzten lokalen Prüfungen umfassen 7 neue Browserfälle, 3 Modulprüfungen, die bestehende vollständige UI-Erhaltungsprüfung und 12 Versionsfälle; außerdem die 12 ursprünglichen STEP2-Fälle und vier Fälle der tatsächlich gebauten Familien-/Testfassung. Die vier V4-Fälle bestanden in den dokumentierten begrenzten Läufen; der zuletzt korrigierte Geometriefall wurde separat erneut erfolgreich ausgeführt. Die standardmäßige vollständige CI und unabhängige Prüfung auf dem finalen PR-Head sind Aufgaben der anschließenden Integration, kein hier behauptetes Ergebnis.

Alle alten Dateien und Flags in `package.scripts.test` bleiben erhalten. `tests/lieferung6.test.mjs` ist angehängt; die drei Modulprüfungen laufen über das bestehende Modulglob. Keine Test-Skips, erzwungenen Klicks, künstlichen Wartezeiten oder erhöhten Toleranzen/Fristen wurden ergänzt.

Die historischen Byteprüfungen verwenden einen exakt hashgebundenen, reversiblen Adapter ausschließlich für die benannten L6-Änderungen. Danach muss weiterhin der vollständige frühere Quelltext herauskommen; es gibt keine pauschale Funktions-/Modulausnahme. Alte Erwartungstexte wurden nur für die beauftragten Änderungen angepasst. Der V4-Footer-Vergleich öffnet die kanonische Quest jetzt tatsächlich wie die App-Quest und misst sichtbare Bedienelemente; die beiden ursprünglichen Aktionen und beide zusätzlich im Guide vorhandenen, geschlossenen Demo-Panels werden ausdrücklich gezählt. Die 0,15-px-Grenzen, Fehler-Gegenproben und Wiederherstellung bleiben erhalten. Der Produkt-Footer wurde nicht erweitert. Das erste Fehlerergebnis bleibt im lokalen Handback erhalten; vollständige HTML-Assertion-Dumps aus einem älteren Zwischenlauf wurden wegen möglicher Fixture-Zugangswerte auf Fehlerstatus/-ort und Hash reduziert.

Die endgültigen Aufnahmen werden im getrennten Evidenz-Commit ergänzt. Jede betroffene Ansicht bei 820 und 390 px, hell/dunkel, ist als direkt sichtbares App-/Guide-Paar verlinkt; Original-PNGs, aktuelle Capture-Metadaten und der unveränderte tatsächlich benutzte Harness bleiben zusätzlich im kompakten Archiv. Es werden ausschließlich synthetische lokale Konten und Einträge verwendet. Wiederherstellungs-/Anmeldungszustände mit Codes oder Passwörtern wurden ausgeschlossen. Aufnahmen sind unbearbeitet und nicht zusammengefügt. Viewport, Touch-/No-hover-Medien, Browser, Quell- und Harness-Hashes sind beobachtete Metadaten; sie belegen kein physisches iPad/Safari oder Windows-Gerät.

### Endgültige Originale

- [820 px · hell](vergleich-820-hell.md)
- [820 px · dunkel](vergleich-820-dunkel.md)
- [390 px · hell](vergleich-390-hell.md)
- [390 px · dunkel](vergleich-390-dunkel.md)

**76 direkt sichtbare App-/Guide-Paare** und vier ergänzende Kinder-Startseiten, insgesamt **156 unveränderte PNGs**. Coming up im Kinderbereich ist mit Guide-Seite 15 gepaart; für die vollständige Kinder-Startseite besitzt der Guide kein Gegenstück. Die BQ-3002-Hilfe des Guides zeigt den allgemeinen leeren Diagnosezustand; der ausdrücklich bezeichnete synthetische App-Fall enthält einen gespeicherten Eintrag und die beauftragte neue Erledigt-Aktion. Diese Zustandsunterschiede werden nicht als Pixelgleichheit ausgegeben.

Die abschließenden sichtbaren Textmessungen umfassen **3.568 Textläufe**, Minimum **4,806:1**. Die beiden wesentlichen Konturkonflikte wurden an tatsächlich sichtbaren, leeren App- und Guide-Feldern bzw. ungecheckten Kästchen bestätigt. Der zusätzliche App-Schalter-CSS-Probewert wurde unter einer geschlossenen Untergruppe ermittelt (`visible=false`) und zählt ausdrücklich **nicht** als Nachweis eines sichtbar bestandenen Schalterzustands.

[Metadaten](metadata.json) · [Quell-/Harnessbindung](source-bindings.json) · [Konturmessungen](non-text-contrast.json) · [tatsächlich benutzter Harness, unveränderte Belegkopie](capture-harness.mjs) · [Originale und Metadaten als ZIP](originale-und-metadaten.zip)

- Produkt/Test-Freeze: `8316a06e719aba3dfb5ffe40cd6ec2281fc85473`.
- Capture-Commit: `e933a69ad764da624ffe46618baf9d044d0a279c`; gegenüber dem Freeze ausschließlich drei Dokumentationsdateien geändert. Produkt-, Test- und Harness-Bytes sind gleich.
- Capture-Harness SHA-256: `ac5abbe8aea2a2552358f2173cd63ac046f17ce6cf1df9fa8ff8897b1158ee48`.
- Index SHA-256: `9b5248c84e692febecf54238e47bbd1f0b03af7db7b09a12f6c38b2f9b0b13bb`.
- ZIP: 12.581.407 Byte, SHA-256 `15c187d358222db85ca6e377ea7cf0df995e0ae925dbb2011cb60c8c40250609`.

Der ausführbare Harness bleibt im eingefrorenen Repository unter `tests/lieferung6-nachweis.mjs`; die Belegkopie dokumentiert seine tatsächlichen Bytes. Nach dem Capture wurden nur Originaldateien kopiert und anhand ihrer Hashes geprüft sowie diese Galerien und das ZIP erstellt. Capture-Metadaten wurden nicht nachträglich auf einen anderen Harness umgebunden. Frühere Zwischenaufnahmen bleiben getrennt im lokalen Kontrollbereich und gehören nicht zu diesem endgültigen Paket.

### Nachtrag zur ersten vollständigen CI

Der Standardlauf `47907781118` auf `db7584a` blieb mit zwölf Fällen rot. Die begrenzte [CI-Korrektur 02](ci-korrektur-02.md) dokumentiert jeden tatsächlichen Fehler, seine Ursache, die genaue Testanpassung und die lokalen Ergebnisse (50/50 vollständige betroffene Fälle plus 2/2 ausgewählte Native-Fälle). Produkt und Originalbilder bleiben bytegleich; die frühere Aufnahmebindung bleibt unverändert. Ein neuer vollständiger Standardlauf und die unabhängige Delta-Prüfung folgen durch Root. E1 und C2 bleiben offen.
