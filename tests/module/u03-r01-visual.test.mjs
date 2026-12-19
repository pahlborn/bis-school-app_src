import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {styledFixture} from '../paket-s-teil3-schritt1-hilfen.mjs';
import {elternMenueAktion} from '../app-hilfen.mjs';
import {retainedActualSync} from '../lieferung6-e1-hilfen.mjs';
import {githubSpeicher} from '../../src/module/github.mjs';

const output=process.env.BQ_U03_R01_ARTIFACTS;

test('V02-N04 · exact approved example in the assembled app and actual synthetic reader',async t=>{
  const raw=await readFile(new URL('../../index.html',import.meta.url),'utf8');
  const source=raw.replace(/\}\)\(\);\s*<\/script>/,()=>`window.__syncProof=()=>({last:kontoStatus.letzter,failed:kontoStatus.fehlversuch?.started,actor:kontoIch()?.kennung,status:kontoStatus.stand,rejected:scopedRejectionCount()});})();</script>`);
  const f=await styledFixture(t,{source,contextOptions:{viewport:{width:390,height:900},timezoneId:'UTC',deviceScaleFactor:2,colorScheme:'light'}});
  const p=f.page;
  await elternMenueAktion(p,'[data-plang="de"]');
  const clock=new Date();clock.setUTCDate(clock.getUTCDate()+1);clock.setUTCHours(19,44,12,0);
  await p.clock.setFixedTime(clock);
  await retainedActualSync(p);
  const good=await p.evaluate(()=>window.__syncProof());
  assert.equal(good.last,+clock);
  const access=githubSpeicher({repo:'example/synthetic-p3-fix',token:'synthetic-local-p3-fix-access',basis:f.storage.basis}).geraet('d_SyntheticV02N04');
  const area='person:'+good.actor;
  await access.put(area,'d_SyntheticV02N04',{nr:1,inhalt:{v:0}});
  clock.setUTCSeconds(40);
  await p.clock.setFixedTime(clock);
  const report=await retainedActualSync(p);
  const failed=await p.evaluate(()=>window.__syncProof());
  assert.equal(failed.last,good.last);
  assert.equal(failed.failed,+clock);
  assert.equal(report.bericht.verworfen.length,1);
  assert.equal(failed.rejected,1);
  const notice=p.locator('[data-sync-error="BQ-3001"]');
  await notice.waitFor();
  await p.evaluate(()=>document.fonts.ready);
  const height=await p.evaluate(()=>Math.ceil(Math.max(document.querySelector('.phdr').getBoundingClientRect().bottom,document.querySelector('[data-sync-error]').getBoundingClientRect().bottom)+8));
  if(output){
    await mkdir(output,{recursive:true});
    await p.screenshot({path:resolve(output,'app-390.png'),clip:{x:0,y:0,width:390,height},animations:'disabled'});
  }
  const picture=await notice.evaluate(el=>{
    const message=el.querySelector('.bq-sync-message')||el,head=document.querySelector('.phdr');
    const props=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {x:r.x,y:r.y,w:r.width,h:r.height,color:s.color,bg:s.backgroundColor,font:s.fontFamily,size:s.fontSize};};
    return {notice:props(message),head:props(head),header:document.querySelector('#kSync [data-sync-line]').textContent,
      inside:head.contains(el),copy:message.innerText,buttons:[...message.querySelectorAll('button')].map(e=>({label:e.getAttribute('aria-label'),...props(e)})),links:message.querySelectorAll('a').length};
  });
  t.diagnostic(JSON.stringify({good,failed,picture}));
  assert.equal(picture.header,'Zuletzt synchronisiert um 19:44:12 Uhr');
  assert.equal(picture.inside,true);
  assert.equal(picture.copy,'Die um 19:44:40 Uhr gestartete Datensynchronisierung konnte nicht abgeschlossen werden. Die angezeigten Daten sind möglicherweise nicht aktuell.\n1 Eintrag wurde zurückgewiesen.');
  assert.equal(picture.links,0);
  assert.deepEqual(picture.buttons.map(({label,w,h})=>[label,w,h]),[['Erneut prüfen',44,44],['Hilfe zur Synchronisierung und zu zurückgewiesenen Einträgen öffnen',44,44]]);
  await p.locator('[data-parent-load-retry]').focus();
  await p.keyboard.press('Enter');
  await notice.waitFor({state:'detached'});
  await p.locator('#kSync:focus').waitFor();
  assert.equal((await p.evaluate(()=>window.__syncProof())).rejected,0);
  assert.deepEqual(f.errors,[]);
});
