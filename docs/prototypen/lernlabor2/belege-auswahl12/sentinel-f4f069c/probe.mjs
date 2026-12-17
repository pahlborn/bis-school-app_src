import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {chromium} from '/workspace/work/node_modules/playwright/index.mjs';
const root='/workspace/work/bq-ll2-auswahl12-20261217',out='/workspace/scratch/sentinel-ll2-auswahl12';
const expected='fe8a690f5d4b032f488898462485c2764a75b0115a833e1174f1c3c9c48da081',base='be4a9cb7640a7f1e4fab470b281cbdb7ad94c0b3';
const bytes=await fs.readFile(root+'/docs/prototypen/lernlabor2.html'),hash=x=>createHash('sha256').update(x).digest('hex');assert.equal(hash(bytes),expected);
const report={role:'/root/sentinel_ll2_auswahl12_qa',task:'BQ-LL2-NACHARBEIT-AUSWAHL12-20261217 V1',artifact:expected,source:'f4f069c',baseline:base,start:new Date().toISOString(),node:process.version,beforeStatus:execFileSync('git',['status','--porcelain'],{cwd:root,encoding:'utf8'}),tests:[],limits:['Bounded independent C1/C2 plus four regression fixtures, not the full twelve-type image series','No iPad, Safari, child or learning-effect test'],screenshots:[]};
const b=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});report.browser=b.version();
async function page(width,touch=false,html=bytes.toString()){
 const c=await b.newContext({viewport:{width,height:900},hasTouch:touch,isMobile:touch,offline:true});const p=await c.newPage(),errors=[],requests=[];
 await p.route(/^https?:/,r=>r.abort());p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url());});await p.setContent(html);await p.waitForFunction(()=>window.LERNLABOR2);await p.evaluate(()=>document.fonts.ready);return {p,c,errors,requests};
}
const field=(p,r,name)=>p.locator(`[data-way="${r}"] [data-input="${name}"]`);
const check=(p,r)=>p.locator(`[data-way="${r}"] [data-action="check"]`).click();
const cur=p=>p.evaluate(()=>LERNLABOR2.current());
async function shot(p,selector,name){await p.locator(selector).screenshot({path:out+'/'+name});report.screenshots.push(name);}
try{
 const {p,c,errors,requests}=await page(390);
 await p.evaluate(()=>LERNLABOR2.select('G3-OPS-COMPENSATE'));await p.locator('#route-switch-equations').click();
 await field(p,'equations','step-arg').fill('30');await field(p,'equations','step-result').fill('89');await p.getByRole('button',{name:'Rechenschritt anfügen',exact:true}).click();await field(p,'equations','answer').fill('88');await check(p,'equations');
 const bad=await p.locator('#feedback-equations').innerText();assert(/58\s*\+\s*30/.test(bad));assert(!/\b87\b/.test(bad));
 await p.locator('#route-switch-jumps').click();await field(p,'jumps','jump-draft').fill('30');assert.equal(await field(p,'jumps','jump-landing').inputValue(),'');
 await p.getByRole('button',{name:'Schritt ergänzen',exact:true}).click();assert.equal((await cur(p)).ways.jumps.paths[0].length,0);assert((await p.locator('.nmg-error').innerText()).trim());
 await field(p,'jumps','jump-draft').fill('abc');await p.getByRole('button',{name:'Schritt ergänzen',exact:true}).click();const invalid=await p.locator('.nmg-error').innerText();assert(invalid.trim());
 await field(p,'jumps','jump-draft').fill('30');await field(p,'jumps','jump-landing').fill('88');await p.getByRole('button',{name:'Schritt ergänzen',exact:true}).click();
 await field(p,'jumps','jump-draft').fill('-1');await field(p,'jumps','jump-landing').fill('87');await p.getByRole('button',{name:'Schritt ergänzen',exact:true}).click();await field(p,'jumps','answer').fill('87');await check(p,'jumps');assert.equal((await cur(p)).checks.jumps.status,'match');
 const svg=await p.locator('.auswahl12-jumps').evaluate(el=>({min:el.dataset.axisMin,max:el.dataset.axisMax,texts:[...el.querySelectorAll('text')].map(e=>({text:e.textContent,x:e.getBBox().x,y:e.getBBox().y,w:e.getBBox().width,h:e.getBBox().height}))}));assert.equal(svg.min,'50');assert.equal(svg.max,'100');assert(svg.texts.some(x=>x.text==='−1'));
 for(let i=0;i<svg.texts.length;i++)for(let j=i+1;j<svg.texts.length;j++){let a=svg.texts[i],z=svg.texts[j];assert(!(a.x<z.x+z.w&&z.x<a.x+a.w&&a.y<z.y+z.h&&z.y<a.y+a.h));}
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);await shot(p,'[data-way=jumps]','c1-own-landings-390.png');report.tests.push({id:'C1',status:'passed',wrongStepMessage:bad,invalidMessage:invalid,enteredLandings:[88,87],axis:svg,consoleErrors:errors,externalRequests:requests});await c.close();
 for(const [width,touch]of [[390,true],[1280,false]]){
  const {p,c,errors,requests}=await page(width,touch);await p.evaluate(()=>LERNLABOR2.select('G3-TIME-SET'));const svg=p.locator('svg[data-clock-drag]');await svg.scrollIntoViewIfNeeded();
  const geo=await svg.evaluate(el=>{const h=el.querySelector('circle[data-clock-handle]'),m=el.getScreenCTM();return {x:Number(h.getAttribute('cx')),y:Number(h.getAttribute('cy')),m:{a:m.a,b:m.b,c:m.c,d:m.d,e:m.e,f:m.f}};});
  const r=Math.hypot(geo.x-180,geo.y-180),point=min=>{const a=min*Math.PI/30,x=180+r*Math.sin(a),y=180-r*Math.cos(a),m=geo.m;return {x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f};};
  const session=touch?await c.newCDPSession(p):null;
  const touchAt=(type,min)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{...point(min),id:17,radiusX:6,radiusY:6,force:1}]});
  if(touch)await touchAt('touchStart',0);else{const a=point(0);await p.mouse.move(a.x,a.y);await p.mouse.down();}
  // Continuous clockwise motion from 12:00 through five full revolutions to 5:47.
  for(let n=5;n<347;n+=5){const a=point(n);if(touch)await touchAt('touchMove',n);else await p.mouse.move(a.x,a.y);}
  if(touch){await touchAt('touchMove',347);await touchAt('touchEnd',347);await session.detach();}else{const a=point(347);await p.mouse.move(a.x,a.y);await p.mouse.up();}
  assert.equal((await cur(p)).ways['clock-drag'].model.minutes,347);
  const h=await p.locator('svg[data-clock-drag] line[stroke-width="9"]').evaluate(el=>({x:Number(el.getAttribute('x2')),y:Number(el.getAttribute('y2'))})),a=(5+47/60)*Math.PI/6;assert(Math.abs(h.x-(180+65*Math.sin(a)))<.02);assert(Math.abs(h.y-(180-65*Math.cos(a)))<.02);
  const act=async n=>p.locator('[data-way=clock-drag] [data-model]').evaluateAll((nodes,n)=>{const b=nodes.find(x=>{const a=JSON.parse(x.dataset.model);return a.type==='clock-step'&&a.minutes===n;});if(!b)throw Error('Missing button');b.click();},n);
  for(const n of [5,-1,-5,1])await act(n);assert.equal((await cur(p)).ways['clock-drag'].model.minutes,347);await check(p,'clock-drag');assert.equal((await cur(p)).checks['clock-drag'].status,'match');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const image=`c2-${touch?'touch':'mouse'}-five-revolutions-${width}.png`;await shot(p,'[data-way=clock-drag]',image);assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);report.tests.push({id:'C2-'+(touch?'touch':'mouse'),status:'passed',width,from:0,to:347,gesture:'Continuous five full revolutions +47 minutes; physical browser input',coupledHourHand:h,fineAdjustments:[5,-1,-5,1],consoleErrors:errors,externalRequests:requests});await c.close();
 }
 const before=await page(1280,false,execFileSync('git',['show',base+':docs/prototypen/lernlabor2.html'],{cwd:root,encoding:'utf8',maxBuffer:6e6})),after=await page(1280);
 const reg=p=>p.evaluate(()=>{const ids=['G3-OPS-REORDER','G3-MEASURE-UNIT-INVARIANCE','G3-CODE-CONCURRENT',LERNLABOR2.catalog.find(x=>x.id.includes('numbers')&&x.id.includes('mental')).id],M=LERNLABOR2.model;return ids.map(id=>[id,[0,1].map(v=>{const t=M.generate(id,v);return {task:t,solution:M.solution(t),parallel:M.parallel(t),states:t.routes.map(r=>({route:r,state:M.initial(t,r),initialEvaluation:M.evaluate(t,r,M.initial(t,r))}))};})]);});
 const x=await reg(before.p),y=await reg(after.p);assert.deepEqual(y,x);report.tests.push({id:'Regression',status:'passed',ids:x.map(x=>x[0]),modelAndSolutionDigest:hash(JSON.stringify(x)),variants:[0,1]});await before.c.close();await after.c.close();
 assert.equal(hash(await fs.readFile(root+'/docs/prototypen/lernlabor2.html')),expected);report.status='PASS for assigned bounded C1/C2/regression focus; full twelve-type acceptance belongs to Atlas';
}catch(e){report.status='FAIL';report.error=e.stack;process.exitCode=1;}
finally{report.end=new Date().toISOString();report.afterStatus=execFileSync('git',['status','--porcelain'],{cwd:root,encoding:'utf8'});await fs.writeFile(out+'/result.json',JSON.stringify(report,null,2)+'\n');await b.close();console.log(JSON.stringify({status:report.status,tests:report.tests.map(t=>({id:t.id,status:t.status})),error:report.error,evidence:out+'/result.json'},null,2));}
