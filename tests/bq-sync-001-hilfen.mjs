import {randomBytes} from 'node:crypto';
import {githubNachbau} from './module/github-nachbau.mjs';
import {githubSpeicher} from '../src/module/github.mjs';
import {startcodeAusstellen,ersteAnmeldung} from '../src/module/konto.mjs';
import {kindAnlegen,abgleichMitVerbindungen,verbindungen} from '../src/module/einladung.mjs';
import {newEvent} from '../src/module/ereignisse.mjs';

import {derive} from '../src/module/ableitung.mjs';
import {isDeepStrictEqual as same} from 'node:util';
import assert from 'node:assert/strict';
const DAY='2026-12-12';
export const repo='example/synthetic-bq-426';
const areaKinds=['kind:lern','kind:privat','schule','eltern:allg'];
// Synthetische Familie. Die Schreiber und der Browser haben getrennte Geräte.
// Zwei echte verschlüsselte Serverstände, je eine Änderung pro Kind und Bereich.
export async function family() {
  const token = randomBytes(30).toString('hex');
  const password = randomBytes(22).toString('hex') + '!Dc4';
  const login = 'example.adult';
  const server = await githubNachbau({token, repos:[repo]});
  const root = githubSpeicher({repo, token, basis:server.basis});
  const tool = root.geraet('d_SyntheticRegister');
  let t = Date.now() - 3500000, seq = 0;
  const now = () => t += 2500;
  const redeem = invite => ersteAnmeldung({zugang:tool, code:invite.code, passwort:password, now:now()});

  function device(account) {
    const mem = new Map(), id = 'd_Device' + (++seq), zugang = root.geraet(id);
    const ablage = {getItem:k => mem.get(k) ?? null, setItem:(k,v) => mem.set(k,String(v))};
    const save = (k,v) => ablage.setItem(k,JSON.stringify(v));
    save('bq2_evDevice', id);
    const childLog = pid => JSON.parse(ablage.getItem('bq2_' + pid + '__events') || '[]');
    function write(type,payload,pid) {
      const e = newEvent({type, payload, author:account.kennung, device:id, at:new Date(now()).toISOString()});
      if (type === 'person_set') {
        const all = JSON.parse(ablage.getItem('bq2_personEvents') || '{}');
        all[account.kennung] = (all[account.kennung] || []).concat(e);
        save('bq2_personEvents', all);
      }
      else save('bq2_' + pid + '__events', childLog(pid).concat(e));
      return e;
    }
    async function sync() {
      const r = await abgleichMitVerbindungen({ablage, zugang, konten:[account], now:now(), heute:DAY});
      assert.ok(Object.values(r.bericht.bereiche).every(b => !b.fehler && !b.verworfen.length));
    }
    return {ablage, zugang, childLog, write, sync};
  }

  try {
    const admin = await redeem(await startcodeAusstellen({
      zugang:tool, anmeldename:'example.admin', art:'admin', now:now()
    }));
    const parent = await redeem(await startcodeAusstellen({
      zugang:tool, aussteller:admin, anmeldename:login, art:'parent', now:now()
    }));
    const p = device(parent);
    await p.sync();
    p.write('person_set', {field:'parentLang',value:'en'});
    await p.sync();
    const kids = [], writers = [];
    for (let i=0; i<4; i++) {
      const account = await redeem(await kindAnlegen({zugang:p.zugang, ablage:p.ablage, konto:parent,
        anmeldename:'example.pupil.'+i, anzeigename:'Example '+i, now:now()}));
      const kid = device(account);
      writers.push(kid);
      kids.push(account.kennung);
      await kid.sync();
      await p.sync();
      await kid.sync();
    }
    await p.sync();
    assert.equal(verbindungen({ablage:p.ablage, konto:parent, now:now()}).kinder.length, 4);

    async function generate(n) {
      const day = '2026-12-' + (10+n);
      const marks = [];
      for (const [i,d] of writers.entries()) {
        marks.push(d.write('answer',{day, skill:'round', level:2, attempt:1, ok:n===2, qid:'item'+n},kids[i]));
        await d.sync();
      }
      const task = {day, area:'math', title:'Example '+n, std:{'M-N1':n===1?'C':'M'}, quests:['numbers']};
      const known = kids.map((k,i) => [
        marks[i],
        p.write('profile_set',{field:'emoji', value:n===1?'🌟':'🚀'},k),
        p.write('school_import',{asOf:day, data:{asOf:day, tasks:[task]}},k),
        p.write('backup_made',{day},k)
      ]);
      await p.sync();
      await p.sync();
      const states = JSON.parse(p.ablage.getItem('bq_abgleich'));
      assert.ok(kids.every((k,i) => areaKinds.every((a,j) =>
        states[a+':'+k]?.log?.some(v => v.event.id === known[i][j].id))));
      return {data:new Map(server.dateien()), log:kids.map(p.childLog), known};
    }
    const base = await generate(1), fresh = await generate(2);
    async function makeServer() {
      const local = await githubNachbau({token, repos:[repo]});
      function apply(set,old) {
        for (const [k,v] of set.data) {
          if (!old || old.data.get(k) !== v) local.dateien().set(k,v);
        }
      }
      return {local, apply};
    }
    return {token, password, login, kids, base, fresh, makeServer};
  } finally {
    await server.schliessen();
  }
}

// Beobachtung im Browser mit einer Uhr. Wartezeiten sind relativ zum
// Navigationsbeginn, ab dem zweiten Versuch relativ zum Retry-Klick.
export function observe() {
  const get = selector => document.querySelector(selector);
  const visible = el => !!el?.getClientRects().length;
  const sequence = () => JSON.parse(localStorage.getItem('bq_abgleichBeobachtung') || '{}').folge || 0;
  let start = 0, seq = sequence(), times = {};
  const mark = key => { times[key] ??= Math.round(performance.now() - start); };
  window.bqMark = mark;
  window.bqRestart = () => {
    seq = sequence();
    start = performance.now();
    times = {};
  };
  const sample = () => {

    if (sequence() > seq) mark('report');
    if (visible(get('#pMenu'))) {
      mark('menu');
      if (visible(get('[data-parent-load-help]'))) mark('error');
      if (sequence() > seq && !visible(get('[data-parent-load-notice]'))) mark('clear');
    }
    requestAnimationFrame(sample);
  };
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-parent-load-retry]')) return;
    window.bqRestart();
  }, true);
  const watch = new MutationObserver(() => {
    if (visible(get('#parentLoadProgress'))) {
      mark('loading');
      watch.disconnect();
    }
  });
  watch.observe(document, {subtree:true, childList:true});
  requestAnimationFrame(sample);
  window.bqFrames = () => times;
}

export async function inspect(page, family, expected = family.fresh) {
  const {logs, areas, ...result} = await page.evaluate(({kids, kinds}) => {
    const read = key => JSON.parse(localStorage.getItem(key) || 'null');
    const sync = read('bq_abgleich'), obs = read('bq_abgleichBeobachtung');
    const names = kids.flatMap(k => kinds.map(a => a + ':' + k));
    const status = window.bqStatus();
    const text = document.querySelector('#kSync')?.textContent || '';
    return {
      logs: kids.map(k => read('bq2_' + k + '__events') || []),
      areas: names.map(a => sync[a]?.log?.map(x => x.event) || []),
      done: names.filter(a => obs.bereiche[a]?.erledigt === obs.folge).length,
      seq: obs.folge,
      queued: names.reduce((n, a) => n + (sync[a]?.ausgang?.length || 0), 0),
      rejected: obs.aktuell.length,
      success: !!status.last, error: status.error,
      offline: status.error === 'offline' || /No connection|Kein Netz/.test(text),
      displayed: /(?:Last synced at (?:[1-9]|1[0-2]):[0-5]\d (?:AM|PM)|Zuletzt synchronisiert um (?:[01]\d|2[0-3]):[0-5]\d Uhr)/.test(text),
      warning: !!document.querySelector('[data-parent-load-notice]'),
      framesMs: window.bqFrames()
    };
  }, {kids:family.kids, kinds:areaKinds});
  // Die 16 Sollereignisse müssen in ihrem eigenen Bereich und auf dem
  // richtigen Gerät angekommen sein. Zusätzlich den ganzen Stand ableiten.
  const {loading=0, sync, received, report, clear} = result.framesMs;
  const phaseMs = {
    preparation: sync == null ? null : sync - loading,
    transportAndImport: received == null ? null : received - sync,
    finish: report == null || received == null ? null : report - received,
    untilClear: report == null || clear == null ? null : clear - report
  };
  const now = Date.now();
  const matches = (list, e) => list.filter(x => same(x, e)).length === 1;
  const count = fn => expected.known.flat().filter(fn).length;
  return {
    ...result, phaseMs,
    imported: count((e,i) => matches(logs[Math.floor(i/4)],e)),
    stored: count((e,i) => matches(areas[i],e)),
    profiles: logs.filter((log,i) => same(derive(log,{now}),derive(expected.log[i],{now}))).length,
    missing: expected.log.flatMap((list,i) => list.filter(e => !matches(logs[i],e))).length,
    duplicates: logs.reduce((n,l) => n + l.length - new Set(l.map(e => e.id)).size, 0)
  };
}

export function complete(result) {
  const {done, imported, stored, profiles, missing, duplicates, queued, rejected,
    success, displayed, warning, offline} = result;
  assert.deepEqual({done, imported, stored, profiles, missing, duplicates, queued, rejected,
    success, displayed, warning, offline},
    {done:16, imported:16, stored:16, profiles:4, missing:0, duplicates:0, queued:0, rejected:0,
      success:true, displayed:true, warning:false, offline:false});
}
