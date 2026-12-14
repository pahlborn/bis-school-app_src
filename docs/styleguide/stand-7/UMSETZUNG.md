# Big Quest · Stand 7 in der App

**Abgleich vom 14.12.2026 · Atlas0-BQ · [Auftrag BQ-UI-007, #440](https://github.com/pahlborn/bis-school-app_src/issues/440)**
[Gesamtstyleguide](Big-Quest-Styleguide-7.html) · [Änderungen](../../../styleguide/stand-7/AENDERUNGEN.md) · [Dokumentationsübersicht](../README.md)

## Ausgangslage und Reihenfolge

Die Darstellung stammt aus [#432](https://github.com/pahlborn/bis-school-app_src/pull/432). Grundlage ist der [App-Stand 0.166.6-beta, f8c32ff](https://github.com/pahlborn/bis-school-app_src/commit/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7) nach #439. Der Dokumentationsstand ff4fd64 enthält #432, #435, #437 und #438 mit identischem Anwendungscode. Die nach #434 geänderten Profilfunktionen liegen außerhalb der unten verlinkten Codeabschnitte.

Peter startet die Bearbeitung über seinen separaten Atlas1-BQ-Chat. Vor Beginn aktuellen main-Stand und offene PRs abgleichen. A und B getrennt umsetzen, C mit der Datenprüfung beginnen. D dokumentiert die Integration. Änderungen an der Startarchitektur bleiben bis TestFlight zurückgestellt. Merge und Auslieferung bedürfen gesonderter Freigabe.

## A · Elternübersicht und Aufklappverhalten · SG-CR-001–002

**Fundstelle** · [parentHomeHTML und Fachansicht](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L4569-L4610). In der Variablen `quiet` steht die Zeile mit der automatischen oder manuellen Aufgabenwahl direkt vor dem bedingten Hinweis zur fehlenden Evaluation.

- A1 Entfernen der Fokuszeile samt „Anpassen“ in beiden Modi und Sprachen. Bei fehlender Evaluation bleibt der Einstieg zur Übernahme sichtbar. Bei vorhandener Evaluation bleibt kein Leerraum. Aufgabensteuerung, gespeicherte Auswahl und die übrigen Zugänge bleiben erhalten.
- A2 Fachkacheln erhalten eine feste rechte Position für den Navigationspfeil. Nur echte Aufklapper ändern die Richtung. Der ganze Kopf ist bedienbar. Mit langen Fachnamen, Zeilenumbruch, Tastatur und vergrößerter Schrift prüfen.
- A3 In [eltern-styleguide-teil1.test.mjs](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/tests/eltern-styleguide-teil1.test.mjs#L127) wird die manuelle Zeile ausdrücklich erwartet. Diese Erwartung gezielt durch Abwesenheitsprüfungen für beide Modi ersetzen. Die weiteren Aussagen derselben Testzeile erhalten. Die Übernahme in `paket-s-teil3-schritt2.test.mjs` und die echten Steuerungslinks in `stufe1-p4.test.mjs` weiter prüfen. Historische Vergleiche mit Stand 6 als solche erhalten und Abweichungen zur neuen App einzeln dokumentieren.

## B · Hilfe und Handbuch · SG-CR-003–006

**Fundstellen** · [Routen](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L5147-L5167), [parentLearnMore](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L5258-L5263), [parentHelpBody und Ereignisse](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L5345-L5489). Die vier Kacheln unter „Mehr erfahren“ und der gemeinsame Linkgenerator verwenden bisher Konzeptziele. Der Router kennt noch keine eigene Handbuchroute.

| Einstieg | Untertitel | Abnahme |
|---|---|---|
| 👋 Erste Schritte | Kompakter Einstieg | „Erstellen Sie ein Profil für Ihr Kind.“ und direkter Einstieg in die Familienverwaltung |
| ❓ Kurz beantwortet | Häufig gestellte Fragen | Fragen einzeln zugänglich, vorhandene Direktlinks bleiben gültig |
| 🛠️ Meldungen und Lösungen | Fehler und konkrete Hilfestellungen | Fehlermeldung öffnet den passenden Eintrag. Interne Kennungen bleiben auflösbar |
| 📖 Anwenderhandbuch | Bedienung, Funktionen und Interpretation der Ergebnisse | Steuerung, Belohnungen, Evaluations sowie Daten und Sicherheit direkt erreichbar |
| 💡 Das Konzept von Big Quest | Grundlagen, Philosophie und Methodik | Hintergrundtexte und Quellen separat erreichbar |

**Routenvorschlag** · `#eltern/handbuch/<kapitel>` mit den vier Schlüsseln `practice-focus`, `rewards`, `evaluations` und `data` aus Stand 7. Nur die dafür bestimmten Links umstellen. Bestehende Konzeptlinks und alte Lesezeichen weiterhin auflösen. Unbekannte Kapitel führen ins Inhaltsverzeichnis. Beim Zurückgehen bleiben Kind, Rolle, aufgeschlagener Bereich und Fokus erhalten. Direktaufruf, Neuladen und Browser-Zurück je Kapitel prüfen. Bei fehlender Berechtigung keine geschützten Inhalte anzeigen.

Die vier Kurzkapitel des Styleguides sind Beispiele. Für die Übernahme ordnet LEXA die vorhandenen Inhalte kapitelweise zu und prüft DE und EN-US. Im Dialog steht die unmittelbare Erklärung. Anleitungen und Sonderfälle gehören ins Handbuch. Vollständigkeit mit den bestehenden Hilfe- und Rollentests prüfen.

## C · Quest-Karte und Lernverlauf · SG-CR-008–010

**Fundstellen** · [Bewertung](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L2256-L2270), [Lernverlauf](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L2609-L2620), [Übungsdetails](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L4457-L4484), [Kartenaufbau](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L4591-L4610).

| Aussage | Vorhandene Quelle | Regel für die Anzeige |
|---|---|---|
| Evaluation der Schule | schoolStandFor, parentQuestEvaluationRow, parentEvaluationRow | Datum, Einstufung und Text derselben Quelle zuordnen. Abweichende Entwicklungsbereiche gesondert kennzeichnen. Ohne Text keine erfundene Zusammenfassung. Link nur bei Zugriff |
| Erreicht und bestätigt | parentQuestJourney, gapData, gapIsHeld | Nur belegte Meilensteine und Daten zeigen. Unsichere Bestätigung nicht als gesichert darstellen |
| Aktueller bzw. letzter Stand | standOf, assessQuest, schoolBase | Bestehende Einstufung übernehmen. Bei zu wenigen Antworten den schulischen Ausgangspunkt kenntlich machen. Nie aus dem gerundeten Prozentwert neu einstufen |
| Klassenniveau | yearLevelEv | Bis zu 20 jüngste Einträge der Stufe 2. Zähler, Nenner und Prozent stammen aus demselben Ausschnitt. Bei leerem Ausschnitt kein „0 %“. Die übrigen Stufen können die Einstufung beeinflussen |
| Pause | assessQuest.old, last | Bis einschließlich Tag 21 keine Pause. Ab Tag 22 letzten Stand datieren. Ohne Datum keine Pause erfinden. Mond mit Stern bei bestätigtem Ziel, Mondsichel bei offenem Ziel, je 16 px mit erklärendem Text |
| Hilfen | hintShown, exampleShown, solutionShown | Aufrufe getrennt ausweisen. Automatische Hinweise ausschließen. Bei unbekannter Verfügbarkeit „Keine Angabe“. „Nicht angeboten“ und „0×“ nur bei gesichertem Angebotstatus |
| Wiederholung | vorhandener Aufgaben- und Antwortbeleg | Gesuchte Eigenschaft, erste Antwort und richtige Lösung konkret erklären. Ohne gespeichertes Beispiel keine Ursache unterstellen |

### Zählweise vor Umsetzung absichern

[assessQuest](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L4469-L4476) zählt unter „mit Hilfe“ auch spätere richtige Versuche. „Selbst gelöst“ bezeichnet bislang richtige Erstversuche ohne Hilfemarkierung. Beide Werte sind ungeeignet, einzelne Aufrufe zu belegen. [logAttempt](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L3169-L3173) begrenzt das lokale Protokoll auf 200 Einträge. [Hilfen](https://github.com/pahlborn/bis-school-app_src/blob/f8c32ff1fc757fa4d1344a432a9f6ab3da7d79f7/index.html#L3411-L3444) können eigene Zeilen mit derselben Versuchsnummer erzeugen. Das erste Auswahlkriterium in assessQuest ist nur die Versuchsnummer.

**Vorprüfung auf f8c32ff** · Die [13 Klickfolgen aus #438](../../pruefung/stand7-daten/README.md) wurden mit dem normalen Build und der Testbauart erneut ausgeführt. Beide zeigen in denselben fünf Fällen zu viele Aufgaben. Bei falscher Erstantwort, anschließendem Beispiel und angezeigter Lösung stehen drei Protokollzeilen einer beantworteten Aufgabe gegenüber. Die Bewertung enthält bei diesem Ablauf einen Eintrag. Die konkrete Zahl im ursprünglichen Bildschirmfoto lässt sich daraus nicht rekonstruieren.

**Abnahme C** · Vorher und nachher alle 13 Fälle tabellarisch vergleichen. Nur Erstantworten je Bearbeitung ohne hintShown, exampleShown und solutionShown als beantwortete Aufgaben zählen. Wiederholungen derselben Aufgabe getrennt lassen. Einfluss der korrigierten Zählung auf Tendenz und Umfang prüfen. Bei Lösung ohne eigene Antwort die Aktivität getrennt ausweisen. „Lösung angezeigt“ umfasst automatische und angeforderte Anzeigen. Bei unbekannter Verfügbarkeit „Keine Angabe“. Keine Lebenszeitsummen aus dem begrenzten Protokoll ableiten. Einstufung, Zielbestätigung, Aufgabenwahl, Fälligkeit, gespeicherte Ereignisse und 21-Tage-Regel unverändert lassen. Erforderliche neue Datenerfassung gesondert zur Entscheidung vorlegen.

### Visuelle Abnahme am Beispiel Time & Numbers

| Fall | Sichtbares Ergebnis |
|---|---|
| C in der Schule, M bestätigt | 11 von 12, 92 %. Historischer Schulstand und bestätigtes Ziel erkennbar |
| Nach Bestätigung wieder C | 11 von 14, 79 %. Letzte Zeile und aktuelle Einstufung stimmen überein |
| Wieder M | 12 von 15, 80 %. Keine zusätzliche Bestätigung erfinden |
| Längere Pause, Ziel bestätigt | Letzter Stand und Datum mit Mond und Stern. Kein Handlungsdruck |
| Längere Pause, Ziel offen | Letzter Stand und Datum mit Mondsichel. Keine automatische Rückstufung |

Die Werte sind Beispieldaten. Zusätzlich RS, E, noch keine Auswertung, fehlende Evaluation, fehlenden Vornamen, mehrere Bewertungen und eingeschränkte Freigaben prüfen. Gleiche Badge-Abmessungen, bestehende Stufenfarben, zurückhaltende Schrift, Prozentwert untergeordnet. Keine überlappenden Texte oder doppelte Ergebniszeilen. Erst Evaluation, dann Zielverlauf, dann Übungsstand und aufklappbare Details. Vorname aus dem ausgewählten Profil, sonst neutral formulieren. Die vollständige Wechselhistorie bleibt [V2](https://github.com/pahlborn/bis-school-app_src/pull/430).

## D · Integrationsprüfung für A–C · bestehendes Verhalten aus SG-CR-007 bewahren

Die Warteanzeigen aus #429 und die Nacharbeiten #434 und #439 sind bereits integriert. Beim Abnahmetest der neuen Oberfläche auf Rückschritte prüfen. Keine zweite Ladeanzeige einbauen. Die bekannte Zeitüberschreitung beim Elternstart bleibt offen und ist kein Entwicklungsgegenstand von #440.

- Beim Elternstart lokal vorhandene Profile, teilweise Daten, keine Verbindung, fehlenden Zugriff, Fristablauf und erfolgreichen Neuversuch getrennt testen. Kein irreführender Profilzähler. Unter 300 ms nur Tätigkeit, danach eine dezente Anzeige, bei 5 s Rückkehrhinweis, bei 15 s die vorgesehene Fristmeldung. Reduzierte Bewegung, Abmeldung und Tastaturfokus prüfen.
- In DE und EN-US bei 390, 820 und 1280 CSS-Pixeln, hell und dunkel, mit normaler und vergrößerter Schrift prüfen. Eigenständige Aktionen mindestens 44 × 44 CSS-Pixel. Eltern, freigegebene Lehrkraft und fehlende Berechtigung getrennt behandeln.
- Für identische synthetische Eingaben vor und nach der Umstellung Einstufung, Zielbestätigung, Aufgabenauswahl und Fälligkeit vergleichen. Bei Abweichung Ursache isolieren und vor fachlicher Änderung abstimmen.
- Pro Paket Ausgangsstand, Commit, geänderte Erwartungen, Vorher-Nachher-Bilder, Tests und verbleibende Grenzen dokumentieren. Gezielte Tests und komplette verfügbare Suite am integrierten Stand ausführen. Argus prüft Logik und Datenzugriff, Sentinel Bedienung und Grenzfälle. Gerätetests und VoiceOver separat ausweisen. Agentarium nur als Archivspur.

**Status** · [#440](https://github.com/pahlborn/bis-school-app_src/issues/440) ist zur Übergabe an Peters separaten Chat vorbereitet. Die App-Umsetzung wurde durch diese Dokumentation nicht gestartet.
