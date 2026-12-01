# Nussknacker long edition · 0.162.2-beta

Bounded content refresh on main `733fe4cc8658f60b3d8f05235f00ee219c26642f`. The accepted source is `068dc2bcdb34913240bf8257a399067ddb326dbc`, only `docs/inhalte/advent-nussknacker-2026/`. Exactly three package files change: `geschichte.json`, `UEBERGABE-AN-ATLAS-1.md` and `Lesefassung-DE.html`. All 24 WebP remain byte-identical. The new raw JSON SHA256 is `f16a3323e336e8cff7f5e038b24660d2ef470f337167bc295ec47c275ad79911`; current integrity metadata pins this edition while retaining every image checksum and fail-closed check.

The existing runtime, builder, local attribute serializer, styles, quiz, local dates, reading-language selection, opened state/events, gifts/Nicholas and general jokes/Pisolala/rewards are unchanged. No migration or reset is introduced. Historical source IDs, old release notes and prior proof documents remain historical.

The decisive content regression checks the actual previous valid 95-word German day1 body from main against the new 196-word body and approved fingerprint. It does not depend on a missing-module/setup failure. Existing browser contracts now compare every rendered paragraph/title/alt/credit in all 24 chapters in both languages in the actual encrypted app taken offline before unlocking. They also retain correct/wrong answers, legacy/reopen/reload/event/year/date checks, the real esc-caller boundary and exact image hashes through test/family name processing. The long-text layout check scrolls both the first and last paragraph into view at 320px and tablet portrait/landscape, in light/dark, while retaining keyboard/tap, bounds and contrast assertions.

The complete existing version test file must pass locally before final CI. Original npm test selectors remain unchanged. Exact-head full CI and independent QA results belong in the PR at handoff; no duplicate local full suite, extra native workflow, physical Safari/iPad, real family/provider access, merge or publication is claimed.

Own targeted checks passed 26/26 (all story-module/browser cases and the complete 12-case version file) plus 2/2 actual current test/family build browser cases, retaining all 18/19 build-search checks. Byte comparison confirms 61 existing runtime/build files are unchanged. An evidence-only comparison helper initially reached Node's default output buffer on the existing embedded gift-art source (`ENOBUFS`); using an 8MiB buffer for that helper completed the byte comparison. The original helper failure is retained under control/dev; no product source, test assertion or timeout changed for it.

## English additions

All new story prose is exactly the supplied `geschichte.json` values under each episode's `en.paragraphs`; all supplied titles, credits and alts are preserved verbatim as well. The new English release entry is `RELEASE_NOTES.current.stories[0].en` in `werkzeug/releases.mjs`; the short English handbook addition is the final 0.162.2-beta paragraph in `docs/konzept/handbuch-notizen.md`. No runtime labels or controls are added.

## Peter's checklist

Dates are simulated with Playwright's page clock; the operating-system clock is unchanged. Builds and state use synthetic account-free fixtures.

1. Compare all 24 DE/EN chapters with the accepted package; German day1 body has exactly 196 whitespace-separated words, excluding title/alt/credit.
2. Read episodes1/12/24 with opposing interface/browser language; title, every paragraph, alt and credit follow the child's reading setting.
3. Answer correctly and incorrectly; then reopen/reload and use old opened arrays: longer text directly, same state, no extra first-open event or reward.
4. Check December1/24/25, future handlers and year separation; the existing date gates remain.
5. Unlock the generated app offline; all24 images decode and hash-match without an external picture request.
6. Reach first and last long paragraphs at320px and768×1024/1024×768 with tap/keyboard, light/dark, no clipping or horizontal overflow.
