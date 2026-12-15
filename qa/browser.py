"""Run against npm run preview with Python Playwright and Chromium installed."""
import json, os, time
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path(os.getenv('QA_OUTPUT','qa-output'))
out.mkdir(exist_ok=True)
url=os.getenv('SITE','http://127.0.0.1:5178')
issues=[]
results={}
sizes=[(1440,900),(390,844),(375,812),(768,1024),(1920,1080),(2560,1440),(3840,2160)]
def snap(name):
 page.screenshot(path=out/f'{w}-{name}.jpg',quality=87,timeout=30000)
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),name
 print(w,name,page.evaluate("[scrollY,document.querySelector('.cinema')?.dataset.phase,document.querySelector('.stage-rail button')?.ariaLabel]"),flush=True)
def phase(name):
 page.wait_for_function("x=>document.querySelector('.cinema')?.dataset.phase===x",arg=name,timeout=30000)
def create(reduced=False):
 page=b.new_page(viewport={'width':w,'height':h},has_touch=w<991,is_mobile=w<991,reduced_motion='reduce' if reduced else 'no-preference')
 page.on('console',lambda m:issues.append(m.text[:240]) if m.type in ['error','warning'] else None)
 page.on('pageerror',lambda e:issues.append(str(e)))
 page.on('response',lambda r:issues.append([r.status,r.url]) if r.status>=400 else None)
 page.add_init_script("""window.metrics={cls:0,lcp:0,input:[],long:[]};
 new PerformanceObserver(l=>l.getEntries().forEach(e=>metrics.lcp=e.startTime)).observe({type:'largest-contentful-paint',buffered:true});
 new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput)metrics.cls+=e.value})).observe({type:'layout-shift',buffered:true});
 new PerformanceObserver(l=>l.getEntries().forEach(e=>metrics.long.push(e.duration))).observe({type:'longtask',buffered:true});
 new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(e.interactionId)metrics.input.push(e.duration)})).observe({type:'event',durationThreshold:16,buffered:true});""")
 page.goto(url,wait_until='domcontentloaded')
 return page
def record(key):
 results[key]=page.evaluate("""()=>({...metrics,heap:performance.memory?.usedJSHeapSize,video:[...document.querySelectorAll('video')].map(v=>[v.className,v.currentSrc.split('/').pop(),v.videoWidth,v.getVideoPlaybackQuality().droppedVideoFrames,v.getVideoPlaybackQuality().totalVideoFrames]),resources:performance.getEntriesByType('resource').map(r=>[r.name.split('/').pop(),r.transferSize])})""")
 (out/'results.json').write_text(json.dumps(dict(results=results,console=issues),indent=2))
def scroll(y):
 # Exercise real wheel input, including the new travel limit per impulse.
 page.mouse.move(34,120)
 for _ in range(14):
  diff=y-page.evaluate('scrollY')
  if abs(diff)<3:break
  step=max(-h*.73,min(h*.73,diff))
  page.mouse.wheel(0,round(step/.72))
  page.wait_for_timeout(1510)
 page.wait_for_function('y=>Math.abs(y-scrollY)<3',arg=y,timeout=5000)
 page.wait_for_timeout(450)
def swipe(up,step=.041):
 c=page.context.new_cdp_session(page)
 for i in range(13):
  y=h*(.78-step*i if up else .2+step*i)
  c.send('Input.dispatchTouchEvent',{'type':'touchStart' if not i else 'touchMove','touchPoints':[{'x':134,'y':y}]})
  page.wait_for_timeout(85)
 c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 c.detach()
with sync_playwright() as p:
 args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
 b=p.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=args)
 for w,h in sizes:
  if os.getenv('WIDTHS') and str(w) not in os.getenv('WIDTHS').split(','):continue
  page=create()
  wait=page.wait_for_timeout
  phase('idle')
  if w not in (1440,390):
   # Check the atmosphere control independently of film entry.
   page.locator('.motion-control').click()
   assert page.get_by_label("Resume motion").is_visible()
   page.mouse.move(10, 200)
  wait(1200);snap('hero')
  def check_intro():
   assert page.locator('.mast').is_visible()
   assert page.locator('.cinema h1').get_attribute("aria-label")=="Your agents can execute. Can you prove the outcome?"
   assert page.locator('.film-action').is_visible()
   assert page.locator('.hero-links a').get_attribute('href')=='/early-access'
   assert page.locator('.motion-control').is_visible()
   media=page.evaluate("""()=>({still:document.querySelector('.exterior img').currentSrc.split('/').pop(),canvas:[document.querySelector('.optics').width,document.querySelector('.optics').height],video:document.querySelector('.dive').videoWidth})""")
   print(w,media,flush=True)
   if w==3840:assert media['still'].endswith('-3840.webp') and media['canvas']==[3840,2160]
   if w<=990:assert media['still']=='plate-execute.webp'
  check_intro()
  if w==1440:
   wait(7500)
   page.mouse.wheel(0,6);wait(410)
   assert page.locator('.cinema').get_attribute('data-phase')=='idle'
   page.mouse.wheel(0,210)
   phase('dive');wait(700);snap('dive-start');wait(1850);snap('dive-middle')
   page.wait_for_function("document.querySelector('.dive').currentTime>5.65");snap('endpoint')
  elif w==390:
   swipe(True,.003)
   assert page.locator('.cinema').get_attribute('data-phase')=='idle'
   page.get_by_role("button",name="Explore how it works").tap()
   phase("dive")
   page.keyboard.press("Escape")
  else:
   page.keyboard.press('Escape')
  phase('story');wait(800)
  if w in [1440,390]:
   snap('opening')
   assert page.locator('.mast').is_visible()
   if w==390:
    page.locator('.menu-switch').tap();wait(850);snap('menu');page.keyboard.press('Escape')
    swipe(True);wait(500);assert page.evaluate('scrollY>0')
   for n,(t,label) in enumerate([(1,'analyst'),(1.5,'define'),(2,'explorer'),(2.5,'execute'),(3,'judge'),(3.5,'verify'),(4,'reporter')]):
    scroll(round((t-.21 if w==390 and t%1 else t)*h*1.5));snap(label)
    assert page.locator('.slashes .lit').count()==int(t),label
   record(str(w)+'-story')
   scroll(h*3);snap('reverse')
   scroll(0)
   for i in range(12):
    page.mouse.wheel(0,-60);wait(120)
    if page.locator('.cinema').get_attribute('data-phase')=='return':break
   phase('return');wait(1250);snap('return');phase('idle');wait(1050);snap('returned');check_intro()
   page.locator('.intro-core .film-action').focus();page.keyboard.press('Enter');phase('dive')
   page.wait_for_function("document.querySelector('.dive').currentTime>3.25");page.mouse.wheel(0,300);phase('story')
   page.keyboard.press('Home');phase('return');phase('idle');wait(1150)
   if w==390:swipe(True)
   else:page.mouse.click(300,280)
   phase('dive');page.set_viewport_size(dict(width=h,height=w));wait(400)
   page.keyboard.press('Escape');phase('story');page.set_viewport_size(dict(width=w,height=h));wait(750)
   page.locator('.assurance').scroll_into_view_if_needed()
   page.get_by_role('button',name='Inconclusive',exact=True).click()
   assert 'conflicting' in page.locator('.decision-copy').inner_text()
   page.get_by_role('button',name='Production',exact=True).click()
   assert 'approval' in page.locator('.assurance').inner_text()
   snap('outcomes')
   top=page.locator('.evidence').evaluate('e=>e.offsetTop')
   scroll(top+24);snap('carousel')
   # One flick must not queue a second record. A deliberate reversal still works.
   row=page.locator('.filmstrip')
   row.hover()
   for _ in range(4):page.mouse.wheel(0,72);wait(55)
   wait(850)
   assert page.locator('.dots button').nth(2).get_attribute('aria-pressed')=='true'
   page.mouse.wheel(0,-140);wait(650)
   assert page.locator('.dots button').nth(1).get_attribute('aria-pressed')=='true'
   row.focus()
   for i in range(3):page.keyboard.press('ArrowRight')
   wait(1600);snap('receipt')
   page.locator('.finale').scroll_into_view_if_needed();wait(800);snap('cta')
  else:
   page.locator('.stage-rail button').click()
   page.wait_for_function('Math.abs(scrollY-innerHeight*1.5)<3',timeout=10000)
   wait(1000);snap('panel')
  record(str(w));page.close()
 b.close()
print('Browser results',len(results),'Console',issues[:8]);assert not [m for m in issues if 'ReadPixels' not in str(m)]
