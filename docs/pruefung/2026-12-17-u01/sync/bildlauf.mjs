// Vom Arbeitsverzeichnis /workspace/work/u01/f014 aus wie im README starten.
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {styledFixture} from '../../f014/tests/paket-s-teil3-schritt1-hilfen.mjs';
import {elternMenueAktion} from '../../f014/tests/app-hilfen.mjs';
import {retainedActualSync as sync} from '../../f014/tests/lieferung6-e1-hilfen.mjs';

for (const variant of ['475','014'])test('Synthetische Elternansicht '+variant,async t=>{
  const source=variant==='475'?execFileSync('git',['show','3967a661cf022ccc6b5e02f78a620fac4f1bfd63:index.html'],{encoding:'utf8',maxBuffer:2e6}):await readFile('index.html','utf8');
  const {page:p,storage,errors}=await styledFixture(t,{source,contextOptions:{timezoneId:'UTC',hasTouch:true,viewport:{width:390,height:844},reducedMotion:'reduce'}});
  const now=new Date();
  now.setUTCDate(now.getUTCDate()+1);now.setUTCHours(14,25,0,0);
  await p.clock.install({time:new Date(+now-1000)});await p.clock.pauseAt(now);
  const transport=storage.basis+'/**';
  for(const [lang,width,font,theme] of [['de',390,16,'light'],['en',390,16,'light'],['de',320,24,'dark']]){
    const label=[variant,lang,width,font,theme].join('-');
    const capture=async(tag)=>{
      await p.evaluate(()=>{window.scrollTo(0,0);return document.fonts.ready});
      await p.screenshot({path:new URL(label+'-'+tag+'.png',import.meta.url).pathname});
      t.diagnostic(label+' '+tag+' '+await p.locator('#kSync').innerText());
    };
    await p.setViewportSize({width,height:1000});
    await p.emulateMedia({colorScheme:theme});await p.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    const css=await p.addStyleTag({content:':root {font-size:'+font+'px!important;--bq-font-size:'+font+'px!important}'});
    await sync(p);await capture('bestaetigt');
    await p.locator('#kSync button[data-help="abgleich"]').click();await capture('info');
    await p.locator('#helpClose').tap();
    await p.route(transport,r=>r.abort());
    await sync(p);await capture('offline');await p.unroute(transport);
    const gate=Promise.withResolvers();t.after(gate.resolve);
    await p.route(transport,async r=>{await gate.promise;await r.continue()});
    const retry=p.locator('[data-parent-load-retry]');
    await retry.focus();await p.keyboard.press('Enter');await p.locator('[data-parent-work]').waitFor();
    await p.clock.fastForward(480);await capture('laufend');
    gate.resolve();await p.locator('[data-parent-load-notice]').waitFor({state:'detached'});
    await p.unroute(transport);await css.evaluate(e=>e.remove());
  }
  assert.deepEqual(errors,[]);
});
