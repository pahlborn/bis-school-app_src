# [BQ:456-D-06:QA:QA_REPORT:V1] · Vorherprobe

## 1 · Prüfstand und Auftrag
18.12.2026 · Atlas1-BQ → /root/sentinel_d06 · BQ:456:D-06:R02 · BQ-UI-010 D · PI 07 Orientierung und Hilfe · BQ-PI07-E01 Navigation · Story D-06 · D06-04 und D06-05 · A01-01/02 P1. Ziel unverändert nach #456, Kommentare 7849572043 und 7850049067. Eltern wählen selbst, wie sie eine nicht erreichbare Ansicht verlassen. Eine angebotene Aktion darf einen ungespeicherten Entwurf nur nach bewusster Entscheidung verwerfen. Ein Entzug sperrt die Daten. Maßstab #493 Kommentar 7850044866.

Entwicklungsbegleitende Agentenprobe, keine Mitarbeit an #493 oder A01 vor diesem Auftrag. Empfang um 19:12:19 UTC laut Systemuhr. Vor Beginn 20 Prüfsummen aus ref/SHA256SUMS bestätigt. Persönliche Skills qa-agent-sentinel samt qa-contract und bq-sentinel Skillrevision 1 mit QP01 R01 gelesen. REGISTER R05 ac537987 mit R03 e079b456 verglichen. Startregeln und §3, ATLAS-EL R03 6b321cdf, Rollen-R01a, BQ-AGENTS, Textleitlinie mit aktueller Namensregel und Auftrag mit Profilergänzung 7850612016 berücksichtigt. Relevante Stellen in Gesamtstyleguide R07.30 bab4dd58 (PI 07, E01) und R07.30-D06.diff (Seiten 19 und 3) als Verhaltensbezug, Gestaltung getrennt bei Nova. Die vorliegende Probe gilt für Funktion und Navigation.

Ausgangsstand pahlborn/bis-school-app_src #493 f472468c36d8c74da803605ded60cfc5d11d6b3c, von Atlas1-BQ bereitgestellt, lokaler abgetrennter Arbeitsbaum vor. Basis #492 f12f53c5. package.json 0.166.12-beta. SHA-256 index.html 31df56faf593d2d4440c3b7846f8271f8cf7633cf229a16043e94641b37eca0c. Node 22.24.0, Playwright 1.56.1, Chromium 141.0.7390.37 headless Linux, 820 × 844 CSS-Pixel, DE und US, je Fall neuer Offline-Kontext mit Touch-Emulation.

## 2 · Urteil
**FAIL.** A01-01 und A01-02 reproduziert. Der falsche Erfolgsstatus nach abgebrochenem Wechsel tritt mit Maus und Tastatur auf.

## 3 · Abdeckung
Elternrolle, je 39 Bedienfälle in DE und US. Varianten mit vorbereiteter Antwort Abbrechen und Bestätigen zählen als getrennte Testfälle. Wo die App keine Rückfrage zeigte, liefern beide denselben Fehler und belegen keine ausgeführte Bestätigung. Ausgangsdaten und Rollenwechsel im Test sind ausdrücklich synthetisch. Gemeinsame Gesamtregression, A02, #483, N01 und Produktänderungen sind ausgeschlossen.

## 4 · Prüfmatrix
Jeweils derselbe Befund für beide Sprachen. Die Zeilen beziehen sich auf vor05.jsonl DE. Für US jeweils 39 addieren. Pro Test stehen Eingaben, zurückgelesene Übungsdaten, Ereignisse mit Ziel-ID, Berechtigung und Fokus, Zielroute, Dialogantworten, Zustände und Einzelurteile im zugehörigen Datensatz.

| Kriterium und Fall | Zeilen DE | Status | Handlung und Soll-Ist-Abgleich |
|---|---|---|---|
| A01-01 H1/H2 | 2, 6 | failed | Nach Wiederfreigabe von alt0 bleibt der Entwurf bis zur Kopfzeilenhilfe erhalten. Dort verschwindet er ohne Dialog. Bei Rückkehr ist der Titel weg. |
| A01-01 R1/T2 | 3, 33 | failed | Wechsel zu wieder verfügbarem alt1 über erneute Prüfung mit Klick bzw. Tab, Tab, Enter abbrechen. Titel und alt0 bleiben. Fokus landet auf einer falschen Erfolgsmeldung. |
| A01-01 R2 | 7 | passed | Bestätigter Wechsel öffnet genau die Übersicht von alt1. Der Titel ist verworfen, Fokus auf der Erfolgsmeldung. |
| D06-04 D1/D2 | 4, 8 | passed | Alternative alt1 in der aufgeklappten Liste. Abbruch erhält Entwurf und Fokus auf der Option, Bestätigung wechselt und fokussiert die Überschrift. |
| D06-04 P1/P2/T1 | 5, 9, 32 | passed | Über die Kopfzeile wechseln. Abbruch mit Klick oder emuliertem Touch erhält alt0, Eingabe und Fokus. Bestätigung wechselt zu alt1. |
| A01-02 U1/U8 | 10, 17 | failed | Zweites Fragezeichen vor kind=dead. Nach Entzug automatische Wahl von alt1, ohne Entzug weiter alt0. Beide Male stiller Verlust statt BQ-2007. |
| A01-02 U2/U3/U9 | 11, 12, 18 | passed | Leerer Wert für x oder kodiertes Fragezeichen. BQ-2007 fokussiert, keine Auswahl, Titel bei Rückkehr erhalten. |
| A01-02 U4/U5 | 13, 14 | failed | Leeres bzw. doppeltes kind mit zusätzlichem Fragezeichen. BQ-2002 fehlt. U4 verliert den Titel, U5 fragt trotz ungültigen Ziels nach Wechsel und erhält den Titel nach Abbruch. |
| A01-02 U6/U7 | 15, 16 | passed | Doppeltes kind ohne zusätzliches Fragezeichen ergibt BQ-2002. Unbekannte einzelne ID mit Fragezeichen ergibt BQ-2007. Keine implizite Wahl. |
| D06-05 L1/L2 | 19, 20 | passed | Gesperrt über Tab/Enter zur offenen BQ-2007-Hilfe und zurück, erneut prüfen. Alternative nach Listenöffnung entzogen. Kein Wechsel, gesperrte Daten verborgen, Fokus auf Meldung. |
| D06-04 E1/E2/E3/E5/E6 | 21, 22, 23, 25, 26 | failed | Kopfzeilenhilfe, Menü → Aufgabensteuerung, „‹ Evaluations“, Menü → Über Big Quest und Direktwechsel zur eigenen Übersicht löschen den Titel ohne Rückfrage. |
| D06-04 E4/E7/E8 | 24, 27, 34 | passed | Sprache wechseln, eigenes Profil erneut wählen, allgemeine Hilfe bei fortbestehender Sperre abbrechen. Titel und Kontext erhalten. Gesperrte Daten bleiben verborgen. |
| D06-05 S1 | 28 | passed | Abgleich bei aktivem Titel. Ausstehend, bestätigt, eine zurückgewiesene Meldung, Offline-Fehler, erneute Bestätigung. Sowohl Statuswechsel als auch unveränderter Titel und Fokus beobachtet. |
| D06-04 S2 | 29 | failed | Aufgabensteuerung vor Abgleich drücken, nach Bestätigung loslassen. Identisches Ziel, genau ein Wechsel, aber stiller Entwurfsverlust. |
| D06-05 S3/S4 | 30, 31 | passed | Rechteentzug zwischen Drücken und Loslassen sperrt Daten und verhindert Wechsel. Ohne Eingabe bleibt das Menü offen und der Fokus erhalten. |
| D06-04 X1/X2 | 35, 38 | failed | Freiwilliges Abmelden über den Kopf schließt die Sitzung ohne Nachfrage. Der Titel ist gelöscht. Erwartung zum freiwilligen Verlassen aus Auftrag R02 abgeleitet. Eine erzwungene Sperre darf nie warten. |
| D06-04 B1/B2 | 36, 39 | failed | Browser-Zurück zur Übersicht desselben Profils löscht den Titel ohne Nachfrage. |
| A01-02 V1/V2 | 37, 40 | failed | Zweites Fragezeichen vor gültigem kind=alt1. Keine Rückfrage, alt0 bleibt gewählt, Titel verloren. |

## 5 · Ausführungsprotokoll
Aus dem Verzeichnis dieses Berichts mit freiem Ausgabenamen ausführbar. Das Skript lehnt abweichenden Stand und lokale Änderungen vor dem Lauf ab. Für einen Wiederholungslauf den letzten Parameter ersetzen. Vor einer neuen Revision deren SHA und Quellordner ausdrücklich festlegen.

```bash
PATH=/workspace/work/tools/node_modules/.bin:$PATH \
PLAYWRIGHT_BROWSERS_PATH=/workspace/work/browsers \
BQ_CHROMIUM=/workspace/work/browsers/chromium_headless_shell-1194/chrome-linux/headless_shell \
python3 /workspace/work/r433/reap.py node qa.mjs ../vor f472468c36d8c74da803605ded60cfc5d11d6b3c vor05
```

Der Hash des Skripts ist identisch zu vor05.mjs. appLesen baut alle Testmodule im Speicher zusammen. Die lokale Original-CSS samt eingebetteten Schriften wird aus dem Arbeitsbaum geliefert. Der Browser bleibt offline. Keine nachgebaute Übersicht, kein Austausch von Navigation, Formular, Entwurf, Dialog oder Zugriffskontrolle parentKidAccess. Die synthetische Familienzuordnung, angemeldete Sitzung und Transportantwort ersetzen Anmeldung, Schlüssel und Datenabruf. In S1–S4 verwendet die App ihre eigene Abgleichsteuerung mit blockiertem und dann aufgelöstem Promise. Die synthetische Zurückweisung mit Grund rolle-darf-nicht kommt über den Berichtsweg in die Anzeige. Eine Offline-Ablehnung ist ein getrennter Schritt.

Der Zeitpunkt im Browser ist fest auf 18.12.2026 12:05 UTC gestellt. Laufzeiten im Protokoll stammen von der Node-Systemuhr. Elternkonto p_synthparent mit Profilen alt1, alt0 und alt2, jeweils eigene Übung numbers am 15.12.2026, Level 1, erster Versuch richtig ohne Hilfe, eindeutige qid. Zusätzlich zu ev sind attempts direkt über kidRead verifiziert. S1–S4 verwenden die Präfixe p_ für die Bereichsprüfung des Abgleichs. In jedem Fall über „Evaluation übernehmen“ das echte Formular öffnen und SYNTHETIC-EVAL-456 im Titelfeld eingeben. Keine Nachsteuerung des Fokus.

Verbindliche Vorherprobe vor05 am 18.12.2026 laut Header und Footer 19:19:23.107–19:20:15.224 UTC. Gesamtdauer einschließlich Browserstart 52,522 Sekunden. Exit 1. **78/78 ausgeführt, 38 passed, 40 failed, 0 blocked, 0 invalid, 0 not tested innerhalb dieser Matrix**. Je Sprache 19 bestanden und 20 fehlgeschlagen. Die Liste der Einzelurteile stimmt für jedes Sprachpaar überein. Alle 78 CSS-Nachweise umfassen 546 Regeln. Keine pageerror-Ereignisse, keine eventErrors oder blockierten Restabrufe. SHA-256 des Skripts 7d56961102414fc13b1a1edff7f46c99f38f281216ea56f44032c2f75f4f831a und der Rohdaten 206edf38a41e8eb72916c8254a1e516e43ba2e0a8aa7945754bcc4050fc97aaf. Vollständige Prüfsummen von Eingangsdatensatz, Bundle, Browserfassung und CSS in den Rohdaten.

**Erstläufe und Änderungen am Prüfverfahren.** Jede genannte Kennung besitzt das ursprüngliche Skript und JSONL-Protokoll. Kein Ersatz eines Erstfehlers durch einen Wiederholungslauf.

- setup01 · 2 ungültige Einrichtungsproben. Kurze IDs im simulierten Abgleich scheitern an bereichName. setup02 · Zwei Einrichtungsproben mit p_-Präfix, beide ohne JS-Fehler, kein Abnahmeergebnis.
- vor01 · Erster Durchlauf mit ev. 7 bestanden, 5 fehlgeschlagen, 1 ungültig. Nach Abbruch des in U5 fälschlich angebotenen Wechsels stand bereits die Ausgangsroute in der Adresszeile. Die Probe wartete auf ein neues hashchange derselben Route. Prozess um 19:16:29 UTC beendet, Exit 1, kein regulärer Footer. Bei identischer Route ab vor02 unmittelbar aktuellen Zustand prüfen, sonst hashchange begrenzt abwarten. Ergänzt um attempts und Abgleich mit den tatsächlich ausgelesenen Daten.
- vor02 · 32 passed, 26 failed, 2 invalid im Skript. In L2 war die Öffnungsaktualisierung bei Entzug noch ausstehend und entfernte die Option vor dem Klick. In S2/S3 traf der DE-Mausdruck den Menübehälter, daher beide DE-Aussagen zur begonnenen Auswahl ungültig. Zuständig für diese Messfehler ist Sentinel. Ab vor03 auf das tatsächlich abgeschlossene toggle warten. Vor Drücken per Maus auf das Ziel fahren und Zielidentität am pointerdown kontrollieren. Kein künstliches Nachöffnen, kein Fokusaufruf.
- vor03 · 38 passed und 28 failed. S2 erreicht genau einmal das Ziel, scheitert am Verlust des Titels. vor04 · 12 failed, ergänzende Prüfungen zu Abmeldung, Browser-Zurück und gültigem Ziel hinter zweitem Fragezeichen. Bis hier wurde die externe Datei styleguide/bausteine.css vom Offline-Adapter blockiert. Die Offline-Ausführung vor05 verwendet beide Gruppen mit lokal aus dem Prüfstand geladener CSS und nachgewiesenen Regeln. Browser-Zurück wird bis hashchange beobachtet. Navigation und Entwurfsschutz in S2 getrennt beurteilt. Alle fehlgeschlagenen Fälle aus vor03 und vor04 treten erneut auf.

## 6 · Reproduktion und Auswirkung
**A01-01.** Bei offenem Titel in #eltern/evaluations?kind=alt0 die synthetische Zuordnung sperren, #eltern?kind=alt0 aufrufen, wieder zulassen und „Erneut prüfen“ anklicken. Die Erfolgsmeldung ist hier berechtigt. Erst „Hilfe“ im Kopf löscht ohne Nachfrage. Auf der noch gesperrten Route kann dieselbe Hilfe abgebrochen werden. Für R1 stattdessen alt1 sperren und wieder freigeben. Die Rückfrage beim erneuten Prüfen abbrechen. Der Fokus springt auf „Die Ansicht ist wieder verfügbar.“ oder „The view is available again.“, obwohl alt1 nicht geöffnet wurde.

**A01-02.** Bei gleichem Entwurf alt0 sperren und #eltern?x=?&kind=dead aufrufen. Alias1 wird ausgewählt, der Titel geht ohne Nachfrage verloren. Bei #eltern?x=&kind=dead erfolgt stattdessen eine Sperrmeldung. Auch mit weiterhin zugänglichem alt0 verschwindet der Entwurf, obwohl kein Wechsel nötig wäre. Dies belegt keine unberechtigte Einsicht in fremde Daten.

## 7 · Regression und Kompatibilität
Wiederholte Prüfungen mit und ohne aktuelle Berechtigung und mit alternativen Bedienwegen. Geschützte Daten wurden in den geprüften Sperrzuständen nicht sichtbar. Fokusprüfung basiert auf wirklichem aktivem Element, sichtbarem Ausschnitt und DOM-Identität. Vollständige Fokusrahmen, Pixeldarstellung, 320 px und gestalterische Abnahme separat bei Nova.

## 8 · Integrität
Arbeitsbaum vor und nach vor05 sauber, unveränderter Commit und identische HTML-Prüfsumme. Pro Fall isolierter Kontext geschlossen, Browser beendet. Kein externes Schreiben. Alle Testdateien liegen unter sentinel. Kein Deployment und keine Änderung an App, Git oder GitHub.

## 9 · Grenzen
Die synthetische Zuordnung ist kein reales Familienkonto oder Nachweis der Schlüsselprüfung. Der lokale Transport simuliert Antworten und eine Ablehnungsmeldung. Kein Live-Abgleich oder echter zweiter Client. Physische Geräte, Safari und VoiceOver ungeprüft. Geprüft wurde die Elternrolle im beauftragten Bedienweg. Kein Urteil zu anderen Rollen, A01-03–05, Gesamtregression oder Freigabe. X1 und X2 betreffen ausschließlich das willentliche Abmelden im Testprofil. Der Test verlangt keine Sperrverzögerung bei Berechtigungsverlust.

## 10 · Übergabe
Atlas1-BQ erhält die Ergebnisse zur Nacharbeit durch BQ-Codex. Vorherprobe beendet. Wiederholungsprüfung erst auf dem separat übergebenen unveränderlichen Stand. Die unabhängige Abnahme bleibt bei Atlas-4-Test-BQ.
