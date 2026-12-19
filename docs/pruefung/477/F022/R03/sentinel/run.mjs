import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const hash=o=>createHash('sha256').update(JSON.stringify(o)).digest('hex');
const out={sha:git('rev-parse','HEAD'),before:git('status','--porcelain','-uno'),start:new Date(),node:process.version,bauart:process.env.BQ_BAUART||'live',playwright:createRequire(process.cwd()+'/package.json')('playwright/package.json').version,cases:[]};
assert.equal(out.sha,'671165a07a1c39c8d8b4f53a6c4981f429536c68');assert.equal(out.before,'');
const source=fs.readFileSync('tests/module/ueh-browser.test.mjs','utf8').split('for(const width of')[0].replaceAll("from '../","from '"+pathToFileURL(process.cwd()+'/tests/').href);
const {setup,examples,data,a,b,parent,card,elternMenueAktion,elternKindWaehlen}=await import('data:text/javascript;base64,'+Buffer.from(source+'export {setup,examples,data,a,b,parent,card,elternMenueAktion,elternKindWaehlen};').toString('base64'));
const sheet='[data-psheetq=numbers]', home='[data-psubj=maths]';
for(const lang of ['de','en'])for(const mode of ['normal','fast','escape','repeat','early']){
  const cleanup=[],r={lang,mode,start:new Date(),status:'invalid'};out.cases.push(r);
  let page;
  try{
    const {p,id,set,read,login,fehler}=await setup({after:f=>cleanup.unshift(f)},1280);page=p;
    out.browser=p.context().browser().version();
    const x=examples();await set(b,data('Beta',[x[3]]));await login(parent);await elternKindWaehlen(p,a);
    const theme=lang==='de'?'light':'dark';
    await p.emulateMedia({colorScheme:theme});await p.locator('html[data-theme="'+theme+'"]').waitFor();
    await elternMenueAktion(p,'[data-plang="'+lang+'"]');
    await set(a,data('Delta',x.slice(0,3)));
    const initial=await read(a),other=await read(b);
    r.fixture=hash(initial);r.child=id(a);
    await p.evaluate(({prefix,sheet,home,mode})=>{
      const $=s=>document.querySelector(s),nodes=new WeakMap();let i=0;
      const label=e=>e?.id||e?.dataset?.psubj||e?.tagName+'-'+(e?.parentElement?.id||e?.parentElement?.className||'');
      const node=e=>{if(!e)return null;if(!nodes.has(e))nodes.set(e,++i);return nodes.get(e)};
      window.logQA=[];
      window.markQA=(event,e)=>{
        const ids=(JSON.parse(localStorage.getItem(prefix+'sheets'))||[]).map(s=>s.id);
        logQA.push({t:performance.now(),event,key:e?.key,shift:e?.shiftKey,trusted:e?.isTrusted,target:e&&label(e.target),focus:label(document.activeElement),focusNode:node(document.activeElement),route:location.hash,open:$('#sheetDlg').open,back:node($('#pBack')),maths:node($(home)),sheet:node($(sheet)),enabled:!!$(sheet)&&!$(sheet).disabled,selected:$('[data-selected-child]')?.dataset.selectedChild,ids,count:ids.length,no:JSON.parse(localStorage.getItem(prefix+'sheetNo'))});
      };
      for(const ev of ['keydown','keyup','focusin','close','click','hashchange','popstate','cancel'])window.addEventListener(ev,e=>markQA(ev,e),true);
      if(mode==='early')$('#sheetClose').addEventListener('click',()=>{$('#pBack').focus();markQA('forced')},{once:true});
      markQA('start');
    },{prefix:'bq2_'+id(a)+'__',sheet,home,mode});
    const press=k=>p.keyboard.press(k), mark=s=>p.evaluate(s=>markQA(s),s);
    const tabs=async(s,k='Tab')=>{for(let i=0;i<80;i++){if(await p.evaluate(s=>document.activeElement.matches(s),s))return i;await press(k)}throw Error('Tab target '+s)};
    await tabs(home);await press('Enter');await tabs(card+' > summary');await press('Enter');
    await tabs(card+' details.phelpq > summary');await press('Enter');await press('Space');
    await tabs('[data-ppreview=numbers]');await press('Enter');await p.locator('[data-parent-task-preview] #qPrompt').waitFor();
    await tabs('#quitBtn');await press('Enter');await p.locator(card+'[open]').waitFor();
    await tabs(sheet);assert.deepEqual(await read(a),initial);
    await mark('before-create');await press('Enter');await p.locator('#sheetDlg[open][data-parent-sheet]').waitFor();
    const created=await read(a);r.created=hash(created);
    assert.equal(created.sheets.length,1);assert.equal(created.sheetNo,1);assert.equal(created.sheets[0].items.length,6);
    await tabs('#sheetClose');await mark('before-close');
    await press(mode==='escape'?'Escape':'Enter');
    if(mode==='repeat')await press('Enter');
    if(mode==='fast'){
      const n=out.cases.find(c=>c.mode==='normal'&&c.lang===lang).backTabs;
      assert.ok(n>0);for(let i=0;i<n;i++)await press('Shift+Tab');
    }else if(mode!=='repeat'){
      await p.waitForFunction(s=>logQA.some(e=>e.event==='close'&&e.target==='sheetDlg')&&!document.querySelector('#sheetDlg').open&&document.activeElement.matches(s),sheet,{timeout:3000});
      await mark('returned-focus');
      if(mode!=='early')r.backTabs=await tabs('#pBack','Shift+Tab');
    }
    if(mode!=='repeat')await press('Enter');
    await mark('after-enter');
    await p.waitForFunction(h=>document.querySelector(h)?.getClientRects().length||document.querySelector('#sheetDlg').open,home,{timeout:3000}).catch(()=>r.timeout=true);
    await mark('result');const result=await read(a);
    r.result=hash(result);r.otherUnchanged=hash(await read(b))===hash(other);
    r.trace=await p.evaluate(()=>logQA);
    const last=r.trace.at(-1),enter=r.trace.filter(e=>e.event==='keydown'&&e.key==='Enter').at(-1);
    r.lastTarget=enter.target;r.ids=last.ids;r.errors=fehler.length;
    const back=enter.target==='pBack'&&last.maths&&!last.open&&r.created===r.result;
    const twice=enter.focusNode===enter.sheet&&last.open&&new Set(last.ids).size===2&&last.no===2;
    r.status=((['repeat','early'].includes(mode)?twice:back)&&r.otherUnchanged&&!r.errors)?'passed':'failed';
  }catch(e){r.err=String(e).slice(0,350);if(page)r.trace=await page.evaluate(()=>window.logQA).catch(()=>[])}
  finally{for(const f of cleanup)await f();r.end=new Date();console.log(lang,mode,r.status,r.err||r.lastTarget,r.backTabs,r.ids);out.after=git('status','--porcelain','-uno');fs.writeFileSync(process.argv[2],JSON.stringify(out,null,1))}
  if(r.status==='invalid')break;
}
process.exitCode=Number(out.cases.some(c=>c.status!=='passed')||!!out.after);
