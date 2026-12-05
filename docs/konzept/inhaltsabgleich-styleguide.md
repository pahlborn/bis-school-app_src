# Inhaltsabgleich: Elternbereich der App gegen den Styleguide

Stand 05.12.2026 · erstellt von Claude · Grundlage für Lieferung 4 des Styleguides (Atlas 2).

**Regel (Peter, 05.12.2026):** Der Styleguide enthält alle relevanten Inhalte der App. Was nicht im Styleguide steht, wird nicht gebaut. Bis der Styleguide ergänzt ist, bleibt in der App alles, wie es ist.

**Umfang:** Elternbereich einschließlich der Ansichten von Lehrkraft und Admin. Der Kinderbereich ist nicht Teil dieses Abgleichs (inhaltlich nicht überarbeitet; Paket 4 ändert ihn ohnehin).

**Quellen:** App im Stand von PR #387 (`f61022e`), alle Darstellungsfunktionen des Elternbereichs in `index.html` und `src/module/`, dazu die tatsächlich angezeigten Texte aller Seiten mit synthetischen Daten. Styleguide im Stand `main` (`4e4996d`), Seiten 1–16 in „Auswahl Peter“, alle Klappbereiche und alle umschaltbaren Zustände geöffnet.

**Einstufung:**
- **aufnehmen**: in der App vorhanden, relevant, fehlt im Styleguide. Atlas 2 ergänzt es.
- **entfällt**: in der App vorhanden, aber doppelt (Ort genannt) oder überholt. Der Styleguide bekommt es nicht; die App verliert es, wenn Atlas 1 später angleicht.
- **anpassen**: im Styleguide vorhanden, aber veraltet gegenüber einer Entscheidung Peters.

Nicht aufgeführt ist, was schon übereinstimmt.

## Seitenübergreifend

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| G1 | Laden des Elternbereichs: „⏳ Der Lernstand Ihrer Kinder wird noch geladen …“, Fehler „Lernstand konnte nicht geladen werden“ mit „Erneut versuchen“ (BQ-3001) | aufnehmen | eigener Zustand jeder Seite |
| G2 | „Dieses Kind ist in dieser Ansicht nicht verfügbar …“ und „Der Lernstand dieses Kindes ist auf diesem Gerät nicht verfügbar …“ | aufnehmen | Zustand bei Kindwechsel und auf neuen Geräten |
| G3 | Kinderliste in der Kopfzeile: Abschnitt „Testkinder“, Hinweis „keine Daten Ihrer Kinder auf diesem Gerät“ | aufnehmen | |
| G4 | Testdaten-Zeile „Hier stehen Testdaten.“ mit „Als Testkind spielen“ und „Zurück zu echten Daten“ | aufnehmen | |
| G5 | Lehrkraft-Ansicht: Zeile „Lehrkraft-Ansicht · nur lesend · Freigabe bis …“, Menü ohne ⚙, Übersicht ohne Kind („Ihnen ist noch kein Kind zugeordnet“, „Noch keine Freigabe …“, „Meine Kinder“) | aufnehmen | Auftrag Teil 3, Punkt 3; heute ohne Vorlage |
| G6 | Admin: Kapitel „🛠 Administration“ mit Elternteil einladen, Kontenübersicht (Benutzername, Rolle Kind/Erwachsen/Lehrkraft/Testkind, zuletzt auf diesem Gerät), Zugangsdaten und Geräte, Daten exportieren und löschen, Versions- und Releaseinformationen (Releasedokumentation, Big Quest-Version) | aufnehmen | eigene Seite „Administration“, erreichbar über das Menü nur für den Admin |
| G7 | „Sperren“ in der Kopfzeile | aufnehmen | Bedienelement ohne Vorlage |
| G8 | Nach Passwortänderung: „Passwort geändert. Sie sind jetzt angemeldet.“ und Wiederherstellungscode sichern mit „Später“ | aufnehmen | |
| G9 | Zugang verloren (BQ-2001): Anmeldung mit neuem Passwort | aufnehmen | nur als Eintrag in der Hilfe vorhanden, nicht als Ablauf |
| G10 | Zurück-Knöpfe „← Zurück“, „← Alle Fächer“ | entfällt | Styleguide: „‹ Übersicht“ bzw. „‹ Zurück“ |

## Seite 1 · Übersicht

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 1.1 | Hinweis „Datenumzug nicht abgeschlossen · Ansehen“ | aufnehmen | Schutz bei älteren Daten |
| 1.2 | Hinweis „👋 Neu hier? Erste Schritte“ | aufnehmen | führt zur Hilfe |
| 1.3 | Hinweis „📄 Blatt … ist noch offen. Ihr Kind trägt die Antworten selbst ein … · Stand ansehen“ | aufnehmen | |
| 1.4 | Ruhige Zeile bei Manuell: „🎯 Aufgaben wählen Sie selbst · Anpassen ›“ | aufnehmen | Styleguide zeigt nur Automatisch |
| 1.5 | „Auf einen Blick“: Zustände „erster Besuch“ und „Seit Ihrem letzten Besuch wurde nicht geübt.“ | aufnehmen | |
| 1.6 | „Details zum Übungsstand“ (alte Fachzeilen, Zusammenfassung) | entfällt | doppelt: Stand je Quest in der Fachzeile, Schule in der Fachansicht, Fokus in der Aufgabensteuerung, „Braucht Unterstützung“ = „Daran arbeiten wir“ |
| 1.7 | Kapitel „📖 Das Konzept von Big Quest“ auf der Übersicht (Grundidee, Aufbau, So lernt das Kind, Helfen wie die Schule, Wie Big Quest einstuft, Learning goals erreichen, Genaue Schwellen, Herkunft der Aufgaben, Quellen) | aufnehmen als **neue Seite 17 „Das Konzept von Big Quest“**, nicht mehr auf der Übersicht | Ziel von „Mehr erfahren“ (Hilfe) und „Leitgedanken lesen ›“ (Seite 16); Übersicht bleibt schlank (Peter 03.12.) |
| 1.8 | Kapitel „🤝 So unterstützen Sie Ihr Kind“ auf der Übersicht | entfällt auf der Übersicht; Inhalt wandert in die Hilfe-Antwort „Wie kann ich mein Kind unterstützen?“ | heute zweimal mit verschiedenem Umfang; ein Ort |

## Seite 2 · Fachansicht

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 2.1 | Block „🏫 Aus der Schule“: Tabelle Standard · Bewertung · Datum · frühere Bewertung · Quests | entfällt | doppelt: Bewertung je Quest in der Quest-Karte mit „Evaluation TT.MM. ›“, vollständig in den Details der Evaluation (Seite 5); frühere Bewertung kommt nicht vor (Peter 05.12.) |
| 2.2 | Block „Aus der Schule“: nächste Schritte der Lehrkraft, „Daraus im automatischen Fokus“, ATL bei Me as a Learner | entfällt | doppelt: Details der Evaluation (Seite 5) |
| 2.3 | Lernverlauf eines Learning goals im Detail: sechs Punkte ✓ / × / ?, Gruppen, Legende, „Zuletzt wackelt es“ | aufnehmen in die Quest-Karte (geöffneter Zustand) | Styleguide zeigt nur „Gehalten: 5 von 6“; der Nachweis gehört zur Nachvollziehbarkeit (Leitbild 12) |
| 2.4 | „Zusammenfassung zum Fach“ | entfällt | doppelt: Quest-Karten zeigen Stand, Unterstützungsbedarf und „noch nicht geübt“ |
| 2.5 | „👀 Aufgaben ansehen“: Vorschau mit Hinweis „So sieht [Name] diese Aufgaben. Ihre Antworten werden nicht gespeichert.“ | aufnehmen (Hinweiszeile in der Vorschau) | Knopf vorhanden, Zustand fehlt |
| 2.6 | „📄 Übungsblatt“: Dialog mit Druckansicht | aufnehmen | Knopf vorhanden, Dialog fehlt |

## Seite 3 · Hilfe

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 3.1 | Weitere Meldungen BQ-5001, BQ-5002, BQ-5003, BQ-3001, BQ-3002 | ✓ über denselben Baustein | im PR einmal mit allen Nummern zeigen |
| 3.2 | Antwort „Wie kann ich mein Kind unterstützen?“ | anpassen | nimmt den Inhalt aus 1.8 auf (Vorschlag 2–3 Runden pro Woche, Kalender-Erinnerung, fünf Hinweise) |

## Seiten 4 und 14 · Aufgabensteuerung

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 4.1 | Quests manuell auswählen: Me as a Learner und Events, Studio-Zeilen („Lese-Studio · Studio · immer verfügbar“), Satz „Me as a Learner und Events sind immer frei …“ | aufnehmen | Auftrag Paket 3, Schritt 2, Punkt 6 |
| 4.2 | Leere Zustände: keine Evaluation, „3 · Abgeschlossen“ leer, „Noch kein Übungsblatt …“ | aufnehmen | |
| 4.3 | Übungsblatt aufgeklappt: Ergebnis je Frage | aufnehmen | einziger Ort für Ergebnisse einzelner Fragen |
| 4.4 | H01–H04 (Entscheidungen 05.12.) | anpassen | Quest-Karten geschlossen zeigen; „Zu Automatisch wechseln“ überall `primary`; neue Texte H04 |

## Seite 5 · Evaluations

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 5.1 | Feld „Sortieren“ (Datum, Fach, Einstufung) | entfällt | Fach als Filter vorhanden, Einstufung über „Nur mit C oder RS“, Liste nach Datum |
| 5.2 | Zeile „Stand der Daten … · neueste Evaluation … Einstufungen der Lehrkraft; Ihr Kind sieht sie nicht.“ | aufnehmen | |
| 5.3 | Details: Instructions, Teacher feedback, Quellenbelege, Assessment Criteria (Lehrkraft / Selbsteinschätzung), Spalte „Big Quest“ je Standard, „Übt in Big Quest“ | aufnehmen | |
| 5.4 | Fassungsverlauf einer korrigierten Evaluation; Abgleichstatus „Lokal gespeichert · Abgleich ausstehend“ | aufnehmen | |
| 5.5 | Neu-Zuordnung eines Kriteriums zu einem Bereich | aufnehmen | |

## Seite 6 · Einstellungen

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 6.1 | Kalender-Erinnerung geöffnet: Wochentage Mo–So, Uhrzeit, Erinnerungstext, „Kalenderdatei herunterladen“, Rückfrage beim Verlassen | aufnehmen | |
| 6.2 | Meine Geräte geöffnet: eigene Geräte mit „seit … · zuletzt …“, Geräte des Kindes, „Noch kein Abgleich …“, „Zugang neu absichern“ | aufnehmen | |
| 6.3 | Gerät verbinden (Verbindungslink, „Link kopieren“), Gerät entfernen mit Rückfrage, eigenes Gerät entfernen | aufnehmen | |
| 6.4 | Abgleicheinträge nicht übernommen (BQ-3002): Liste mit Eintrag, Zeitpunkt, Grund, Auswirkung, technische Diagnose für den Admin | aufnehmen | |

## Seite 7 · Familie

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 7.1 | Einladung: „Einladung sichern“ statt „Als E-Mail-Entwurf sichern“, Text der Rückfrage | anpassen | Entscheidung 03.12. (Ergänzung Teil 3) |
| 7.2 | Einladung: Felder „Anzeigename (optional)“ und „Einladungssprache“ | aufnehmen | |
| 7.3 | Neues Passwort für ein Kind: Rückfrage „Jetzt neues Passwort für …?“, „Ja, Start-QR-Code zeigen“ / „Später“, Start-QR-Code „Gilt einmal, bis … Nur persönlich zeigen.“ | aufnehmen | |
| 7.4 | Daten eines Kindes (📄) und Löschen (🗑️): Abläufe mit Bestätigung | aufnehmen | Knöpfe vorhanden, Abläufe fehlen |
| 7.5 | „✓ [Name] ist angemeldet und gehört zur Familie.“ | aufnehmen | |

## Seite 8 · Profil und Schule

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 8.1 | Geburtstag mit Tag und Monat | aufnehmen | Entscheidung Peter 30.11. (nur Tag und Monat) |
| 8.2 | Hinweis „Trägt Ihr Kind unter „My school“ ein – oder Sie hier …“ und „Noch nicht eingetragen.“ | aufnehmen | |

## Seite 9 · Evaluation übernehmen

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 9.1 | Selbst eintragen: Titel, Datum, Fach, Arbeitsanweisung, Lehrkraft-Rückmeldung, Kriterien mit Einstufung und Bereich, „Kriterium hinzufügen“ / „entfernen“, „Vorschau anzeigen“, „Bearbeiten“ | aufnehmen | einziger Weg ohne Claude |
| 9.2 | Hinweis, wenn Claude nicht verfügbar ist, und „Oder tragen Sie die Angaben unten selbst ein. Dabei wird nichts an Claude gesendet.“ | aufnehmen | |
| 9.3 | Korrigieren einer übernommenen Evaluation | aufnehmen | Knopf vorhanden, Ablauf fehlt |

## Seite 11 · Sicherung & Daten

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 11.1 | „Daten exportieren und löschen“: tatsächlicher Inhalt statt der Platzhalterzeile „Öffnen“ | aufnehmen | Auftrag Lieferung 3, F.2 hatte die Zeile nur als Platzhalter vorgesehen |
| 11.2 | Fehler beim Zurückspielen (BQ-5001, BQ-5002, BQ-5003) an Ort und Stelle | aufnehmen | |

## Seite 16 · Über Big Quest

| Nr. | Inhalt in der App | Einstufung | Begründung |
|---|---|---|---|
| 16.1 | „Fremde Programmteile“ (QR-Leser, Lizenz, Mitwirkende) | aufnehmen | Lizenzpflicht |
| 16.2 | Datenschutz, Impressum, Hinweis zu Big Quest geöffnet | aufnehmen | Inhalt heute „Wird ergänzt.“; Szene mit Platzhalter |

## Seite 10 · Freigaben

Kein fehlender Inhalt. Der Styleguide zeigt Übersicht und Formular als getrennte Schritte; die App zeigt beide zugleich. Es gilt der Styleguide (Rückfrage H09 aus PR #387 damit beantwortet). Der Satz „Nur Lehrkräfte und der Admin können eine Freigabe bekommen.“ bleibt bis A17 außerhalb der App (Auftrag Teil 3, Punkt 6).

## Nicht Teil dieses Abgleichs

Seiten 12, 13 und 15 (Kinderbereich).
