# Seite | Stelle | vorher | nachher

Basis: `1fb063d`; tatsächlicher unveränderter Guide inklusive Script-Reihenfolge aus `styleguide/index.html`, `lieferung2-5614.js`, `lieferung2-711.js`, `lieferung6-meldungen.js` und abschließend `styleguide.js`. Referenz ist die ausgeführte Peter-Voreinstellung, nicht eine kopierte HTML-Demo.

|Seite|Stelle|Vorher|Nachher / bindende Disposition|
|---|---|---|---|
|4|Aufgabensteuerung, Kopf|Allgemeiner kurzer Einstieg und „Mehr dazu“|Guide-Einstieg mit sicher eingesetztem tatsächlichem Namen; „Mehr im Handbuch ›“ bleibt auf dem vorhandenen lokalen Konzeptziel.|
|4/14|Modusflächen|Automatisch mit Evaluation weich, andere Zustände allgemeiner Stapel|Gemeinsame `bq-practice` bzw. `bq-mode-stack`, intrinsische Segmente und dieselben `bq-focus-row`-Zeilen.|
|14|Manuell|Name und „von Ihnen gewählt“ in einer Überschrift|Nummerierte Fokusgruppe mit separater Guide-Unterzeile und Änderhinweis; echte gespeicherte Auswahl bleibt unverändert.|
|14|Ohne Evaluation|Leere abgeschlossene Gruppe fehlte|„3 · Abgeschlossen“ immer, leer „–“. Ohne Evaluation bei Manuell kein „2 · Learning goals“.|
|4|Wartende Learning goals|Hinweis nur über Info-Knopf|Guide-Unterzeile „nacheinander · nur Stufe C oder RS“; Info-Einstieg bleibt erreichbar.|
|4|Geschlossene Learning goals|Kompaktzeile mit älterem Schließgrund|H04-Wortlaut aus `GAP_TEXT`, tatsächliche M/E-Stufe; Datum und vollständiger alter Verlauf bleiben Zusatz.|
|4|Manuelle Auswahl/Freigaben|Eigene `.pv-row`-Zeilen|Direkte `bq-list-row`-Rezeptur. Fach › Gruppe › Quest, echte Zähler, Haken, Sammelschalter, Meldungen und Freigabehandler unverändert. Freigabeblock startet wie Guide offen; bestehende Lesestände bleiben erhalten.|
|4|Me as a Learner, Events, Studios|Vorhandene vollständige App-Zeilen|Vollständig erhalten, einschließlich Erklärung „immer frei“ und der eigenen Studio-Funktionen. Keine Demo ersetzt sie.|
|4|Übungsblätter|Leerer Zustand und Ergebnisse jeder Frage vorhanden|Unverändert erhalten; offene Blätter, Verwerfen, Fortschritt, Hilfe und jedes Einzelergebnis bleiben am vorhandenen Ort.|
|5|Sortieren|Feld Datum/Fach/Einstufung|Feld entfällt nach 5.1; öffentliche Liste explizit nach Datum. Die bisherige interne Filter-/Sortierfunktion bleibt bytegleich und separat gegen alle alten Erwartungen geprüft.|
|5|Filter|Fach, Zeitraum, C/RS|Alle erhalten, einschließlich bisheriger Fachauswahl aus echten Daten und bisherigem Zeitraum-Standard. Keine neue fachliche Filterregel.|
|5|Listenkennzeichen|Ausgeschriebene Einstufungen im Kopf|Guide `Anzahl × RS/C/M/E`; jeder vollständige ursprüngliche Stufenname bleibt als `aria-label`, `title` und in Details verfügbar.|
|5|Importkarte|Start hieß „Evaluation hinzufügen“, Kurzschritte unvollständig; Remap im Akzentkasten|„Evaluation übernehmen“, vollständige vier Guide-Schritte und tatsächlicher letzter Eintrag; Remap in eigener kanonischer Karte.|
|5|Datenstand/Privatsphäre|Vollständige vorhandene Zeile|Erhalten: tatsächlicher Datenstand, neueste Evaluation und „Einstufungen der Lehrkraft; Ihr Kind sieht sie nicht.“ Keine erfundenen Daten im leeren Zustand.|
|5|Details|Alle Inhalte vorhanden, Quellenaufklapper eigene Oberfläche|Instructions, Teacher feedback, Quellenbelege, Lehrkraft/Selbst, Standards/Big Quest und „Übt in Big Quest“ bleiben; Quellenaufklapper jetzt direkte Guide-Rezeptur. Tabellenkopf „Stufe“.|
|5|Fassungen|Korrektur-/Zurücknehmenknöpfe im Absatz|Gemeinsame Aktionszeile; alle alten Fassungen, konkurrierende Fassungen und lokaler/ausstehender Abgleich bleiben erhalten.|
|5|Neu-Zuordnung|Vorhandener echter Vorschau-/Korrekturweg|Eigene gemeinsame Hinweiskarte; Vorschau/Bearbeiten/Abbrechen ohne Schreibereignis, ursprüngliche Kriterien/Einstufungen/Belege erhalten.|
|9|Seitenrahmen / Zurück|Übernehmen/Korrigieren blieb unter H1 Evaluations und Zurück zur Aufgabensteuerung; ein erster Zwischenstand ließ den alten Rahmen stehen|Guide9-Rahmen mit H1 „Evaluation übernehmen“, „‹ Evaluations“ und tatsächlichem Kind-/Kapitelpfad. Initial, inline, Vorschau, Quellenprüfung, Sprache und Korrektur zeigen denselben Rahmen. Zurück löst den bestehenden Abbrechenweg aus; keine neue Speicher-/Routingregel. Die Liste kehrt unverändert zurück. Bestehende Info bleibt im Breadcrumb.|
|9|Quellenkarten|Verschachtelter allgemeiner Login-/Formularkasten|Eigene Guide-Quellenkarte und vollständige manuelle Karte; native Toddle-Funktion bleibt ausschließlich bei vorhandener Laufzeitfähigkeit.|
|9|Selbst eintragen|Eigene Feldset-Abstände und dreispaltiger Editor|Gemeinsame Feld-/Karten-/Stapelrezepte für Titel, Datum, Fach, Learning goals, Arbeitsanweisung, Rückmeldung und jedes Kriterium. Hinzufügen/Entfernen und alle Einstufungs-/Bereichsoptionen bleiben.|
|9|Vorschau/Bearbeiten/Korrigieren|Allgemeiner Formularrahmen, Abbrechen außerhalb|Eigene kanonische Vorschaukarte mit ursprünglichen Texten, Einstufungen, Belegen und Wirkung; Abbrechen innerhalb der jeweiligen Karte. Verhalten unverändert.|
|9/19|Meldungen|Unformatierte Alert-Zeile|Echte Fehler als `bq-notice--error`/alert; vorhandener Hinweis nach Quellenübernahme als `bq-notice--info`/status. Bereits vorhandene Bestätigung bekommt Guide-Überschrift; Abgleichstatus und Wirkungsaktionen bleiben.|
|14|Rückfragen|Bereits vorhandene echte Rückfrageflächen|Wortlaut, Aufbau, Fokus-Rückkehr, Abbrechen/Escape und tatsächliche Auswahlwirkung bleiben exakt. Keine neue Bestätigungslogik.|
|4/14|Zusätzliche Moduserklärung und Fokuslegende|Vorhandene App-Zusätze auch ohne Evaluation/bei Manuell|Nach Regel 3 erhalten; unter den Guide-Fokusgruppen zusammen mit den bisherigen Info-Einstiegen. Keine neue Kapitelhierarchie.|
|4/5/9|Tatsächlicher Rundenname|`PARENT_PRACTICE_NAME = Practise Today`|Erhalten. Backlog 3.20 verschiebt die globale Umbenennung ausdrücklich nach Paket 5; die Demo-Bezeichnung wird nicht als neue Kinderfunktion eingebaut.|

Der Guide enthält statische Beispielzahlen, Beispielnoten und Beispielsortierungen. Die App zeigt weiter ihre tatsächlichen Daten, Fach-/Quest-Reihenfolge, Einstufungen und Freigaben. Die vollständige Manuell-Darstellung folgt Seite 14 Zustand 3 einschließlich leerem Abgeschlossen, nicht der kompakten umgeschalteten Demo auf Seite 4. Inhaltsabgleich 4.1–4.4, 5.1–5.5 und 9.1–9.3 gehen vor. H01 bleibt als unveränderte ganze geschlossene Questkarte erhalten; H02/H03/H04 werden ausdrücklich mitgeprüft.
