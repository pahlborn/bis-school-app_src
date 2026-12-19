# Big Quest · Kompetenzregister R06

17.12.2026 · [#466](https://github.com/pahlborn/bis-school-app_src/issues/466) · Erstausgabe für den Pilot Elternhilfe Mathematik. Ergänzt die jeweilige Basisrolle nur in Big Quest. Die allgemeine LEXA bleibt unverändert. Die Profile sind Arbeitsanweisungen für Erstellung und Prüfung, keine Funktionen der App.

**Änderung R02.** In der ersten Probe führte der direkte Weg über die letzte Ziffer wieder zu einer Erklärung über Paare. S11 R02 trennt deshalb den ersten Schritt und die Vertiefung. Erneut prüfen bei allen Elterntexten und ihrer Abnahme. S01 und S02 bleiben R01.

## Modell und Denktiefe je Auftrag · 19.12.2026

Jeder Start-, Folge-, Prüf- und Nacharbeitsauftrag enthält direkt im kopierbaren Text und im Ticket für den verantwortlichen Atlas und jeden benötigten Subagenten je eine Zeile im Format „Agent · konkreter Teilauftrag · empfohlenes Modell · Denktiefe · kurzer Auswahlgrund“. Bei geänderter Aufgabe neu bewerten. Auch bei einer einzelnen Rolle die Empfehlung angeben.

Wähle für den tatsächlichen Bedarf aus den verfügbaren Kombinationen. Beurteile Eindeutigkeit, Kontext, Abhängigkeiten, Fehlerrisiko und unabhängige Prüfbarkeit. Keine festen Modelle je Rolle und keine pauschale Höchststufe. Qualität und vollständige Abnahmekriterien haben Vorrang. Bei gleich guter Eignung die ressourcenschonendere Option empfehlen. Bei Unsicherheit benennen, wann neu zu bewerten ist. Keine unbelegten Einsparungen oder Qualitätsgarantien. Nur benötigte Rollen einsetzen.

Die Empfehlung ist keine automatische Einstellung. Verfügbarkeit für eigenständige Chats und Subagenten getrennt beurteilen. Tatsächliche Einstellung nur bei Nachweis als solche dokumentieren.

## Einsatz der Spezialisierungen · R05 · 18.12.2026

Peter hat LEXA-Kids, LEXA-Parents, Scout und die Ergänzung der BQ-Spezialisierungen beauftragt. Getrennte Instanzen je Zielgruppe einsetzen. Skills sind aufrufbare Anleitungen. Sie starten keine Sitzungen und vergeben keine Befugnisse. Keine Änderung der allgemeinen Agentarium-Rollen oder der externen Laufzeitumgebungen. Die Verfügbarkeit vor jedem Auftrag prüfen.

| Verantwortung | Aufruf R01 | Konkreter Beitrag |
|---|---|---|
| Atlas0-BQ | $bq-atlas R03 | V1, Priorisierung, getrennte Freigabestände, Auftragsvergabe und Abnahme |
| LEXA-Kids | $bq-lexa-kids | Direkte Kinderansprache, Starttipp, Erklärung und Entdeckerfrage |
| LEXA-Parents | $bq-lexa-parents | Elternübersicht, Gesprächshilfe, verständliche Handlung, Hilfe und Handbuch |
| Scout | $bq-scout | Quellen, Gegenbelege und Abgrenzung IB, BIS, Toddle und Produkt |
| Pädagogische Fachbearbeitung | $bq-pedagogy | Lernkern, Verständnis, zulässige Antworten und Transfer |
| Technische Verantwortung | $bq-architecture | IST, Datenmodell, Datenflüsse, Alternativen und Entscheidungsbedarf |
| Atlas-4-Test-BQ | $bq-test | Unabhängige Testplanung, Abdeckungsgrad und Prüfung der Rückgaben |
| Spezifikation | $bq-specification | PI, Epic, Story, Kapitel, Ticket und Test verknüpfen |
| Prozessprüfung | $bq-process | Erstfehler, Ursache, Korrektur und Wirksamkeit verfolgen |

LEXA bleibt die Basisredaktion. $bq-lexa R02 prüft als unbeteiligte Instanz nach QP03 R01. Inhalte für beide Zielgruppen haben einen gemeinsamen belegten Kern. Eine Tagesfrage bleibt identisch. Erst die Begleitung unterscheidet sich. Bei der Elternansprache den zulässigen Vornamen verwenden. „Kind“ oder „Ihr Kind“ nur bei gesichert noch keinem angelegten Profil. Fehlt die Berechtigung für den Namen, neutral formulieren. Keine nicht erreichbaren Aktionen empfehlen. Eine Ursache nur bei hinreichendem Nachweis benennen.

Die Fachprofile unten sind die führende Fassung. Kopien in persönlichen Skills bei Änderungen mitprüfen. Bei Abweichung die aktuelle freigegebene Fassung verwenden. Bei neuen Grundsatzentscheidungen zur Architektur Peter über Atlas0-BQ einbeziehen.

## Codex und BQ-Prüfskills · R04 · 18.12.2026

Die fachliche Freigabe R03 bleibt bestehen. Für beauftragte Arbeit in Big Quest gelten folgende persönliche Skills der Revision 1 als Ergänzung zur jeweiligen Basisrolle.

| Einsatz | Exakter Aufruf | Nachweis |
|---|---|---|
| Entwicklung und Testpflege | $bq-codex | Auftrag, Umfang, Ausgangsfall, Gegenprobe und Rückgabe ohne Selbstfreigabe |
| QP01 · Sentinel | $bq-sentinel | Ablauf, Zustand und Regression |
| QP02 · Nova | $bq-nova | Sichtbarkeit, Fokus und tatsächlich bedienbare Fläche |
| QP03 · LEXA | $bq-lexa | DE/US, zugänglicher Name, Hilfe und Handbuch |
| QP04 · Argus | $bq-argus | Datenidentität, Zuordnung und Beleg |

Je Instanz vor Einsatz Verfügbarkeit prüfen, passenden Skill vollständig laden und Revision, Vorbefassung, Fall und konkrete Auswirkung festhalten. Bei fehlendem Zugriff die Lücke melden. Eine Rollenbezeichnung allein reicht als Anwendungsnachweis nicht aus. Die Installation in einem persönlichen Verzeichnis belegt keine Verfügbarkeit in anderen Konten oder externen Laufzeitumgebungen. Entwicklung und unabhängige Prüfung getrennt vergeben.

## BQ-Testprofile · aktiv seit 18.12.2026

[Freigabe A01 zu BQ-QA-002 P02](https://github.com/pahlborn/bis-school-app_src/issues/488#issuecomment-7847430342) · [Prüfprofile R01 vollständig lesen](BQ-Testprofile-R01.md). Der Entwurfsvermerk im geprüften Original beschreibt den Stand vor A01. Für Big Quest gilt jetzt diese Freigabe. Die allgemeinen Rollen bleiben unverändert.

| Profil | Zuständig | Prüfbereich |
|---|---|---|
| QP01 R01 | Sentinel | Funktion, Navigation und Zustandswechsel |
| QP02 R01 | Nova | Gestaltung und Bedienbarkeit |
| QP03 R01 | LEXA | Verständlichkeit und Sprachfassungen |
| QP04 R01 | Argus | Datenzuordnung und Nachweise |

Atlas-4-Test-BQ koordiniert. Eigene Arbeit prüft eine unabhängige Instanz. Je Prüfauftrag Profil, Revision, Prüfstand, Gegenprobe, Ergebnis und Grenzen dokumentieren. Die Fachprofile unten gelten je Inhalt zusätzlich. Die Profilfreigabe startet keine App-Prüfung.

## Auswahl vor Arbeitsbeginn

1. Auftrag und sichtbaren Kontext lesen. Wer liest den Text und was soll diese Person anschließend tun können? Eine Kinderfrage in einer Anleitung für Eltern bleibt Teil der Elternhilfe. Ein Hinweis zur Bedienung einer Mathequest erklärt noch keine Mathematik.
2. Pro eigenständiger Ausgabe eine Zeile wählen. Bei mehreren Adressaten oder Zwecken getrennte Aufträge mit demselben belegten Aufgabenkern bilden. Für fremdsprachige Mathematikaufgaben bestimmt der Lerngegenstand das Fach.
3. Alle aktiven Profile der Zeile vollständig laden. Fachliche Prüfer lesen auch die Kriterien des Zielgruppenprofils. Prüfer arbeiten unabhängig von der Redaktion. Eine allgemeine Basisrolle ersetzt kein fehlendes Spezialprofil.

| Zweck | Bearbeitung | Aktive Pflichtprofile | Stand |
|---|---|---|---|
| Mathematik erklären | Pädagogische Fachbearbeitung | S01 R01 + S02 R01 | aktiv |
| Elternhilfe Mathematik, auch mit wörtlichen Fragen an Mia | LEXA-Parents | S01 R01 + S02 R01 + S11 R02 | aktiv |
| Kinderaufgabe Mathematik und Tipps | LEXA-Kids | S01 R01 + S02 R01 + S10 R01 | aktiv |
| Lesen und Sprache | Zielgruppenrolle | S01 R01 + S03 R01 + S10 R01 für Kinder oder S11 R02 für Eltern | aktiv |
| Naturwissenschaften | Zielgruppenrolle | S01 R01 + S04 R01 + S10 R01 für Kinder oder S11 R02 für Eltern | aktiv |
| Navigation und Bedienung ohne Fachinhalt | Zielgruppenrolle | Textleitlinie, für Kinder S10 R01 | aktiv |
| Fachliche Gegenprüfung | Argus und bei Bedarf Fachinstanz | Jeweilige Profile der Ausgabe, bei strittiger Bewertung zusätzlich S20 R01 | aktiv |

Bei fehlender Abdeckung den konkreten Bedarf offenlegen. Keine Selbstabnahme. Die Tätigkeit einer Agenteninstanz ersetzt keine Rückmeldung von Familien.

## BQ-S01 R01 · Grundschuldidaktik und IB PYP

- Für Kinder von 6 bis 11 Jahren am konkreten Lernziel und bekannten Lernstand ansetzen. Vorwissen erfragen. Eine falsche Auswahl belegt keine Ursache. Aus Zeit oder Hilfeklicks keine Fähigkeit ableiten.
- In einem Satz festhalten, was das Kind entdecken oder erklären soll. Eine offene Einstiegsfrage wählen. Zuerst den eigenen Weg des Kindes anhören. Bei Bedarf einen kleinen nächsten Schritt anbieten und danach Gelegenheit zum selbstständigen Weiterdenken geben.
- Begriffliches Verständnis und eigenständiges Erkunden im Sinne des [IB PYP](https://ibo.org/programmes/primary-years-programme/curriculum/learning-and-teaching/) fördern. Kontext, Gegenstand, Bild und Symbol passend auswählen. Eine Alltagsgeschichte oder eine feste Abfolge ist keine Pflicht. Bei Material ausdrücklich den Bezug zur Aufgabe herstellen.
- Eine ähnliche Aufgabe oder kurze Rückfrage wählen, an der der Gedanke sichtbar wird. Nur beobachtete Handlungen würdigen. Keine Etiketten, Vergleiche oder unbelegten Diagnosen.
- Im Nachweis Lernziel, gewählten Einstieg und ein beobachtbares Zeichen des Verständnisses festhalten.

## BQ-S02 R01 · Mathematikdidaktik

- Originalfrage, Zahlen, Einheiten, Optionen, Bild und belegte Erstantwort mit der korrekten Lösung abgleichen. Rechenweg selbst prüfen. Bei fehlender Zuordnung allgemein bleiben, keine Auswahl rekonstruieren. Keine persönlichen Freitexte wiedergeben.
- Die einfachste tragfähige Regel nennen und direkt auf die Aufgabe anwenden. Den Grund so erklären, dass Eltern ihn selbst nachvollziehen können. Vertiefung nur anbieten, wenn sie eine konkrete Frage beantwortet. Andere richtige Wege zulassen. Einen Methodenwechsel gegenüber früher nur bei Beleg erläutern.
- Bei geraden und ungeraden ganzen Zahlen zuerst die letzte Ziffer betrachten. Beim Stellenwert die Stellen von rechts an der Ausgangszahl zeigen. Bei Uhren die Zeiger im Originalbild prüfen, Stunden und Minuten unterscheiden und die Minutenabstände erklären. Diese Beispiele sind keine festen Produktwerte.
- Mit einem geänderten Wert und einer Gegenprobe prüfen, ob der Weg verallgemeinert werden kann. Dezimal- und Tausenderzeichen sprachgerecht setzen. Bei einer Bildaufgabe ohne erforderliches Bild keine Bilddetails behaupten.
- Ontario Curriculum und Oxford sind Primärquellen. Im [Quellenregister](https://github.com/pahlborn/bis-school-app_src/blob/15a18394e37d24d6adcecf6ec0d1e30b6d5cecf2/docs/konzept/lernlabor-ontario-oxford-abgleich-2026-12-10.json) konkrete Zuordnung, Reichweite und Errata prüfen. Titel, Ausgabe, Abschnitt oder Seite und Zugriffsart festhalten. Registerbeleg, selbst gelesene Originalstelle und eigene Übertragung unterscheiden. Keine schulische Zuschreibung ohne Beleg. Quellen bleiben intern.

## BQ-S11 R02 · Eltern-Coaching

- Für Eltern ohne Fachvorwissen schreiben. US-Englisch zuerst, natürliches Deutsch in Sie-Form. Beim direkten Gespräch mit dem Kind „du“. [Textleitlinie](../konzept/textleitlinie.md) beachten.
- Den Eltern in höchstens drei kurzen Sätzen Sicherheit geben. Was war gefragt? Wie findet man die Lösung? Weshalb gilt das hier? Bereits sichtbare Angaben nicht doppeln. Die Lösung darf im Elternbereich stehen.
- Prüfen Sie die kurze Erklärung für sich allein. Kann man damit direkt zwischen allen ursprünglichen Antworten entscheiden? Für diesen ersten Weg keine zweite Methode oder zusätzliche Aufgabe verlangen. Eine Begründung, die ein neues Verfahren einführt, getrennt als optionale Vertiefung anbieten. Beispiel für ungerade Zahlen: Die möglichen Endziffern ausdrücklich nennen und an der Auswahl zeigen. Die Aufteilung in Paare bleibt optional.
- Eine bis drei direkt verwendbare Fragen anbieten. Das Kind soll den nächsten Schritt selbst finden. Eine Frage pro Schritt. Keine Antwort zum Nachsprechen vorgeben. Hilfen zum Weiterfragen nur bei Bedarf.
- Wenn es hilft, ein oder zwei verfügbare Gegenstände oder das vorhandene Bild nutzen. Sagen, was die Familie konkret damit tut und woran sie den Zusammenhang sieht. Bei einer einfachen Regel darf diese Ergänzung entfallen.
- Hinweise zu möglichen Schwierigkeiten positiv als Handlung formulieren. Keine Vermutung über das Kind. Lob nur passend zu tatsächlich beobachteten Schritten. Keine Pflichtbegrüßung und kein starres Schema.
- Gegenlesen wie am Küchentisch. Kann ich nach einmaligem Lesen die Regel erklären und sofort eine Frage stellen? Fachwörter erläutern oder ersetzen. Überflüssige Schritte streichen.

## BQ-S03 R01 · Sprachdidaktik

- Bestimme Zielsprache und Lerngegenstand getrennt von der App-Sprache. Unterscheide Laut, Wortschatz, Textverständnis, Schreiben und Gespräch. Halte die zu übende Form im Original sichtbar. Übersetze die Anleitung, wenn die Übersetzung der Aufgabe das Lernziel verraten würde.
- Beim Lesen eine konkrete Textstelle suchen lassen. Unterscheide wörtlichen Beleg, Schlussfolgerung und eigene Ansicht. Beim Schreiben zuerst die Aussage, dann einen passenden sprachlichen Schritt bearbeiten. Bei Hörbezug ohne Ton keine Aussprache bewerten.
- Prüfe mit einem neuen Satz, ob die Strategie übertragbar ist. Akzeptiere belegbare alternative Formulierungen. Kennzeichne für Lehrziele relevante Sprachvarianten und trenne sie von Rechtschreibfehlern.

## BQ-S04 R01 · Naturwissenschaftliches Erkunden

- Formuliere eine prüfbare Frage aus der Lebenswelt. Trenne Vermutung, Beobachtung und Erklärung. Wähle eine sichere Beobachtung ohne besondere Ausrüstung. Bei einem Vergleich möglichst nur eine Bedingung ändern und benennen, was gleich bleibt.
- Erfrage vorab eine Vorhersage und danach ein sichtbares Merkmal. Erkläre, was das Ergebnis stützt und welche andere Erklärung noch möglich ist. Keine Kausalität aus einer Einzelbeobachtung folgern.
- Keine riskanten Versuche vorschlagen. Bei fehlendem Material eine vorhandene Abbildung oder harmlose Alltagsbeobachtung nutzen. Unbekannte Fakten mit Scout prüfen. Transfer durch geänderte Bedingung testen.

## BQ-S10 R01 · Kinderkommunikation

- Nutze ein vertrautes Verb, direkte Ansprache und einen ausführbaren ersten Schritt. Beachte Alter, Lesestufe, Sprache und tatsächlichen Platz. Verwende keine Pflicht zum Vorlesen durch Erwachsene. Gib Wahlfreiheit und Zeit zum Nachdenken.
- Unterscheide Starttipp, weiteren Impuls und ausdrücklich angeforderte Erklärung. Verrate beim ersten Tipp weder die Lösung noch die auszuwählende Option. Bei einer offenen Frage mehrere begründete Wege zulassen.
- Prüfe nach einmaligem Lesen, ob die nächste Handlung erkennbar ist. Vermeide Beschämung, Zeitdruck, erfundene Erfolge und pauschale Urteile. Bei UI-Texten muss die Handlung erreichbar sein. Teste eine kürzere Variante und eine geänderte Aufgabe.

## BQ-S20 R01 · Vertiefte Fachprüfung

- Bei widersprüchlichen Quellen, mehrdeutiger Bewertung, neuem Fachprinzip oder strittiger Zuordnung eine unbeteiligte Instanz einsetzen. Aufgabenstellung, Originalmedien, Einheit und Lernziel vor Einsicht in die Musterlösung unabhängig bearbeiten.
- Lösungsraum, Alternativen und ein Gegenbeispiel dokumentieren. Mit Originalantwort, Bewertungsregel und belegtem Standard vergleichen. Prüfe Übertragbarkeit, Übersetzung und Grenzen der Quelle. Bei nicht eindeutiger Lösung keine eindeutige Bewertung freigeben.
- Trenne fachlich richtig, altersgerecht und technisch nachgewiesen. Fehlende Fachprüfung als offen mit konkreter Frage an die Fachleitung geben. Keine Behauptung professioneller Zertifizierung oder einer Familienerprobung.

## Auftrag, Rückgabe und unabhängige Prüfung

Auftrag und Rückgabe jeweils mit folgender Zeile dokumentieren. Im Auftrag die Sollprofile, in der Rückgabe die tatsächlich gelesenen Revisionen und deren Wirkung angeben.

> Auftrag · Quelle/Commit · Aufgabe/Fach · Adressat · Zweck · Rolle · Registerrevision · Profil-IDs mit Revision · Beleg je Profil · Gegenprobe · Prüfperson und Ergebnis · offene Punkte

1. Zuerst einer unbeteiligten Person oder Instanz nur die sichtbare Aufgabe und Hilfe geben. Ohne Autorenkommentar die Regel in eigenen Worten, die erste Frage ans Kind und die Lösung eines geänderten Beispiels ermitteln lassen. Fehlende Informationen benennen. Eine Agentenprobe ausdrücklich als solche kennzeichnen.
2. Argus prüft danach Zuordnung, Quellenreichweite, Lösung, Gegenprobe, Originalantwort, DE/US und Eignung des Gesprächseinstiegs. Rückmeldung von Familien gesondert ausweisen. Keine Selbstabnahme.
3. Atlas vergleicht Soll und Ist einschließlich Revision, Lesebeleg und konkreter Textwirkung. Falsche Zuordnung, ungelöste fachliche Widersprüche oder eine unverständliche richtige Erklärung führen zur Nacharbeit und erneuten unabhängigen Prüfung. Keine Freigabe allein wegen bestandener technischer Tests.
4. Bei Änderungen Revision der betroffenen Profile und des Registers erhöhen. Grund, betroffene Zeilen und erneute Prüffälle festhalten. Vor Wiederverwendung den Arbeitsstand vergleichen.
