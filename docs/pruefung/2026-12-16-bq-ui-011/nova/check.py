from playwright.sync_api import sync_playwright
from pathlib import Path
import base64,itertools, json, hashlib, subprocess, sys
assert hashlib.sha256(Path('ref.html').read_bytes()).hexdigest()=='58e09056a8eb9b5a1278655ff749cb29dec7abe23e6e6b9217ced823c40bc844'
if '--reuse' not in sys.argv:subprocess.run(['node','nova/build.mjs'],check=True)
out=Path('nova')/sys.argv[1]
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium')
 ref,app=b.new_page(),b.new_page()
 for p,path in [(ref,'ref.html'),(app,'nova/probe.html')]:
  p.on('pageerror',lambda e: print(e))
  p.route('**/*',lambda route:route.fulfill(path=path,content_type='text/html') if route.request.resource_type=='document' else route.abort())
  p.goto('https://local.invalid/#seite-1',timeout=90000)
 sessions={p:p.context.new_cdp_session(p) for p in (ref,app)}
 data={}
 for (w,font,theme),lang,v in itertools.product([(w,16,'light') for w in [320,850,1366]]+list(itertools.product([390,820,1280],[16,24],['light','dark'])),['de','en'],['practice','first','none','closed']):
  if '--shard' in sys.argv and [320,850,1366,390,820,1280].index(w)%3!=int(sys.argv[-1]):continue
  k=f'{w}-{font}-{theme}-{lang}-{v}'
  for p in (ref,app):p.set_viewport_size(dict(width=w,height=2400))
  n=1 if v=='practice' else 20
  ref.evaluate('n=>location.hash="seite-"+n',n)
  sel=ref.locator('[data-gl6]').first
  sel.select_option('de' if lang=='de' else 'us',timeout=15000)
  rr=ref.locator('[data-bq-page="'+str(n)+'"] .gl6date').nth(0 if n==1 else ['first','none','closed'].index(v)).locator('..')
  app.evaluate('([v,l])=>nova457(v,l)',[v,lang])
  aa=app.locator('#pGlance')
  pair=[]
  for label,e in [('Soll',rr),('Ist',aa)]:
   e.evaluate('''async (el,[size,t])=>{document.documentElement.dataset.theme=t;document.documentElement.style.setProperty('--bq-font-size',size+'px','important');await document.fonts.ready}''',[font,theme],timeout=15000)
   stats=e.evaluate('''el=>{const css=e=>getComputedStyle(e),box=e=>e.getBoundingClientRect(),all=s=>[...el.querySelectorAll(s)],x=e=>Math.round(box(e).x-box(el).x);return {divider:all('tr>th:nth-child(3)').map(t=>[css(t).borderLeftWidth,css(t).borderLeftWidth==='0px'?'':css(t).borderLeftColor]),linkStyle:all('a').map(t=>[css(t).display,css(t).padding,css(t).fontWeight]),spacing:all('.gl6row,.bq-icon-line').map(t=>[css(t).marginTop,css(t).columnGap]),text:el.innerText,width:el.offsetWidth,height:el.offsetHeight,font:css(el).fontSize,theme:css(el).backgroundColor,overflow:el.scrollWidth-el.clientWidth,icons:all('[aria-hidden=true]').filter(t=>t.innerText.trim()).map(t=>[t.innerText,x(t),x(t.nextElementSibling||t)]),bar:all('.pgapbar').length,header:all('thead').length,values:all('td').map(t=>[t.innerText,x(t),css(t).textAlign]),title:css(el.querySelector('h2')).fontSize,links:all('a').map(t=>t.innerText)}}''')
   pair.append(stats)
   clip=e.evaluate('el=>{const r=el.getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scale:1}}')
   snap=sessions[e.page].send('Page.captureScreenshot',dict(clip=clip,captureBeyondViewport=True,optimizeForSpeed=True))
   (out/(k+'-'+label+'.png')).write_bytes(base64.b64decode(snap['data']))
  normalized='''(el,w)=>{el.style.setProperty("width",w+"px","important");el.style.setProperty("max-width","none","important");let r=el.getBoundingClientRect();return [el.offsetWidth,el.offsetHeight,...[...el.querySelectorAll('tr>th:nth-child(3)')].map(t=>getComputedStyle(t).borderLeftWidth==='0px'?'':getComputedStyle(t).borderLeftColor),...[...el.querySelectorAll("h2,.gl6date,.gl6row,td,th")].map(x=>{let b=x.getBoundingClientRect();return [Math.round(b.x-r.x),Math.round(b.y-r.y),Math.round(b.width),Math.round(b.height)]})]}'''
  for e,stats in zip((rr,aa),pair):stats['sameWidth']=e.evaluate(normalized,min(row['width'] for row in pair))
  data[k]=pair
  if len(data)%8==0:print(k,flush=True)
  (out/'data.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
  if '--quick' in sys.argv and len(data)==8:break
 (out/'data.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
