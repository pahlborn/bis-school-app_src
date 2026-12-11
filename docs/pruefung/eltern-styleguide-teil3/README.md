# Elternbereich · Styleguide Teil 3 · 0.166.3-beta

Technischer Entwurf zu Einstellungen, Familie, Profil/Schule, Freigaben, Sicherung/Zurückspielen und den dortigen gemeinsamen Hinweisen. Tatsächlicher technischer Autor: Codex. Basis ist der saubere Squash von #418, `56f5172e9d7500dc76d60ea91ecabaf5aee22593`. Kein Merge und keine Veröffentlichung. Aktuelle unabhängige Prüfung und vollständige PR-CI werden getrennt am konkreten Kopf belegt; dieser Bericht behauptet keine Claude-Abnahme.

Die App nutzt `styleguide/bausteine.css` direkt. `styleguide/`, `docs/styleguide/` und sämtliche Daten-/Sicherheitsmodule bleiben unverändert. H01–H04 und die vorhandenen Teil-1/2-Regeln werden über ihre unveränderten Pins weiter geprüft. Die zusätzliche exakte Teil-3-Inverse stellt vor diesen Prüfungen jedes ursprüngliche Index-Byte wieder her und weist veränderte Nachbar-/Berechtigungs-/Restore-/Lernstellen zurück.

[Abweichungen und erhaltene Extras](abweichungen.md) · [DE/EN-Texte](texte-de-en.md) · [Zustände und Prüfgrenzen](zustandsmatrix.md) · [Quellen und offene Vorlagenpunkte](quellen.md).

Die echten Freigabewege, Konten, Signaturen, Abgleichregeln, Restore-/Undo-/Audioverfahren, gespeicherten Formate und Schlüssel werden nicht neu implementiert. Freigabeübersicht und Formular sowie Profilübersicht und einzelne Bearbeitungsformulare sind jetzt getrennte UI-Schritte. Die vorhandenen Rückwege ohne Schreiben sind ausdrücklich geprüft.

Alle neuen Belege verwenden isolierte synthetische Konten und lokalen Transport. Der Producer erstellt native sichtbare Viewport-Aufnahmen als JPEG80 bei 390/530/820 Bildschirmpixeln, DE/EN, Honig hell/dunkel. Die originale Vorlage bleibt deutsch und nutzt die echte Peter-Voreinstellung mit unveränderter Ladereihenfolge. Die natürliche App-Grenze von 560 px und die andere Vorlagenbreite werden beibehalten. Es wird keine physische Safari-/iPad-/Kunden-/universelle Pixelabnahme behauptet.

Der erweiterte Producer-Smoke auf Index von `7e2de2a` umfasst tatsächlich41 sichere Vergleichszustände/Paare sowie4 ausdrücklich einzelne App-Zustände, insgesamt86 native Aufnahmen bei390px/DE/hell. Die Quelldatei und der Producer sind dabei vor/nach unverändert gehasht; der vorbereitete Arbeitsstand war ausdrücklich noch nicht sauber committed. Das ist kein vollständiger Schlussnachweis. Die aktuelle vollständige Actions-Matrix, ihr konkreter Artefakt-Link, die höchstens 40 unveränderten Galerie-Dateien und die gemessene endgültige getrackte Dateigröße werden erst nach dem tatsächlichen Lauf am überprüften Quellstand ergänzt.

Sensible Ansichten bleiben vom Bildexport ausgeschlossen, solange der ursprüngliche Produktablauf Zugangsdaten tatsächlich sichtbar zeigt. Es gibt keine erfundene Maskierung, keinen nachgebauten Vorlagen-DOM und keine Bildbearbeitung. Die entsprechenden Funktionen und DOM-Rezepte werden privat ohne ausgegebene Codes geprüft. Offene Entscheidungen stehen ausdrücklich in der Zustandsmatrix.
