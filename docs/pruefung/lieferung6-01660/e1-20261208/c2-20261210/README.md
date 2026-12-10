# C2: actual field-border contrast after the central correction

Version 0.166.0-beta. The app uses the canonical Styleguide directly. These original Chromium captures compare the actual evaluation-source textarea in its Info panel at source 546ec571a7c9434dfcf40f56d3f5bf7136275125 and source 75862d3d58ef4955d4b19e928cd4ff132b4ec8ea. The latter includes the central Main438 correction; no local color override or image editing was applied.

| Theme | Old outer contrast | New outer contrast | New inner contrast |
| --- | ---: | ---: | ---: |
| Honey, light | 2.82498:1 — fails 3:1 | 3.19157:1 | 3.88917:1 |
| Dark | 3.19051:1 | 3.19051:1 | 4.35570:1 |

Both widths give these values. Actual inner/outer colors, dimensions, source/CSS hashes and original RGB pixel hits are recorded in [product measurements](c2-product-measurements.json). [Capture hashes](c2-capture-manifest.json) bind all eight originals and that metadata.

| Width and theme | Before | After |
| --- | --- | --- |
| 390 px, light | [Original](info-field-before546-390-light.png) | [Original](info-field-after758-390-light.png) |
| 390 px, dark | [Original](info-field-before546-390-dark.png) | [Original](info-field-after758-390-dark.png) |
| 820 px, light | [Original](info-field-before546-820-light.png) | [Original](info-field-after758-820-light.png) |
| 820 px, dark | [Original](info-field-before546-820-dark.png) | [Original](info-field-after758-820-dark.png) |

Independent actual-app checks covered parent, child and login forms at both widths and themes: 88 custom-control measurements met 3:1. Four painted native-checkbox checks met 3:1, with minimum 3.03569:1, and Space changed the actual draft value both ways. The first aggregate probe contained invalid expectations about native-only forms and the location of the worst field; it is retained as invalid, not counted as a passing run. The separate exact-Info-field probe supplied the missing old-failure counterexample and these eight originals.

This is scoped local Chromium contrast evidence, not physical Safari/iPad or a whole accessibility audit. The canonical Info/explain/consent foreground question remains separate. These captures retain their original source bindings if subsequent changes only affect sync observation logic or tests; unchanged renderer/CSS bytes must be checked before carrying them forward.
