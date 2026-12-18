# F-022 · U02 A02 · PI 03 › BQ-PI03-E03 · #482 be361a53fadf478b4a5e0a49f8583643f83c3b5f
Atlas-4-Test-BQ · 18.12.2026 · Vorhandene CI unabhängig anhand der Rohprotokolle gelesen. Kein Neustart. Alle Checkouts exakt. Node 22 auf GitHub, Build 0.166.12 Beta be361a5, T3 504 Paare und 132 zusätzliche Aufnahmen, vier zurückgehalten, C20 48 Paare.

- [screenshot-matrix (teil3)](https://github.com/pahlborn/bis-school-app_src/actions/runs/50369985315/job/155394051818) success {}
- [screenshot-matrix (c20)](https://github.com/pahlborn/bis-school-app_src/actions/runs/50369985315/job/155394052433) success {}
- [build](https://github.com/pahlborn/bis-school-app_src/actions/runs/50369985304/job/155394049803) success {}
- [verify (1)](https://github.com/pahlborn/bis-school-app_src/actions/runs/50369985304/job/155394049902) success {"tests":351,"pass":351,"fail":0,"cancelled":0,"skipped":0,"todo":0}
- [verify (6)](https://github.com/pahlborn/bis-school-app_src/actions/runs/50369985304/job/155394049965) success {"tests":314,"pass":314,"fail":0,"cancelled":0,"skipped":0,"todo":0}
- [verify (3)](https://github.com/pahlborn/bis-school-app_src/actions/runs/50369985304/job/155394049971) success {"tests":227,"pass":227,"fail":0,"cancelled":0,"skipped":0,"todo":0}
- [verify (4)](https://github.com/pahlborn/bis-school-app_src/actions/runs/50369985304/job/155394049974) success {"tests":346,"pass":346,"fail":0,"cancelled":0,"skipped":0,"todo":0}
- [verify (5)](https://github.com/pahlborn/bis-school-app_src/actions/runs/50369985304/job/155394049993) success {"tests":326,"pass":326,"fail":0,"cancelled":0,"skipped":0,"todo":0}
- [verify (2)](https://github.com/pahlborn/bis-school-app_src/actions/runs/50369985304/job/155394050053) success {"tests":328,"pass":328,"fail":0,"cancelled":0,"skipped":0,"todo":0}

## [Erstfehler](https://github.com/pahlborn/bis-school-app_src/actions/runs/50295929310/job/155137540035)
671165a07a1c39c8d8b4f53a6c4981f429536c68 · 1280 px. Wartepunkt belegt, Enter-Ziel damals nicht erfasst. Keine Kausalzuordnung zu BQ-BUG-001.
```
not ok 151 - U01 Z01–09 · 1280 · DE/US, 0/1/2, selection, names, keyboard and actions
  ---
  duration_ms: 32327.99894
  type: 'test'
  location: '/home/runner/work/bis-school-app_src/bis-school-app_src/tests/module/ueh-browser.test.mjs:103:31'
  failureType: 'testCodeFailure'
  error: |-
    locator.waitFor: Timeout 30000ms exceeded.
    Call log:
      - waiting for locator('[data-psubj=maths]') to be visible
    
  code: 'ERR_TEST_FAILURE'
  name: 'TimeoutError'
  stack: |-
    TestContext.<anonymous> (/home/runner/work/bis-school-app_src/bis-school-app_src/tests/module/ueh-browser.test.mjs:141:45)
  ...
# Subtest: U01 Z03–05 · later success, unmatched evidence and teacher access
ok 152 - U01 Z03–05 · later success, unmatched evidence and teacher access
```

## 34 benannte F-022-Prüfungen
- verify (1) Nr. 170 · ok · #477 F-022 · project only this exact source and preserve changes inside and outside the feature
- verify (1) Nr. 171 · ok · #477 F-022 · exact original bodies including all untouched declarations and new helpers
- verify (6) Nr. 129 · ok · F-022 de · active child marker follows practice until the automatic goal closes
- verify (6) Nr. 130 · ok · F-022 de · manual focus stays plain while extra practice pauses
- verify (6) Nr. 131 · ok · F-022 de · school M/E alone gives no goal in settings or child view
- verify (6) Nr. 132 · ok · F-022 en · active child marker follows practice until the automatic goal closes
- verify (6) Nr. 133 · ok · F-022 en · manual focus stays plain while extra practice pauses
- verify (6) Nr. 134 · ok · F-022 en · school M/E alone gives no goal in settings or child view
- verify (2) Nr. 142 · ok · F-022 T01 de · no goal from school M/E alone
- verify (2) Nr. 143 · ok · F-022 T02–04 de · identical target, only held gets the complete arrow
- verify (2) Nr. 144 · ok · F-022 T02–05 de · reach M, then 5 independent successes in 6 follow-ups
- verify (2) Nr. 145 · ok · F-022 D01 de · first M requires six year-level responses, confirmation counts scored foundations only once
- verify (2) Nr. 146 · ok · F-022 T03 de · aided correctness cannot turn four into five
- verify (2) Nr. 147 · ok · F-022 D03 de · topic legend and subject legend have distinct scope
- verify (2) Nr. 148 · ok · F-022 T06 de · same Standard, different quests, another open goal
- verify (2) Nr. 149 · ok · F-022 D02 de · extra practice can resume without resetting confirmation
- verify (2) Nr. 150 · ok · F-022 D03 de · ending extra practice at M preserves partial evidence and never grants a confirmation
- verify (2) Nr. 151 · ok · F-022 T07 de · parent closure, pause and reopening alone never prove confirmation
- verify (2) Nr. 152 · ok · F-022 T07 de · later practice decline preserves proof, new school C starts fresh
- verify (2) Nr. 153 · ok · F-022 T09–10 de · FAQ distinguishes ratings, manual states the confirmation rule
- verify (2) Nr. 154 · ok · F-022 T01 en · no goal from school M/E alone
- verify (2) Nr. 155 · ok · F-022 T02–04 en · identical target, only held gets the complete arrow
- verify (2) Nr. 156 · ok · F-022 T02–05 en · reach M, then 5 independent successes in 6 follow-ups
- verify (2) Nr. 157 · ok · F-022 D01 en · first M requires six year-level responses, confirmation counts scored foundations only once
- verify (2) Nr. 158 · ok · F-022 T03 en · aided correctness cannot turn four into five
- verify (2) Nr. 159 · ok · F-022 D03 en · topic legend and subject legend have distinct scope
- verify (2) Nr. 160 · ok · F-022 T06 en · same Standard, different quests, another open goal
- verify (2) Nr. 161 · ok · F-022 D02 en · extra practice can resume without resetting confirmation
- verify (2) Nr. 162 · ok · F-022 D03 en · ending extra practice at M preserves partial evidence and never grants a confirmation
- verify (2) Nr. 163 · ok · F-022 T07 en · parent closure, pause and reopening alone never prove confirmation
- verify (2) Nr. 164 · ok · F-022 T07 en · later practice decline preserves proof, new school C starts fresh
- verify (2) Nr. 165 · ok · F-022 T09–10 en · FAQ distinguishes ratings, manual states the confirmation rule
- verify (2) Nr. 166 · ok · F-022 T05/08 · subject, glance, proof keyboard, language, child switch, FAQ and manual
- verify (2) Nr. 167 · ok · F-022 T08 · teacher grants and unavailable sibling direct links

## Eigene Symbolprüfung
32 Kombinationen bestanden. SVG aus R01 enthält vier path-Elemente. Bei fehlender Bestätigung alle vier weggelassen, entsprechend der freigegebenen Grafik ohne Pfeil. Vergleich ab erstem Kreis mit R01, zusätzlich dekorativ gegen semantisch. index.html unverändert, Node 24.

### fsymbol.cjs

```
const fs=require('fs'),assert=require('assert/strict')
const src=fs.readFileSync('/tmp/atlasU02_index.html','utf8'),svg=fs.readFileSync('/tmp/f022.svg','utf8')
const goalSymbol=Function(src.slice(src.indexOf('function goalSymbol('),src.indexOf('function goalStatus('))+';return goalSymbol')()
let n=0
for(const de of [true,false])for(const deco of [true,false])for(const subject of [true,false])for(const state of ['','open','reached','held']){
 const out=goalSymbol(state,de,deco,subject)
 if(!state)assert.equal(out,'')
 else {
 assert.equal(out.slice(out.indexOf('<circle')),state==='held'?svg.slice(svg.indexOf('<circle')):svg.slice(svg.indexOf('<circle'),svg.indexOf('<path'))+'</svg>')
 assert.equal(out.includes('aria-hidden="true"'),deco)
 assert.equal(out.includes('role="img" aria-label="'),!deco)
 }
 n++
}
console.log(n,'passed')

```

### f022.svg

```
<svg width="22" height="22" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="26" r="20" fill="#db3546"/><circle cx="22" cy="26" r="15.7" fill="#fffdf4"/><circle cx="22" cy="26" r="11.4" fill="#db3546"/><circle cx="22" cy="26" r="7.1" fill="#fffdf4"/><circle cx="22" cy="26" r="3.3" fill="#db3546"/><path d="M22 26L40 8" stroke="#fffdf4" stroke-width="5.6" stroke-linecap="round"/><path d="M22 26L41 7" stroke="#153964" stroke-width="3.8" stroke-linecap="round"/><path d="M32 15V8L40 0L41 7L48 8L40 16Z" fill="#2169bb"/><path d="M33 15L41 7L48 8L40 16Z" fill="#12396b"/></svg>
```


## Gruppe 3 · alle 16 Paare aus den 32 TAP-Diagnosen
Auswertung pro Breite, Sprache und n. pBack vor Enter und als Enter-Ziel. Danach #eltern und parent-subject-maths. Kein offener Dialog. Blattnummer, Zahl und geordnete IDs identisch. Bei vier vorher geschlossenen Dialogen Rückfokus pWorksheet-numbers.
```json
[
  {
    "b": {
      "width": 390,
      "lang": "de",
      "n": 0,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "t": {
      "width": 390,
      "lang": "de",
      "n": 0,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "ok": true
  },
  {
    "b": {
      "width": 390,
      "lang": "de",
      "n": 1,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "t": {
      "width": 390,
      "lang": "de",
      "n": 1,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "ok": true
  },
  {
    "b": {
      "width": 390,
      "lang": "de",
      "n": 2,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "t": {
      "width": 390,
      "lang": "de",
      "n": 2,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "ok": true
  },
  {
    "b": {
      "width": 390,
      "lang": "de",
      "n": 3,
      "phase": "before Enter",
      "closed": true,
      "restored": "pWorksheet-numbers",
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdip6z"
      ]
    },
    "t": {
      "width": 390,
      "lang": "de",
      "n": 3,
      "phase": "after Enter",
      "closed": true,
      "restored": "pWorksheet-numbers",
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdip6z"
      ]
    },
    "ok": true
  },
  {
    "b": {
      "width": 390,
      "lang": "en",
      "n": 0,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdip6z"
      ]
    },
    "t": {
      "width": 390,
      "lang": "en",
      "n": 0,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdip6z"
      ]
    },
    "ok": true
  },
  {
    "b": {
      "width": 390,
      "lang": "en",
      "n": 1,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdip6z"
      ]
    },
    "t": {
      "width": 390,
      "lang": "en",
      "n": 1,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdip6z"
      ]
    },
    "ok": true
  },
  {
    "b": {
      "width": 390,
      "lang": "en",
      "n": 2,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdip6z"
      ]
    },
    "t": {
      "width": 390,
      "lang": "en",
      "n": 2,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdip6z"
      ]
    },
    "ok": true
  },
  {
    "b": {
      "width": 390,
      "lang": "en",
      "n": 3,
      "phase": "before Enter",
      "closed": true,
      "restored": "pWorksheet-numbers",
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": 2,
      "count": 2,
      "ids": [
        "2026-12-18-mxtdip6z",
        "2026-12-18-mxtdiqhz"
      ]
    },
    "t": {
      "width": 390,
      "lang": "en",
      "n": 3,
      "phase": "after Enter",
      "closed": true,
      "restored": "pWorksheet-numbers",
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": 2,
      "count": 2,
      "ids": [
        "2026-12-18-mxtdip6z",
        "2026-12-18-mxtdiqhz"
      ]
    },
    "ok": true
  },
  {
    "b": {
      "width": 1280,
      "lang": "de",
      "n": 0,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "t": {
      "width": 1280,
      "lang": "de",
      "n": 0,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "ok": true
  },
  {
    "b": {
      "width": 1280,
      "lang": "de",
      "n": 1,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "t": {
      "width": 1280,
      "lang": "de",
      "n": 1,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "ok": true
  },
  {
    "b": {
      "width": 1280,
      "lang": "de",
      "n": 2,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "t": {
      "width": 1280,
      "lang": "de",
      "n": 2,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": null,
      "count": 0,
      "ids": []
    },
    "ok": true
  },
  {
    "b": {
      "width": 1280,
      "lang": "de",
      "n": 3,
      "phase": "before Enter",
      "closed": true,
      "restored": "pWorksheet-numbers",
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdisbt"
      ]
    },
    "t": {
      "width": 1280,
      "lang": "de",
      "n": 3,
      "phase": "after Enter",
      "closed": true,
      "restored": "pWorksheet-numbers",
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdisbt"
      ]
    },
    "ok": true
  },
  {
    "b": {
      "width": 1280,
      "lang": "en",
      "n": 0,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdisbt"
      ]
    },
    "t": {
      "width": 1280,
      "lang": "en",
      "n": 0,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdisbt"
      ]
    },
    "ok": true
  },
  {
    "b": {
      "width": 1280,
      "lang": "en",
      "n": 1,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdisbt"
      ]
    },
    "t": {
      "width": 1280,
      "lang": "en",
      "n": 1,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdisbt"
      ]
    },
    "ok": true
  },
  {
    "b": {
      "width": 1280,
      "lang": "en",
      "n": 2,
      "phase": "before Enter",
      "closed": false,
      "restored": null,
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdisbt"
      ]
    },
    "t": {
      "width": 1280,
      "lang": "en",
      "n": 2,
      "phase": "after Enter",
      "closed": false,
      "restored": null,
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": 1,
      "count": 1,
      "ids": [
        "2026-12-18-mxtdisbt"
      ]
    },
    "ok": true
  },
  {
    "b": {
      "width": 1280,
      "lang": "en",
      "n": 3,
      "phase": "before Enter",
      "closed": true,
      "restored": "pWorksheet-numbers",
      "enterTarget": null,
      "route": "#eltern/fach/maths",
      "open": false,
      "focus": "pBack",
      "sheetNo": 2,
      "count": 2,
      "ids": [
        "2026-12-18-mxtdisbt",
        "2026-12-18-mxtdit6p"
      ]
    },
    "t": {
      "width": 1280,
      "lang": "en",
      "n": 3,
      "phase": "after Enter",
      "closed": true,
      "restored": "pWorksheet-numbers",
      "enterTarget": "pBack",
      "route": "#eltern",
      "open": false,
      "focus": "parent-subject-maths",
      "sheetNo": 2,
      "count": 2,
      "ids": [
        "2026-12-18-mxtdisbt",
        "2026-12-18-mxtdit6p"
      ]
    },
    "ok": true
  }
]
```