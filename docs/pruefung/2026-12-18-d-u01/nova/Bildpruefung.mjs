import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const browser=await chromium.launch()
try{
 const page=await browser.newPage()
 const err=[]
 page.on('pageerror',e=>err.push(e.message))
 await page.goto(pathToFileURL(resolve('Gegenueberstellung.html')).toString())
 for(const width of [390,820,1280]){
  await page.setViewportSize({width,height:900})
  const result=await page.evaluate(async()=>{
    const imgs=[...document.images]
    await Promise.all(imgs.map(async img=>{img.loading='eager';await img.decode()}))
    return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,images:imgs.length,links:[...document.querySelectorAll('a[href^="#"]')].filter(a=>a.hash&&!document.getElementById(a.hash.slice(1))).length}
  })
  console.log(result)
  assert.ok(!result.overflow&&result.images>60&&!result.links)
 }
 assert.deepEqual(err,[])
}finally{await browser.close()}
