# Big Quest · Stand 7 in der App

**Vorbereitung vom 14.12.2026 · Atlas0-BQ**
[Gesamtstyleguide](Big-Quest-Styleguide-7.html) · [Änderungen](../../../styleguide/stand-7/AENDERUNGEN.md) · [Dokumentationsübersicht](../README.md)

## Ausgangslage und Reihenfolge

Die Darstellung stammt aus [#432](https://github.com/pahlborn/bis-school-app_src/pull/432). Die folgenden Fundstellen beziehen sich auf den von Atlas1-BQ zurückgegebenen [App-Stand 5bc470f in #434](https://github.com/pahlborn/bis-school-app_src/pull/434). Die unabhängige Abnahme des Abgleichs bleibt in [#431](https://github.com/pahlborn/bis-school-app_src/issues/431) getrennt. Das Umsetzungsdokument erteilt keine Freigabe für App-Änderungen oder Auslieferungen.

Die vier Pakete sind Planungsvorschläge. A und B können nach Festlegung des geprüften App-Stands getrennt entwickelt werden. C beginnt mit der Zuordnung der vorhandenen Daten. D prüft die integrierte Fassung. Vor jedem Arbeitsbeginn Basis-Commit vergleichen, betroffene Stellen erneut lokalisieren und einen eigenen Branch verwenden. Die Änderungen aus #427, #429 und #434 dürfen durch einen älteren Entwicklungsstand nicht verloren gehen.

## A · Elternübersicht und Aufklappverhalten · SG-CR-001–002

**Fundstelle** · [parentHomeHTML und Fachansicht](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L4569-L4610). In der Variablen `quiet` steht die Zeile mit der automatischen oder manuellen Aufgabenwahl direkt vor dem bedingten Hinweis zur fehlenden Evaluation.

- A1 Entfernen der Fokuszeile samt „Anpassen“ in beiden Modi und Sprachen. Bei fehlender Evaluation bleibt der Einstieg zur Übernahme sichtbar. Bei vorhandener Evaluation bleibt kein Leerraum. Aufgabensteuerung, gespeicherte Auswahl und die übrigen Zugänge bleiben erhalten.
- A2 Fachkacheln erhalten eine feste rechte Position für den Navigationspfeil. Nur echte Aufklapper ändern die Richtung. Der ganze Kopf ist bedienbar. Mit langen Fachnamen, Zeilenumbruch, Tastatur und vergrößerter Schrift prüfen.
- A3 In [eltern-styleguide-teil1.test.mjs](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/tests/eltern-styleguide-teil1.test.mjs#L127) wird die manuelle Zeile ausdrücklich erwartet. Diese Erwartung gezielt durch Abwesenheitsprüfungen für beide Modi ersetzen. Die weiteren Aussagen derselben Testzeile erhalten. Die Übernahme in `paket-s-teil3-schritt2.test.mjs` und die echten Steuerungslinks in `stufe1-p4.test.mjs` weiter prüfen. Historische Vergleiche mit Stand 6 als solche erhalten und Abweichungen zur neuen App einzeln dokumentieren.

## B · Hilfe und Handbuch · SG-CR-003–006

**Fundstellen** · [Routen](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L5147-L5167), [parentLearnMore](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L5258-L5263), [parentHelpBody und Ereignisse](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L5345-L5489). Die vier Kacheln unter „Mehr erfahren“ und der gemeinsame Linkgenerator verwenden bisher Konzeptziele. Der Router kennt noch keine eigene Handbuchroute.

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

**Fundstellen** · [Bewertung](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L2256-L2270), [Lernverlauf](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L2609-L2620), [Übungsdetails](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L4457-L4484), [Kartenaufbau](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L4591-L4610).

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

[assessQuest](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L4469-L4476) zählt unter „mit Hilfe“ auch spätere richtige Versuche. „Selbst gelöst“ bezeichnet bislang richtige Erstversuche ohne Hilfemarkierung. Beide Werte sind ungeeignet, einzelne Aufrufe zu belegen. [logAttempt](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L3169-L3173) begrenzt das lokale Protokoll auf 200 Einträge. [Hilfen](https://github.com/pahlborn/bis-school-app_src/blob/5bc470fa3eea4372073f5926e19b2351afd71bc1/index.html#L3411-L3444) können eigene Zeilen mit derselben Versuchsnummer erzeugen. Das erste Auswahlkriterium in assessQuest ist nur die Versuchsnummer.

Vor der Tabellenumsetzung für fünf Fälle die gespeicherten Zeilen und die sichtbaren Zahlen gegenüberstellen. Eine richtige Erstantwort, eine falsche Antwort mit automatischem Tipp, ein manueller Tipp, ein aufgerufenes Beispiel und eine angezeigte Lösung. Zusätzlich Lücken in Altdaten und mehrere Hilfen zu einer Aufgabe prüfen. Reine Hilfsereignisse sind keine beantworteten Aufgaben. Anzahl der Aufgaben, Zahl der Aufrufe und Bewertungsfenster getrennt beschriften. Keine Hochrechnung auf die gesamte Lernzeit. Falls ein Wert eine neue Erfassung braucht, die Lücke zur Entscheidung vorlegen. Keine Änderung der gespeicherten Ereignisse oder der Bewertung in diesem Paket.

### Visuelle Abnahme am Beispiel Time & Numbers

| Fall | Sichtbares Ergebnis |
|---|---|
| C in der Schule, M bestätigt | 11 von 12, 92 %. Historischer Schulstand und bestätigtes Ziel erkennbar |
| Nach Bestätigung wieder C | 11 von 14, 79 %. Letzte Zeile und aktuelle Einstufung stimmen überein |
| Wieder M | 12 von 15, 80 %. Keine zusätzliche Bestätigung erfinden |
| Längere Pause, Ziel bestätigt | Letzter Stand und Datum mit Mond und Stern. Kein Handlungsdruck |
| Längere Pause, Ziel offen | Letzter Stand und Datum mit Mondsichel. Keine automatische Rückstufung |

Die Werte sind Beispieldaten. Zusätzlich RS, E, noch keine Auswertung, fehlende Evaluation, fehlenden Vornamen, mehrere Bewertungen und eingeschränkte Freigaben prüfen. Gleiche Badge-Abmessungen, bestehende Stufenfarben, zurückhaltende Schrift, Prozentwert untergeordnet. Keine überlappenden Texte oder doppelte Ergebniszeilen. Erst Evaluation, dann Zielverlauf, dann Übungsstand und aufklappbare Details. Vorname aus dem ausgewählten Profil, sonst neutral formulieren. Die vollständige Wechselhistorie bleibt [V2](https://github.com/pahlborn/bis-school-app_src/pull/430).

## D · Integration, Wartezeiten und Nachweis · SG-CR-007

Die Abgleichlogik wird in [#433](https://github.com/pahlborn/bis-school-app_src/issues/433) und [#434](https://github.com/pahlborn/bis-school-app_src/pull/434) behandelt. In der UI-Umsetzung keine zweite Ladeanzeige einbauen. Beim Zusammenführen die vorhandenen Zustände mit den 7 priorisierten und 15 weiteren Vorgängen im Styleguide vergleichen.

- Beim Elternstart lokal vorhandene Profile, teilweise Daten, keine Verbindung, fehlenden Zugriff, Fristablauf und erfolgreichen Neuversuch getrennt testen. Kein irreführender Profilzähler. Unter 300 ms nur Tätigkeit, danach eine dezente Anzeige, bei 5 s Rückkehrhinweis, bei 15 s die vorgesehene Fristmeldung. Reduzierte Bewegung, Abmeldung und Tastaturfokus prüfen.
- In DE und EN-US bei 390, 820 und 1280 CSS-Pixeln, hell und dunkel, mit normaler und vergrößerter Schrift prüfen. Eigenständige Aktionen mindestens 44 × 44 CSS-Pixel. Eltern, freigegebene Lehrkraft und fehlende Berechtigung getrennt behandeln.
- Für identische synthetische Eingaben vor und nach der Umstellung Einstufung, Zielbestätigung, Aufgabenauswahl und Fälligkeit vergleichen. Bei Abweichung Ursache isolieren und vor fachlicher Änderung abstimmen.
- Pro Paket Ausgangsstand, Commit, geänderte Erwartungen, Vorher-Nachher-Bilder, Tests und verbleibende Grenzen dokumentieren. Gezielte Tests und komplette verfügbare Suite am integrierten Stand ausführen. Argus prüft Logik und Datenzugriff, Sentinel Bedienung und Grenzfälle. Gerätetests und VoiceOver separat ausweisen. Agentarium nur als Archivspur.

**Status** · Für A bis D liegen Prüfkriterien vor. Es wurde kein Entwicklungsauftrag gestartet. Weder App-Code noch Test- oder Produktivinstanz wurden durch diese Vorbereitung verändert.
