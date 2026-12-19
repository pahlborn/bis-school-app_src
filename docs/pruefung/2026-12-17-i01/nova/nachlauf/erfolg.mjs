// I01 V2. Synthetic retained milestone, same dates and storage key as paket3-schritt1.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
const [base,output,previous]=process.argv.slice(2);
const out=resolve(output),repo=resolve(base),old=resolve(previous);
const rev='9f56311de0e483deb58e1a099d4ea473fff83745';
const head=()=>execFileSync('git',['-C',repo,'rev-parse','HEAD'],{encoding:'utf8'}).trim();
assert.equal(head(),rev);
mkdirSync(out,{recursive:true});
const table=[['Stand','Erfolg','px','Sprache','Modus','Schrift %','Text','Sichtbar','Zeilen','Abstand Verlauf px','Überstand px','Zugeklappt verborgen']];
async function check(root,prior,secure){
  const sha=createHash('sha256').update(readFileSync(join(root,'index.html'))).digest('hex');
  assert.equal(sha,prior?'4437790392119dd351434a66d1f3f7288bbbaa0f31e0e1bb2f5461e56a8feb3d':
    '8f7c77199b5854edc6b1a0afd192ca54918c87af6a469263528506ed81b9253d');
  const {appServer,browserStarten,appOeffnen,elternOeffnen,elternMenueAktion}=await import(resolve(root,'tests/app-hilfen.mjs'));
  const server=await appServer(),browser=await browserStarten();
  const ledger={version:1,secure:['round'],secureSince:{round:'2026-11-29'},extending:secure?[]:['round']};
  if(!secure)ledger.extendingSince={round:'2026-11-30'};
  try{
    for(const width of prior?[320]:[320,768]){
      const {ctx,page,fehler}=await appOeffnen(browser,server.url,{viewport:{width,height:1300}});
      try{
        await page.evaluate(v=>localStorage.setItem('bq2_treeLedger',JSON.stringify(v)),ledger);
        await elternOeffnen(page);
        for(const lang of prior?['de']:['de','en']){
          await elternMenueAktion(page,'.phdr [data-plang="'+lang+'"]');
          await page.locator('[data-psubj=maths]').click();
          const topic=page.locator('#parent-quest-round'),toggle=topic.locator(':scope > summary');
          const badge=topic.locator('.phead .pqmilestone.'+(secure?'secure':'extending'));
          assert.equal(await badge.count(),1);
          assert.equal(await badge.isVisible(),false);
          await toggle.press('Enter');
          await topic.locator('.qh-history').waitFor();
          const expected=secure?(lang==='de'?'sicher seit 29.11.2026':'secure since Nov 29, 2026')
            :(lang==='de'?'Extending seit 30.11.2026':'Extending since Nov 30, 2026');
          assert((await badge.textContent()).includes(expected));
          for(const theme of prior?['light']:['light','dark']){
            await page.emulateMedia({colorScheme:theme});
            await page.waitForFunction(mode=>document.documentElement.dataset.theme===mode,theme);
            for(const font of prior?[100]:[100,150]){
              const state=await topic.evaluate(async(el,font)=>{
                const all=[el,...el.querySelectorAll('*')];
                if(font===150){
                  const sizes=all.map(e=>parseFloat(getComputedStyle(e).fontSize));
                  all.forEach((e,i)=>{e.__prior=e.getAttribute('style');e.style.setProperty('font-size',sizes[i]*1.5+'px','important')});
                }
                await document.fonts.ready;
                const badge=el.querySelector('.pqmilestone'),b=badge.getBoundingClientRect();
                const history=el.querySelector('.qh-history').getBoundingClientRect(),body=el.querySelector('.pquest-body').getBoundingClientRect();
                const range=document.createRange();range.selectNodeContents(badge);
                const lines=[...range.getClientRects()].filter(r=>r.width>0);
                return {lines:new Set(lines.map(l=>Math.round(l.y))).size,visible:b.width>0&&b.height>0,
                  text:badge.innerText,space:+(history.top-b.bottom).toFixed(2),
                  overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth,el.scrollWidth-el.clientWidth,
                    badge.scrollWidth-badge.clientWidth,Math.ceil(b.right-body.right),Math.ceil(body.left-b.x),
                    ...lines.map(l=>Math.ceil(Math.max(b.left-l.left,l.right-b.right)-1)))};
              },font);
              const id=[prior?'J':'V2',secure?'secure':'extending',width,lang,theme,font].join('-');
              const picture=prior||theme==='light'&&width===320&&lang==='de'&&(font===150||!secure)
                ||!secure&&theme==='dark'&&lang==='en'&&font===150;
              if(picture)await topic.screenshot({path:join(out,id+'.png'),animations:'disabled'});
              if(font===150)await topic.evaluate(el=>{
                for(const e of [el,...el.querySelectorAll('*')]){
                  if(e.__prior===null)e.removeAttribute('style');
                  else if(e.__prior!==undefined)e.setAttribute('style',e.__prior);
                  delete e.__prior;
                }
              });
              console.log(id,JSON.stringify(state));
              assert.equal(state.visible,!prior,id);
              if(!prior){
                assert(state.text.includes(expected),id);
                assert(state.space>=0&&state.lines>0,id);
                assert.equal(state.overflow,0,id);
              }
              table.push([prior?'6866027':'9f56311',secure?'secure':'Extending',width,lang,theme,font,
                state.text.replace(/\s+/g,' '),Number(state.visible),state.lines,prior?'–':state.space,prior?'–':state.overflow,1]);
            }
          }
          await toggle.press('Enter');
          assert.equal(await badge.isVisible(),false);
          await page.locator('#pBack').click();
        }
        assert.deepEqual(fehler,[]);
      }finally{await ctx.close()}
    }
  }finally{await browser.close();await server.close()}
}
await check(old,true,false);
await check(repo,false,false);
await check(repo,false,true);
assert.equal(head(),rev);
assert.equal(table.length,34);
writeFileSync(join(out,'Erfolge.tsv'),table.map(row=>row.join('\t')).join('\n')+'\n');
