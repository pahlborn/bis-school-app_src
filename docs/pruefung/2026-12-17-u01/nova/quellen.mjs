// R07.3 baseline values and direct source comparisons with R07.5 and R07.13.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const [r3,r5,r13,r18]=process.argv.slice(2).map(p=>resolve(p));
const sha=t=>createHash('sha256').update(t).digest('hex');
const ref=[r3,r5,r13,r18].map(f=>readFileSync(f,'utf8'));
const pins=['65f90be3fd5532df8de3e446673ad20d1a4e80fe6de4e9ac55244be79eab084a','165a87b52edecb0f4ff7431236874e68bca50dc8534a1a4dbd6f6c2517332aed','6afb9548cf51d6953dbbb08f7205e20166caf64cf6e74f124b7afb7ca87d7fc1','c083e14e6a6b3f0a89d8349e27d9fae7f2e17c7e3d56cc62405ed4dc23219d23'];
assert.deepEqual(ref.map(sha),pins);
for(const [i,n] of [3,5,13,18].entries())console.log('R07.'+n,pins[i]);
for(const [i,label,pattern] of [
 [1,'R07.5 = R07.18 status014',/function status014.+/],
 [2,'R07.13 = R07.18 ratingsCard',/function ratingsCard[\s\S]+?\n}/],
 [2,'R07.13 = R07.18 cardDocument',/const cardDocument=[\s\S]+?<\/html>";/]
]){
 const a=ref[i].match(pattern)?.[0],b=ref[3].match(pattern)?.[0];
 assert(a&&b);assert.equal(sha(a),sha(b));console.log(label,sha(a));
}
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:820,height:1200}});
 page.setDefaultTimeout(20000);
 await page.route(/^https?:/,r=>r.abort());
 await page.goto(pathToFileURL(r3).href+'#seite-1');
 await page.locator('button.f17tile').press('Enter');
 await page.locator('[data-time17]').press('Enter');
 const f=page.frameLocator('iframe[data-seven]');
 const ids='Z01 Z02 Z03 Z04 Z05 Z07 Z08 Z09 Z10 Z11 Z12'.split(' ');
 const values=['11/1','11/3','12/3','11/1','9/4','','2/1','5/1','4/1','4/2',''];
 for(const [i,id] of ids.entries()){
  await f.locator('#caseGroup').selectOption(i<5?'0':i<8?'1':'2');
  await f.locator('[data-i="'+i+'"]').evaluate(e=>e.click());
  const a=await f.locator('#cards').evaluate(el=>{
   const d=el.querySelector('details[data-part=data]');
   if(!d)return '';
   d.open=true;
   return [...d.querySelectorAll('td')].slice(0,2).map(x=>x.innerText.trim()).join('/');
  });
  console.log('R07.3',id,a||'–');assert.equal(a,values[i]);
 }
}finally{await browser.close()}
