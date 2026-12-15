"""Run with qa/intake-server.mjs. Never addresses a deployed site."""
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-gpu','--no-sandbox','--no-zygote'])
 q=b.new_page(reduced_motion='reduce')
 q.set_default_timeout(9000)
 for path in ['/early-access','/about']:
  q.goto('http://127.0.0.1:5189'+path)
  q.locator('[name=name]').fill('QA Example')
  q.locator('[name=email]').fill('qa@example.com')
  q.locator('[name=company]').fill('Rejected')
  if path=='/early-access':q.locator('select').select_option('6-20')
  q.locator('textarea').fill('Check a repeated payment with synthetic data only.')
  q.locator('input[type=checkbox]').check()
  for expect in [503,202]:
   with q.expect_response('**/api/v1/*') as r:q.locator('form button').click()
   response=r.value
   print(path,response.status)
   assert response.status==expect
   if expect==503:
    q.locator('[role=alert]').wait_for()
    assert q.locator('[role=alert]').evaluate('el=>el===document.activeElement')
    q.locator('[name=company]').fill('Example')
   else:
    q.get_by_text(response.json()['reference'],exact=False).wait_for()
 b.close()
