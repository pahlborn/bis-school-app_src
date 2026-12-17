# Big Quest · Wie startet die App-Store-Version?

**SOLL-Entwurf R01 zur gemeinsamen Durchsicht von Atlas0-BQ und Peter · 17.12.2026**

[PDF mit allen zehn Seiten](Big-Quest-App-Store-SOLL-R01.pdf) · [Offline-Ansicht herunterladen](https://raw.githubusercontent.com/pahlborn/bis-school-app_src/docs/app-store-start-soll-r01/docs/konzept/app-store-start/R01/index.html) · [HTML auf GitHub](index.html)

Beim Öffnen stehen die Aufgaben auf dem Gerät bereit. Wer ein gültig entsperrtes Kinderprofil hat, kann mit einer erlaubten Aufgabe beginnen. Für die Familienansicht prüft die App den Zugriff je Kind. Fehlen bei einem Kind Schuldaten, bleiben bereits verfügbare und erlaubte Ergebnisse der anderen Kinder nutzbar.

Die PDF beginnt direkt mit dem Ablauf. Die HTML-Datei lässt sich einzeln speichern und ohne Netz öffnen. Ihre Navigation führt zu allen Diagrammen, Wortlauten, Prüffällen und Entscheidungen. Die sechs SVG-Dateien sind einzeln bearbeitbar.

![Ablauf vom Antippen bis zum geprüften Lernstand in fünf Bahnen](01-uebersicht.svg)

## Zur Durchsicht

| PDF | Ablauf oder Fragestellung |
| --- | --- |
| [01](01-uebersicht.svg) | Wie arbeiten Person, Anzeige, App, Gerät und iCloud zusammen? |
| [02](02-kind.svg) | Wie kommt das Kind zur ersten Aufgabe oder zurück in seine Übung? |
| [03](03-einrichtung.svg) | Wie unterscheiden Eltern Einladung, neue Familie und Wiederherstellung? |
| [04](04-eltern.svg) | Wann sind Daten sichtbar, wann sind sie geprüft? |
| [05](05-vier-kinder.svg) | Was passiert beim vierten Kind mit und ohne Klick auf „Jetzt prüfen“? |
| [06](06-antwort.svg) | Was bleibt bei fehlender Übertragungsbestätigung auf dem Gerät? |
| 07–08 | Zugriffsregeln, Aussagekraft der Uhrzeit und vorgeschlagene Meldungen |
| 09 | Sieben offene Abnahmefälle für iPhone und iPad |
| 10 | Produktentscheidungen und Quellen |

Für das Gespräch empfiehlt sich der direkte Vergleich der [IST-Beobachtung](https://github.com/pahlborn/bis-school-app_src/blob/6c1bfc49a2f5b0edd453ee14180f909bc0084157/docs/bq-start-001/v1/peters-fall.svg) mit [Seite 05 des Entwurfs](05-vier-kinder.svg). Die Zeitangaben im SOLL sind Beispiele. Für die finale App liegen keine Laufzeitmessungen vor.

## Status und Abgrenzung

Eigenständiger Folgeauftrag nach der [IST-Rückgabe in #447](https://github.com/pahlborn/bis-school-app_src/issues/447#issuecomment-7724787156). [IST-PR #448](https://github.com/pahlborn/bis-school-app_src/pull/448) bleibt unverändert. Grundlage sind [V2-Plan](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/konzept/backlog.md#L378-L385), [Fahrplan](https://github.com/pahlborn/bis-school-app_src/blob/793b95c5291056023b617595c33992253082731e/docs/konzept/fahrplan.md#L83), [Architekturprüfung #425](https://github.com/pahlborn/bis-school-app_src/issues/425#issuecomment-7651823011) und die Kapitelzuordnung „Start und Abgleich“ im [Strukturentwurf #459](https://github.com/pahlborn/bis-school-app_src/issues/459).

Die Diagramme beschreiben das gewünschte Verhalten. Technische Machbarkeit auf Apple-Geräten, konkrete Offline-Rechte, Freigaben, Meldungen und Abnahme sind offen. Keine Implementierung oder Veröffentlichung der App.
