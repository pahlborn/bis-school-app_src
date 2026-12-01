# Paket 3, Schritt 1 · elf Nachbesserungen

Auftrag BQ-PAKET3-S1-FIX-20261201; Ziel 0.161.1-beta. Leitbild Grundsätze 1, 11 und 12. Leitsprache amerikanisches Englisch, Deutsch als Übersetzung. Keine Umsetzung von Paket 3, Schritt 2/3 oder v2.

## Navigationsbestand und Umsetzung

| Bestehender Weg | Route / Erhalt |
| --- | --- |
| Erwachsenenübersicht → Fach oder einzelne Quest | `#eltern/fach/<fach>[/<quest>]`; passende Quest gezielt offen, tatsächlicher Rückweg mit Zustand |
| Kopf → Hilfe / Einstellungen | `#eltern/hilfe`, `#eltern/einstellungen[/<abschnitt>]`; jeder Ursprung bleibt in der History |
| Hilfethema → Konzept | `#eltern/konzept/<passage>`; vorhandener Absatz und notwendige Vorfahren werden geöffnet |
| Hilfe → Profil, Kalender, Familie, Geräte, Freigaben, Sicherung | bestehende Einstellungsabschnitte; keine zweite Navigationsebene oder neue Formulare |
| Hilfe → Evaluations / Lernbereichskatalog | vorhandenes Schulkapitel, Ziel gezielt geöffnet; bestehende Freigabegrenze |
| Hilfe → Fokus / Freigaben aller Fächer | vorhandenes erstes Fach und vorhandene Steuerung; Rückweg zur Hilfe |
| Quest → Evaluation | `#eltern/evaluation/<standard>`; aktuelle zuständige Evaluation und Schulzeile |
| Übersicht → Konzept, Unterstützung, Administration, Evaluations, Blätter | bestehende Kapitel, gleiche Rollenbedingungen; gezielte Kapitelroute `#eltern/kapitel/<id>` |
| Konto / Familie / Geräte → vorhandene Dialogschritte | nur lokale Darstellungssnapshots; Browser-/App-Rückweg, abgeschlossene Dialogketten werden nicht erneut als offene Aktionen angeboten |
| Aufgaben ansehen → Ende / Abbruch / Browser-Zurück | Ursprung mit Quest-/Unterabschnitten und Leseposition; bestehender Schreibschutz bleibt |
| Kind → Fach / Runde / Studio / Hilfe | lokale `#kind`-Leserouten; reale Kinderdarstellung bleibt, Rückkehr mit Leseposition; Darstellungssnapshots sind an das aktuelle Kindkonto gebunden |
| Direktlink / erneute Anmeldung | bestehendes Login/PIN bleibt erforderlich; ein History-Eintrag verleiht keine Berechtigung |
| Sprache wechseln | offene Abschnitte und entsprechender Inhaltsanker, einschließlich unterschiedlicher Texthöhen |

Appgenerierte Erwachsenen-href enthalten den vorhandenen zufälligen Kind-Identifier im lokalen Fragmentparameter `?kind=…`, bevor ein Klick erfolgt. Reload und neuer Tab verwenden exakt dieses Ziel; ein nicht mehr zugänglicher expliziter Kindbezug führt zur neutralen Nicht-verfügbar-Ansicht. Manuell kindlose Routen wählen weiterhin den bestehenden berechtigten Standard. History-State enthält nur technische Kennungen und Vorschau-Flags. Darstellungszustände bleiben im Arbeitsspeicher der Sitzung; keine Antworten, Formularfelder, Schlüssel oder neue Logdateien. Nach Sperren/Abmelden werden Erwachsenen-Snapshots verworfen. Bei Rückkehr werden Daten und Diagnoserechte neu aus dem aktuellen Konto gelesen. Ein Neuladen benutzt die sichere Direktlinkroute; es stellt keine frühere Berechtigung wieder her.

## Prüfliste für Peter

1. Bei erneutem Besuch ohne Übung steht der neutrale Satz ohne Wertung; Markenkopf und bestehendes Motto sind sichtbar.
2. Kapitel, Unterkapitel und Hilfe starten geschlossen; alle kleinen Pfeile ohne farbige Fläche sind per Touch und Tastatur bedienbar.
3. Geschlossene Quest-Karten zeigen Titel, Beschreibung, Fokus und Wachstumsstand; geöffnet sind alle bisherigen Angaben und Aktionen erreichbar.
4. Hilfe öffnen, FAQ und Vertiefung aufklappen, Thema folgen; Browser-Zurück/Vorwärts und App-Zurück erhalten die tatsächliche Herkunft, offene Abschnitte und Leseposition.
5. Dasselbe über Einstellungen, Profil/Familie/Geräte, Konzept, Evaluations und Fach/Quest prüfen. Kind-/Rollenkontext muss stimmen. Bei zwei Kindern bewusst das andere Kind wählen, einen tatsächlichen Fachlink kopieren und exakt dieses href nach Reload/im neuen Tab öffnen; ein anderer Elternteil darf darüber keine fremden Daten oder Vorschau sehen.
6. Aufgaben ansehen: beenden, abbrechen und mit Browser-Zurück verlassen; Questzustand und Leseposition bleiben, Kinderstand und Sterne ändern sich nicht.
7. Hilfe zeigt alle bisherigen Abschnitte und Fragen. Themenlinks haben eindeutige Titel/Untertitel und konkrete vorhandene Ziele; Evaluations-Vertiefung und Daten/Sicherheit bleiben ohne passendes Konzeptziel ohne Link.
8. BQ-1001 ohne Fehler: kein Wiederholungs-Knopf in der allgemeinen Hilfe. Mit wirklichem Fehler: Wiederholung an der aktuellen Warnstelle. Nach Behebung oder Rechteverlust darf ein alter Knopf nicht neu laden oder löschen.
9. In einem längeren offenen Abschnitt English ↔ Deutsch wechseln: derselbe Inhalt bleibt sichtbar. Auch auf kleinem Handy und Tablet im Hoch-/Querformat prüfen.
10. Bei BQ-3002 zeigen „Details und Lösung“ vorhandenen Grund/Zeitpunkt, ehrlichen unbekannten Behebungsstatus und passenden Adminweg. Nach erfolgreichem Abgleich bleibt der historische Datensatz erhalten. Die aktuelle echte Mitgliedschaft genügt für eigene Diagnosebereiche auch ohne schon geladenen lokalen Kindinhalt. Fremde Konten/entzogene Freigaben dürfen keine Details zeigen.

Automatisierte Belege: `tests/paket3-nachbesserung.test.mjs`, `tests/paket3-nachbesserung-modern.test.mjs`, `tests/module/syncdiagnose.test.mjs`; bestehende Paket-3-Vorschau-/Rollen-/Lernlogik- und Sicherheitsprüfungen bleiben wirksam. Die neuen Tests verwenden ausschließlich künstliche lokale Profile und sperren externe Anfragen. Physisches Safari/iPad und Peters konkreter Ablehnungseintrag sind nicht getestet. Exakte Commit-/Laufnachweise stehen im begleitenden Entwicklungsbericht; diese Liste behauptet keine unabhängige Abnahme.
