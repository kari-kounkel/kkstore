"""Exercise real admin HTML with synthetic auth responses; no real credentials."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import json
root=Path(__file__).resolve().parent.parent
html=(root/'admin.html').read_text();catalog=json.loads((root/'.preview/catalog.json').read_text())
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=browser.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/admin-login-test',lambda r:r.fulfill(status=200,content_type='text/html',body=html))
 page.route('https://chat.karikounkel.com/**',lambda r:r.abort())
 def rest(route):
  table='products' if '/products?' in route.request.url else 'categories'
  route.fulfill(status=200,content_type='application/json',body=json.dumps(catalog[table]))
 page.route('https://lheytkgixafdhluuvrbg.supabase.co/rest/**',rest)
 def auth(status,body):
  page.route('https://lheytkgixafdhluuvrbg.supabase.co/auth/**',lambda r:r.fulfill(status=status,content_type='application/json',body=json.dumps(body)))
 def attempt():
  page.goto('http://localhost:3000/admin-login-test');page.evaluate('sessionStorage.clear()');page.reload()
  page.locator('#admin-email').fill('test@example.invalid');page.locator('#admin-password').fill('SYNTHETIC-TEST-PASSWORD')
  page.locator('.btn-login').first.click()
 auth(400,{'error_code':'invalid_credentials'});attempt();expect(page.locator('#login-error')).to_contain_text('password is incorrect')
 page.unroute('https://lheytkgixafdhluuvrbg.supabase.co/auth/**')
 auth(400,{'error_code':'email_not_confirmed'});attempt();expect(page.locator('#login-error')).to_contain_text('Confirm this account')
 page.unroute('https://lheytkgixafdhluuvrbg.supabase.co/auth/**')
 auth(200,{'access_token':'SYNTHETIC','user':{'app_metadata':{}}});attempt();expect(page.locator('#login-error')).to_contain_text('not enabled as a store administrator')
 page.unroute('https://lheytkgixafdhluuvrbg.supabase.co/auth/**')
 auth(200,{'access_token':'SYNTHETIC','user':{'app_metadata':{'store_admin':True}}});attempt();expect(page.locator('#admin-screen')).to_have_class('admin-screen visible');page.wait_for_selector('#product-tbody .btn-edit')
 expect(page.get_by_role('button',name='Delete',exact=True)).to_have_count(0)
 assert not errors,errors
 browser.close()
print('Admin login: safe invalid-password/unconfirmed/nonadmin errors, designated-admin success, no unsupported Delete buttons; synthetic responses only.')
