"""Exercise public pages and form response handling with synthetic data only."""
from pathlib import Path
import os,json
from playwright.sync_api import sync_playwright
url=os.getenv('SITE','http://127.0.0.1:5178')
out=Path(os.getenv('QA_OUTPUT','qa-output'))
out.mkdir(exist_ok=True)
errors=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-gpu','--no-sandbox','--disable-dev-shm-usage','--no-zygote'])
 for w,h in [(1440,900),(390,844)]:
  q=b.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce',has_touch=w==390)
  q.set_default_timeout(8000)
  q.on('pageerror',lambda m:errors.append(str(m)))
  q.on('console',lambda m:errors.append(m.text[:150]) if m.type=='error' else None)
  for path in ['/','/product','/how-it-works','/docs','/docs/evidence','/docs/api','/pricing','/security','/docs/troubleshooting','/about','/company','/changelog','/early-access','/missing']:
   q.goto(url+path)
   q.locator('h1').first.wait_for()
   assert q.evaluate('document.documentElement.scrollWidth<=innerWidth'),path
   print(w,path,q.title(),flush=True)
   if path=='/':
    assert q.locator('video').count()==0
    assert q.locator('article.sheet').count()==4
    assert q.locator('.mast').is_visible()
    assert q.get_by_role('heading', name='Your agents can execute. Can you prove the outcome?').is_visible()
    q.get_by_role('button',name='Explore how it works').click()
    q.locator('.mast').wait_for()
    q.locator('.filmstrip').scroll_into_view_if_needed()
    q.locator('[aria-label="Next record"]').click()
    assert q.locator('.filmstrip article[aria-hidden=false] h3').inner_text()=='Ledger extract'
    q.locator('.filmstrip').focus()
    q.keyboard.press('ArrowLeft')
    assert q.locator('.filmstrip article[aria-hidden=false] h3').inner_text()=='Request log'
    q.locator('.filmstrip').evaluate("el=>el.scrollIntoView({block:'center'})")
    box=q.locator('.filmstrip').bounding_box()
    q.mouse.move(w*.6,box['y']+box['height']/2);q.mouse.down();q.mouse.move(w*.3,box['y']+box['height']/2,steps=10);q.mouse.up()
    assert q.locator('.filmstrip article[aria-hidden=false] h3').inner_text()=='Ledger extract'
    q.mouse.wheel(0,100);q.mouse.wheel(0,100);q.wait_for_timeout(680)
    assert q.locator(".filmstrip article[aria-hidden=false] h3").inner_text()=="Control & replays"
    q.mouse.wheel(0,100);q.wait_for_timeout(350)
    assert q.locator('.filmstrip article[aria-hidden=false] h3').inner_text()=='Decision receipt'
    prior=q.evaluate('scrollY');q.mouse.wheel(0,300);q.wait_for_timeout(250);assert q.evaluate('scrollY')>prior
    if w==390:
     q.locator('.menu-switch').tap();q.keyboard.press('Escape');assert not q.locator('.menu-rows').count()
   if path=='/pricing':
    assert q.locator('.plans h2').count()==5
    assert '$299' in q.locator('.plans').inner_text()
   if path=='/product':
    for control in q.locator('.catalog-list button').all():
     control.click()
     assert control.get_attribute('aria-pressed')=='true'
    assert q.locator('.example h2').inner_text()=='WF–042  /  Failed'.replace('  ',' ')
    q.locator('.example').scroll_into_view_if_needed()
   if path=='/how-it-works':
    for _ in range(7):q.locator('.example .action').click()
    assert q.locator('.example h2').inner_text()=='Prove'
   if path=='/docs/api':
    box=q.locator('.rule-example')
    assert 'Failed' in box.locator('output').inner_text()
    for idx,val,verdict in [(1,'missing','Inconclusive'),(1,'1','Verified'),(2,'omit','Partially verified'),(0,'deny','Blocked')]:
     box.locator('select').nth(idx).select_option(val)
     assert verdict in box.locator('output').inner_text()
   if path=='/docs/evidence':
    q.locator('select').select_option('2')
    assert 'C-81' in q.locator('.example').inner_text()
    with q.expect_download() as downloaded:q.locator('.sample-download').click()
    assert json.load(open(downloaded.value.path()))['illustrative']
   if path in ['/about','/early-access']:
    q.locator('form').scroll_into_view_if_needed()
    q.screenshot(path=out/f'{w}-{path[1:]}-form.jpg',quality=88,full_page=True)
    requests=[]
    def intercept(route):
     requests.append(route.request.post_data_json)
     route.fulfill(status=200,body='<html>fallback</html>') if len(requests)==1 else route.fulfill(status=202,json={'accepted':True,'reference':'qa-example'})
    q.route('**/api/v1/*',intercept)
    q.locator('form button').click()
    assert not requests
    for name,value in [('name','QA Example'),('email','test@example.com'),('company','Example')]:
     q.locator('[name='+name+']').fill(value)
    if path=='/early-access':q.locator('[name=teamSize]').select_option('6-20')
    q.locator('textarea').fill('Verify payment retries using synthetic orders only.')
    q.locator('form button').click();assert not requests
    q.locator('[type=checkbox]').check();q.locator('form button').click()
    q.locator('[role=alert]').wait_for();assert len(requests)==1
    q.locator('form button').click();q.locator('[role=status]').filter(has_text='qa-example').wait_for()
    assert 'qa-example' in q.locator('[role=status]').inner_text()
    assert requests[-1]['consentToReply'] is True
    q.unroute('**/api/v1/*')
   if path in ['/product','/how-it-works','/docs/evidence','/early-access','/about','/pricing','/security']:
    q.screenshot(path=out/f'{w}-{path[1:].replace("/","-")}.jpg',quality=85,full_page=True)
  q.goto(url+'/docs')
  q.locator('.catalog-list a').nth(3).click();q.wait_for_url('**/docs/agents')
  q.go_back();q.wait_for_url('**/docs');q.go_forward();q.wait_for_url('**/docs/agents')
  q.close()
 print('console errors',errors);assert not errors
