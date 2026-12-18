import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const html=readFileSync('dist-test/index.html');
const server=createServer((req,res)=>{
  if(req.url!=='/'){res.writeHead(404);res.end();return}
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.end(html);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({args:['--no-sandbox']});
try {
  const page=await browser.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
  const response=await page.goto(origin+'/');
  assert.ok(response.ok());
  assert.ok((await response.body()).equals(html));
  console.log((await page.title()),html.length,createHash('sha256').update(html).digest('hex'));
  await page.getByText('Connect this device',{exact:false}).first().waitFor({state:'visible',timeout:8000});
  assert.match(await page.locator('body').innerText(),/Welcome to Big Quest/);
  console.log('Welcome to Big Quest / Connect this device · OK');
  assert.deepEqual(errors,[]);
} finally { await browser.close();server.close(); }
