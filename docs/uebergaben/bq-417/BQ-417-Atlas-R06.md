# Big Quest · Elternbereich · Übergabe an Atlas · R06

21.12.2026 · Build 417 · Beta 0.166.13 · [Quellstand f2de6d1](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html) · Gesamtstyleguide R07.31

**Historischer Analysestand** · Für die Einplanung gilt ausschließlich [BQ-417-Atlas0-Disposition-R07.md](./BQ-417-Atlas0-Disposition-R07.md). Die vier Wiedervorlagen sind vertagt.

## Auftragsstand

32 App-Aufträge, 32 Styleguide-Aufträge, ein Eintrag für V2 und vier Befunde zur Wiedervorlage. R06 ersetzt R05. Der Bildbericht R06 enthält die Originalkommentare und Bildpaare. Dies ist der Auftragsstand vor Umsetzung und Abnahme.

## Änderungen seit R05

- 008 ist für V2 vorgemerkt. Keine Beschränkung der Jahrgangsstufen in V1 umsetzen.
- 045 ist entschieden. Den zuletzt bestätigten Text verwenden. Eltern erhalten keine eigene Ergebniseingabe.
- 020 bleibt zur Entscheidung offen. Der Fachschalter ist bereits vorhanden.
- 028 und 031 gemeinsam vorlegen. Der einstufige Vorschlag aus R05 entfällt.
- 057 trennt die beschlossene Fehlermeldung von den noch offenen Texten für Start und Neuversuch.

## Vorgaben für die Umsetzung

Nur den Elternbereich bearbeiten. Fehlernummern im Meldungstext sichtbar ausgeben. 022 ist laut Kommentar ein App-Auftrag. 032 kombiniert den Ist-Text mit der Soll-Schaltfläche. 043 betrifft nur die Überschrift der Aufgabensteuerung. 006 und 065 betreffen verschiedene Seiten. Unter 068 erst die US-Referenz vervollständigen. Je ID die gleichen Daten und Zustände bei 390 und 1024 px vergleichen.

## V2-Backlog

### BQ-VIS-417-008 · Auswahl der Jahrgangsstufen

Im Elternformular sind 1, 2, 3, 4, 5 und 6 wählbar. „—“ ist der leere Eintrag. Ohne Auswahl endet Speichern mit „Bitte die Jahrgangsstufe wählen.“ Die Profilangabe wird zusammen mit Klasse, Schule und Schuljahr gespeichert.

Bei Stufe 3 erscheint kein Hinweis. Bei 1, 2, 4, 5 und 6 erscheint jeweils der Hinweis auf die fehlenden Aufgaben. Beispiel für 4 „Für Jahrgangsstufe 4 gibt es in Big Quest noch keine Aufgaben. Ihr Kind übt weiter mit den Aufgaben der Jahrgangsstufe 3.“ Die Aufgabensteuerung übergibt die Profilstufe nicht an den Aufbau der Questliste. Dort ist Stufe 3 fest hinterlegt. Der Hilfetext in Zeile 8609 behauptet dagegen, die Anzeige richte sich nach der Profilstufe.

Zum neuen Schuljahr ab 1. August wird bei 1 bis 5 die nächste Stufe oder der Verbleib angeboten, bei 6 nur der Verbleib. Beim Aufstieg wird das Klassenfeld geleert, die Schule bleibt erhalten. Der Wechsel wird erst nach Auswahl gespeichert.

Prüfnachweis · Die Originalfunktionen wurden für alle sechs Werte mit simuliertem Profilspeicher und zwei Beispielquests ausgeführt. Die Questliste lieferte bei allen sechs Einstellungen Stufe 3. Keine Änderungen an echten Profilen.

V2 · In der Elternansicht dürfen nur Stufen zur Auswahl stehen, für die das System Aufgaben unterstützt und die ausdrücklich freigegeben sind. Das gilt auch beim Schuljahreswechsel. Neue Aufgaben allein schalten keine Stufe frei. Kein Änderungsauftrag für V1.

[index.html · 4250-4258](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4250-L4258) · [index.html · 4398-4416](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4398-L4416) · [index.html · 4421-4440](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4421-L4440) · [index.html · 8519](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8519) · [index.html · 8609](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8609) · [practice-settings.mjs · 1–21](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/src/module/practice-settings.mjs#L1-L21)

## Wiedervorlage · 4

### BQ-VIS-417-020 · Fokuskarte auf der Fachseite

Heute gibt es zwei Bedienorte.

1. In der Fachansicht „Maths“ steht bei jeder gesperrten Quest unter „Coming up“ die Aktion „Freigeben“. Nach dem Freigeben erscheint unter der Liste die Bestätigung mit „Rückgängig“. Sie betrifft genau die zuletzt so freigegebene Quest im passenden Fach und Benutzerkontext. Sie ist kein Schalter für das gesamte Fach. Eine weitere Freigabe ersetzt den gemerkten Eintrag. Die Fokuskarte darunter zeigt unabhängig davon den Modus für alle Fächer.

2. Unter „Evaluations & Aufgabensteuerung“ → „Quests freigeben“ gibt es bereits einen Schalter je Fach. Aufgeklappt können Eltern einzelne Quests und bei Maths auch Gruppen ein- und ausschalten. Bei teilweiser Freigabe schaltet der Fachschalter zuerst alle umschaltbaren Quests ein. Bei vollständiger Freigabe sperrt er sie. Studio sowie „Me as a Learner“ und „Events“ bleiben ausgenommen. Der Link „Alle Fächer …“ öffnet den Freigabebereich ohne Vorauswahl des aktuellen Fachs.

Der Test mit einer Beispielquest zeigt, dass „Rückgängig“ die Quest wieder sperrt. Die bereits erledigte Anfrage des Kindes wird dabei nicht wiederhergestellt. Die beiden alten Bilder zeigen verschiedene Zeitpunkte. Sie belegen keinen fehlenden Schalter in der Aufgabensteuerung.

**Zur Entscheidung**

Die Bestätigung ohne „Rückgängig“ anzeigen. In der Fachansicht „Freigaben für Maths bearbeiten“ direkt zum aufgeklappten Fach unter „Quests freigeben“ führen. Dort lässt sich die einzelne Quest oder das gesamte Fach ändern. Die direkte Vorauswahl des Fachs wäre neu.

[index.html · 6692-6693](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L6692-L6693) · [index.html · 6714-6718](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L6714-L6718) · [index.html · 8452-8461](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8452-L8461) · [index.html · 8519-8528](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8519-L8528) · [index.html · 8598-8609](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8598-L8609) · [index.html · 8618-8625](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8618-L8625)

### BQ-VIS-417-028 · Kontolöschung · zusätzliche Bestätigung

Deine Vorgabe ersetzt den einstufigen Entwurf aus R05. Der erste Schritt erklärt die Auswirkung und enthält „Konto löschen“. Erst der zweite Dialog fragt das aktuelle Passwort ab. Bis zur Bestätigung im zweiten Dialog wird nichts gelöscht. R07.31 zeigt bisher nur den ersten Schritt mit deaktivierter Aktion. Build 417 zeigt das Passwortfeld schon auf der ersten Seite.

Die Vorschau unten enthält beide Familienfälle. Beim Absenden die aktuelle Familienkonstellation erneut prüfen. Bei Änderung zurück zum aktualisierten ersten Schritt. Bei falschem Passwort im zweiten Dialog bleiben. Bei unklarem Ausgang „Ergebnis prüfen“ anbieten. Nach Erfolg abmelden und „Ihr Konto ist gelöscht.“ anzeigen.

**Zur Entscheidung**

028 und 031 zweistufig in App und Styleguide umsetzen. Für beide Familienfälle die Folgen vorab nennen. Die erste und die bestätigende Aktion heißen „Konto löschen“. Nur die Bestätigung mit gültigem Passwort löst die Löschung aus.

[index.html · 10744](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10744) · [index.html · 10971-10983](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10971-L10983) · [index.html · 11087](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L11087) · [index.html · 11112-11129](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L11112-L11129) · [kinddaten.mjs · 336-371](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/src/module/kinddaten.mjs#L336-L371)

### BQ-VIS-417-031 · Eigenes Gerät entfernen

Für ein anderes eigenes Gerät gilt derselbe Ablauf wie für die Kontolöschung. Der erste Schritt benennt Gerät und Folgen. Erst „Gerät entfernen“ öffnet den Passwortdialog. Dort stehen das aktuelle Passwort, das neue Passwort und die Wiederholung. Die erneute Absicherung bleibt erhalten. Das aktuell benutzte Gerät ist ausgeschlossen. 032 für Kindergeräte bleibt getrennt.

Zurück oder Abbrechen vor dem Absenden ändert nichts. Bei fehlerhaften Eingaben bleibt der zweite Dialog geöffnet. Nach erfolgreicher Erneuerung den neuen Wiederherstellungscode anzeigen. Die Entfernung wird beim Abgleich wirksam. Solange die Verteilung aussteht, die Warnung anzeigen.

**Zur Entscheidung**

028 und 031 zweistufig in App und Styleguide umsetzen. Bei 031 den bisherigen Schutz mit drei Passwortfeldern in den zweiten Dialog verlagern. Erst die bestätigte Aktion startet die Erneuerung und merkt das Gerät zur Entfernung vor.

[index.html · 10738-10742](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10738-L10742) · [index.html · 11059-11066](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L11059-L11066) · [index.html · 11134-11161](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L11134-L11161) · [geraete.mjs · 82-107](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/src/module/geraete.mjs#L82-L107)

### BQ-VIS-417-057 · Laden des Lernstands

Die Entscheidung vom 19.12.2026 ist in #456 unter V02-N04 dokumentiert. Oben steht die letzte erfolgreiche Synchronisierung mit Uhrzeit und Infosymbol. Im gemeinsamen roten Hinweis steht der Beginn des späteren fehlgeschlagenen Versuchs. Bei gleicher Minute zeigen beide Uhrzeiten Sekunden. Keine weitere Statuszeile. Der freigegebene Wortlaut steht unten.

Die Freigabe betrifft den Fehlerfall. Für den laufenden Einstieg und den Neuversuch finde ich darin keinen gesondert beschlossenen Ersatztext. R07.31 enthält „Lernstand“ noch bei Elternstart, Neuversuch und im Wartebeispiel. Build 417 verwendet die alten Texte in Zeile 1267 und 1268 sowie „Ein Teil des Lernstands fehlt noch.“ in Zeile 10313. Der laufende Abgleich in der Kopfzeile heißt bereits „Daten werden synchronisiert …“.

Die folgende Vorlage beschränkt den Begriff „Datensynchronisierung“ auf diese Vorgänge. Fachliche Aussagen zu Lernergebnissen bleiben unberührt.

**Freigegebenes Beispiel vom 19.12.2026**

Oben „Zuletzt synchronisiert um 19:44:12 Uhr“. Im gemeinsamen Hinweis „Die um 19:44:40 Uhr gestartete Datensynchronisierung konnte nicht abgeschlossen werden. Die angezeigten Daten sind möglicherweise nicht aktuell.“ Darunter „1 Eintrag wurde zurückgewiesen.“ Die Zeiten dienen als Beispiel. Die aktuelle Vorgabe zu sichtbaren Fehlernummern ergänzen.

**Zur Entscheidung**

In App und Styleguide beim Einstieg und laufenden Abgleich „Daten werden synchronisiert …“ anzeigen. Beim Neuversuch einmalig „Daten werden erneut synchronisiert …“ in der Kopfzeile anzeigen. Den doppelten Text darunter weglassen. Nach fünf Sekunden die bestehende Bedienhilfe ergänzen. Bei unvollständigem Abgleich den beschlossenen Fehlertext verwenden und den allgemeinen Zusatz mit „Lernstand“ streichen. Konkrete Ursachen, Uhrzeiten, Fehlernummern und Hilfe erhalten.

[V02 · Wortlaut und Bedienelemente](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7851252339) · [V02-N04 · Freigabe vom 19.12.2026](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7864686779) · [Übernahme in R07.31](https://github.com/pahlborn/bis-school-app_src/issues/456#issuecomment-7865610030) · [R07.31 · Freigabe](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.31.html#L2690) · [R07.31 · Elternstart und Neuversuch](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.31.html#L3267-L3273) · [R07.31 · Warteseite](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/docs/styleguide/stand-8/Big-Quest-Styleguide-8-Doku-R07.31.html#L3843) · [index.html · 1267-1268](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L1267-L1268) · [index.html · 10004-10028](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10004-L10028) · [index.html · 10231-10253](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10231-L10253) · [index.html · 10304-10314](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10304-L10314) · [index.html · 10330-10337](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10330-L10337) · [index.html · 10379-10412](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10379-L10412)

## App · 32

### BQ-BUG-011 · Lernziele stehen hinter dem Themennamen

Zielscheiben direkt nach der Einstufung in einer festen Spalte vor dem Themennamen ausrichten. Bei fehlendem Lernziel bleibt die Spalte frei.

### BQ-VIS-417-002 · Bezeichnung des Übungsmodus

In der Einleitung und Zwischenüberschrift der Elternhilfe „Practice your skills“ gemäß R07.31 verwenden. Folgebezüge auf den tatsächlichen Einstieg prüfen.

### BQ-VIS-417-003 · Hilfe · bereits offene Abschnitte

Hilfe beim regulären Aufruf kompakt öffnen. „Erste Schritte“ und Handbuchauswahl eingeklappt lassen. Gezielte Kapitelaufrufe weiterhin öffnen.

### BQ-VIS-417-004 · Direktlink zum Lernverlauf fehlt

„Lernverlauf ansehen“ am Kapitelende ergänzen. Das ausgewählte Kind beim Wechsel beibehalten.

### BQ-VIS-417-005 · Direktlink zu den Abzeichen fehlt

„Abzeichen ansehen“ als direkten Einstieg am Kapitelende ergänzen. Den Kinderbereich unverändert lassen.

### BQ-VIS-417-006 · Über Big Quest · Bezeichnung des Konzepts

In „Über Big Quest“ die Überschrift „Das Konzept von Big Quest“ und den Link „Das Konzept lesen“ verwenden. Linkziel beibehalten.

### BQ-VIS-417-012 · Ranghinweis · Zahlendarstellung

Im Ranghinweis „zwei“ statt „2“ anzeigen. Bei anderen Werten Zahl und Singular bzw. Plural passend bilden.

### BQ-VIS-417-015 · Themenkarte · Hilfezeile

„So können Sie … helfen“ in normaler Schrift mit Abwärtspfeil darstellen. Auf- und Zuklappen in allen 16 Fällen prüfen.

### BQ-VIS-417-016 · Schuleinstufung im Lernverlauf

Die Schuleinstufung wie in den sieben Sollbeispielen gefüllt darstellen. Den abweichenden Umriss in der Legende mit abgleichen, damit beide dieselbe Bedeutung vermitteln.

### BQ-VIS-417-017 · Lernzieltext · Standard statt konkreter Fähigkeit

Die konkrete Fähigkeit aus dem zugeordneten Lernziel anzeigen. Bei gleichem Datensatz den Ziffernwert statt des allgemeinen Standards zeigen. Keinen Beispieltext fest einbauen.

### BQ-VIS-417-018 · Zusatz am Stand C

Den Zusatz „braucht Übung“ am Stand C in allen vier Fällen entfernen. Bewertungsstufe unverändert lassen.

### BQ-VIS-417-019 · Zusätzliche Erklärung der Schwelle

Den zusätzlichen Hinweis zur 80-Prozent-Schwelle aus der Ansicht entfernen. Die Berechnung bleibt gleich.

### BQ-VIS-417-021 · Zusätzlicher Elternname im Kopf

Die zweite Zeile mit dem Elternnamen unter dem Kind entfernen. Die Kindzuordnung im Kopf bleibt bestehen.

### BQ-VIS-417-022 · Handbuch · Kapitelwechsel

Kapitelwahl im Artikel gemäß R07.31 wiederherstellen, Inhaltsverzeichnis behalten und beim Handbuch das Badge „in Entwicklung“ ergänzen. Wechsel zwischen Kapiteln und Rückweg prüfen.

[index.html · 7876-8103](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L7876-L8103)

### BQ-VIS-417-027 · Zugang neu absichern · Symbol und Text

Symbol und Erklärung für „Zugang neu absichern“ gemäß R07.31 zurückführen. Den Vorgang zur Wiederherstellung unverändert lassen.

### BQ-VIS-417-030 · Gerät verbinden · QR-Code sofort sichtbar

R07.31 übernehmen. „QR-Code anzeigen“ und „Link kopieren“ als getrennte Aktionen anbieten. QR-Code und Linkfeld beim Einstieg ausblenden. Kopieren ohne vorheriges Anzeigen ermöglichen.

[index.html · 10729-10733](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10729-L10733)

### BQ-VIS-417-032 · Gerät des Kindes entfernen

Frage mit Gerätename und vollständigen Folgentext aus Build 417 beibehalten. Nur die Schaltfläche aus R07.31 übernehmen. Der Ablauf zur Entfernung bleibt bestehen.

### BQ-VIS-417-034 · Einladung · Status

Den Wartestatus „Warte auf die erste Anmeldung …“ für die offene Einladung verwenden. Den Abschlussstatus unverändert lassen.

### BQ-VIS-417-037 · Startcode · Titel

Nur die Überschrift auf „Startcode für Mia“ ändern. Den Namen dynamisch einsetzen. Den vorhandenen Erklärungstext beibehalten und nichts ergänzen.

[index.html · 10716-10727](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10716-L10727) · [index.html · 10943](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10943) · [einladung.mjs · 309-325](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/src/module/einladung.mjs#L309-L325)

### BQ-VIS-417-040 · Sicherung · BQ-5001 fehlt im Hinweis

BQ-5001 bei ungültigem Sicherungsformat direkt in der sichtbaren Meldung ausgeben.

### BQ-VIS-417-041 · Sicherung · BQ-5002 fehlt im Hinweis

BQ-5002 bei falscher Kindzuordnung direkt in der sichtbaren Meldung ausgeben.

### BQ-VIS-417-042 · Sicherung · BQ-5003 fehlt im Hinweis

BQ-5003 bei beschädigter Datei und fehlgeschlagener Wiederherstellung oder Rücknahme sichtbar anzeigen. Grundsatz für alle Elternansichten prüfen und bei Meldungen mit Fehler-ID die Nummer immer im Text ausgeben.

### BQ-VIS-417-044 · Aufgabensteuerung · Infosymbole

Die drei Infosymbole bei der Aufgabensteuerung entfernen. „Mehr im Handbuch“ oben erhalten. Die Hilfen an anderen Stellen bleiben unberührt.

[index.html · 8596](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8596) · [index.html · 8970-8973](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8970-L8973) · [index.html · 9015-9023](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L9015-L9023) · [index.html · 12783](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L12783) · [lueckentexte.mjs · 4](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/src/module/lueckentexte.mjs#L4)

### BQ-VIS-417-045 · Übungsblätter · Erläuterungen

Mit den Übungsblättern kann Mia auf Papier üben. Für ein gemischtes Blatt wählt Big Quest Aufgaben aus denselben Themen wie bei „Practise Today“. Mia kann die Antworten anschließend unter „My sheets“ eintragen. Die App berücksichtigt die Ergebnisse beim Übungsstand. Hier sehen Sie, wie Mia die einzelnen Aufgaben gelöst hat.

Den Namen dynamisch einsetzen, das Infosymbol behalten und den doppelten Hinweis streichen. Die Bezeichnung der Tagesrunde bei Umsetzung mit 002 abgleichen.

[index.html · 3366-3372](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L3366-L3372) · [index.html · 4540-4555](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4540-L4555) · [index.html · 4582-4586](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4582-L4586) · [index.html · 4607-4611](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4607-L4611) · [index.html · 4764-4778](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L4764-L4778) · [index.html · 6739-6745](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L6739-L6745)

### BQ-VIS-417-047 · Evaluations · voreingestellter Zeitraum

„Dieses Schuljahr“ beim ersten Öffnen und beim Zurücksetzen voreinstellen. Die Optionen „Alle“ und „Letzte 8 Wochen“ bleiben erhalten. Den Wechsel zum 1. August prüfen.

[index.html · 11347-11360](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L11347-L11360) · [index.html · 11947](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L11947)

### BQ-VIS-417-048 · Evaluations · Aufgabenzähler

Den zusätzlichen Aufgabenzähler aus der Evaluationsliste entfernen. Filter und Aufgaben unverändert lassen.

### BQ-VIS-417-050 · Evaluationsdetails · Fassungsverlauf

Den zusätzlichen Fassungsverlauf aus der Detailansicht entfernen. Gespeicherte Fassungen beibehalten.

### BQ-VIS-417-052 · Vorschau · Zuordnung zum Kind

Die zusätzliche Zeile „Kind: …“ über dem Titel entfernen. Die Übernahme weiterhin dem ausgewählten Kind zuordnen.

### BQ-VIS-417-053 · Übernahme · Abgleichstatus

Den zusätzlichen grünen Abgleichstatus in der Übernahmeansicht ausblenden. Bei identischer Ausgangslage den Fokus mit der Vorlage vergleichen. Keine Änderung der Auswahlregeln ableiten.

### BQ-VIS-417-054 · Korrektur · Lernzielhinweis

Den zusätzlichen roten Hinweis „→ Learning goal“ unter der Einstufung entfernen. Zuordnung und Berechnung unverändert lassen.

### BQ-VIS-417-060 · Gerätezugang · unterschiedliche Lösungshinweise

Bei einem ungültigen Gerätezugang den Zugangscode erklären und „Gerät neu verbinden“ anbieten. Eine fehlende Familienfreigabe getrennt behandeln. Beide Ursachen mit getrennten Testfällen prüfen.

### BQ-VIS-417-063 · Eintrag abgelehnt · Hilfezugang

„Details und Lösung“ als sichtbaren Hilfezugang zum abgelehnten Eintrag herstellen. Bei gleichzeitigem Abgleichfehler beide Hilfen erreichbar halten.

## Styleguide · 32

### BQ-VIS-417-001 · Maths · Name vor der Fachüberschrift

Den Namen im Kopf belassen. In der Fachansicht die zweite Namenszeile vor „Maths“ entfernen.

### BQ-VIS-417-007 · Konzept · Symbol und Abschnittstitel

Buchsymbol im Titel des Konzepts zeigen. Die Textentscheidung für „Über Big Quest“ unter 006 getrennt berücksichtigen.

### BQ-VIS-417-009 · Tagesfrage · Name und Fundort fehlen

Bei „Explain it to me“ den Namen und den Fundort aus der Beispielbeschreibung entfernen.

### BQ-VIS-417-010 · Meine Familie · zusätzliche Überschrift

„Meine Familie“ über den vier unveränderten Einträgen ergänzen.

### BQ-VIS-417-011 · Fächer mit sicheren Quests · „3 von 2“

„3 von 2“ im aktiven Beispiel und in beiden Pausenansichten übernehmen. Die zweite Zahl ist die Mindestzahl. Werte über dem Ziel bleiben zulässig.

### BQ-VIS-417-013 · Weitere Fächer · Trenner

Nach „Weitere“ einen Doppelpunkt setzen.

### BQ-VIS-417-014 · Lernziellegende auf breiten Geräten

Die beiden Erklärungen der Lernziellegende bei 1024 px nebeneinander zeigen.

### BQ-VIS-417-023 · Über Big Quest · Link zu den Daten

„Sicherung und Daten“ beibehalten und im Styleguide als Link zu Sicherung und Export zeigen. Kontolöschung bei den jeweiligen Kontoeinstellungen beschreiben.

[index.html · 7174](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L7174) · [index.html · 7264-7277](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L7264-L7277) · [index.html · 8426](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L8426)

### BQ-VIS-417-024 · Extras · Erklärung der Spannung

Die Erklärung zu Selbstwahl, Obergrenze und Spannungsverlauf aus der App übernehmen.

### BQ-VIS-417-025 · Freigaben · Umfang der Erläuterung

Die freigegebenen Datenarten wie in der App erläutern. Kurzansicht und Detailangaben in Kapitel 10 aufeinander abstimmen.

### BQ-VIS-417-026 · Anzeigename · Erläuterung

Die Folgen einer Namensänderung und den Umgang mit gleichen Anzeigenamen erläutern.

### BQ-VIS-417-029 · Geräte · letzte Aktivität

Letzte erfasste Aktivität von tatsächlicher Gerätenutzung abgrenzen. Den Erklärungstext der App übernehmen.

### BQ-VIS-417-033 · QR-Code und Anleitung bei 390 px

Bei 390 px die Anleitung unter dem QR-Code anordnen. Bei 1024 px beide nebeneinander belassen.

[index.html · 10727](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10727) · [bausteine.css · 460-461](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/styleguide/bausteine.css#L460-L461)

### BQ-VIS-417-035 · Kind angelegt · Rücknahme

Wartestatus und „Zurückziehen“ wie in Build 417 in die Vorlage aufnehmen. Die Aktion betrifft die offene Einladung.

[index.html · 10727](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L10727) · [index.html · 11079](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L11079) · [einladung.mjs · 327-336](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/src/module/einladung.mjs#L327-L336)

### BQ-VIS-417-036 · Startcode · Rückweg fehlt

Den zusätzlichen Rückweg „Passwort ändern“ aus der Vorlage entfernen. Die Titelentscheidung unter 037 bleibt separat.

### BQ-VIS-417-038 · Export · Symbol im Titel

Das Dokumentensymbol in beiden Exporttiteln ergänzen.

### BQ-VIS-417-039 · Sicherungsdatum · Position

Das Sicherungsdatum über die Aktionen verschieben.

### BQ-VIS-417-043 · Aufgabensteuerung · Titelsymbol

Die Zielscheibe im Titel der Aufgabensteuerung entfernen. Die Steuerung betrifft auch andere Aufgaben. Symbole bei konkreten Lernzielen bleiben erhalten.

### BQ-VIS-417-046 · Unfertige Blätter · Pfeile

Aufklapppfeile auch für offene und teilweise ausgefüllte Blätter übernehmen. Offene Aufgaben im Beispiel zeigen.

[index.html · 6742-6745](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/index.html#L6742-L6745) · [bausteine.css · 535-538](https://github.com/pahlborn/bis-school-app_src/blob/f2de6d13787270dd24dfedda2c5ddc403def2926/styleguide/bausteine.css#L535-L538)

### BQ-VIS-417-049 · Filter bei 390 px

Bei 390 px Fach und Zeitraum nebeneinander zeigen. Bei 1024 px die drei Filter in einer Zeile belassen.

### BQ-VIS-417-051 · Evaluationsdetails · Aktionen

„Evaluation korrigieren“ und „Evaluation zurücknehmen“ als vollständige Aktionsnamen verwenden.

### BQ-VIS-417-055 · Rücknahme · Folgen für die Familie

Den Rücknahmedialog mit Kind, Titel, Datum und den Folgen für Fassungsverlauf und neue Tagesrunden gemäß Build 417 beschreiben.

### BQ-VIS-417-056 · Rücknahme · mobile Anordnung

Die Aktionen im Rücknahmedialog bei 390 px untereinander anordnen.

### BQ-VIS-417-058 · Kind nicht verfügbar · Hinweis

Den neutralen Hinweis BQ-2007 mit Prüfung und nummerierter Übersicht beim unbekannten Ziel darstellen. Bekannte Ursachen separat behandeln.

### BQ-VIS-417-059 · Lernstand auf anderem Gerät

BQ-2004 ohne Kindernamen und mit „Erneut prüfen“ zeigen.

### BQ-VIS-417-061 · Wartefrist · Ursache nicht sichtbar

Die Uhrzeit des nächsten Versuchs anzeigen. Bei einer Wartefrist ohne eindeutige Ursache keine zu vielen Abgleiche behaupten.

### BQ-VIS-417-062 · Erneut anmelden · Statuszeile

Bei allein erforderlicher Neuanmeldung auf eine zusätzliche Fehlermeldung zur Synchronisierung verzichten. Tatsächliche Fehler gesondert darstellen.

### BQ-VIS-417-064 · Zugang verloren · Zwischenüberschrift

Die Überschrift „Was bedeutet das?“ übernehmen und die einzelnen Hilfeschritte getrennt anzeigen.

### BQ-VIS-417-065 · Konzept · Überschrift der Leitgedanken

Im Konzept „Leitgedanken von Big Quest“ verwenden. Die Seite „Über Big Quest“ folgt 006.

### BQ-VIS-417-066 · Profil · zusätzliche Überschrift

„Mein Profil“ als Überschrift ergänzen. Reihenfolge der drei Einträge beibehalten.

### BQ-VIS-417-067 · Offenes Blatt · Datumsformat

Im Datum des offenen Übungsblatts auch das Jahr angeben.

### BQ-VIS-417-068 · US-Referenz · deutsche Texte

In der US-Referenz die verbliebenen deutschen Texte durch die entsprechenden englischen App-Texte ersetzen. Anschließend den englischen Vergleich wiederholen.
