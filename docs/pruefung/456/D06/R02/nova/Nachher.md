# BQ:456:D-06:R02 · Nova · A01-04 P2 · Gegenprüfung

**Die Tastaturkontur ist auf Stand 461319a7 in allen 96 wiederholten Fällen vollständig.** Zusätzlich waren alle 24 Direktziele im regulären Katalog und alle vier Tastaturfälle mit 20 px Schrift vollständig sichtbar. Die richtige Auswahl öffnete sich in allen geprüften Fällen. Kein Einwand zur Darstellung in diesem Prüfbereich.

## Stand und Beteiligung

18.12.2026 · Atlas1-BQ → Nova `/root/nova_d06` → Atlas1-BQ · PI 07 Orientierung und Hilfe · BQ-PI07-E01 Navigation · Story D-06 R02 · A01-04-Z Ziel und A01-04-S sichtbare Kontur. Folgeauftrag um 19:21:54 UTC aufgenommen. Vorbefassung durch [Vorherprobe, Register, Auftrag und Grenzen](Vorher.md). Entwicklung begleitend mit Nova-Basis vom 16./21.10., bq-nova Skillrevision 1, QP02 R01, Register R05 ac537987, ATLAS-EL R03 und Rollen-R01a. Ziel unverändert. Keine unabhängige Abnahme.

Lokale Auszüge 0.166.12-beta von f472468c36d8c74da803605ded60cfc5d11d6b3c und 461319a7b48aa280ba98cddd490e4e3b056ed6f4. index.html am zweiten Stand hat SHA-256 `9cf77710b18d9a8fa0a147a2dc80a34919e3dc0ba16969288d8ec12409dc3257`. Alle 61 Dateien der Vorherprobe vor der Wiederholung auf Prüfsummen kontrolliert. CSS, Schriften, Testaufbau, Modulversionen und simulierte Zeit unverändert. [Prüfstand](R02/stand.jsonl) · [Paarvergleich](Vergleich.csv) · [Rohdaten](R02/daten.jsonl) · [Fallübersicht](R02/uebersicht.csv).

## Beobachtung und Gegenprobe

| Prüfweg | Vorher | Nachher |
|---|---:|---:|
| A01-04-Z · Hilfe im richtigen offenen Eintrag mit Fokus | 96/96 | 96/96 |
| A01-04-S · Kontur, 320 × 650, mit Supporthinweis | 2/24 | 24/24 |
| A01-04-S · Kontur, 320 × 650, ohne Supporthinweis | 10/24 | 24/24 |
| A01-04-S · Kontur, 960 × 650, mit Supporthinweis | 22/24 | 24/24 |
| A01-04-S · Kontur, 960 × 650, ohne Supporthinweis | 24/24 | 24/24 |
| Zusatz · Kontur im regulären Katalog, 320 × 650 | 0/24 | 24/24 |
| Zusatz · Kontur nach Tab und Enter, 20 px, BQ-2004 | 0/4 | 4/4 |
| Zusatz · Touch auf Inline-Link, BQ-2004, 16 und 20 px | 8/8 | 8/8 |

Hauptraster 19:21:58–19:22:45 UTC. Insgesamt 96/96 wiederholte Fälle bestanden, 0 fehlgeschlagen, 0 blockiert. Im Ausgangsstand 58 bestanden und 38 mit Anschnitt oben. DE/US, hell/dunkel, 100 % Zoom, DPR 1. 80 Zugänge per Tab und Enter mit zwei synthetischen Alternativen, 16 Direktaufrufe der Wiederherstellungshilfe BQ-2005. 50 von 96 Bildschirmbildern beider Stände sind bytegleich. Geändert sind die 38 Anschnitte und die acht breiten Fälle BQ-2004 mit neuem Hilfetext.

Bei BQ-2004 auf 320 px liegt die Außenkante des Rahmens nach Enter bei +0,640625 statt −4,359375 CSS-px. Die drei oberen durchgehenden Pixelreihen sind sichtbar. Das Ziel bleibt dieselbe offene Überschrift. Die Position der breiten Fälle ändert sich durch den längeren Text, die Kontur bleibt vollständig. Die separate Gegenprobe BQ-2002 DE mit Supporthinweis bei 960 px zeigt jetzt ebenfalls die zuvor abgeschnittene obere Kontur. Die Regel von R07.30, Z. 113, 3 px Kontur plus 2 px Abstand ist unverändert. Die beobachtete Scrollkorrektur passt zu `focusParentIssue` und `showParentTarget` im neuen Stand. Keine Gleichsetzung mit einer vollständigen Styleguideabnahme.

- [DE 320 vorher](V01/modules-de-light-320-2004.png) · [DE 320 nachher](R02/modules-de-light-320-2004.png) · [DE 960 nachher](R02/modules-de-light-960-2004.png)
- [US dunkel 320 vorher](V01/fixture-en-dark-320-2004.png) · [US dunkel 320 nachher](R02/fixture-en-dark-320-2004.png)
- [Regulärer Katalog vorher](VZ1/catalog-de-light-320-2004.png) · [nachher](RZ1/catalog-de-light-320-2004.png) · [20 px vorher](VZ1/large-de-light-320-2004.png) · [nachher](RZ1/large-de-light-320-2004.png)

## Zusatzfälle

In [VZ1](VZ1/daten.jsonl) und [RZ1](RZ1/daten.jsonl) jeweils 36/36 geprüft. Vorher 8 bestanden, 28 fehlgeschlagen. Nachher 36 bestanden, 0 fehlgeschlagen. Quellmodule ohne Supporthinweis. Normaler Einstieg mit Tastaturmodus über `#eltern/hilfe/BQ-200x?kind=alt0` für alle sechs IDs mit geöffnetem `#pMessages`. Großschrift durch die CSS-Variable `--bq-font-size` auf 20 px simuliert und am Ziel gemessen. 132/132 Paare aus Haupt- und Zusatzraster stimmen je Paar bei Route, Speicherprüfsumme, Zieltext und verfügbaren Ausgangs-, Tab- und Trefferwerten überein. Berührung prüft den tatsächlichen Linktreffer und die sichtbare offene Überschrift. Chromium zeigt nach Touch hier keinen Tastaturrahmen an.

[Umbruchprobe T01](T01/daten.jsonl) separat. BQ-2004, [DE hell 20 px](T01/r2-de.png) und [US dunkel 16 px](T01/r2-en.png) mit zweizeiligem Hilfelink. Je Stand 36/36 Touchkontakte in Mitte, Ecken und Kanten beider Zeilen beim richtigen Ziel, dazu 2/2 Mausklicks auf die zweite Zeile. Auf der Nachbartaste lösten 2/2 Berührungen die erneute Prüfung aus. Die 40 Eingaben und Ergebnisse je Stand sind paarweise identisch. Keine Übertragung der Proben auf andere Steuerelemente.

## Wiederholung und Übergabe

`kontur.py` und `testcore.py` in beiden Hauptläufen identisch. Im Ordner nova mit Node 22, Python Playwright, Pillow und lokalem BQ_CHROMIUM jeweils mit neuem Zielordner starten, z. B. `python3 -B kontur.py ../r2 R02-neu` und `python3 -B zusatz.py ../r2 RZ-neu`. Der Ausgangsstand für die R01-Attrappe bleibt unter ../vor. V01 und VZ1 geben wegen der erhaltenen fehlgeschlagenen Fälle jeweils Code 1 zurück, R02 und RZ1 jeweils 0. T01 prüft beide Stände und benötigt einen neuen Ausgabeordner T01.

Unverändert nur isolierter Chromium-Lauf mit synthetischen Konten, ohne Netz oder Abgleich. Keine reale Kontoentfernung, Geräte-, Safari- oder VoiceOver-Prüfung. Höhere Schriftgröße simuliert, keine Betriebssystemeinstellung. Kein vollständiger Build, kein #483, keine Projektregression, Produktänderung oder Freigabe. Bei Änderungen des Prüfstands sind die Ergebnisse erneut zuzuordnen. Rückgabe an Atlas1-BQ zur Weitergabe an die unabhängige Prüfung. N01 bleibt separat.
