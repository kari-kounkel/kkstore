"""Synthetic recovery responses only; never sends email or uses real credentials."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import json
root=Path(__file__).resolve().parent.parent;html=(root/'admin.html').read_text()
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=browser.new_page();requests=[];errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.route('**/admin-recovery-test',lambda r:r.fulfill(status=200,content_type='text/html',body=html))
 def auth(route):
  req=route.request;requests.append((req.method,req.url,req.post_data_json if req.post_data else None))
  if '/user' in req.url and req.method=='GET':body={'email':'test@example.invalid','app_metadata':{'store_admin':True}}
  else:body={}
  route.fulfill(status=200,content_type='application/json',body=json.dumps(body))
 page.route('https://lheytkgixafdhluuvrbg.supabase.co/**',auth)
 page.goto('http://localhost:3000/admin-recovery-test#access_token=SYNTHETIC-RESET-TOKEN&type=recovery')
 expect(page.locator('#password-recovery-form')).to_be_visible();assert '#' not in page.url
 assert page.evaluate('sessionStorage.getItem("kkadmin-session")') is None
 expect(page.locator('#admin-email')).to_have_value('test@example.invalid')
 page.locator('#recovery-password').fill('SyntheticPassword-123');page.locator('#recovery-confirm').fill('SyntheticPassword-456');page.locator('#save-recovery-password').click();expect(page.locator('#recovery-status')).to_contain_text('do not match')
 page.locator('#recovery-confirm').fill('SyntheticPassword-123');page.locator('#save-recovery-password').click();expect(page.locator('#reset-request-status')).to_contain_text('Password updated')
 assert any(method=='PUT' and '/user' in url for method,url,body in requests)
 expect(page.locator('#recovery-password')).to_have_value('');expect(page.locator('#recovery-confirm')).to_have_value('')
 expect(page.locator('#admin-password')).to_be_enabled()
 page.locator('#request-password-reset').click();expect(page.locator('#reset-request-status')).to_contain_text('password-reset email')
 assert any('/recover?redirect_to=http%3A%2F%2Flocalhost%3A3000%2Fadmin.html' in url for method,url,body in requests)
 page.goto('http://localhost:3000/admin-recovery-test#error=access_denied&error_description=expired')
 expect(page.locator('#reset-request-status')).to_contain_text('invalid or expired');assert '#' not in page.url
 assert not errors,errors
 browser.close()
print('Recovery verified with synthetic responses: token removed from URL, admin validation, password confirmation/update, reset-token logout, fields cleared, recovery request and expired-link handling.')
