# Lernlabor 2 · Grade 3 · Ziel, Umfang und Nachweise

Initiative **BQ-LL-G3** · führendes Epic **BQ-LL-G3-E1** · Zielrevision **V2** · Arbeit begonnen **16.12.2026** · Status: **in Umsetzung**.

## Ziel und Freigabe

Peter beauftragt einen eigenständigen Mock, der jede Aufgabenart aus Oxford PYP 3 und Ontario Grade 3 exemplarisch enthält, mit mehreren fachlich sinnvollen Bedienwegen, soweit digital unterstützbar. Der bereits in BQ umgesetzte Bestand bleibt ebenfalls zugänglich. Anzeige, Gliederung und Optik orientieren sich an BQ, damit BQ-Nutzer sich rasch zurechtfinden. Das vorhandene Lernlabor bleibt als Referenz erhalten. **BQ selbst wird nicht geändert.**

Zielrevision V1 enthielt noch die offene Frage nach einzelnen gedruckten Teilaufgaben. Peter hat sie ausdrücklich beantwortet: Aufgabenarten exemplarisch, keine Abschrift sämtlicher Teilaufgaben; eigenes „Lernlabor 2“ auf bestehender Basis. V2 ist damit freigegeben. [Originalaufnahme V1](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781003705) · [ausdrückliche Zielpräzisierung V2](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781044220).

Die Jahresabdeckung ist Ziel des Katalogs, keine bereits nachgewiesene Eigenschaft einer leeren Liste. Kapitel, Erwartungscode, pädagogische Aufgabenart, Generatorgruppe, Beispielaufgabe und Bedienweg werden getrennt erfasst. Eine neue Karte oder eine zusätzliche Zahleneingabe allein ergibt keinen neuen fachlich sinnvollen Bedienweg.

## Verbindliche Stände und Arbeitsgrenzen

| Gegenstand | Referenz |
|---|---|
| BQ-Basis bei Beginn | `main@793b95c5291056023b617595c33992253082731e`, Paketversion **0.166.12-beta**. Aktueller Produktcode wird an diesem Ref gelesen, nicht aus alten Produktdateien im Laborzweig. |
| Laborbasis | `mock/lernaufgaben-ui-20261128@15a18394e37d24d6adcecf6ec0d1e30b6d5cecf2`; enthält V12, Quellen-PDFs und Claude-Prüfauftrag. |
| Neue Produktvorgaben | PR #463, auf main: `docs/konzept/backlog.md`, Abschnitt Lernlabor, und `docs/konzept/handbuch-notizen.md`, Abschnitt Forschungsgrundlage. |
| Unabhängiger Vorbefund | PR #455@`0c54c3974187c46b4fde4974304a2045f0d0219b`: `docs/pruefung/claude-big-quest-lernlabor-review.md`. Bericht und Empfehlungen sind keine Implementierungsfreigabe. |
| Originalquellen | [Ontario Teil 1/2 und Oxford 2019](../quellen/lernlabor/README.md), unverändert. Ausgaben, Hashes und Seitenkonventionen im bestehenden [Quellenregister](lernlabor-ontario-oxford-abgleich-2026-12-10.json). |
| Arbeitsleitfaden | [Aktueller ATLAS-EL](https://github.com/pahlborn/agentarium/blob/main/ATLAS-ENTWICKLUNGSLEITFADEN.md), tatsächlich geladene **R03** am [Commit 6b321cdf](https://github.com/pahlborn/agentarium/blob/6b321cdfbfd12bd53513593101fe8397f84bbdff/ATLAS-ENTWICKLUNGSLEITFADEN.md), dazu Rulebook/Process 1.4 an demselben Stand. |

Nur Mockquellen und zugehörige Dokumentation unter `docs` verändern. Kein BQ-Produktcode, keine App-Version, Konten, Evaluationen, Aufgabensteuerung, CI, Veröffentlichung, Relay oder Gateway. Kein Merge nach main ohne Peters Ja zu genau diesem PR. Keine neue Infrastruktur. Tatsächliche Rollen und ihre gelesenen Leitfadenstände werden im bestehenden PR #252 belegt; Kopien/Worktrees sind quellgebunden und werden nach Abschluss entfernt.

## Fachlicher Ablauf und Kapitel

Alle folgenden Kapitel führen auf **Epic BQ-LL-G3-E1**. Die zulässige Zieländerung ist V2; die BQ-Gestaltung wird aus dem oben bezeichneten aktuellen Produkt-/Styleguide-Stand abgeleitet. Gestaltungsautor ist Nova, Text-/Hilfsautor LEXA, technische Verantwortung liegt beim benannten tatsächlichen Codex-Owner; Atlas koordiniert und integriert.

| Kapitel / Frage | Story | Ablauf und Verantwortung |
|---|---|---|
| Was kann ich üben? | **LL2-S1 / LL2-S2** | Scout erstellt die vollständige Quellenartenmatrix; der technische Owner erfasst den aktuellen BQ-Bestand. Nova führt beides in Fach → Bereich/Quest → Aufgabenart → Beispiel zusammen. Herkunft ist Filter/Vermerk, keine konkurrierende Hauptnavigation. |
| Wie bearbeite ich die Aufgabe? | **LL2-S3** | Ein eigenes exemplarisches Aufgabenobjekt mit unverändertem Lernziel und Ausgangswerten wird in sinnvollen benannten Bedienwegen bearbeitet. Zwischenstände sind je Weg getrennt. Das Speichern eines Wegs behauptet keine Gleichwertigkeit von Lernnachweisen. |
| Was hilft mir beim Verstehen? | **LL2-S3** | LEXA und technischer Owner trennen offene Denkhilfe, ausdrücklich angeforderte Lösung und anderes Beispiel. Keine automatische Antwortübernahme und kein Endergebnis als unbemerkter Hinweis. |
| Wie arbeite ich mit Material oder Papier? | **LL2-S4** | Konkreter Papier-/Realauftrag mit Ausgangsdaten, benötigtem Material und Besprechungsgrenze. Reale Tätigkeit nicht als automatisch korrekt bewerten. Rückkehr erhält den Mockzustand. |
| Woher stammt das und was existiert in BQ? | **LL2-S4** | Geschlossene Erwachsenendetails auf derselben Arbeitsfläche: Quelle/Fundstelle, tatsächlich geprüfter BQ-Bezug, konkrete Laborvariante, Grenzen und persönliche Beobachtungen. |

Hilfe, FAQ und Handbuch werden für den Mock über diesen Ablauf und die bestehende [Programmdokumentation](bedienlabor-digitale-lernaufgaben.md) abgeglichen. Der aktuelle Handbuchabschnitt auf Produkt-main ist Referenz, kein Anlass zu einer App-/Handbuchveröffentlichung. Ein eigenes Produkt-Handbuch für das frühere Labor existiert nicht; deshalb kein künstliches zweites Handbuch aufbauen. Zuständiger Textabgleich: LEXA, Gestaltung: Nova, Integration: Atlas.

## Abnahmekriterien V2

| ID | Erwartetes, prüfbares Ergebnis |
|---|---|
| **LL2-COV-1** | Jede tatsächliche Oxford-Themeneinheit und jede relevante Ontario-Erwartung ist mit konkreten Aufgabenarten/Lernanforderungen und exakten Primärfundstellen verknüpft. Unterhandlungen und analoge Grenzen sind erfasst; keine pauschale Vollständigkeit aus einer Kapitelzählung ableiten. Unabhängige Quellen-/Zielprüfung durch Argus. |
| **LL2-COV-2** | Alle gegen aktuelle BQ-Basis ermittelten technischen Gruppen bleiben mit passenden Beispielen/Antwortarten zugänglich. Aktuell regulär/Vorschau/Archiv unterscheiden; keine Behauptung über Kinderkonto oder veröffentlichten Stand. Neue Mathematikarten und bestehende andere BQ-Fächer nicht als fachlich durch dieselben Mathematikquellen bestätigt ausgeben. |
| **LL2-WAY** | Jede Aufgabenart besitzt ein tatsächlich nutzbares exemplarisches Aufgabenangebot. Mehrere Wege sind fachlich verschieden und sinnvoll. Ist weitere digitale Unterstützung nicht zuträglich, wird der konkrete analoge Weg begründet und ausführbar als Papier-/Realauftrag angeboten. Keine Platzhalter als fertige Interaktion zählen. |
| **LL2-HELP** | Offene Hilfe, anderes Beispiel und Lösung sind erkennbar getrennt; Lösung nur auf ausdrückliche Anforderung. Hinweise tragen zum nächsten eigenen Schritt bei. Kein ungefragtes Ausfüllen der Antwort, keine Gleichsetzung verschiedener Hilfegrade. |
| **LL2-STATE** | Lernziel und Ausgangswerte bleiben beim Wegwechsel gleich, Zwischenstände bleiben getrennt erhalten. Sprachwechsel, Auswahl, Rückschritt/Reset und Papier-Rückweg verhalten sich nachvollziehbar. Ungültige Eingaben verändern kein Modell unbemerkt. |
| **LL2-UI** | BQ-vertraute Fächer, Bereich-/Questkarten und Arbeitskarte; sichtbar als Lernlabor 2/Mock. Kernaufgabe und Auswahlweg auf breitem und schmalem Display auffindbar, Tastatur-/Tippbedienung ohne Hover, kein horizontaler Überlauf. Keine Bewertungs-/Quellenkonsole zwischen kindlichen Arbeitsschritten. Nova prüft den tatsächlichen Stand gegen die bezeichneten BQ-Bausteine. |
| **LL2-TEXT** | LEXA prüft tatsächlich geänderte Auswahl-, Aufgaben-, Hilfe-, Rückmelde- und Papiertexte in DE/EN gegen die aktuelle Textleitlinie. Originale Sprachaufgaben/Schulbegriffe werden nicht durch unbegründete Übersetzungen verfälscht. |
| **LL2-E2E** | Sentinel prüft den ganzen Normalablauf und mindestens einen Fehler-/Rückweg an exakten Auslieferungsbytes unabhängig. Echte Oberfläche, Quelle und Zustandswirkung statt nur Komponentenanzahl; aussagekräftige Gegenkontrolle für Vollständigkeit und Antwort-/Hilfefehler. |

**Normalfall:** Fach und Aufgabenart wählen → Beispiel und Bedienweg bearbeiten → passende Rückmeldung → Denkhilfe/anderes Beispiel ausdrücklich öffnen → zweiten Weg mit denselben Ausgangsdaten vergleichen → Papierauftrag öffnen und zurückkehren. **Fehlerfall:** leere oder ungültige Eingabe → konkrete Rückmeldung ohne falschen Erfolg → korrigieren; Weg-/Sprachwechsel und Rückweg verlieren keine fremden oder persönlichen Zustände. Für reale Messung bleibt die automatische Richtigbewertung aus.

Die konkrete Testumgebung und IDs der tatsächlich ausgeführten Fälle werden im neuen Prüfnachweis dokumentiert. Die Cloud-Browserpolicy blockiert `file:`; `page.setContent` identischer inlined HTML-Bytes mit gesperrtem Netzwerk ist ein zulässiger tatsächlicher Darstellungsbeleg. Das ersetzt keine behauptete erfolgreiche `file:`-Öffnung in dieser Umgebung oder iPad-/Safari-Abnahme. Kein Policyumbau, Server oder Paketinstallation für die Probe.

## Tatsächlicher Zwischenstand und nächste Übergaben

- **Scout:** [Eigene vollständige R1-Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782771101), Originalcommit `67839f6e88d696050d56482d8cf29f525782607d`, integriert als `b8c421f`. Die [Quellenmatrix](lernlabor2-grade3-quellenmatrix.json) enthält 129 Aufgabenarten, verknüpft mit 32 Oxford-Themen/104 Facetten und 46 spezifischen Ontario-B–F-Codes plus C4/A1/120 Facetten. 20 Arten nur Oxford, 26 nur Ontario, 83 gemeinsam. Das ist eine gelieferte Fachgliederung mit eigenen Struktur-/Seedchecks, noch keine unabhängige Vollständigkeitsfreigabe oder fertige Bedienabdeckung. SEL ist keine automatisch bewertete Quest; die frühere Zahl 44 ist überholt.
- **Technischer Owner:** frischer aktueller BQ-Zensus meldet erneut 177 technische Gruppen / 708 Beispiele / 25 Quests / 7 Fächer / 3 Studios. Der Beleg ist eine neue Quelleninventur, keine curriculare oder Bedienabnahme. Atlas hat die zwei neuen Numerikbeispiele tatsächlich auf breitem/schmalem Bildschirm gesehen und Materialtausch sowie +20/−2 bedient; [genauer Erstprobenbeleg mit HTML-SHA](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782475623). Der vollständige Artenausbau und unabhängige QA bleiben offen.
- **Nova:** [fachlicher Gestaltungsentwurf geliefert](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781321104). Tatsächliche Sichtprüfung folgt am gebauten Stand. Die dort noch zitierte frühere 44er-Zahl ist kein Primärzählbeleg.
- **LEXA:** [Erstredaktion L1 geliefert](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781512921), vom Owner tatsächlich gelesen. Die Textsicht an der gebauten vollständigen Fassung folgt; keine Textabnahme vorweggenommen.
- **Parallele Umsetzung:** Drei tatsächlich gestartete native Codex-Entwickler setzen auf gemeinsamer Basis `0deb79ef` ausschließlich ihre neuen Module um: Numerik/Geld/Muster 60 Arten, Raum/Messen/Uhr 40, Daten/Logik/Coding/Modellieren 29. [Eigene Empfänge/Starts](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782912966). Der gleiche technische Owner integriert Auswahl, BQ-Bestand, Quellen und Module; keine Doppelimplementierung der Shell.
- **Unabhängige Prüfungen:** Argus hat die tatsächliche Quellen-/Zielprüfung am exakten Scout-R1 begonnen, mit eigener Zweckfrage und [Empfang](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782937593). Das Ergebnis ist offen. Sentinel und die tatsächlichen Nova-/LEXA-Endprüfungen folgen am vollständigen, unveränderlich bezeichneten Build. Keine bestandene Gesamtprüfung behauptet.
- **Monitor:** Das aktive Journal ist #147, #2 ist historisch voll. Der aktuelle verpflichtende Producer-Preflight scheiterte vor POST mit `URL is not defined`; ein unabhängiger lesender Codex-Prozessreview bestätigte dies und das veraltete Ziel im Producer. [Eigene reale Rückgabe](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781318582). Kein zulässiger Ersatztransport behauptet, keine Werkzeugreparatur. Echte Rollenrückgaben bleiben im bestehenden Produkt-PR dokumentiert. Globaler Cadence-Zähler/Journalcursor bleiben unbekannt.
- **Unterbrechung und Fortsetzung:** `collaboration.list_agents` meldete nach den Umgebungs-/Werkzeugupdates die beiden laufenden fachlichen/technischen Instanzen als `interrupted`; keine eigenen Endmeldungen erfunden. Beide Worktrees waren erhalten. Dieselben Owner setzen von diesen Checkpoints fort, [Wiederaufnahme und begrenzter Umfang](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7782553731), mit echten eigenen Fortsetzungsbestätigungen. Keine neue Quellenvolllektüre, kein Neubau der schon belegten Probe und keine erweiterten Befugnisse.

Jede neue Revision führt betroffene Quelle, Ziel/Story, Autor, geprüften Commit, Ergebnis und offene Nacharbeit fort. Eine kleine Machbarkeitsprobe reduziert Peters vollständiges Ziel nicht. Abschluss erst nach nachvollziehbarer vollständiger Aufgabenartenabdeckung, funktionsfähigem Mock und den erforderlichen fachlichen/gestalterischen/sprachlichen/unabhängigen Belegen; Peters spätere Anwenderabnahme bleibt getrennt.
