// Start from the root of bis-school-app_src. Reads the fixed objects from git, writes only next to this script.
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {chromium} from '/workspace/work/node_modules/playwright/index.mjs';
import {fileURLToPath} from 'node:url';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:10e6});
const before=git('status','--porcelain','-uno'),target='9a6a3e9d89404af56c234875f9d19162784148a9';
const out=(file)=>fileURLToPath(new URL(file,import.meta.url));
const sha=s=>createHash('sha256').update(s).digest('hex');
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const report={role:'Sentinel / native Codex',stage:'Preliminary regression check at first joint rework',startedAt:new Date().toISOString(),command:'node labels.mjs (from repository root, prefix with script path)',environment:{node:process.version,browser:browser.version(),viewport:{width:1280,height:900},hasTouch:false,offline:true},before,cases:[]};
try{
for(const ref of ['39d848313688636eb1fae61090194d2d989d4022',target]){
 const html=git('show',ref+':docs/prototypen/lernlabor2.html');
 const context=await browser.newContext({viewport:report.environment.viewport,hasTouch:false,offline:true}),page=await context.newPage();page.setDefaultTimeout(4500);
 const rec={ref,sha256:sha(html),id:'G3-CODE-CONCURRENT',lang:'en',variant:1,expected:'Eight numbered slots (1 to 4 per strip) with no undefined labels',errors:[],requests:[]};report.cases.push(rec);
 page.on('pageerror',e=>rec.errors.push(e.message));page.on('console',e=>{if(e.type()==='error')rec.errors.push(e.text())});page.on('request',r=>rec.requests.push(r.url().split('?')[0]));
 await page.setContent(html);
 await page.click('[data-language=en]');await page.evaluate(id=>LERNLABOR2.select(id),rec.id);
 await page.selectOption('#example-choice','1');
 rec.labels=await page.locator('[data-way=code-build] [data-code-slot]').allInnerTexts();
 rec.status=rec.labels.length===8&&rec.labels.every((n,i)=>n.startsWith(String(i%4+1)+':'))?'passed':'failed';
 if(rec.status==='failed'){rec.screenshot='first-build-slots.png';await page.locator('.r2b-strips').screenshot({path:out(rec.screenshot)});}
 await context.close();
}
report.verdict=report.cases.some(x=>x.status==='failed')?'FAIL':'PASS';
} catch(e){report.verdict='BLOCKED';report.error=e.message;} finally {
 await browser.close();report.after=git('status','--porcelain','-uno');report.finishedAt=new Date().toISOString();
 report.exitStatus=process.exitCode=report.verdict==='PASS'?0:1;console.log(report);await fs.writeFile(out('labels.json'),JSON.stringify(report,null,2)+'\n');
}
