# Handback AG-BQ-STYLE-STEP2-VISUAL-20261203-G (Forge / coding-agent, static integration gate)

PR381 · logical task BQ-STYLE-STEP2-20261203 · version 0.165.0-beta · product asset head ed11719a0d4f1811eba01f9526268df843de8a33 · public evidence commit fb9edefc5f7e69dab74b615b11787386da65ce4a.
Mode: Read-only inspection plus this handback (the file existed with a one-line stub; written via Edit because Write is disabled in this session). No source, diff, shell, network or delegation. Model, session and cost: unknown.

## 1. Inputs actually completed in this run (each opened with Read, all succeeded)
- Text: AGENTS.md; CLAUDE.md; .claude/agents/coding-agent.md; governance/ergebnisverantwortung-und-kosten-2026-11-16.md; request.json; approved-spec.md; context.md; photo-manifest.json.
- Reports: actual-A, actual-B, actual-C, actual-D, actual-E, actual-F handbacks; actual-Sentinel-final.md.
- Images, all 16 originals: G01, G02, G03, G04, G05, G06, G07, G08, G09, G10, G11, G12, G13, G14, G15, G16.
- No path failed or was skipped. I did not recompute sha256/bytes; hashes, capture commits and "untouched" status are publisher provenance.
- Evidence classes. Observed: my own pixel observations of G01–G16. Reported: A–F handbacks (earlier sessions' own image observations; several skipped mandatory text reads, as disclosed in context.md), Sentinel's functional/CI/source report, the whole-renderer hash comparison. Not observed by me: source, CI logs, functional behaviour.

## 2. lowerHelp (G01–G08): PASS
Pairs: G01↔G02 (390 light), G03↔G04 (390 dark), G05↔G06 (1280 light), G07↔G08 (1280 dark).

Observed in the app originals:
- "👋 Erste Schritte" is open: steps 5–7 visible at 390 (G01, G03), steps 2–7 at 1280 (G05, G07), each with title, text and route chip (Kalender-Erinnerung, Zugriff & Freigaben, Sicherung & Daten; at 1280 also Persönliche Einstellungen, Evaluation übernehmen, Aufgabensteuerung).
- Step 3 "Evaluation übernehmen" has its route chip to "Evaluation übernehmen" (G05, G07). The destination's function is Sentinel's domain.
- Directly below the open card are three separate closed disclosure cards: "Kurz beantwortet ›", "🛠️ Meldungen und Lösungen ›", "Mehr erfahren ›". "Kurz beantwortet" is a section distinct from "Erste Schritte" (spec 5). Manifest metadata agrees (pFirstSteps open true, others false, principlesCard false).
- No "📖 Leitgedanken von Big Quest" card below the Help sections in any of the four captures. This closes the lower-screen gap A flagged as BLOCKED.
- No "Anwenderhandbuch" subtitle, matching Peter's interim decision in context.md.
- Light and dark use the same card/border/chevron/heading treatment as the reference; legible by eye (contrast not computed).

Reference: G02/G04/G06/G08 are the demo's lower page 3 with demo content ("Mehr erfahren · Anwenderhandbuch" topic cards) and the start of the next page ("4 · Evaluations & Aufgabensteuerung", "[Name] ▾"), which per the manifest referenceLimit is not Help. The app's closed "Mehr erfahren" and absent topic cards are accepted STEP1 behaviour plus Peter's interim decision, not missing content.

Limits: closed sections' contents are not visible in either image and are not inferred; collapse behaviour is not provable statically; synthetic, not a physical device.

## 3. B-E1 reassessment (G09–G16)
B's original FAIL stays as history. This is a reassessment on new evidence, not a relabelling of B.

Observed (G09, G11, G13, G15; app, 70a8cfd captures): step tile "3 · Vorschau prüfen" has a title and no body, at 390 and 1280, light and dark; tiles 1, 2 and 4 start with "· ". B's observation is accurate and reproducible. The reference (G10, G12, G14, G16) has full sentences in all four tiles within a different composition (inner "Evaluation übernehmen" card, "Zuletzt übernommen", demo text).

New counterproof (reported, not personally verified): manifest "specificBE1SourceEvidence"/"independentE1Readback" and Sentinel §9: the complete `schoolEvaluationStepsHTML` renderer has identical SHA256 e716686549d624008962c3f44b4bf8545fed4438d227228039aa0c648563fc4a in approved a4e59f2 and in ed11719; step 3 is title-only and 3 leading separator paragraphs exist in both. Two parties report this; the images are consistent with it.

Assessment:
- The defect is real and visible but pre-existing and unchanged by STEP2; no content was removed.
- The approved spec has no requirement to change these tiles (header and listed pages/features; existing contents stay). context.md states the reference's longer demo sentences are not an authorized replacement. Inventing filler copy would exceed scope.
- **Reclassification: E1 is not a STEP2 required fault; it is an optional, pre-existing wording/content concern for Paket 5 or a separate decision.** This is not a PASS of the cosmetic result.
- B's second question (button "Evaluation hinzufügen" vs "Evaluation übernehmen") is the same kind: visible in all four app images, no evidence it was introduced by STEP2, renames belong to Paket 5. Optional; its provenance is not verifiable from images.
- Residual uncertainty: the identical-renderer argument rests on reported hashes, not my own source reading. If the renderer actually differed from a4e59f2, this reopens.

## 4. Combined STATIC STEP2 verdict
Basis: my own 16 image reads + actual A–F reports + explicit finite provenance (manifest/context). Sentinel is cited as separate functional/CI evidence I did not test.

| Packet | Reported | Effect |
|---|---|---|
| A overview, subject-expanded, help, practice | geprüft, in Ordnung; lower Help BLOCKED | Lower Help now closed by G01–G08 (PASS). |
| B evaluations-populated, settings, family, profile-school | FAIL (E1); others PASS_WITH_LIMITS | E1 reclassified (section 3); the rest stands. |
| C evaluation-source, grants, backup-preview, practice-manual | geprüft, in Ordnung | Accepted as reported. |
| D about, links, privacy, version info, zero-child data | geprüft, in Ordnung with limits | Accepted as reported. |
| E menu, child popup, family-form-error, teacher menu | geprüft, in Ordnung | Accepted as reported. |
| F zero-child root, exit questions | geprüft, in Ordnung; optional R1–R4 | Accepted as reported. |

Spec coverage by static images: header (1) A–F; menu (2) and teacher menu without ⚙ (3) E; overview line/hint (4) A, E; Help (5) A+G; exit questions (6) F incl. approved invitation/calendar wording; family form (7) E, B; Settings without About card (8) B, F (+Sentinel); data section (9) C, D; About page (10) D.

**Integrated STATIC scope (only the personal 16 images + actual A–F reports + explicit finite source provenance): geprüft, in Ordnung** (PASS_WITH_LIMITS; the limits below lie outside the required static criteria).

This is not a personal inspection of all 188 earlier images; I read only G01–G16. A–F's observations are their reported claims.

### Limits that remain
1. A–F skipped some mandatory text Reads (disclosed); not retroactively repaired.
2. Most app images are carried captures (70a8cfd/cf0ec00); only some are ed11719. Visual identity of the ed11719 delta (one conditional Settings-root heading/scope) rests on reported source-delta evidence, not my source reading.
3. Unseen content: B showed only the tops of settings/family/profile-school; D's privacy card is cropped; closed Help sections and offscreen regions are not judged. I cannot confirm from images that every old "E-Mail-Entwurf" wording is aligned (spec 6); the docs audit and Sentinel's functional coverage own that.
4. The post-creation card "✅ [Name] ist angelegt" is not in the app images; its function rests on Sentinel's family-creation retests.
5. Optional, non-required: version dialog width at 1280 (D); F's R1 (≈1px gap between question card and page button), R2 (envelope icon), R3 ("← Zurück"), R4 (English motto); E obs.1/2 (row labels/order; `kidChoices`/`kidChipLabel` byte-identical, no responsive defect shown). Accepted STEP1 checkbox gap and open A17 remain.
6. Not tested by me, not claimed: keyboard/Escape/focus/aria-expanded, computed contrast and 44px targets, navigation, permissions/storage, recovery credentials, native share/provider actions, real older backups, physical devices, complete CI (Sentinel reports 1395/1395 for run 47146633217; I did not read logs), Sentinel's functional PASS, user acceptance, Peter's merge decision, merge, deployment.

## 5. Next owner and action
- Atlas: preserve B's FAIL history and this reclassification; decide whether the E1 tile wording and the "hinzufügen" label go to Paket 5 or a separate task. No STEP2 code change is requested.
- Atlas/Peter: the separate gates stay open (Peter's test, real older backup, physical device, merge/deployment). "geprüft, in Ordnung" here is limited to the static scope above.
