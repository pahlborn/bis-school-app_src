import {compactHelp,openHelpSection} from './bq-417-hilfe.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {styledFixture,expand} from './paket-s-teil3-schritt1-hilfen.mjs';
import {elternMenueAktion} from './app-hilfen.mjs';

const chapters=['practice-focus','rewards','evaluations','data'];
const ids=['pFirstSteps','pExplainHelp','pQuickAnswers','pMessages','pLearnMore','pHelpConcept'];
for(const lang of ['de','en'])test('SG-CR-003–006 · '+lang+' · help, chapter links, role context, reading position and keyboard focus',async t=>{
  const {page:p,errors}=await styledFixture(t);
  await elternMenueAktion(p,'[data-plang="'+lang+'"]');
  await p.locator('#pHelp').click();
  assert.deepEqual(await p.locator('.phelp-view > [id]').evaluateAll(xs=>xs.map(e=>e.id)),ids);
  assert.deepEqual(await p.locator('.phelp-heading h2 > span').allTextContents(),['👋','🧭','❓','🛠️','📖','💡']);
  assert.deepEqual(await p.locator('.phelp-heading > .bq-muted').allTextContents(),lang==='de'
    ?['Kompakter Einstieg','Gemeinsam entdecken','Häufig gestellte Fragen','Fehler und konkrete Hilfestellungen','Bedienung, Funktionen und Interpretation der Ergebnisse','Grundlagen, Philosophie und Methodik']
    :['A quick start','Explore together','Frequently asked questions','What went wrong and what to do','How to use Big Quest and understand the results','Foundations, philosophy, and methods']);
  await compactHelp(p);
  await openHelpSection(p,'pFirstSteps');
  assert.ok((await p.locator('#pFirstSteps li p').first().innerText()).startsWith(lang==='de'?'Erstellen Sie ein Profil für Ihr Kind.':'Create a profile for your child.'));
  const helpHash=new URL(p.url()).hash,query=helpHash.split('?')[1];
  assert.ok(new URLSearchParams(query).get('kind'));
  await expand(p,'#pQuickAnswers');await expand(p,'[data-faq="support"]');
  assert.match(await p.locator('[data-faq="colors"]').textContent(),lang==='de'?/sechs gewertete Einträge/:/six scored entries/);
  await openHelpSection(p,'pLearnMore');
  for(const key of chapters){
    const link=p.locator('#pLearnMore [data-parent-manual="'+key+'"]');
    assert.equal(await link.getAttribute('href'),'#eltern/handbuch/'+key+'?'+query);
    await link.scrollIntoViewIfNeeded();await link.focus();await p.keyboard.press('Enter');
    const chapter=p.locator('[data-manual-chapter="'+key+'"]');
    await chapter.waitFor();assert.ok(await chapter.locator('p').count()>=3);
    if(key==='practice-focus')assert.match(await chapter.innerText(),lang==='de'?/sechs gewerteten Einträgen.*ohne eigene Antwort/:/six scored entries.*didn’t answer/);
    assert.ok(await p.locator('#pManualTitle').evaluate(e=>e===document.activeElement));
    await p.goBack();await link.waitFor();
    assert.equal(new URL(p.url()).hash,helpHash);
    assert.ok(await link.evaluate(e=>document.activeElement===e&&document.querySelector('[data-faq=support]').open&&document.querySelector('#pQuickAnswers').open));
    await p.goForward();await chapter.waitFor();await p.locator('#pManualBack').click();await link.waitFor();
    assert.ok(await link.evaluate(e=>e===document.activeElement));
  }
  await p.locator('#pReadConcept').click();await p.locator('[data-parent-concept]').waitFor();
  await p.locator('#pConceptBack').click();await p.locator('#pReadConcept:focus').waitFor();
  for(const key of chapters){
    const hash='#eltern/handbuch/'+key+'?'+query;
    await p.evaluate(h=>location.hash=h,hash);
    const chapter=p.locator('[data-manual-chapter="'+key+'"]');
    await chapter.waitFor();await p.reload();await chapter.waitFor();assert.equal(new URL(p.url()).hash,hash);
    await p.locator('#pManualBack').click();await p.locator('[data-parent-manual-contents]').waitFor();
    await p.evaluate(h=>location.hash=h,'#eltern/konzept/'+key+'?'+query);
    await p.locator('details[open] [data-concept-anchor="'+key+'"]').first().waitFor({state:'attached',timeout:4500});
  }
  await elternMenueAktion(p,'#pPractice');await p.locator('#pPracticeManual').click();
  await p.locator('[data-manual-chapter="practice-focus"]').waitFor();await p.goBack();
  await p.locator('#pPracticeManual:focus').waitFor();
  for(const unknown of ['unknown','constructor','data/invalid']){
    await p.evaluate(h=>location.hash=h,'#eltern/handbuch/'+unknown+'?'+query);
    await p.waitForFunction(()=>document.querySelectorAll('[data-parent-manual-contents] a').length===5);
  }
  await p.evaluate(()=>location.hash='#eltern/handbuch/data?kind=synthetic-foreign');
  await p.locator('#pRouteUnavailable').waitFor();
  assert.equal(await p.locator('[data-manual-chapter],#pLearnMore,[data-parent-concept]').count(),0);
  assert.deepEqual(errors,[]);
});
