// BQ-SYNC-001 / #426. Testbau und GitHub-Nachbau nur auf Loopback.
// Vergleich ohne konkurrierende Tests: node --test tests/bq-sync-001.test.mjs
import {before, after, test} from 'node:test';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
import {appServer, browserStarten} from './app-hilfen.mjs';
import {anmEinladungslink} from '../src/module/anmeldung.mjs';
import {family, repo, observe, inspect, complete} from './bq-sync-001-hilfen.mjs';

let browser, data;
before(async () => {
  data = await family();
  browser = await browserStarten();
});
after(async () => browser?.close());

const resume = page => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
const ready = page => page.waitForFunction(() => window.bqFrames().clear != null && !window.bqStatus().busy);
const error = page => page.waitForFunction(() => window.bqFrames().error != null && !window.bqStatus().busy);

// Ein neuer Browserkontext und eine getrennte Kopie des verschlüsselten
// Ausgangsstands pro Fall. Anmeldung über die UI, dann 16 neue Ereignisse
// auf der Gegenseite und ein Reload der gespeicherten Eltern-Sitzung.
async function run(t, scenario, check) {
  const {local, apply} = await data.makeServer();
  const config = JSON.stringify({art:'github', repo, wurzel:'', basis:local.basis});
  let app, context, mode = 'setup', active = false;
  const gate = Promise.withResolvers();
  let requests, heldAt, issues = 0;
  function reset(next) {
    mode = next;
    requests = {total:0, keys:0, events:0, other:0, failed:0};
  }
  try {
    apply(data.base);
    app = await appServer({bauart:'test', anpassen:html => html
      .replace('/*BQ_SPEICHER*/null', () => config)
      .replace(/\}\)\(\);\s*<\/script>/, () => `
        window.bqStatus = () => ({last:kontoStatus.letzter, error:kontoStatus.fehler, busy:!!kontoLauf});
        const real = anmAbgleich;
        anmAbgleich = async opts => {
          window.bqMark('sync');
          const result = await real(opts);
          window.bqMark('received');
          // Testschranke nach der echten Übernahme, vor der Rückgabe an die App.
          if (${scenario === 'beforeCommit'} && localStorage.getItem('bq_abgleichBeobachtung')
              && !window.bqContinue) {
            await new Promise(resolve => window.bqContinue = resolve);
          }
          return result;
        };
        })();</script>`)});
    context = await browser.newContext({locale:'en-US', serviceWorkers:'block'});
    const page = await context.newPage();
    page.on('pageerror', () => issues++);
    page.setDefaultTimeout(25000);
    await page.addInitScript(observe);
    await context.route('**/*', async route => {
      const request = route.request(), url = new URL(request.url());
      if (url.origin === new URL(app.url).origin) return route.continue();
      if (url.origin !== local.basis) return route.abort();
      if (mode === 'setup' || request.method() === 'OPTIONS') return route.continue();
      const [group, area] = decodeURIComponent(url.pathname).split('/contents/').at(-1).split('/');
      const key = group === 'keys' && request.method() === 'GET';
      requests.total++;
      requests[key ? 'keys' : group === 'events' ? 'events' : 'other']++;
      if (key && area === 'schule:' + data.kids[2] && ['503','invalid'].includes(mode)) {
        requests.failed++;
        return route.fulfill({status:mode === '503' ? 503 : 200, json:{},
          headers:{'access-control-allow-origin':'*'}});
      }
      if (key && !active && ['pause','visibility','timeout'].includes(mode)
        && await page.locator('#parentLoadProgress').isVisible()) {
        active = true;
        heldAt = requests.total;
        if (mode === 'timeout') await gate.promise;
        else {
          await wait(600);
          if (mode === 'visibility') await resume(page);
          await wait(2400);
        }
      }
      await route.continue();
    });

    // Bei Navigationsfehlern keine Einladung im Browserprotokoll ausgeben.
    await page.goto(anmEinladungslink(app.url, {zugang:data.token})).catch(() => {
      throw new Error('Lokaler Testbau konnte nicht geöffnet werden');
    });
    await page.locator('#roleAdult').click();
    await page.locator('#loginUser').fill(data.login);
    await page.locator('#loginPw').fill(data.password);
    await page.locator('#loginGo').click();
    await ready(page);
    const baseline = await inspect(page, data, data.base);
    complete(baseline);

    const files = new Map(data.fresh.data);
    const delayed = [...files].filter(([key]) =>
      key.startsWith('events/schule:' + data.kids[2] + '/') && !data.base.data.has(key));
    if (scenario === 'lag') {
      assert.equal(delayed.length, 1);
      files.delete(delayed[0][0]);
    }
    apply({data:files}, data.base);
    reset(scenario);
    await page.reload({waitUntil:'domcontentloaded'});
    async function record(reason) {
      const result = await inspect(page, data);
      t.diagnostic(JSON.stringify({trigger:mode, reason, requests, heldAt, ...result}));
      assert.equal(issues, 0, 'Seitenfehler');
      return {...result, ...requests, heldAt};
    }
    return await check({page, record, reset, held:() => active, baseline,
      release:gate.resolve, publish:() => apply({data:new Map(delayed)})});
  } finally {
    gate.resolve();
    await context?.close();
    app?.close();
    await local.schliessen();
  }
}

test('Vier Kinder mit vier neuen Bereichen, alle Profile bedienbar', t => run(t,'normal',async ({page,record}) => {
  await ready(page);
  complete(await record('complete'));
  await page.locator('#pKidTrigger').click();
  const entries = page.locator('#pKidPopup [data-parent-child]');
  await entries.first().waitFor();
  const ids = await entries.evaluateAll(ls => ls.map(el => el.dataset.parentChild));
  assert.equal(new Set(ids).size, 4);
  const old = await page.locator('#pKidTrigger').getAttribute('data-selected-child');
  const order = ids.filter(k => k !== old).concat(old);
  for (const [i,id] of order.entries()) {
    if (i) await page.locator('#pKidTrigger').click();
    await entries.nth(ids.indexOf(id)).click();
    assert.ok(await page.locator('#pKidTrigger').evaluate((e,k) => e.dataset.selectedChild === k, id));
  }
}));

test('3 s Pause mit Rückkehrsignal benötigt keine zweite Runde', async t => {
  const measure = trigger => run(t,trigger,async ({page,record,held}) => {
    await ready(page);
    assert.ok(held());
    const state = await record('complete');
    complete(state);
    // Ein beim Booten abgebrochener Vorabruf gehört nicht zur gehaltenen Runde.
    return state.total - state.heldAt + 1;
  });
  const control = await measure('pause');
  assert.equal(await measure('visibility'), control);
});

for (const kind of ['503','invalid']) test(kind + ' – Teilstand und Wiederholung ohne alte Warnung', t =>
  run(t,kind,async ({page,record,reset}) => {
    await error(page);
    const before = await record('partial');
    assert.ok(before.failed > 0);
    assert.deepEqual([before.done, before.imported, before.stored, before.profiles], [15,15,15,3]);
    reset('retry');
    await page.locator('[data-parent-load-retry]').click();
    await ready(page);
    const after = await record('complete');
    complete(after);
    assert.deepEqual({offline:before.offline, success:before.success, displayed:before.displayed,
      oldError:after.framesMs.error != null},
      {offline:false, success:false, displayed:false, oldError:false});
    assert.equal(before.error,kind==='503'?'dienst':'unvollstaendig');
  }));

test('Blockierter erster Abruf, 15 s Frist und automatische Erholung ohne Klick', t =>
  run(t,'timeout',async ({page,record,reset,held,baseline,release}) => {
    await error(page);
    assert.ok(held());
    const before = await record('deadline');
    assert.equal(before.seq, baseline.seq);
    assert.equal(before.imported, 0);
    assert.ok(before.framesMs.error - before.framesMs.loading >= 14500);
    reset('timer');
    await page.evaluate(() => window.bqRestart());
    await page.waitForFunction(n => !window.bqStatus().busy &&
      JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')).folge > n, before.seq);
    await wait(1000);
    const recovered = await record('auto');
    release();
    await wait(250);
    const late = await record('late');
    assert.deepEqual({offline:before.offline, success:before.success, displayed:before.displayed,
      stale:recovered.warning}, {offline:false, success:false, displayed:false, stale:false});
    assert.equal(before.error,'frist');
    complete(recovered);
    assert.ok(recovered.framesMs.clear - recovered.framesMs.report <= 1000);
    complete(late);
    assert.equal(late.seq, recovered.seq);
  }));

test('Verzögerte Quelle – bekannte 15 Änderungen und nächste vollständige Sicht', t =>
  run(t,'lag',async ({page,record,reset,publish}) => {
    await ready(page);
    const first = await record('availableSnapshot');
    // Die Gegenstelle kennt erst 15 der 16 Änderungen. Ihre Antwort ist
    // vollständig, anders als beim Ausfall eines erforderlichen Bereichs.
    assert.deepEqual([first.done, first.imported, first.profiles], [16,15,3]);
    publish();
    reset('visibility');
    await page.evaluate(() => window.bqRestart());
    await resume(page);
    await page.waitForFunction(n => !window.bqStatus().busy &&
      JSON.parse(localStorage.getItem('bq_abgleichBeobachtung')).folge > n, first.seq);
    await ready(page);
    complete(await record('sourceCaughtUp'));
  }));

test('16/16 übernommen vor bestätigtem Abschluss ist noch kein Erfolg', t =>
  run(t,'beforeCommit',async ({page,record,baseline}) => {
    await page.waitForFunction(() => !!window.bqContinue);
    const pending = await record('imported');
    assert.equal(pending.imported, 16);
    assert.equal(pending.seq, baseline.seq);
    assert.equal(pending.success || pending.displayed, false);
    assert.equal(await page.locator('#pMenu').isVisible(), false);
    await page.evaluate(() => window.bqContinue());
    await ready(page);
    complete(await record('complete'));
  }));
