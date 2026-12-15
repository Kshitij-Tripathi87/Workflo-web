"""Comparative lab sample. Does not estimate field INP or GPU hardware time."""
import os,json
from pathlib import Path
from playwright.sync_api import sync_playwright
results={}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--no-sandbox','--disable-gpu','--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-zygote'])
 for width,height in [(1440,900),(390,844)]:
  q=b.new_page(viewport={'width':width,'height':height},is_mobile=width==390,has_touch=width==390)
  q.add_init_script("""window.stats={long:[],events:[],shifts:[],lcp:0,draws:0};
  const track=(type,cb)=>new PerformanceObserver(l=>l.getEntries().forEach(cb)).observe({type,buffered:true,durationThreshold:16});
  track('layout-shift',e=>{if(!e.hadRecentInput)stats.shifts.push([e.value,e.startTime,e.sources.map(s=>s.node?.nodeName)])});
  track('event',e=>{if(e.interactionId)stats.events.push([e.interactionId,e.duration])});
  track('largest-contentful-paint',e=>stats.lcp=e.startTime);
  track('longtask',e=>stats.long.push(e.duration));
  for (let name of ['drawArrays','drawElements']){
   let proto=WebGL2RenderingContext.prototype,draw=proto[name]
   proto[name]=function(...args){stats.draws++;return draw.apply(this,args)}
  }
  window.sample=()=>new Promise(resolve=>{const start=performance.now(),d=stats.draws;let frames=0;
   function frame(t){frames++;if(t-start>2300)resolve({frames,ms:t-start,draws:stats.draws-d});else requestAnimationFrame(frame)}
   requestAnimationFrame(frame)
  })""")
  q.goto(os.getenv('SITE','http://127.0.0.1:5178'),wait_until='domcontentloaded')
  q.wait_for_function("document.querySelector('.cinema').dataset.phase==='idle'")
  q.keyboard.press('Escape')
  q.wait_for_function("document.querySelector('.cinema').dataset.phase==='story'")
  q.wait_for_timeout(1300)
  idle=q.evaluate('sample()')
  q.locator('.stage-rail button').click()
  q.wait_for_function('Math.abs(scrollY-innerHeight*1.5)<3')
  q.wait_for_timeout(1400)
  active=q.evaluate('sample()')
  q.mouse.move(15,120)
  for _ in range(8):q.mouse.wheel(0,round(height/20));q.wait_for_timeout(140)
  q.wait_for_timeout(1550)
  before=q.evaluate('scrollY');q.wait_for_timeout(400)
  assert abs(before-q.evaluate('scrollY'))<2
  q.mouse.wheel(0,-round(height*.4));q.wait_for_timeout(1500)
  assert q.evaluate('scrollY')<before
  q.get_by_label('Workflo home').click()
  q.wait_for_function("document.querySelector('.cinema').dataset.phase==='return'")
  q.wait_for_function("document.querySelector('.cinema').dataset.phase==='idle'")
  q.keyboard.press('Tab')
  q.locator('.intro-core .film-action').focus()
  q.keyboard.press('Space')
  q.wait_for_function("document.querySelector('.cinema').dataset.phase==='dive'")
  results[width]=dict(idle=idle,active=active,stats=q.evaluate('stats'),heap=q.context.new_cdp_session(q).send('Runtime.getHeapUsage'))
  print(width, idle, active, flush=True)
  q.close()
 b.close()
Path('qa-output/performance.json').write_text(json.dumps(results,indent=2))
