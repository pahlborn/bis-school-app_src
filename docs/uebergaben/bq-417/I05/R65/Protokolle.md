# R65 · Protokolle aus der bisherigen Bearbeitung

Die folgenden Ausgaben stammen aus den früheren lokalen Läufen mit synthetischen Testdaten. Kein neuer Lauf. Lokale Verzeichnisse, temporäre Ordner, Gerätebezeichnungen und Testnamen von Personen wurden in diesen Lesefassungen neutralisiert. Die Prüfsummen neben den Abschnitten beziehen sich auf die ursprünglichen Logdateien. Die Lesefassungen dokumentieren die erreichte Stelle. Die fachliche Ursache der beiden Stopps in 1.5 bleibt zu klären.

## 1.5 · Warten am zweiten simulierten Kindergerät und fehlende lokale Abhängigkeit bei 2.88

`sandbox.log` · Original SHA-256 `ca3498fe7f8f0acc375260fd9c6fc62492eece90f0a5cf0fe7d690c0d399ddd8`

```text
✖ 5 Erwachsene sehen den Abgleich: letzter, kein Netz, Zugang, Limit (warten), nicht Uebernommenes mit ⓘ - ohne Token und Codes; das Kind sieht nichts (141501.558875ms)
ℹ Elterngerät: BQ_SEED=27993603
ℹ Kindergerät 1: BQ_SEED=28022908
ℹ Kindergerät 2: BQ_SEED=28095573
node:internal/modules/esm/resolve:272
    throw new ERR_MODULE_NOT_FOUND(
          ^

Error [ERR_MODULE_NOT_FOUND]: Cannot find module 'werkzeug/schulbewertungen-uebernehmen.mjs' imported from tests/familienfassung.test.mjs
    at finalizeResolution (node:internal/modules/esm/resolve:272:11)
    at moduleResolve (node:internal/modules/esm/resolve:879:10)
    at defaultResolve (node:internal/modules/esm/resolve:1006:11)
    at #cachedDefaultResolve (node:internal/modules/esm/loader:705:20)
    at #resolveAndMaybeBlockOnLoaderThread (node:internal/modules/esm/loader:725:38)
    at ModuleLoader.resolveSync (node:internal/modules/esm/loader:763:56)
    at #resolve (node:internal/modules/esm/loader:687:17)
    at ModuleLoader.getOrCreateModuleJob (node:internal/modules/esm/loader:607:35)
    at ModuleJob.syncLink (node:internal/modules/esm/module_job:276:33)
    at ModuleJob.link (node:internal/modules/esm/module_job:381:17) {
  code: 'ERR_MODULE_NOT_FOUND',
  url: 'werkzeug/schulbewertungen-uebernehmen.mjs'
}

Node.js v24.24.0
✖ tests/familienfassung.test.mjs (4164.636518ms)
ℹ tests 2
ℹ suites 0
ℹ pass 0
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 167457.158422

✖ failing tests:

test at tests/abgleich-app.test.mjs:413:1
✖ 5 Erwachsene sehen den Abgleich: letzter, kein Netz, Zugang, Limit (warten), nicht Uebernommenes mit ⓘ - ohne Token und Codes; das Kind sieht nichts (141501.558875ms)
  Error: Kindergerät 2: wartet vergeblich auf Testkind auf Gerät 2 - Login: Big QuestChecking if you can start…Back | Eltern: 
      at G.warten (tests/abgleich-app.test.mjs:145:73)
      at async TestContext.<anonymous> (tests/abgleich-app.test.mjs:469:3)
      at async Test.run (node:internal/test_runner/test:1439:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:358:3)

test at tests/familienfassung.test.mjs:1:1
✖ tests/familienfassung.test.mjs (4164.636518ms)
  'test failed'
```

## 1.5 · Abbruch im Familienaufbau nach 5 Sekunden

`sandbox6.log` · Original SHA-256 `6d792e40e9b77881cae75dded66aefab844f720deee8f03ff02bed0ec8d17e7b`

```text
✖ 5 Erwachsene sehen den Abgleich: letzter, kein Netz, Zugang, Limit (warten), nicht Uebernommenes mit ⓘ - ohne Token und Codes; das Kind sieht nichts (35567.022148ms)
ℹ Elterngerät: BQ_SEED=29528813
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 47125.93514

✖ failing tests:

test at tests/abgleich-app.test.mjs:413:1
✖ 5 Erwachsene sehen den Abgleich: letzter, kein Netz, Zugang, Limit (warten), nicht Uebernommenes mit ⓘ - ohne Token und Codes; das Kind sieht nichts (35567.022148ms)
  Error: Script execution timed out after 5000ms
      at Script.runInContext (node:vm:150:12)
      at Object.lauf (tests/app-sandbox.mjs:370:22)
      at G.einstellungen (tests/abgleich-app.test.mjs:153:32)
      at familie (tests/abgleich-app.test.mjs:198:5)
      at async TestContext.<anonymous> (tests/abgleich-app.test.mjs:415:20)
      at async Test.run (node:internal/test_runner/test:1439:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:358:3) {
    code: 'ERR_SCRIPT_EXECUTION_TIMEOUT'
  }
```

## 2.88 · Fehlende lokale Textdatei

`sandbox2.log` · Original SHA-256 `1356be0d8345d16a659588b3854cc266a5a8dde263e1c4b6344181f65fb0ad25`

```text
node:fs:487
    return binding.readFileUtf8(path, stringToFlags(options.flag));
                   ^

Error: ENOENT: no such file or directory, open 'werkzeug/verbotene-woerter.txt'
    at Object.readFileSync (node:fs:487:20)
    at lies (tests/familienfassung.test.mjs:42:26)
    at tests/familienfassung.test.mjs:43:30
    at ModuleJob.run (node:internal/modules/esm/module_job:561:25)
    at async node:internal/modules/esm/loader:647:26
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5) {
  errno: -2,
  code: 'ENOENT',
  syscall: 'open',
  path: 'werkzeug/verbotene-woerter.txt'
}

Node.js v24.24.0
✖ tests/familienfassung.test.mjs (10918.832431ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 10949.448479

✖ failing tests:

test at tests/familienfassung.test.mjs:1:1
✖ tests/familienfassung.test.mjs (10918.832431ms)
  'test failed'
```

## 2.88 · Fehlende lokale Eingabedatei

`sandbox3.log` · Original SHA-256 `0a1dd6526cd47feb0c452f4260a279fda345382fbe1e7eafa9b2325f0229ede4`

```text
✖ Sandbox: current rejection count uses one observed dataset, retained legacy history stays silent (111.549787ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 25244.740645

✖ failing tests:

test at tests/familienfassung.test.mjs:462:1
✖ Sandbox: current rejection count uses one observed dataset, retained legacy history stays silent (111.549787ms)
  Error: ENOENT: no such file or directory, open 'werkzeug/salz.json'
      at async open (node:internal/fs/promises:1345:25)
      at async Object.readFile (node:internal/fs/promises:2003:14)
      at async quellenLesen (werkzeug/bauen.mjs:54:27)
      at async familieBauen (werkzeug/bauen.mjs:179:13)
      at async TestContext.<anonymous> (tests/familienfassung.test.mjs:57:12)
      at async TestHook.run (node:internal/test_runner/test:1439:7) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'open',
    path: 'werkzeug/salz.json'
  }
```

## 2.88 · Fehlendes lokales Symbol

`sandbox4.log` · Original SHA-256 `6ce0ddafd61b106ecb8d97ba252f12f5c0f976984ee1f62ca7f0287ee3b6e444`

```text
✖ Sandbox: current rejection count uses one observed dataset, retained legacy history stays silent (14358.392797ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 18840.349949

✖ failing tests:

test at tests/familienfassung.test.mjs:462:1
✖ Sandbox: current rejection count uses one observed dataset, retained legacy history stays silent (14358.392797ms)
  Error: ENOENT: no such file or directory, copyfile 'icon-180.png' -> 'temp/icon-180.png'
      at async Object.copyFile (node:internal/fs/promises:1327:10)
      at async familieBauen (werkzeug/bauen.mjs:196:29)
      at async TestContext.<anonymous> (tests/familienfassung.test.mjs:57:12)
      at async TestHook.run (node:internal/test_runner/test:1439:7) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'copyfile',
    path: 'icon-180.png',
    dest: 'temp/icon-180.png'
  }
```

## 2.88 · Nach Ergänzung der Arbeitskopie bestanden

`sandbox5.log` · Original SHA-256 `c84ddfe5603c85e93d9b0ec48deba771d7490dcb9262ce4029229a20fb473ff5`

```text
✔ Sandbox: current rejection count uses one observed dataset, retained legacy history stays silent (14390.331815ms)
ℹ Elterngerät: BQ_SEED=28962201
ℹ tests 1
ℹ suites 0
ℹ pass 1
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 23122.172697
```

## 2.75, 1.289 und 4.233 bestanden, 1.56 Abbruch in der Ortsliste

`targeted1.log` · Original SHA-256 `66da404489c039d969d77115cf18da8493f7697f8b3aa7a8fa95614db24e25b2`

```text
✔ B2 ? opens the guide of the own role in a view of its own; no guide chapter on the overview; language switch stays (43731.227099ms)
✖ T5/T12/T17 final pass over all grown-ups texts (DE/EN); activity summary once; pressed ? readable (181335.861445ms)
✔ T1–T3 table, filters, sorting and fixed outline (German, 60 assignments) (382452.559161ms)
✔ UI repair actual invalid-to-valid restore clears only stale presentation and error colors match canonical in all media (53486.305812ms)
ℹ tests 4
ℹ suites 0
ℹ pass 3
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 709324.521927

✖ failing tests:

test at tests/elternbereich-f6.test.mjs:80:1
✖ T5/T12/T17 final pass over all grown-ups texts (DE/EN); activity summary once; pressed ? readable (181335.861445ms)
  AssertionError [ERR_ASSERTION]: The expression evaluated to a falsy value:
  
    assert.ok(orte.includes(settings))
  
      at TestContext.<anonymous> (tests/elternbereich-f6.test.mjs:111:12)
      at async Test.run (node:internal/test_runner/test:1439:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:358:3) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }
```

## 4.233 · Früherer Einzelversuch

`ui-4233.log` · Original SHA-256 `e4562e492f52ce9ca8c6f5d753f3daae188fb8bf9a43640feccd727e491a5983`

```text
✖ UI repair actual invalid-to-valid restore clears only stale presentation and error colors match canonical in all media (170854.699168ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 188640.81069

✖ failing tests:

test at tests/styleguide-ui-reparatur.test.mjs:11:1
✖ UI repair actual invalid-to-valid restore clears only stale presentation and error colors match canonical in all media (170854.699168ms)
  page.waitForFunction: Timeout 30000ms exceeded.
      at modern (tests/paket3-schritt2-hilfen.mjs:43:15)
      at async TestContext.<anonymous> (tests/styleguide-ui-reparatur.test.mjs:12:10) {
    name: 'TimeoutError',
    log: []
  }
```

## 017 · F-022 · 20 Modulproben

`f022.log` · Original SHA-256 `cb27a1811987cb6151623ac0eba83e3cb469a0f8cf77696aba872b95d059ef68`

```text
✔ F-022 T01 de · no goal from school M/E alone (11427.26005ms)
✔ F-022 T02–05 de · reach M, then 5 independent successes in 6 follow-ups (9185.096449ms)
✔ F-022 D01 de · first M requires six year-level responses, confirmation counts scored foundations only once (2245.42696ms)
✔ F-022 T03 de · aided correctness cannot turn four into five (3373.626435ms)
✔ F-022 D03 de · topic legend and subject legend have distinct scope (3275.720504ms)
✔ F-022 T06 de · same Standard, different quests, another open goal (5146.263678ms)
✔ F-022 D02 de · extra practice can resume without resetting confirmation (3575.497451ms)
✔ F-022 D03 de · ending extra practice at M preserves partial evidence and never grants a confirmation (1430.332518ms)
✔ F-022 T07 de · parent closure, pause and reopening alone never prove confirmation (1027.956558ms)
✔ F-022 T07 de · later practice decline preserves proof, new school C starts fresh (3257.045344ms)
✔ F-022 T01 en · no goal from school M/E alone (4047.185637ms)
✔ F-022 T02–05 en · reach M, then 5 independent successes in 6 follow-ups (4387.977191ms)
✔ F-022 D01 en · first M requires six year-level responses, confirmation counts scored foundations only once (4022.799974ms)
✔ F-022 T03 en · aided correctness cannot turn four into five (6464.865297ms)
✔ F-022 D03 en · topic legend and subject legend have distinct scope (7632.065733ms)
✔ F-022 T06 en · same Standard, different quests, another open goal (19041.976801ms)
✔ F-022 D02 en · extra practice can resume without resetting confirmation (6004.86088ms)
✔ F-022 D03 en · ending extra practice at M preserves partial evidence and never grants a confirmation (6192.133635ms)
✔ F-022 T07 en · parent closure, pause and reopening alone never prove confirmation (5190.871354ms)
✔ F-022 T07 en · later practice decline preserves proof, new school C starts fresh (14519.997981ms)
ℹ tests 20
ℹ suites 0
ℹ pass 20
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 142824.235367
```
