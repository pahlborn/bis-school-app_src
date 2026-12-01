# Nussknacker integration · 0.162.1-beta

Authorized source integration from current main `987b87d00286e52a08b0ac42370600278eaa757e`. Only the 27 content files under `docs/inhalte/advent-nussknacker-2026` were taken from `7a8ca0c717b7651572df9a0b1a7be531dbc65011`; no old app tree was merged. The input JSON SHA256 is `c1807b8ceb5946a4f82b4402bb74ae0bb4dd5c70ffb5437e6c236ea75009044a`. All supplied wording/spelling and all 24 WebP bytes remain exact. The source manifest records the accepted hashes and AI-generated illustration origin. Leitbild3/4: optional curiosity and reading, without new rewards or requirements.

The existing module insertion builds one private app payload. A small story helper renders escaped title, paragraphs, credit and alt with the actual `contentLanguage()` setting. The existing quiz remains first; either answer opens the corresponding episode. Legacy opened arrays read directly. First-open events remain single; direct future/out-of-season calls and stale answer callbacks recheck the same local date/year. Gift artwork, Nicholas, quiz objects and general jokes/Pisolala/reward sources are unchanged.

The existing exact-image scanner/replacement protection additionally verifies only the 24 approved WebP URIs. Unknown, changed or suffixed URIs and adjacent text remain searchable. Source/image mutations fail closed. Copied-root build fixtures now copy the explicitly declared story resources; detector lists, assertions and privacy behavior are retained.

The initial actual encrypted day1 proof passed text/alt/hash/decode/320px checks, but its original overall probe failed an excessively narrow URL assertion. The observed requests were the local document and existing `icon-192.png` (typeother); the corrected explicit picture/network classification passed with the browser offline before unlock. This is a technical proof, not independent final acceptance. Original logs remain under control/dev. A first module retest also caught an author fixture comparison that incorrectly included the one-time answer feedback in the re-opened story text; comparison now targets the actual episode, while feedback checks remain separate. The font-negative build fixture initially stopped at a missing copied story resource; its copy list now uses the same declared build resources, and the original Google/font-marker negative assertions pass unchanged. An additional real-browser countercheck proves the local-day boundary in Los Angeles and Auckland when UTC is already on a different day.

The first frozen CI on `ee95bf3` completed with 1364/1365 passing tests, exactly one stale `0.162.0` version expectation, and successful build/package jobs. The strict version object and metadata assertions now expect the authorized patch `0.162.1`. Independent QA also found that the real app's text escaper leaves double quotes alone: using it for the new image attributes could truncate synthetic alt text or create attributes, although all supplied alts passed. Only the story module's `src`/`alt` attribute serialization was corrected; the global escaper and all supplied data remain unchanged. The unit countercase now uses a quote-preserving text escaper, and an actual-app browser countercase proves literal title/paragraph/credit/alt/src, exactly two image attributes and no injected elements or handlers. Causal module/version checks passed 18/18; actual-caller, bilingual built1/12/24 and all24 offline-image checks passed 3/3. Original CI and independent failure logs remain intact.

Full final exact-head CI and independent QA results belong in the PR at handoff. No duplicate local full suite, physical iPad/Safari, provider/family traffic, merge or publication is claimed.

## English additions

All story additions are the exact supplied values in `geschichte.json`: `title.en`, `credit.en`, and for each day1–24, `en.title`, every `en.paragraphs` entry and `illustration.alt.en`. There are no new generic reading controls or translations of that supplied prose. The new English release note and short English handbook paragraph are in `werkzeug/releases.mjs` and `docs/konzept/handbuch-notizen.md`; all other quiz/feedback labels are reused unchanged.

## Peter's checklist (8 points)

The automated browser checks simulate dates with Playwright's page clock; they do not change the operating-system clock. `tests/advent-nussknacker.test.mjs` uses synthetic account-free builds, including an encrypted app taken offline before unlocking.

1. Simulate December1/24/25 and an ordinary out-of-season date: available doors only, December25 hidden, future direct calls denied.
2. Answer one first question correctly and one incorrectly; each opens its mapped episode with unchanged feedback.
3. Reopen, reload and use an old opened array: direct reading, no repeated quiz/event; a new year keeps a separate opening state.
4. Check episodes1/12/24 in both reading languages with opposing interface/browser language; compare exact titles, paragraphs, alt and localized credit.
5. Unlock the generated app offline and decode/hash all24 illustrations; no raw docs path or external story-picture request.
6. Read at320px and768×1024/1024×768 in light/dark; inspect image/text bounds and contrast.
7. Use tap, Tab and Enter/Space; focus reaches answers and then the reading region; gift numbers/checkmarks and Nicholas remain.
8. Play a normal round: general jokes, their feedback, Pisolala and existing stars/progress remain unchanged.
