import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {family, start, browserStarten, before, integrity} from '../../nSen/fixture.mjs';

const log = record => console.log(JSON.stringify(record));
const browser = await browserStarten();
const copy = {
  de: {success:'Zuletzt synchronisiert um', running:'Daten werden synchronisiert …', failed:'Synchronisierung fehlgeschlagen'},
  en: {success:'Last synced at', running:'Syncing data…', failed:'Sync failed'},
};
log({before, node:process.version, browser:browser.version(), playwright:createRequire(import.meta.url)('playwright/package.json').version, time:new Date()});

async function run(lang) {
  const f = await family(lang, 'menu');
  const run = {lang};
  let t;
  try {
    t = await start(browser, f, {width:390,height:844,font:16,theme:'light'}, run);
    const {p, screen, gate, release, wake} = t;
    const set = ms => p.clock.setFixedTime(new Date(ms));
    async function snap(tag) {
      await screen();
      const state = await p.evaluate(({id, actions, children})=>{
        const q=s=>document.querySelector(s);
        const {busy,stand,error,last,attempt,selected} = qa();
        const seen = JSON.parse(localStorage.bq_abgleichBeobachtung);
        const local = JSON.parse(localStorage.getItem('bq2_'+id+'__events')).filter(e=>e.type==='answer').map(e=>e.id).sort();
        return {
          at:Date.now(), busy, stand, error, last, attempt,
          seq:seen.folge, observation:seen.am, rejected:seen.aktuell.map(v=>({reason:v.grund, observed:v.am})),
          line:q('#kSync [data-sync-line]')?.innerText, notice:q('[data-parent-load-notice]')?.innerText,
          route:location.hash.split('?')[0], child:children.indexOf(selected),
          sameAnswers:JSON.stringify(local)===JSON.stringify(actions),
        };
      },{id:f.ids[0],actions:f.events,children:f.children});
      log({lang,tag,...state});
      assert.ok(state.sameAnswers && state.child===0);
      assert.equal(state.route,'#eltern');
      return state;
    }
    async function hold(tag, time) {
      await set(time);
      const g = gate();
      await wake();
      await Promise.race([g.arrived.promise,new Promise((_,reject)=>setTimeout(()=>reject(new Error('no held request')),6000).unref())]);
      const state = await snap(tag);
      assert.ok(state.busy && state.stand==='laeuft' && state.attempt===time);
      assert.ok(state.line.includes(copy[lang].running));
      return state;
    }
    async function end(tag, time, seq, expected, mode) {
      await set(time);
      release(mode);
      await p.waitForFunction(({seq,expected})=>!qa().busy && qa().stand===expected && JSON.parse(localStorage.bq_abgleichBeobachtung).folge===seq,{seq,expected});
      return snap(tag);
    }

    const midnight = Date.parse(f.current+'T00:00:00Z')+86400000;
    const a = midnight - 20000;
    const initial = await snap('initial');
    const one = await hold('sole-success-start',a);
    assert.equal(one.seq,initial.seq);
    await set(a+123);
    await wake();
    const repeated = await snap('sole-success-second-wakeup');
    assert.equal(repeated.attempt,a);
    assert.equal(repeated.seq,one.seq);
    const success = await end('sole-success-end',a+456,one.seq+1,'bestaetigt');
    assert.equal(success.attempt,a);
    assert.equal(success.last,a+456);
    assert.equal(success.line.split(copy[lang].success).length,2);
    assert.ok(!success.line.includes(copy[lang].failed));

    await f.reject();
    const b = await hold('same-minute-attempt-start',success.last+356);
    assert.equal(b.last,success.last);
    assert.equal(b.seq,success.seq);
    const rejected = await end('same-minute-attempt-end',b.attempt+1357,b.seq+1,'teilweise');
    assert.equal(rejected.last,success.last);
    assert.equal(rejected.attempt,b.attempt);
    assert.equal(rejected.error,'unvollstaendig');
    assert.deepEqual(rejected.rejected,[{reason:'entschluesseln',observed:new Date(rejected.at).toISOString()}]);
    assert.ok(rejected.at>rejected.attempt);
    assert.equal(Math.floor(rejected.attempt/60000),Math.floor(rejected.last/60000));
    assert.ok(rejected.line.includes(copy[lang].failed) && rejected.line.includes(copy[lang].success));

    const c = await hold('day-change-attempt-start',midnight+600);
    const offline = await end('day-change-attempt-end',c.attempt+1200,c.seq+1,'teilweise','offline');
    assert.equal(offline.error,'offline');
    assert.equal(offline.last,success.last);
    assert.equal(offline.attempt,c.attempt);
    assert.ok(Math.floor(offline.last/86400000)<Math.floor(offline.attempt/86400000));
    assert.equal(offline.rejected.length,0);

    const d = await hold('recovery-start',midnight+2400);
    const recovery = await end('recovery-end',d.attempt,d.seq+1,'bestaetigt');
    assert.equal(recovery.last,recovery.attempt);
    assert.equal(recovery.error,null);
    assert.equal(recovery.line.split(copy[lang].success).length,2);

    await f.reject(2);
    const e = await hold('same-millisecond-new-attempt-start',recovery.last);
    const second = await end('same-millisecond-new-attempt-end',e.attempt+800,e.seq+1,'teilweise');
    assert.equal(second.last,second.attempt);
    assert.equal(second.last,recovery.last);
    assert.equal(second.error,'unvollstaendig');
    assert.ok(second.line.includes(copy[lang].failed) && second.line.includes(copy[lang].success));
    assert.equal(run.stats.external,0);
    assert.deepEqual(run.stats.errors,[]);
  } catch(error) {
    log({lang,failure:String(error.stack).split('\n').slice(0,7)});
    process.exitCode = 1;
  } finally {
    log(run);
    await t?.close();
    await f.close();
  }
}
try {
  await Promise.all(['de','en'].map(run));
} finally {
  await browser.close();
  log({after:integrity(),time:new Date()});
}
