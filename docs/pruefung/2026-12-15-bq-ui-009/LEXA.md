## LEXA · Sprachprüfung und Hilfewege für BQ-UI-009

[Auftrag #451](https://github.com/pahlborn/bis-school-app_src/issues/451) · [Geprüfter App-Stand c5e644a](https://github.com/pahlborn/bis-school-app_src/tree/c5e644a83484f742735822d67c05e4e26013c8b6) · [Styleguide 8 E3](https://github.com/pahlborn/bis-school-app_src/blob/7d7666847e64fd4f66c3a56de94ac0d3755602b4/docs/styleguide/stand-8/Big-Quest-Styleguide-8-E3.html) · 15.12.2026

**Ergebnis.** Alle 28 geprüften Verweise führten in Deutsch und US-Englisch zum vorgesehenen Ziel. Die Kindkennung blieb erhalten. Über den Browserverlauf ließ sich der jeweilige Ausgangspunkt wieder öffnen. Während der Prüfungen traten keine erfassten Browserfehler auf.

| Herkunft | Geprüfte Ziele | DE | EN-US |
| --- | --- | --- | --- |
| Erste Schritte | Kind hinzufügen, Profil und Schule, Kalender-Erinnerung, Zugriff und Freigaben, Dateisicherung | 5/5 | 5/5 |
| FAQ | Geräte, Dateisicherung, Zugriff und Freigaben, Passwort für das ausgewählte Kind | 4/4 | 4/4 |
| Meldung BQ-1001 | Textlink und eigener Verweis auf die Seite mit der Dateisicherung | 2/2 | 2/2 |
| Handbuch, Daten und Sicherheit | Mein Profil, Sicherung und Daten, Zugriff und Freigaben | 3/3 | 3/3 |

**Nachprüfung des Familienwegs.** In den ersten Schritten öffnet „Meine Familie“ jetzt unmittelbar „Kind hinzufügen“. „My family“ öffnet „Add a child“. Die Felder für Vorname und Benutzername sind beim Aufruf leer. Damit entfällt der zuvor festgestellte Zwischenschritt. Der gleichnamige Eintrag im Hauptmenü führt weiterhin zur Familienseite. [Verweis in der Hilfe](https://github.com/pahlborn/bis-school-app_src/blob/c5e644a83484f742735822d67c05e4e26013c8b6/index.html#L6206) · [Ziel und Rollenprüfung](https://github.com/pahlborn/bis-school-app_src/blob/c5e644a83484f742735822d67c05e4e26013c8b6/index.html#L5748-L5783)

**Anleitungen.** Vor dem Anlegen des ersten Kindes erklärt die Passwort-FAQ die Wiederherstellung des Erwachsenenzugangs. Mit einem ausgewählten Kind erscheint zusätzlich die passende Passwortänderung. Der Start-QR-Code verweist für ein neues Kinderpasswort auf die Einstellungen des Kindes. Die Dateisicherung öffnet sich in den ersten Schritten direkt. Vom Handbuch aus erscheint die Auswahl für Sicherung und Export. Die Anleitung erläutert, dass nur eine Sicherung den Lernstand wiederherstellen kann.

**Geräte.** Die Texte stimmen mit der Prüfung von Argus überein. Das Entfernen kann weitere Nutzer derselben Gerätekennung im betroffenen Bereich betreffen. Über andere Konten kann Zugriff bestehen bleiben. Ein Kindergerät kann noch neue Daten lesen, bis das Kind mit einem neuen Startcode ein Passwort gewählt hat und der Abgleich abgeschlossen ist. Die Entfernung löscht bereits gespeicherte Daten nicht aus der Ferne. Die Anwendung kennzeichnet die letzte erfasste Aktivität und zeigt die beiden vorgeschriebenen Klammerhinweise an den Geräteoptionen. Der Quellvergleich bestätigt die Beschränkung auf die GitHub-Variante.

**Dialoge.** Geprüft wurden in beiden Sprachen der Hinweis bei leerem Anzeigenamen, die Hinweise zum neuen Wiederherstellungscode und zur erneuten Anmeldung auf anderen Geräten, die Warnung beim letzten Elternkonto sowie die Rückwege vom Export zur Löschabfrage und zu „Sicherung und Daten“. Die Löschabfrage nennt die betroffenen Kinderkonten und Gerätezuordnungen. Ohne Eingabe des Benutzernamens blieb die Bestätigung beim Kinderkonto gesperrt. Die Prüfung löste keine Löschung oder Passwortänderung aus.

**Umgebung und Grenzen.** Node.js 22.24.0, Chromium 141.0.7390.37 unter Linux, synthetische Familie und lokaler GitHub-Nachbau. Keine Prüfung auf physischen Geräten, mit Safari, WebKit, Firefox oder VoiceOver. Aus der Sprachprüfung bleiben keine offenen Befunde. Die unabhängige Abnahme durch Atlas0-BQ steht aus.
