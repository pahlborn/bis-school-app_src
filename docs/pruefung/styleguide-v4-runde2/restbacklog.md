# Restbacklog nach zwei tatsächlichen Umsetzungs- und Prüfrunden

Arbeitsfassung am 04.12.2026. Geprüfte Quelle wird je Bericht genau gebunden; der letzte Produkt-Reparaturstand ist `5e557b7`, der Test-/Dokumentationsstand `43c14bc` hat denselben Produktcode. Kein Gesamt-PASS vor dem noch ausstehenden vollständigen Test. Grundlage bleibt der unveränderte Styleguide `4e4996d`, Auswahl Peter (02.12.). Historische Befunde und fehlgeschlagene Läufe bleiben erhalten.

## Erneut umgesetzt

| ID | Konkrete Korrektur | Tatsächlicher Nachweis / verbleibende Grenze |
| --- | --- | --- |
| R2-01 | Vorhandenen Standard→Quest-Katalog für lesende Lehrkraft/Admin mit Schulfreigabe wiederhergestellt; Eltern-Hilfe bleibt. | Team und unabhängiger R2-Prüfer haben erlaubte und verweigerte lokale Rollenpfade geprüft. Keine neue Rollenregel; kein neuer Editor. |
| R2-02 | Quest-Footer enthält wieder die innere Aktionszeile der Vorlage. | Originalquelle/Geometrie und passende Breiten/Themen geprüft. Äußere Quest-Klappkarte bleibt separat offen. |
| R2-03 | Kompakte Fachpfeile übernehmen keine alten Größen-/Ausrichtungsregeln mehr. | Exaktes kanonisches Rezept; andere Pfeil-Verbraucher unverändert. |
| R2-04 | Genau vier Kopf-/Menüziele sind die in der Vorlage verlangten echten Links. | Navigation, Kindbezug, Tastatur und Modifikator-Klicks geprüft; die übrigen geforderten Buttons bleiben Buttons. |
| R2-Q01 | Belegte Veröffentlichungs-Reihenfolge des Update-Testaufbaus korrigiert. | Normale und erzwungen späte Veröffentlichung geprüft; Produkt-Updatefunktionen und Zeitgrenzen unverändert. |
| R2-F01 | Unveränderter fertiger Abgleich ersetzt offene Rückfragen nicht unnötig; bei echtem Neuaufbau bleibt der Fokus am passenden aktuellen Auslöser. | Alte Quelle verwirft die sinnvollen Gegenproben. Neue gezielte Tests grün; alle vier begrenzten Delta-Prüfer ohne neuen Fehler. Die vollständige aktuelle CI bleibt offen; drei spätere Testvoraussetzungen wurden mit wirksamen Gegenproben korrigiert. |

Die erste Runde enthält weitere Gestaltungskorrekturen nach der V4-Zuordnung. Ihre 64 überlappenden Zielzeilen sind kein Versprechen, dass alle App-Zustände identisch oder vollständig abgenommen seien. Teilumsetzungen und Sperren bleiben einzeln dokumentiert.

## Bestätigte Entscheidungen und weiterhin offene Grenzen

| ID / Bereich | Was konkret offen bleibt | Nächster benötigter Schritt |
| --- | --- | --- |
| H01 · Fachansicht/Quest-Karten | **Entschieden Peter 05.12., H01:** Ganze Karte zunächst geschlossen; innere offene Gestaltung nach Vorlage. | Bestehendes Anfangs- und Rückkehr-Leseverhalten erhalten und gezielt geprüft; kein neues Zurücksetzen. |
| H02 · manuelle Quest-Auswahl | **Entschieden Peter 05.12., H02:** Fach › Gruppe › Quest mit tatsächlichen Fokuszählungen bleibt. | Bestehende Werte/Hierarchie und kanonische Checks/Schalter erhalten; gezielte Gegenprüfung. |
| H03 · automatische Rückkehr | **Entschieden Peter 05.12., H03:** Gefüllter Hauptknopf in allen drei benannten Kontexten. | Bestätigtes Importergebnis angeglichen; manuelle Aufgabensteuerung mit/ohne Evaluation erhalten. Segmentierte Moduswahl unverändert. |
| H04 · M/E und frühere Eltern-Abschlüsse | **Entschieden Peter 05.12., H04:** Wörtliche EN-/DE-Abschlusstexte, tatsächliche M- oder E-Stufe, überall „Resume extra practice“. | Benannte Texte umgesetzt; Herkunftsvorrang, Datum, Historie und Wiederöffnungslogik erhalten. Die zusätzliche Konzeptformulierung ist nach Peters tatsächlicher Antwort ebenfalls wörtlich ersetzt; H05 bleibt offen. |
| H05 · vorhandene Zusatzinformationen | Übersichtdetails, Schul-/Standardhistorie, Zusammenfassung, einzelne Blattergebnisse und Sortierung enthalten heute echte Informationen/Funktionen ohne vollständig freigegebenes Gegenstück. | Exakten Zielort oder ausdrückliche Entfernung entscheiden; bis dahin erhalten. Keine zusätzlichen Kapitel als Ersatz erfinden. |
| H06 · Kalender | Geöffnetes Kalenderformular und native Datums-/Dateiübergabe sind nicht vollständig als Szene vorgegeben (AR2-6-04/CT-18). | Exakte fehlende Szene bzw. Native-Widget-Grenze festlegen; bestehendes Sichern erhalten. |
| H07 · Geräte | Entfernen/Absichern und weitere Geräteverwaltung sind nicht vollständig vorgegeben (AR2-6-08). | Genaue Quellenszene ergänzen; keine neue Sicherheits-/Geräteregel. |
| H08 · Profil/Schule | Bestehende Bearbeitung und spätere Zielseite sind nicht gleichbedeutend; Emoji-/Jahrgangs- und native Eingabevarianten haben nicht überall ein exaktes Gegenstück (AR2-8-01/02/05). | Vorgegebene Feldbausteine nutzen; fehlende Ablauf-/Rahmenentscheidung offenlassen. |
| H09 · Freigaben | Gleichzeitige Übersicht/Formular versus ausschließliche Formularszene ist nicht entschieden (AR2-10-01). | Vorhandenen Weg, Rechte und neutralen D.1-Text erhalten; keine A17-Zusage. |
| H10 · Evaluationsbearbeitung | Manuelle/alte Formate, Fassungen, Konflikt und Neu-Zuordnung sind durch die Quelldokument-Demo nicht vollständig spezifiziert (AR2-9-01, CT-21). | Exakte Szene je Ablauf festlegen; tatsächliche Schultexte, Korrekturen und gespeicherte Daten bewahren. |
| H11 · Export/Löschen | Nachgelagerte Dialoge und Aktionen haben nicht durchgehend einen vollständigen P11-Verbraucher (AR2-11-05). | Vorhandene Bestätigungen/Funktionen erhalten; keine zusätzliche „Öffnen“-Zwischenseite erfinden. |
| H12 · Kinder- und Zusatzszenen | Quiz/Studio/Archiv, Audio, Profilpicker, geöffnete Rechts-/Konzept-/Adminansichten und saisonale Inhalte besitzen teilweise nur passende Grundbausteine, keine vollständige kanonische Szene. | Jede Controlfamilie einzeln in der 43er-Abrechnung führen; fehlende Szenen nicht frei gestalten oder entfernen. |
| S01 · Hilfe-Themenkacheln als Links | Die kanonische Button-Kachel liefert keinen passenden Anchor-Textreset; echte Linkziele sind ausdrücklich zu erhalten. | Atlas 2 ergänzt/klärt das kanonische Anchor-Rezept. Kein App-CSS-Override und keine Umwandlung zu Buttons. |

## Getrennte Nachweise und Folgearbeiten

| ID | Offener Punkt | Einordnung |
| --- | --- | --- |
| Q01 | Gesamttest und Build des endgültigen Reparaturstands | Build ist tatsächlich geprüft: 18/18 Testinstanz-Prüfungen und verschlüsselter Originalbau mit internem Bytevergleich auf `43c14bc`. Vor dem technischen Abschluss bleibt erforderlich: bestehende vollständige Repo-CI, alle sechs Test-Shards erfolgreich und tatsächliche Fußzeilen. Kein grüner lokaler 7er-Lauf wird behauptet; alte rote Läufe bleiben erhalten. |
| Q02 | Öffentlicher Bildvergleich jeder geänderten Seite, beide Themen und 390/1280, Menü und Rückfrage | [Öffentlicher Bildvergleich](bildvergleich.md) tatsächlich erstellt: 72 Hauptpaare, 300 aktuelle App-Rohoriginale, alle langen Phasen im ZIP; exakte Breiten-/Mediengrenzen je Paar. Browser-Touchemulation und alte schmale Desktopnachweise sind getrennt ausgewiesen. Keine pauschale visuelle Abnahme; Daten synthetisch. |
| Q03 | Native Browser-Widgets und bislang ungesehene Alt-/Fehler-/Rollenfälle | Kein vollständiger App- oder Safari/iPad-Nachweis. Pro Zustandsfamilie gezielt prüfen, sobald die fehlende Vorlage/Anforderung vorliegt. |
| Q04 | Wiederherstellung mit einer echten älteren Sicherung | Eigenständige Abnahmevoraussetzung; nicht durch synthetischen Test oder Screenshot erledigt. |
| O01 | PDF-Minuszeichen U+2212 wird als Fragezeichen ausgegeben | Auf alter und neuer Quelle belegt; eigener Produktfehler außerhalb dieses Gestaltungsauftrags. |
| A01 | Menschliche Abnahme und Veröffentlichung | Claude prüft nach bestehendem Auftrag; danach Peters Merge-Ja. Dieser Auftrag behauptet keine Freigabe zur Veröffentlichung. |


Die [43 einzeln abgegrenzten Controlfamilien](controlfamilien.md) trennen die tatsächlich untersuchten Verbraucher von fehlenden Szenen und unverändertem Bestand. Frühere Zieltabellen enthalten außerdem alle 64 Strukturzeilen und 40 Controltypen; deren historische Standangaben werden nicht als neue Einzelabnahme ausgegeben.


Nachtrag 05.12.2026: Die [H01–H04-Ergänzung](h0104.md) setzt die gemergte Auftrags-Ergänzung aus PR #388 im selben PR #387 und ohne Versionssprung um. Der frühere f610-Bild-/Teststand bleibt historisch; die Ergänzung bekommt eigene gezielte Nachweise und reguläre vollständige CI. Eine technische Gegenprüfung ist keine Claude-Abnahme; eine solche wird hier nicht behauptet.
