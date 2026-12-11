# Beibehaltene Funktionen, Inhalte und Ziele

|Bereich|Weiter erreichbar / unveränderte Wirkung|Nachweisweg|
|---|---|---|
|Aufgabenwahl|Echte automatische Priorität, manuelle gespeicherte Einfügereihenfolge, sichtbare Fachreihenfolge, Rückfragen in beiden Richtungen, Abbrechen/Escape/Fokus|Neuer Sechs-Zustands-/Checkbox-Test; bestehender Paket-3-Schritt-2-Test; unveränderte Handler und `focusTopics`/Generatoren durch genaue inverse Quellprüfung.|
|Learning goals|Zuerst üben, extra Üben beenden/fortsetzen, pausiert, Abschlussgründe, alter vollständiger Verlauf|H01–H04-Browserprüfungen, tatsächlicher geschlossener Zustand in Matrix; keine geänderte Lückenlogik.|
|Quests|Fach › Gruppe › Quest, Zähler pro Ebene, nur freigegebene manuelle Quests, Sammelschalter ein/teils/aus, Kindmeldung und Auflösen, neue/gesperrte Quest|Neue Hierarchieprüfung, bisherige Paket-3- und H02-Fälle.|
|Me as a Learner / Events / Studio|Alle bisherigen Zeilen und immer-frei-Erklärung; keine Fragen aus Studios erzeugt|Unveränderte `practiceData`, Filter und Handler; echte gerenderte Hierarchie und Zähler.|
|Zusätzliche Erklärung|„Automatisch: Big Quest wählt. Manuell: Sie wählen.“, Warum-im-Fokus-Legende, Info für Modus/Fokus/Learning goals|Nach Regel 3 unter den Vorlagegruppen erhalten und als App-Zusatz dokumentiert.|
|Handbuch-/Hilfelink|Vorhandenes lokales Konzeptziel für Steuerung, volle Hilfebegründungen|Nur sichtbare Linkworte geändert; gleicher `parentHelpHref('control')` und `data-phelp-concept`-Handler.|
|Übungsblätter|Erzeugen/Drucken/PDF/Antworten unverändert; offene/in Arbeit/fertige/veraltete Blätter, Verwerfen und jedes Ergebnis je Frage|Funktion `sheetsPageHTML` bleibt bytegleich; neuer tatsächlicher sechsfragiger Ergebnis-Matrixweg und alte Blatt-/PDF-Prüfungen.|
|Evaluations|Datenstand, neueste Evaluation, Datenschutzzeile, Originaltexte, Assessment Criteria Lehrkraft/Selbst, sämtliche Standards/Quests/Belege, zusätzliche Zitate ohne Übungszuordnung|Alte 60-Aufgaben-DE/EN-/320px-/Lehrkraft-Prüfungen plus neue manuelle/native Details.|
|Listenfilter|Fach, Zeitraum, Nur mit C oder RS, leeres Ergebnis, Filter zurücksetzen|Alle alten unabhängigen Filtererwartungen bleiben; interne alte Sortierregeln zusätzlich geprüft. Nur der beschlossene öffentliche Sortierwähler entfällt.|
|Manuelle Evaluation|Titel/Datum/Fach, Learning goals/Instructions/Feedback, beliebig bis zum bisherigen Maximum Kriterien hinzufügen/entfernen, Einstufung/Bereich, Originalbelege, Vorschau/Bearbeiten|Neue echte Formular-/Korrekturtests und bestehende EV4/EV5-Fälle.|
|Korrektur/Fassungen|Gleiche Evaluation-ID, neue Revision mit base, ursprüngliche Kriterien und Einstufungen, Lokal gespeichert/Abgleich ausstehend, Konfliktwahl, Zurücknehmen|Neue Korrektur-/Verlaufprüfung und genaue unveränderte Ereignis-/Handlerprüfung.|
|Neu-Zuordnung|Hinweis, Vorschau, Bearbeiten, Abbrechen, eine Bestätigung = eine Revision; keine verlorenen Kriterien/Belege/Einstufungen|Neuer Remap-Test; bestehende EV6-Fälle.|
|Claude freiwillig|Kein neuer Provider. Native Quelle nur bei Fähigkeit; fehlende Profile blockieren; neue Evaluation braucht frische Einmalerlaubnis; Namen ersetzt; Quellenprüfung editierbar; alte Hülle/manuelle Eingabe bleibt möglich|Neue lokale synthetische Consent-/Fehlerprüfung und tatsächliche fehlende-Profil-/alte-Hülle-Matrix; bisherige Sicherheitsfälle.|
|Nur lesend|Lehrkraft erhält keine Änder-/Import-/Remaprechte; Kind sieht keine Lehrkraftnoten|Bestehende Rollenprüfungen und bytegleiche `schoolEvaluationTarget`-/Handler-/Berechtigungsquellen.|
|Navigation|Vorhandene Menü-, Zurück-, Browser-Zurück-, Kindauswahl-, Hilfen- und Konzeptziele sowie Lesestände|Keine Handler geändert; bestehende Navigations-/Lesestandsprüfungen.|

Die ursprünglichen inversen Teil-1-/Nachtrags-/F011-/Lieferung-6-Pins und Fixtures werden nicht neu berechnet. Eine neue, eng beschriebene Teil-2-Schicht stellt jeden ursprünglichen Bytewert vor diesen unveränderten Prüfungen wieder her. Jede neue Hunk-Mutation und benachbarte Änderungen an Fragen, Speicherung, Berechtigungen, Consent, Fokuslogik und Blättern müssen die alte Kette weiterhin rot machen.
