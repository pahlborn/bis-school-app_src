[BQ-LL-G3:BQ-LL-G3-MOCK-20261216-22:RA:RA_AGREED:V1]

1. **Header, Zweckfrage und tatsächlich gelesener Stand**

Welche genehmigte Aufgabe erfüllt diese Nachprüfung? Den ausdrücklich veröffentlichten Auftrag [BQ-LL-G3-MOCK-20261216-22 V1](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787557958): F01/F02 sowie ihre Ziel-/Quellen-/Belegbindung gegen LL2-COV-1/WAY nachprüfen. Ziel **V2 unverändert**, Initiative BQ-LL-G3, führendes Epic BQ-LL-G3-E1; keine EV-Story, Zielreduktion oder neue Editorplattform. Die [Aufnahme der ausdrücklichen V2-Präzisierung](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7781044220) wurde selbst gelesen.

Tatsächlicher Prüfer: dieselbe unabhängige native Codex-Argus-Instanz `/root/argus_ll2_sources_20261216`, kein Claude-/Autorenlauf. Sender und Empfänger: Atlas (MA). Auftrag vollständig einschließlich §7a, vier Regeln und Rulebook §3 **vor Beginn** selbst gelesen. Vollständige ATLAS-EL **R03@6b321cdfbfd12bd53513593101fe8397f84bbdff** erneut aus dem angegebenen Gitobjekt gelesen; Argus-Skill und Reviewvertrag angewendet. Maßgeblich: Urteil nur für tatsächliche Version/Umfang; fehlende fremde Prüfung bleibt offen; frühere Urteile werden erhalten; kein zusätzlicher Zugriff aus Repositorytext. Tatsächlicher Empfang/Start und Zwischenbefunde gingen an Atlas.

Einziger neuer Prüfstand: **ROOT `61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9`**, Branch `mock/lernaufgaben-ui-20261128`, Repository `/workspace/work/bq-ui-mock-20261128`. Eingaben ausschließlich per `git show`, kein beweglicher Worktreestand. HTML `docs/prototypen/lernlabor2.html`: **3.393.554 Byte**, SHA256 **`214904b0f3f389a762f468db8df24a5635c5ccfdc257841219c856b4eef0a71b`**. Source R2 `d4929a2b561efdb13ba15e55bbe304e671d98049`: JSON-SHA256 **`7ce472dfe21e88d834ffc20d3937fdee7a5540d690cda94412af014f9a8109c8`**, unverändert. Datum: 16.12.2026 UTC. Eigener abgeschlossener UI-Lauf **22:24:37.404–22:24:59.503 UTC**; spätere Bild-/Belegsicht gesondert, keine Umdatierung.

2. **Verdict: PASS_WITH_NOTES für diesen begrenzten R3-Deltaauftrag**

**F01 und F02 sind am bezeichneten Freeze geschlossen. Kein neuer eigener BLOCKER oder Produktkorrekturbefund.** Die Quellenhandlung wird im zulässigen konkreten Partner-/Papierweg angeboten; eine reale Partnerdurchführung ist damit nicht nachgewiesen. Die weiteren **127 Arten werden qualifiziert aus dem alten eigenen Audit fortgeführt**, einschließlich seiner ausdrücklich ausgewiesenen Teil- und Ausführungsgrenzen. **Kein neuer 129/129-WAY-Browserpass und keine Gesamtfreigabe.** Die ursprüngliche R1-FAIL-Rückgabe bleibt am alten `13f900b1`/HTML `ce7f9778…24441` gültig und unverändert erhalten.

3. **Coverage und eigene Rohbelege**

Selbst vollständig gelesen: kanonisches V2-Ziel `docs/konzept/lernlabor2-grade3.md`, aktueller Liefer-/Prüfbericht `docs/pruefung/2026-12-16-lernlabor2-grade3.md`, vollständige Ownerrückgabe `rueckgabe-r3.md`, README/Vertragsdelta, beide Originalfixaufträge und vollständigen Autorreturns, relevanter eigener Altbericht sowie Cadence …-16. Keine erneute Vollquellenlektüre, keine Neuprüfung aller129 UI-Arten und kein708-BQ-Antwortlauf.

**Statischer Delta-/Carryoverbeleg:** [static-audit.json](/tmp/argus-ll2-22-20261216/static-audit.json), reproduzierbar mit [static-audit.mjs](/tmp/argus-ll2-22-20261216/static-audit.mjs).

- HTML-/Matrixhash und alle12 Moduldateihashes gegen das tatsächliche Manifest geprüft; sechs Modell-/Rendererfactorys stehen wörtlich im HTML. Das Manifest allein wird nicht als Funktionsnachweis behandelt.
- Originale F01 `7c73ab7468ec29bee507ef0aa30edd83ac5e0538` und F02 `b93a288c14fe28af936a4c9f345e9f709aa8dd89` sind tatsächliche Vorfahren des Rootfreeze. F01-Dateien sind mit dem Original bytegleich. F02-Modell und -Texte sind bytegleich; beim integrierten Renderer bestehen zusätzlich die schon vorhandenen drei Randfarbenkorrekturen, bei TYPES die zwei ausdrücklich benannten US-Schreibweisen.
- Alle129 IDs/je zwei generierten Aufgaben verglichen: **Seeds, Lernziel-IDs und Wege unverändert**, 258 reine Modellgenerierungen, keine258 UI-Fälle. Außerhalb F01/F02 ist nur `G3-NUM-ROUND` im Typobjekt durch zwei `neighbours`→`neighbors`-Promptwerte geändert; Zahlendaten bleiben identisch. Raum-TYPES/-Modell und Datenmodell bytegleich. Gemeinsame Shell-/Hilfeänderungen bleiben als solche abgegrenzt und sind kein pauschaler Regressionserfolg.
- Der volle alte eigene Bericht und beide129-ID-Tabellen sind im Repo **bytegleich** zu meinen ursprünglichen Dateien erhalten: `docs/prototypen/lernlabor2/belege-review-r1/argus/`. Die alten Grenzen werden nicht gelöscht oder in neue Ausführung umbenannt.

**Eigene tatsächliche UI-Prüfung:** [ui-audit.json](/tmp/argus-ll2-22-20261216/ui-audit.json), [eigenes ausführbares Skript](/tmp/argus-ll2-22-20261216/ui-audit.mjs). Echter installierter Chromium **156.0.8078.79**, frischer Kontext/Seite je Fall, identische Git-HTML-Bytes im Speicher via `page.setContent`, offline und Seitenrequests blockiert. **18/18 deklarierte Fälle abgeschlossen/beobachtet**, **0 Pageerrors / 0 Seitenrequests**: **16 R3-Fälle und zwei wirksame Altfassung-Gegenproben**. Die Typauswahl nutzt `select()` nur zur Auswahl; Varianten, Sprache, Wege, mathematische Eingaben/Prüfungen, Papiernotiz und Download werden über tatsächlich gerenderte Controls bedient. Keine Such-/allgemeine Navigationsabnahme daraus ableiten.

| Eigene Fälle | Tatsächlich geprüft |
|---|---|
| F01-v0/v1 × DE/EN × 390/1280, acht Fälle | Konkrete Seedbindung, alle fünf Schritte einzeln durch tatsächliche Layoutbereiche gescrollt/unverdeckt; Fokus; Notiz/Tätigkeitsangabe ohne Modellprüfung; Sprache, Weg, andere Variante/Rückkehr; echter JSON-Download. |
| F02-v0/v1 × DE/EN × function-table/equations, acht Fälle | Unverratener Anfang; leere/falsche/richtige Regel; Freigabe auch bei falscher Regel; falsche Anwendung; fehlende/falsche/richtige Umkehr; fehlende Begründung; `discuss`; getrennte Weg-/Variantenwerte und Spracherhalt; explizite Lösung aus beiden Paaren. |
| OLD-F01 @13f900b1 | Derselbe neue Partnerauftrag-Prüfmaßstab scheitert tatsächlich am früheren Ein-Figur-Papiertext. |
| OLD-F02 @13f900b1 | Derselbe Unverratenheitsmaßstab scheitert tatsächlich am sichtbaren +7; eigenes Regelfeld fehlt dort. |

**Sechs Bilder tatsächlich selbst angesehen**, keine bloße Dateiliste: [F01 DE Schritt1](/tmp/argus-ll2-22-20261216/F01-v0-de-390-step1.png), [DE Änderung/Besprechung](/tmp/argus-ll2-22-20261216/F01-v0-de-390-step4.png), [F01 EN Variante1 Schritt1](/tmp/argus-ll2-22-20261216/F01-v1-en-390-step1.png), [EN Änderung/Besprechung](/tmp/argus-ll2-22-20261216/F01-v1-en-390-step4.png), [F02 EN ungelöst](/tmp/argus-ll2-22-20261216/F02-v0-en-function-table-initial.png), [F02 DE explizite Lösung](/tmp/argus-ll2-22-20261216/F02-v1-de-equations-solution.png). Die fünf langen Papierschritte müssen gescrollt werden; kein Anspruch, alles gleichzeitig in einem Viewport zu zeigen.

4. **Disposition der Befunde / Nachweis und Gegenbeleg**

**F01 — vormals BLOCKER, jetzt CLOSED / confirmed für das vorhandene Aufgabenangebot.**

Kriterium: Ontario Teil1/PDF143 C3.1 Schreiben/Ausführen und PDF145 C3.2 Lesen/Ändern auch gleichzeitiger Folgen, Quellenfacetten `ON-C3.1-R03`/`ON-C3.2-R02`, LL2-COV-1/WAY/S4. Diese Primäranforderung und der eigene alte Minimalvorschlag werden unverändert angewendet; keine dritte Vollquellenrunde.

Exakte Implementierung: [arten-daten-logik.mjs](https://github.com/pahlborn/bis-school-app_src/blob/61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9/docs/prototypen/lernlabor2/arten-daten-logik.mjs#L145), [Renderer.paper](https://github.com/pahlborn/bis-school-app_src/blob/61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9/docs/prototypen/lernlabor2/renderer-daten-logik.mjs#L234), Texte derselben Art und [Shell-Papier/Export](https://github.com/pahlborn/bis-school-app_src/blob/61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9/docs/prototypen/lernlabor2/runtime.mjs#L63). Originalautor/Owner: Datenautor …-17, danach derselbe technische Integrationsowner.

Die sichtbare Anleitung verlangt Material, zwei Figuren und beschriftete **selbst geschriebene/gelesene** Streifen, Start0, pro gemeinsamem Signal je eine Anweisung, eigene Positionstabelle; danach dieselben Folgen seriell. Genau **ein** Befehl wird geändert, die Wirkung **vorher** notiert; beide Folgen werden wieder gemeinsam ausgeführt und Vorhersage/Beobachtung menschlich besprochen. Variante0: A1/B2/3 Signale; Variante1: A2/B3/2 Signale, DE/EN korrekt aufgelöst, keine Platzhalter oder vorgegebenen Endpositionen. Die Begründung des Realwegs steht dabei: gemeinsames Handeln macht Gleichzeitigkeit sichtbar.

Eigene acht Folgen bestätigen die tatsächlich erreichbare Anleitung, sämtliche fünf unbedeckten Schritte bei390/1280 sowie deren State-/Exportbindung. Die vier erhaltenen mobilen JSON-Downloads (je6–10KB) sind echte Exporte mit unveränderter sichtbarer `paper.instruction`; die Testnotiz ist ausdrücklich synthetisch. Häkchen/Notiz verändern weder `ways` noch `checks`; es wird keine reale Richtigkeit behauptet. Die alte390px-Überlagerung ist für diese geprüften Papierfolgen nicht mehr vorhanden.

Gegenbeleg/Grenze: Digitale Tick-/Tabellenwege bleiben ausschließlich **Verfolgen**; der Text bezeichnet sie jetzt genau so. CODE-ALTER bleibt ein Loopbeispiel, kein paralleler Editor. Die zusätzlich erforderliche Parallel-Schreib-/Änderungshandlung liegt jetzt im konkreten Papierweg von CODE-CONCURRENT. Physische Durchführung weiterhin NOT_TESTED. **Kein weiterer Produktfix für F01 erforderlich**; Original-R1-FAIL bleibt historisch erhalten.

**F02 — vormals MINOR, jetzt CLOSED / confirmed.**

Exakter Umfang: `G3-PAT-FUNCTION`, beide Seeds, beide Digitalwege, DE/EN; Papierauftrag statisch gegen denselben aktualisierten Aufgaben-/Typtext geprüft. [TYPES](https://github.com/pahlborn/bis-school-app_src/blob/61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9/docs/prototypen/lernlabor2/arten-numerik-geld.mjs#L2386), [Renderer](https://github.com/pahlborn/bis-school-app_src/blob/61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9/docs/prototypen/lernlabor2/renderer-numerik-geld.mjs#L116), [Modellbewertung](https://github.com/pahlborn/bis-school-app_src/blob/61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9/docs/prototypen/lernlabor2/familie-numerik-geld.mjs#L541). Owner: Numerikautor …-18, danach Integrationsowner.

Vor eigener Eingabe steht weder +7 noch +6 im sichtbaren Anfang. Es werden eine **passende Additionsregel** und deren Begründung an beiden Paaren verlangt. Anwendung öffnet nach vorhandenem Vorschlag/Begründung unabhängig von mathematischer Richtigkeit: auch der eigene falsche Vorschlag9 öffnete sie in allen acht Folgen. Daher kein Korrektheitsorakel durch die Freischaltung. Erst ausdrücklich ausgelöste Prüfung meldet Regel-/Anwendungs-/Umkehrfehler getrennt.

Variante0:7, Ausgabe42, Eingabe41; Variante1:6, Ausgabe38, Eingabe41. Bei `equations` sind zusätzlich Vorwärts- und Umkehrwerte nötig. Leere/falsche Eingaben ergeben keinen Erfolg; richtige quantitative Werte mit Erklärungstext ergeben **`discuss`**, kein automatisches Urteil über dessen Inhalt. Das Löschen der Erklärung ergibt wieder `function-reason-needed`, ohne gespeicherte Anwendungswerte zu löschen. Weg-/Sprach-/Variantenwechsel bewahren die getrennten Werte. Die ausdrücklich geöffnete Lösung zeigt die Differenz **beider** Paare, passende Additionsregel, Vorwärts-/Umkehrrechnung und Probe; kein allgemeiner Eindeutigkeitsanspruch für beliebige Funktionen.

Gegenbeleg/Grenze: Der Browser prüft nur Begründungstext-Präsenz, nicht dessen Wahrheit. Das ist sichtbar erklärt und entspricht der menschlichen Besprechungsgrenze. Der alte Anfang fällt in OLD-F02 weiterhin durch. **Kein weiterer Produktfix für F02 erforderlich.**

5. **Acceptance matrix des erklärten Umfangs**

| Kriterium | Status | Eigener Nachweis / Grenze |
|---|---|---|
| Genehmigter Zweck, V2/Epic, eindeutiger Rootfreeze | passed | Vollauftrag/R03/Zielbeleg, HTML-/Manifest-/Matrixbindung. |
| F01: konkrete Parallel-Schreib-/Lese-/Änderungshandlung im zulässigen Partnerweg | passed | Acht UI-Folgen, fünf sichtbare Schritte, beide Seeds/Sprachen; OLD-F01 wirksam. |
| F01: State/Export und keine automatische Realbewertung | passed | Echte JSON-Downloads, Instruktion identisch, Notiz/Flag verändern keine Modellprüfung. |
| F02: Regelermittlung/Begründung ohne Vorabregel, unabhängig von Richtigkeit freigeschaltete Anwendung | passed | Acht digitale Normal-/Fehlerfolgen, OLD-F02 wirksam; Papiertext statisch. |
| F02: getrennte quantitative Fehler, unbewertete Erklärung, explizite Herleitung | passed | Tatsächliche Fehlercodes, `discuss`, Lösung, Zustandswechsel. |
| Unveränderte Source-R2,127 übrige Arten mit Zahlen-/Wege-/Ziel-Carryover | passed | Byte-/Objekt-/258 reine Modellgenerierungsvergleiche; keine neue UI-Abnahme dieser127. |
| Ziel-/Autoren-/Kriterien-/Belegkette und regelgebundene Einzelquelle im Delta | passed | Abschnitt6 unten; fremde Autorenprüfungen bleiben Autorenprüfungen. |
| Tatsächliche Papier-/Partnerhandlung, Kindverständnis/Wirkung | not tested | Kein Häkchen-/Notizschluss auf reale Handlung. |
| Gesamte129-WAY-Ausführung, volle Shell-/BQ-/Mobil-/Geräteregression | not tested | Alter Audit mit Grenzen fortgeführt; keine breite Wiederholung beauftragt. |
| Nova-/LEXA-/Sentinel-R3-Gesamtbefunde und finale Gesamtfreigabe | not tested | Parallele unabhängige Rückgaben separat nötig; kein stellvertretendes Urteil. |

6. **Belegkette, Einzelquelle, Abbruchregeln und Evidenzgrenzen**

Die Kette ist für das Delta nachvollziehbar: kanonisches V2-Ziel → LL2-COV-1/WAY und LL2-S3/S4 → eigene alte F01/F02 → vor den Änderungen veröffentlichte Originalautorenaufträge [17](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7786812503)/[18](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7786813692) (21:46:23/26 UTC) → Originalcommits (22:00:31 bzw.21:58:25 UTC) → tatsächliche vollständige Autorreturns [F01](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787211707)/[F02](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7787167021) → derselbe Owner, feste HTML-/Modulhashes → jetzige eigene unabhängige Deltaausführung. Fachautorschaft wurde vorher benannt, nicht nachträglich aus einem Owner-Selbsttest erfunden. Keine Notwendigkeit einer neuen Zielentscheidung.

**Einzelquelle:** `docs/konzept/lernlabor2-grade3.md` bleibt der verbindliche V2-Ziel-/Kriterienort; Prüf-/Ownerdokumente verweisen darauf und kennzeichnen ihre Vorgänger historisch. Source-R2 ist bytegleich; keine konkurrierende neue Artenmatrix oder geänderte Quellenparameter. Sichtbare Materialanleitung und JSON-`paper.instruction` verwenden denselben aufgelösten `paperText`-Pfad; dies ist tatsächlich verglichen, kein Textabgleich nur zwischen zwei Reports. Vollständige Repo-Deduplizierung und708-Hinweissemantik sind kein Umfang dieses Nachprüfauftrags.

**§6/§7a:** Vollständige Issue-Kommentar-Pagination als Index:108 Kommentare, zwei Seiten, Snapshot22:21:29 UTC bis #7787557958; [timeline-index.json](/tmp/argus-ll2-22-20261216/timeline-index.json). Dies ist Metadateninventur, keine Volllektüre aller Bodies; die oben benannten Primäraufträge/Returns und der vollständige [Cadence-Bericht …-16](https://github.com/pahlborn/bis-school-app_src/pull/252#issuecomment-7786951629) wurden separat gelesen. Sie belegen diese erste gezielte Korrekturrunde und bereits bestätigte neue R2-/COV-2-Teilfortschritte; keine zwei abgeschlossenen Gesamtrunden ohne neues Kriterium. LL2 begann16.12., der alte Draft-PR ist kein LL2-Startdatum. Globale problemweise Versuchsstände/Cadence-Zähler bleiben ungeprüft, nicht null. Keine pauschale Entwarnung für fremde Zähler; Regeln gelten unverändert.

**Eigener Abbruch ehrlich erhalten:** Ein erster eigener UI-Adapterlauf wurde angehalten, **nicht bestanden**: mobile `#example-choice` war eingeklappt, der Exportzugriff benutzte außerdem Task-ID statt des vorhandenen Recordschlüssels. Drei schon angelegte Parameterfälle dieses einen Laufs stehen in [ui-audit-aborted-1.json](/tmp/argus-ll2-22-20261216/ui-audit-aborted-1.json), dazu das damalige Skript. Nach genau einer Adapterkorrektur (Auswahl tatsächlich öffnen; Exportrecord anhand gespeicherter Task-ID finden; bei Fehler sofort anhalten) lief die oben bezeichnete18-Fälle-Sequenz vollständig. Kein Produktfix, kein dritter Korrekturversuch oder fortgesetzter Reworkloop durch Argus. Ein vorheriger Metadaten-Leseaufruf scheiterte am hier nicht vorhandenen gh-Flag `--slurp`; normales seitenweises Lesen genügte, keine Tooländerung. Auch das wird nicht als Produktfehler ausgegeben.

Keine neue HTML-/Quellvollkopie außerhalb des Produktrepos: Gitbytes wurden im Prozessspeicher gelesen und direkt an frische Seiten gegeben. Nur eigene kleine Skripte, JSON-Ergebnisse, vier klar synthetische JSON-Downloadartefakte und sechs ausgewählte Bilder unter `/tmp`. Keine Installation, kein neuer Server, kein `file:`-/Policyumbau. Chromium-Viewport ist kein Safari-/iPad-/Touch-/Screenreader-/Kinderbeleg. Anbieter-/Modell-/Effort-/Kosten-/Hostfelder anderer Läufe unbekannt. Autor-/Ownerzahlen (25 eigene Fälle,18 Bilder etc.) werden nicht als eigene unabhängige Wiederholung übernommen. Fehlende andere Nachberichte dürfen parallel entstehen; aus diesem Stand wird keine fremde Freigabe behauptet.

7. **Change impact**

Durch Argus ausschließlich eigene Belege unter `/tmp/argus-ll2-22-20261216`. Keine Repository-, Produkt-, Versions-, Konto-, Evaluations-, CI-, Monitor-, Relay/Gateway-, Hosting-, Policy-, Publish- oder Mergeänderung. Der gesamte betrachtete Gitdelta bleibt in Lernlabor2-Mockquellen und zugehöriger Dokumentation unter docs; keine BQ-/V12-/PDF-/Appänderung zwischen den bezeichneten Freezes. Keine Migration oder neue Produktoberfläche. Dieses Urteil hebt nur die beiden eigenen Befunde im neuen Stand auf und ändert weder deren historischen Schweregrad noch die anderen Rollenurteile.

8. **Offene Entscheidungen / kleinster nächster Schritt**

Keine neue Produktentscheidung und kein eigener Minimalfix offen. Atlas sichert die vollständige Rückgabe, Rohbelege und Bildsicht unverändert und trägt F01/F02 am **neuen** Freeze als geschlossen ein. Danach die tatsächlich eingehenden getrennten Nova-/LEXA-/Sentinelrückgaben mit demselben Ziel-/Bytebeleg zusammenführen; keine Abnahme in deren Namen. Gesamtowner bleibt offen bis zur tatsächlichen Gesamtrückgabe. Bei erneuter relevanter Änderung nur erforderlichen Deltaumfang neu bewerten; keine selbständige universelle Nachprüfschleife.

9. **Next signal / Stop**

**RA_AGREED ausschließlich für den beschriebenen F01/F02-/Ziel-/Carryover-Deltaumfang an `61bb39d21b6ea1923443b5c0d174aee6dc1b2ce9`, HTML-SHA `214904b0…f0a71b`; Verdict PASS_WITH_NOTES wegen ausdrücklich fortbestehender Evidenzgrenzen.** Kein Gesamt-WAY-, UI-, TEXT-, E2E-, Produkt-, Publish- oder Merge-Ja in Peters Namen. Zurück an Atlas (MA), **Stop nach diesem einen begrenzten Durchgang**. Notwendige nächste Halter sind die bereits beauftragten unabhängigen Rollen und der Gesamtowner, kein eigenständiges Weiterarbeiten durch Argus.
