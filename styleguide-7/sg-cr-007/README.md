# SG-CR-007 · Prüfen, Warten und Wiederholen

**Styleguide 7 · Nachtrag 1.0 · 12. Dezember 2026 · Big Quest · BQ-SYNC-001, Phase 2**

[Auftrag #428](https://github.com/pahlborn/bis-school-app_src/issues/428) · [Befund #424](https://github.com/pahlborn/bis-school-app_src/issues/424#issuecomment-7651254374) · [Vorgänge #425](https://github.com/pahlborn/bis-school-app_src/issues/425#issuecomment-7651823011) · [Phase 1 #426](https://github.com/pahlborn/bis-school-app_src/issues/426#issuecomment-7652880692) · [Basis-PR #427](https://github.com/pahlborn/bis-school-app_src/pull/427) · [Bildvergleich und Prüfungen](pruefung.md)

## Warum sich die Anzeige ändert

Beim Öffnen konnten vier lokal verfügbare Kinderprofile schon als „4 from 4 loaded“ erscheinen, während noch Einträge aus Pflichtbereichen fehlten. Die Zahl lud dazu ein, den Stand für vollständig zu halten. Auch ein fehlgeschlagener Abruf ließ keine sichere Aussage über die Internetverbindung zu.

| Ansicht | Bisher | Ab Version 1.0 |
|---|---|---|
| Elternstart | Zähler der lokal verfügbaren Profile | Beschriebene Prüfung, nach 300 ms eine Anzeige, nach fünf Sekunden Rückkehrhinweis, Abmelden bleibt verfügbar |
| Elternkopf | Relatives Alter des Abgleichs | Uhrzeit der letzten bestätigten Prüfung in der Sitzung oder ausdrücklicher Hinweis auf die ausstehende Bestätigung |
| Störung | Allgemeine Meldung mit technischer Kennung | Grund, Hinweis auf möglicherweise ältere lokale Daten und passende Aktion direkt unter dem Kopf |
| Wiederholung | Frühere Warnung konnte beim Neustart stehen bleiben | Dieselbe Stelle zeigt sofort den neuen Versuch. Fokus folgt der Tätigkeit und danach der möglichen Aktion |
| Hilfe | Technische Codes im Lesetext | Verständliche Überschriften. Ladefehler und zurückgewiesene Einträge bleiben intern getrennt |
| Weitere Ansichten | Unterschiedliche Warte- und Bestätigungstexte | Eine Anzeige am betroffenen Ort. Nach der Übergabe übernimmt das Zielsystem |

**Die Uhrzeit hat eine begrenzte Aussagekraft.** Sie stammt aus `kontoStatus.letzter` von Phase 1. Lokal verfügbare Profile, sichtbare Einträge und ein gestarteter Abruf sind keine Abschlussnachweise. Ein Fehler lässt den letzten bestätigten Zeitpunkt bestehen. Noch unbekannte Änderungen anderer Geräte können später eintreffen. Der Kopf und der Hinweis wechseln nach der Bestätigung gemeinsam. Die Darstellung fragt selbst keinen Speicher ab.

## Verhalten und Zugänglichkeit

- **S** zeigt sofort die Tätigkeit. Unter 300 ms erscheint kein Spinner. Danach gibt es genau eine dezente Anzeige. Mit reduzierter Bewegung bleibt der Text. Nach fünf Sekunden kommt ein nächster Schritt hinzu. Die App wartet keinen Mindestzeitraum ab.
- **B** zeigt erst ab 300 ms einen Balken mit bekannten Gesamtbytes. Die Messung gilt ausschließlich fürs Lesen der Datei. Ohne Gesamtumfang gilt von Beginn an S. Packen, Prüfsummen und Schreiben erhalten keine erfundene Prozentzahl.
- **R** ist ein ruhiger Text während des Wartens auf eine Person oder Berechtigung. **H** bleibt im Hintergrund. Zeitgeber, Sichtbarkeitswechsel und die laufende Übung erzeugen keine wiederholten Ansagen.
- Beim Elternstart gilt die vorhandene Gesamtfrist von 15 Sekunden je Versuch. Danach ist nur die bereits erlaubte Übersicht bedienbar. Andere Vorgänge beenden die Bewegung nach 15 Sekunden ohne Fortschritt. Eine Rückkehr oder Ergebnisprüfung beendet keine unquittierte Transaktion. Neue Bytes setzen nur die Anzeige des Lesestillstands zurück.
- Auf einem neuen Gerät gilt beim Elternstart die lokale Sprachwahl, sonst zunächst Deutsch. Sobald die gespeicherte Kontosprache vorliegt, wechseln Begrüßung, Status und Abmeldeaktion gemeinsam. Die Zeitmessung läuft weiter.
- Die Statusregion trägt einen Namen und die Sprache der Meldung. `role="status"` meldet höflich, `aria-busy` steht am betroffenen Ziel. Bei Wiederholung folgt der Fokus dem Status, bei erneutem Fehler der Aktion und bei Erfolg dem Menü. Die Bestätigung erfolgt einmal, spätere Hintergrundprüfungen bleiben still. Prüfung mit Tastatur, 150 % Schrift und reduzierter Bewegung siehe [Bildvergleich](pruefung.md).
- Konto, betroffenes Objekt und noch gültige Ansicht bestimmen, ob eine späte Antwort sichtbar werden darf. QR-Blatt und Familienliste teilen dieselbe Rückzugssperre. Für eine unklare Änderung prüft die App zuerst das Ergebnis. Fehlt der konkrete Nachweis, bleibt die Wiederholung im laufenden Kontext gesperrt. Die Anzeige selbst sendet keine Änderung erneut.

## Elterntexte

| Anlass | Deutsch | EN-US |
|---|---|---|
| Bestätigt | Zuletzt geprüft um {Zeit} | Last checked at {time} |
| Keine Bestätigung | Noch nicht geprüft | Not checked yet |
| Frist | Die Prüfung hat zu lange gedauert. **Erneut versuchen** | The check took too long. **Try again** |
| Fehlender Teil | Ein Teil des Lernstands fehlt noch. **Erneut prüfen** | Some progress is still missing. **Check again** |
| Dienst | Der Dienst ist vorübergehend nicht verfügbar. Wir versuchen es später erneut. | The service is temporarily unavailable. We’ll try again later. |
| Keine Verbindung | Keine Verbindung. Prüfen Sie die Internetverbindung. Wir versuchen es später erneut. | No connection. Check your internet connection. We’ll try again later. |
| Fehlender Zugriff | Der Zugriff fehlt. Bitte lassen Sie die Freigabe in der Familie prüfen. | Access is unavailable. Ask your family to check sharing. |
| Anmeldung | Bitte melden Sie sich erneut an. | Please sign in again. |
| Abruflimit | Wir versuchen es ab {Zeit} erneut. | We’ll try again after {time}. |
| Versand ausstehend | Auf diesem Gerät gespeichert. Wir versuchen es später erneut. | Saved on this device. We’ll try again later. |
| Einschränkung | Die Anzeige auf diesem Gerät kann älter sein. | This device may show older progress. |
| Hilfe | Meldungen und Lösungen · Problem melden | Messages and solutions · Report a problem |
| Unklare Bestätigung | Ergebnis prüfen | Check result |

„Problem melden“ ist bei konfiguriertem Mailziel verfügbar. Vor jeder Übergabe gilt die Elternbestätigung. Ohne Ziel verweist die Hilfe an die Administration. Die internen Kennungen `BQ-3001` für die unvollständige Prüfung und `BQ-3002` für zurückgewiesene Einträge bleiben als getrennte Ziele erhalten.

## Vorgänge und Grenzen

Die Tabelle deckt die sieben priorisierten und die 15 weiteren Zeilen aus #425 ab. Die letzte Spalte benennt den Prüfbereich und die Grenze der Webansicht. Die angegebenen Testgruppen sind in der [Prüfübersicht](pruefung.md#testgruppen) verlinkt. S, B, R und H beschreiben die Darstellung. Die Fachlogik bleibt beim jeweiligen Vorgang.

| P0 | DE / EN-US | Bedienung, Fehler und Rückkehr | Prüfung und Grenze |
|---|---|---|---|
| 1 · App-Start S | Big Quest startet … / Starting Big Quest… | Bis zur Übergabe an die bedienbare App. Bei ausbleibender Bereitschaft „Erneut öffnen / Open again“ ohne Neuladeschleife | Zeitverhalten und Webstart. Die native Hülle vor Ausführung des Skripts ist separat zu prüfen |
| 2 · Anmeldung S | Anmeldung wird geprüft … / Checking sign-in… | Felder behalten, Absenden sperren, Zurück zulassen. Fehlgeschlagene Prüfung erneut starten. Späte Ergebnisse verwerfen | Konten und Anmeldung. Schlüsselablage auf echten Geräten offen |
| 3 · Elternstart S | Wir prüfen den Lernstand Ihrer Kinder … / Checking your children’s progress… | Abmelden möglich. Ab fünf Sekunden „Sie können sich abmelden und später zurückkehren. / You can sign out and come back later.“ Nach Frist eingeschränkte Übersicht | Abgleich und Bildvergleich, einschließlich Frist, fehlendem Bereich und unbestätigtem Abschluss. Keine Aussage über noch unsichtbare Quellenänderungen |
| 4 · Neuversuch S | Wir prüfen den Lernstand erneut … / Checking progress again… | Alte Warnung sofort ersetzen. Laufende Prüfung ohne zweiten Start, bei Abrufsperre Uhrzeit abwarten | Abgleich und Tastatur. Keine neue Fristart |
| 5 · Rückkehr, Timer, neue Einträge H/S | Änderungen werden abgeglichen … / Syncing changes… | Automatisch still nachholen, bei ausdrücklich sichtbarer Prüfung Status am Auslöser. Offene Änderungen behalten | Abgleich, Rückkehr und Zeitverhalten. Hintergrundausführung des Betriebssystems bleibt offen |
| 6 · Kinderstart S/R | Wir prüfen, ob du starten kannst … / Checking if you can start… | Bestehenden lokalen Einstieg respektieren. Bei offener Aufnahme „Bitte einen Erwachsenen, Big Quest zu öffnen. / Ask a grown-up to open Big Quest.“ Nach drei automatischen Prüfungen „Noch mal prüfen / Check again“, Zurück bleibt möglich | Konten und Einladungen. Fünf-Sekunden-Takt unverändert, regulärer Abgleich bleibt aktiv |
| 7 · Antwort H | Deine Antwort wird gespeichert … / Saving your answer… | Bei lokalen Schreibfehlern bleibt je Kind ein gemeinsamer Hinweis verfügbar, auch nach einem Wechsel innerhalb der offenen Seite. Für jede Antwort wird die ursprüngliche Ereignis-ID geprüft. „Noch mal speichern / Try saving again“ ohne zweite Bewertung | Lokale Gegenprobe mit simuliertem Speicherfehler. Eine endgültig verweigerte lokale Speicherung überlebt keinen Seitenverlust |

| P1 | DE / EN-US | Bedienung, Fehler und Rückkehr | Prüfung und Grenze |
|---|---|---|---|
| 1 · QR oder Link S | Einladung wird geprüft … / Checking invitation… | Abbrechen, bei Kamerafehler Link einfügen, bei Ablauf neu einladen | Einladungen. Reale Kamera und Betriebssystemdialog offen |
| 2 · Erster Zugang oder Wiederherstellung S | Zugang wird eingerichtet … / Setting up access… | Einmal absenden. Bei unklarer Antwort über die Anmeldung prüfen, Code nur nach Erfolg | Anmeldung und Wiederherstellung. Nativer Passwortspeicher offen |
| 3 · Einladung erstellen S | Einladung wird erstellt … / Creating invitation… | Vor- und Nachprüfung. QR erst nach Bestätigung derselben ID. Bei fehlender Quittung zuerst prüfen | Einladungen und unterbrochene Nachprüfung. Unbekannte Quittungen nach einem Neustart siehe unten |
| 4 · QR sichtbar R | Antwort steht noch aus. / Waiting for a response. | Bei sichtbarem Blatt alle vier Sekunden prüfen, schließen oder zurückziehen. Bei Ablauf neue Einladung | Beide Rückzugswege im Browser. Kein physischer Scan mit zweitem Gerät |
| 5 · Profil R | Profil wird geprüft … / Checking your profile… | Eingabe im berechtigten Kontext erhalten. Speichern bis zur Schreibberechtigung sperren | Profil und Rechte. Keine Umgehung des Geräteentzugs |
| 6 · Gerät oder Zugang S | Zugang wird aktualisiert … / Updating access… | Keine zweite Änderung. Code sichern, offene Verteilung weiter abgleichen | Konten und Schlüsselwechsel. Reale Schlüsselverteilung über Geräte offen |
| 7 · Löschen S | Löschung läuft … / Deleting data… | Vor Start abbrechbar. Laufenden Abgleich abwarten, Ziel erneut prüfen, bei ungewisser Quittung gesperrt halten | Familienfassung und Kontowechsel. Kein automatischer Neustart teilweise quittierter Löschungen |
| 8 · Export S | Export wird vorbereitet … / Preparing export… | Bei unvollständigem Pflichtumfang auf die erneute Prüfung verweisen. Nur bestätigten Stand übergeben | Familienfassung. Speichern am externen Ziel bleibt dort zu bestätigen |
| 9 · Sicherung S | Sicherung wird erstellt … / Creating backup… | Daten und Audio ohne belastbaren Gesamtumfang packen. Vor Übergabe abbrechbar. Bei Fehler Speicherplatz prüfen | Sicherung und Audio. Reales Teilen und Dateisystem offen |
| 10 · Datei B/S, Wiederherstellung und Rücknahme S | Datei wird geprüft … / Checking file… · Daten werden wiederhergestellt … / Restoring data… | Dateigröße nur beim Lesen verwenden, Kind und Integrität prüfen, erst nach Bestätigung schreiben. Konkurrierende Aktionen sperren. Rücknahme nur mit gesichertem Vorzustand | Sicherung, Bytefortschritt und Rücknahme. Bei fehlgeschlagener Audio-Rücksetzung Sicherung aufbewahren |
| 11 · Toddle S | Text wird vorbereitet … / Preparing text… | Zuordnung zum Kind prüfen, abbrechen oder von Hand erfassen | Simulierte Übergabe. Importblatt und Textgewinnung der nativen Hülle offen |
| 12 · Auswertung S | Entwurf wird erstellt … / Creating draft… | Zustimmung vor Versand. Bei Abbruch oder Stillstand zum lokalen Entwurf, keine automatische Neueinreichung. Speichern und Abgleich getrennt | Simulierte Brücke mit verspäteter Antwort. Kein Versand an einen externen Dienst |
| 13 · Übungsblatt S | Blatt wird vorbereitet … / Preparing worksheet… | Vor Übergabe schließen, bei Fehler erneut erstellen oder drucken. Teilen aus dem Elternbereich nach Bestätigung | PDF-Erzeugung und Ausgabe im Browser. Natives Teilen und Drucken offen |
| 14 · Aufnahme S/R/S | Mikrofon wird vorbereitet … / Getting the microphone ready… · Aufnahme wird gespeichert … / Saving recording… | Dauer und Stopp während der Aufnahme. Ohne Mikrofon weiterlesen. Bei Speicherfehler vor erneutem Sichern dieselbe Aufnahme prüfen | Verspätete Freigabe simuliert. Reales Mikrofon, Unterbrechungen und Gerätespeicher offen |
| 15 · Web-Update H/S | Big Quest wird aktualisiert … / Updating Big Quest… | Prüfung im Hintergrund. Wechsel nur im sicheren Moment, nie in der Runde. Keine Wiederholungsschleife | Versions- und Rundentests. Nach Navigation übernimmt die neue Seite, native Aktualisierung offen |

## Abgrenzung und Änderungsprotokoll

- **1.0 · 12.12.2026** · Erstfassung zu #428. Elternstart und Hilfe, gemeinsame Rückmeldung für sichtbare Arbeit, Schutz gegen verspätete Ergebnisse sowie Sprach- und Tastaturkorrekturen nach Prüfung durch Argus und Sentinel.
- Die Nachprüfung derselben Fassung umfasst den Sprachwechsel beim ersten Abgleich, die Aufnahme mit gewählter Sprache, den Fokus bei abgebrochener PDF-Freigabe und den Erhalt der geprüften Dateivorschau. Dateifehler und das Ergebnis der Rücknahme bleiben bei einem Hintergrundabgleich im selben berechtigten Kontext sichtbar. Auch der Sicherungshinweis in der Übersicht besitzt eine eigene Statuszeile.
- Die Darstellung ändert weder Aufgabenauswahl noch Bewertung, Rollen, Offline-Rechte, Speicherformat oder fachliche Fristen. Stand 6 und der eigenständige Quest-Karten-Entwurf bleiben unberührt.
- Die Sperre einer unklaren Änderung gilt in der laufenden Webansicht. Ein belastbarer Nachweis über Seitenneustarts und Geräte hinweg würde eine fachliche Entscheidung über dauerhaft gespeicherte Auftragskennungen und Quittungen erfordern. Ohne Beleg keine automatische Wiederholung. Eine solche Erweiterung gehört in einen eigenen Auftrag.
- Eine native, durchgehende Vorgangskennung für Hülle und Webansicht, reale VoiceOver-Ausgabe sowie echte Geräte und externe Übergaben bleiben gesondert zu prüfen. Die unabhängige Phase 3 ist offen.
