import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {browserStarten} from '../app-hilfen.mjs';
import {invertUI010File,invertUI010Functions} from '../ui-010-inversen.mjs';

const root=new URL('../../',import.meta.url);
const source=readFileSync(new URL('index.html',root),'utf8');

test('#456 · only the seven disclosure selectors and the teacher icon differ from #454 on main',()=>{
  const base=execFileSync('git',['show','7ec01597e6a06b0aa4841ee8b0f19e99d4c1f3ef:index.html'],
    {cwd:root,encoding:'utf8',maxBuffer:12e6});
  const help=s=>s.match(/^function helpViewHTML\(\)\{[\s\S]*?^}/m)[0];
  const undo=helpViewHTML=>invertUI010Functions({helpViewHTML}).helpViewHTML;
  assert.ok(invertUI010File('index.html',source)===base);
  assert.equal(undo(help(source)),help(base));
  for(const part of ['.login-help,.archive','<h2><span aria-hidden="true">❓','function kontoEigenerName(']){
    const changed=source.replace(part,part+'!');
    assert.ok(changed!==source&&invertUI010File('index.html',changed)===changed,part);
  }
  const changed=help(source).replace('support','other');
  assert.equal(undo(changed),changed);
});

test('#456 · fixed disclosure arrows turn with native keyboard state and reserve room for wrapped labels',async t=>{
  const browser=await browserStarten();
  t.after(()=>browser.close());
  const page=await browser.newPage({viewport:{width:390,height:844}});
  // Exercise the real CSS cascade with narrow, deliberately multiline summaries.
  const styles=source.match(/<style>[\s\S]*?<\/style>/g).join('\n');
  const row=attributes=>`<details ${attributes}><summary>Long label for a wrapped disclosure</summary>Text</details>`;
  await page.setContent(`<!doctype html>${styles}<style>html{font-size:24pt}details{width:240px}</style>
    ${row('class="login-help"')}${row('class="archive"')}
    <div id="advent">${row('class="advent-credits"')}</div>
    <div id="sheetDlg">${row('class="bq-inline-disclosure" data-parent-sheet-help')}</div>
    <div id="aboutBody">${row('class="about-sub psrc"')}${row('data-sync-history')}
    <article class="pdiag">${row('')}</article></div>`);
  const items=page.locator('summary');
  assert.equal(await items.count(),7);
  for(const summary of await items.all()){
    await summary.focus();
    for(const key of [null,'Enter','Space']){
      if(key)await page.keyboard.press(key);
      const state=await summary.evaluate(el=>{
        const arrow=getComputedStyle(el,'::after');
        return {focus:document.activeElement===el,open:el.parentNode.open,right:arrow.right,
          position:arrow.position,room:getComputedStyle(el).paddingInlineEnd,
          fits:el.scrollWidth<=el.clientWidth,down:new DOMMatrix(arrow.transform).b>0};
      });
      const open=key==='Enter';
      assert.deepEqual(state,{focus:true,open,right:'10px',position:'absolute',room:'30px',fits:true,down:open});
    }
  }
});
