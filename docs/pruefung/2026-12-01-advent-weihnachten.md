# Advent calendar · 0.161.2-beta

Bounded task: BQ-ADVENT-CODEX-20261201. Source baseline: `a2caa4869cb1fb1d1c8ca375fb03e68720f8fe9d`. Accepted reference: `adventskalender-weihnachten.html`, SHA-256 `3b339938bb4efb513f048ddbfe5a5d030202e77fee1718da6aeb1f536ac33368` (01.12.2026).

The child's existing calendar now uses the approved cream background, red/green/gold gift shapes, cords, bows and flat Twemoji illustrations. Day 6 uses the original bishop Nicholas PNG with mitre and crozier. Numbers remain visible after opening, alongside a checkmark. Locked doors have a lock marker and a disabled button with an explicit accessible name. Keyboard activation leads to the answer choices and then the existing feedback. There is no picture selection or library in the child's interface.

## Preservation and asset delivery

- `MYSTERY` and `THEME_MYSTERY` remain byte-for-byte unchanged from the baseline (SHA-256 `f4c53d81fe94dc7dc232662a63eb41939d42183c32c5db96c21039c708a0b7da`). Browser checks compare all 24 original question/option assignments with the supplied reference fixture.
- Date selection, year-specific storage, jokes and reward logic retain their existing rules. The tests cover Nov 30, Dec 1, Dec 6, Dec 24, Dec 25, Jan 1, future locks, correct/incorrect answers, opened markers, return to start, reload and a new year. Calendar answers add no stars, badges or knowledge-tree rewards.
- All changed CSS selectors are scoped to `#advent`. A baseline hash check also confirms that every style outside Advent remains unchanged.
- Only 17 used SVGs and the original PNG are embedded in `src/module/adventgrafik.mjs`. The existing module assembler includes these data URIs in live, test and family one-file builds. No public image copying or new runtime network service is required. The encrypted build keeps artwork and attribution inside its vault.
- [Asset provenance and exact hashes](../lizenzen/advent-grafiken.json) identify every original file and permanent source revision. The SVGs are unchanged Twemoji graphics © Twitter, Inc. and the contributors, CC BY 4.0; the [complete graphic license](../lizenzen/TWEMOJI-LICENSE-GRAPHICS.txt) is retained. Nicholas is the approved original AI-generated illustration. In-product attribution is under “Picture credits”, with plain-text source/license URIs.

## Necessary build dependency

The existing test-instance privacy search reported an accidental `Bhan` substring inside the original PNG's Base64. `werkzeug/adventgrafik.mjs` verifies the 18 originals against their manifest hashes, then protects only complete, exactly matching quoted URIs during text substitutions and text searches, analogous to the existing font treatment. Asset-map changes fail the build. Unknown, changed and suffixed URIs receive no exclusion; neighboring source text remains searchable. Negative controls cover those cases and a real synthetic forbidden-text hit. The two older raw-source assertions in `tests/kern.test.mjs` and `tests/neutral.test.mjs` use this same verified-asset text view. Their original lists, regexes and expected values stay unchanged; direct counterexamples retain adjacent text and unknown/mutated/suffixed URI detection. Existing privacy check counts remain unchanged. Version assertions now require the authorized `0.161.2-beta` instead of `0.161.1-beta`.

## Reproduction and observed checks

Use Node 22.23.4 and Chromium, as on the assigned execution environment:

```sh
export PATH=/workspace/work/bq-content/ep03/dev/node22/node-v22.23.4-linux-x64/bin:$PATH
export CHROMIUM_PATH=/usr/bin/chromium
node --test tests/advent.test.mjs tests/schriften.test.mjs tests/testinstanz.test.mjs tests/familienfassung.test.mjs
npm test
```

The original six Advent checks passed on the first candidate. They exercise the actual rendered application at 1440×1000, 768×1024, 1024×768 and 320×740: 24 decoded illustrations, legible numbers, at least 44px touch targets, no overlapping gift rectangles and no horizontal overflow. Touch activation was exercised in the emulated mobile layouts; Enter and Space were exercised for every door. The encrypted build was loaded from a local HTTP server; network was disconnected **before unlocking and creating any Advent image**. All 24 images decoded and day 6 opened/answered offline, without external HTTP requests. Every original image hash also survived the actual test and family builds. Font/privacy counterchecks remain active.

Independent review found a dark-theme contrast failure in the first candidate's joke surface (1.104:1). The correction sets only the local `#advent` surface, ink, muted, line and focus variables. A seventh Advent check exercises real answers, the day-6 joke and origin, the original note-bearing day-1 joke, feedback selection and reopening in both light and dark themes. It measures each visible text group's actual foreground/background contrast and requires at least 4.5:1. The initial corrected run measured at least 9.73:1 in both themes; it also retained the opened joke and existing feedback behavior.

The original complete local `npm test` on `17b017a` ended normally: 1,329 tests, 1,326 pass, 3 fail, no skips. Two failures were the binary-source matches above; the third was the unchanged version-update test's 10-second navigation timeout. The full CI on that same head recorded 1,329 tests, 1,327 pass and exactly the two source-check failures. After the narrowly scoped corrections, the seven selected local causal checks passed, including the unchanged version-update case (about 8 seconds, same assertions and timeout). The final correction head receives targeted local regression checks and the complete CI across all `package.test` files; original logs and failures remain preserved. Exact final head and results are recorded in the PR and handback.


Local original logs and screenshots: `/workspace/work/bq-paket3-s2-control-20261201/calendar-dev/`. Screenshots include desktop, iPad portrait/landscape, 320px and the encrypted/offline state. Test data and dates are synthetic.

These are Chromium browser/emulation and local-build results. Physical Safari/iPad, a native iOS package, an installed Home Screen session and a published deployment were not tested. Browser policy blocked `file://` navigation with `ERR_BLOCKED_BY_ADMINISTRATOR`; the local HTTP encrypted-build check is reported as such. This change uses the existing one-file architecture and makes no new claim about whole-page offline navigation.

## Peter's short checklist

1. In December, view the 24 gift doors below the subjects; check the bishop Nicholas on day 6 and the readable day numbers.
2. Open an available door, answer its familiar question, and return after a reload: number, checkmark and joke remain available. Future doors stay locked.
3. View the calendar on the preferred iPad in portrait and landscape, including a keyboard or touch opening. Physical device acceptance can be recorded separately from the browser emulation.

Author did not merge or publish. Independent acceptance and integration belong to Atlas.
