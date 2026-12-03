# Handback · AG-BQ-STYLE-STEP1-VISUAL-20261203-A6 · Forge (coding-agent) · STEP1 STATIC image correction review, p2 help only

Basis: product asset head ce48aa9e…, public evidence 0f94f140…, canonical Peter 4e4996d. Image comparison only. I read no source or diff and ran nothing (NOT_RUN). The source proofs and slot summary are publisher/author evidence, not my reading or measurement. Model, session and cost are host evidence and unknown to me. I did not recompute hashes. I did not read request.json (not in the instruction's reading order).

Read: AGENTS.md, CLAUDE.md, my profile, the cost file, original A4 and A5 reports, current and prior source proofs, author-slot-summary, photo-manifest.

## 1. Inspected IDs (22 of 22 viewed)
- 16 current originals (ce48aa9): 01 a5-p02-top-light-390, 02 help-light-390, 03 help-lower-light-390, 04 closed-cards-light-390, 05 top-dark-390, 06 help-dark-390, 07 help-lower-dark-390, 08 closed-cards-dark-390, 09 top-light-1280, 10 help-light-1280, 11 help-lower-light-1280, 12 closed-cards-light-1280, 13 top-dark-1280, 14 help-dark-1280, 15 help-lower-dark-1280, 16 closed-cards-dark-1280.
- 4 canonical references (4e4996d): 17 reference-p02-help-light-390, 18 -light-1280, 19 -dark-390, 20 -dark-1280. All legible.
- 2 earlier e7f2ff1 clips (honestly the old state): 21 a4-p02-help-light-390, 22 a4-p02-help-dark-1280.

## 2. Current p2 help recipe: PASS
Judged from the images, 390/1280, light/dark, not from class names.

| Aspect | Image basis | Result |
|---|---|---|
| White/surface outer body | 02, 06, 10, 14: help body sits on the white (light) or slate surface (dark) card; tiles read as separate from it. | PASS |
| Distinct soft tiles | ZIEL, HILFREICH IST OFT and IDEEN FÜR ZU HAUSE are three separate soft tiles at 390 (02, 06). At 1280 ZIEL is full width with two tiles below (10, 14). Tile fill is subtle in light, clearly visible in dark. | PASS |
| Inter-tile spacing | 390: about 8–10 px between tiles (02: ZIEL ends about y410, next starts about y419). 1280: about 8 px. This matches the references (17: about 9 px; 18/20: about 8 px). The e7 clips show about 36 px at 390 (21) and about 24–30 px at 1280 (22), visibly looser. | PASS (visible correction) |
| Inner label/body spacing | Mini-label to ZIEL body and to the first bullet is tight, about 8–10 px, as in the references. The e7 clips show a looser label-to-body gap (21, 22). | PASS |
| Lists/type | Bullets sit inside the tile with a normal indent and tight item spacing; bold "Besser nicht:" preserved. Source line and action buttons follow at normal spacing. Uppercase letter-spaced mini-labels match the references. | PASS |
| Closed cards | 04, 08, 12, 16: "Coming up · 5 Quests…" and "Zusammenfassung zum Fach" are compact bordered rows (about 46 px; about 62 px where the title wraps at 390). Quest cards keep slack under the text, as in A4: quest cards with a two-line right column, not disclosures. | PASS |
| Top views | 01, 05, 09, 13: the help body opens below the details row with consistent spacing; no regression visible in the header or card. | PASS |

No concrete residual. Not defects: the references have different real words, bullet counts and "[Name]"; the references show underlined links where the product keeps its existing bordered action buttons (accepted in A4); "🎯 🎯 Fokus" in the soft note is existing wording and not judged here.

**Measured vs observed:** the DOM values (e7 actual 24 vs canonical 8 in all four configs; current 8 vs 8, zero whole-slot differences) are author reports; I did not measure them. My own reading of the images is consistent with them: the e7 gaps are visibly much larger than the current ones. My earlier A4 estimate of "6–12" was an image estimate and was too low for e7. I do not defend that earlier verdict; the corrected images are what I judge, and they pass.

## 3. Limits
- Static images of the listed configs only. Several photographs are viewport crops that begin below the sticky header; offscreen content is not absent.
- Not inferable from images: contrast, target size, keyboard/focus, storage, consent, an old real backup, innerText/CI. The native 44 px checkbox small-glyph gap and the compound child board gap remain recorded; no new design asked and no shrink below 44 px required. STEP2 structure not judged. Exact original text/form/reading is separate QA.
- No Peter acceptance, merge or deployment claim. Final exact CI and independent Sentinel QA remain separate gates.

## 4. Combined STATIC current integration verdict
- p2 help (ce48aa9): my own review above, PASS.
- Pages 1, 3, 4, 5: my A4 report (PASS_WITH_LIMITS, 8b26 photographs). Pages 6–15: A5 (PASS_WITH_LIMITS, 8b26). I preserve their limits and did not redo or widen them.
- Source chain (publisher evidence, not my reading): the current proof states the whole index equals the previous index after six declared help-only transformations, with canonical CSS and protected/module paths unchanged; the prior proof states the same for e7 vs 8b26. Other-page photographs stay labelled 8b26 and are not relabelled; the n356 build metadata is not a photograph. On that basis they can stand for ce48aa9.

**Combined STATIC integration verdict: PASS_WITH_LIMITS, geprüft, in Ordnung**, qualified to the actual static scope: image comparison of the listed configs (p2 current at ce48aa9; other pages at 8b26 via A4/A5 and the source-proof chain). It is not a claim of personal review of other pages, functional CI, contrast, keyboard, storage, consent, an old real backup, Peter acceptance, merge or deployment.

Changed paths: this file only. Next owner: Atlas (final exact CI, independent Sentinel QA, then Peter's acceptance decision). Cost/usage: unknown to me.
