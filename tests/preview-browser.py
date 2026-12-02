"""End-to-end checks against the isolated copy. Restores catalog after test writes."""
from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import json,urllib.request
root=Path(__file__).resolve().parent.parent
catalog=root/'.preview/catalog.json';backup=catalog.read_text();results=[]
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
  context=browser.new_context(viewport={'width':1440,'height':1000},permissions=['clipboard-read','clipboard-write'])
  page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto('http://localhost:3000/things-worth-keeping');page.wait_for_selector('.product')
  expect(page.locator('.product')).to_have_count(sum(p['status']=='live' and p.get('product_source')!='amazon' for p in json.loads(backup)['products']))
  page.locator('.featured img').wait_for()
  page.evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')")
  page.wait_for_function("Array.from(document.images).every(i=>i.complete && i.naturalWidth>0)")
  page.screenshot(path=str(root/'.preview/desktop.png'),full_page=True)
  assert page.locator('.disclosure').inner_text().count('As an Amazon Associate I earn from qualifying purchases.')==1
  page.get_by_role('button',name='Sacred Spaces',exact=True).click();expect(page.locator('.product')).to_have_count(2)
  page.reload();page.wait_for_selector('.product');expect(page.get_by_role('button',name='Sacred Spaces',exact=True)).to_have_attribute('aria-pressed','true')
  page.get_by_role('button',name='All the good things').click();page.locator('#keeping-search').fill('gentle slap');expect(page.locator('.product')).to_have_count(1)
  page.locator('#keeping-search').fill('');page.locator('#keeping-source').select_option('amazon');expect(page.locator('.empty')).to_be_visible()
  page.locator('#keeping-source').select_option('all');page.locator('.product h3 a').first.click()
  expect(page.locator('.detail')).to_be_visible();expect(page.locator('meta[property="og:title"]')).to_have_attribute('content',page.locator('.detail h1').inner_text()+' | Things Worth Keeping')
  page.get_by_role('button',name='Copy link').click();expect(page.locator('.share-status')).to_contain_text('Link copied')
  assert 'pinterest.com/pin/create/button/' in page.locator('[data-pinterest]').get_attribute('href')
  assert 'facebook.com/sharer' in page.locator('[data-facebook]').get_attribute('href')
  results.append('Collections, remembered filter, search, source filter, disclosure, original product destination, social metadata and sharing passed')
  for width,height in [(320,800),(390,844),(768,1024),(1440,1000)]:
   page.set_viewport_size({'width':width,'height':height});page.goto('http://localhost:3000/things-worth-keeping');page.wait_for_selector('.product')
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),f'Overflow at {width}'
   if width==390:
    page.evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')")
    page.wait_for_function("Array.from(document.images).every(i=>i.complete && i.naturalWidth>0)")
    page.screenshot(path=str(root/'.preview/mobile.png'),full_page=True)
   page.goto('http://localhost:3000/');expect(page.locator('.store-toggle')).to_be_visible()
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),f'Store overflow at {width}'
  results.append('No horizontal overflow at 320, 390, 768, 1440px; existing store navigation visible at all sizes')
  page.goto('http://localhost:3000/admin.html');page.wait_for_selector('#admin-screen.visible');page.wait_for_selector('.keeping-collection-row')
  page.get_by_role('button',name='+ Recommendation',exact=True).first.click()
  expect(page.locator('#f-keeping')).to_be_checked();expect(page.locator('#f-source')).to_have_value('amazon')
  page.locator('#f-title').fill('TEST Amazon recommendation');page.locator('#f-recommendation').fill('Test fixture only; never endorsed or published to production.')
  page.locator('#f-destination').fill('https://www.amazon.com/dp/B000123456?tag=wrong-20')
  page.locator('#f-imgfile').set_input_files(str(root/'assets/keeping-social.png'))
  page.wait_for_selector('#img-thumbs img');page.locator('#f-image-authorized').check()
  page.locator('.cat-checkbox[data-slug="sacred-spaces"]').click();page.locator('#f-published').check();page.locator('#f-affiliate-verified').check()
  page.get_by_role('button',name='Save Product',exact=True).click();expect(page.locator('#toast')).to_contain_text('full Amazon product link')
  expect(page.locator('#form-overlay')).to_have_class('form-overlay open')
  page.locator('#f-destination').fill('https://www.amazon.com/dp/B000123456?tag=karikounkel06-20')
  expect(page.locator('#f-affiliate-verified')).not_to_be_checked();page.locator('#f-affiliate-verified').check()
  page.get_by_role('button',name='Save Product',exact=True).click();expect(page.locator('#form-overlay')).not_to_have_class('form-overlay open')
  page.get_by_role('row').filter(has_text='TEST Amazon recommendation').get_by_role('button',name='Edit',exact=True).wait_for()
  page.goto('http://localhost:3000/things-worth-keeping/test-amazon-recommendation');expect(page.locator('.detail')).to_be_visible()
  shop=page.get_by_role('link',name='Shop on Amazon');expect(shop).to_have_attribute('href','https://www.amazon.com/dp/B000123456?tag=karikounkel06-20');expect(shop).to_have_attribute('rel','sponsored noopener noreferrer')
  assert '$' not in page.locator('.detail').inner_text();page.wait_for_function('document.querySelector(".detail img").naturalWidth>0')
  page.goto('http://localhost:3000/admin.html');page.wait_for_selector('.keeping-collection-row');row=page.get_by_role('row').filter(has_text='TEST Amazon recommendation');row.get_by_role('button',name='Edit',exact=True).click()
  page.locator('#f-title').fill('TEST Renamed recommendation');page.locator('#f-published').uncheck();page.get_by_role('button',name='Save Product',exact=True).click();expect(page.locator('#form-overlay')).not_to_have_class('form-overlay open')
  page.wait_for_function("document.querySelector('#product-tbody').textContent.includes('TEST Renamed')")
  response=page.request.get('http://localhost:3000/things-worth-keeping/test-amazon-recommendation');assert response.status==404
  assert not any(p['title'].startswith('TEST') for p in page.request.get('http://localhost:3000/api/keeping').json()['products'])
  products=json.loads(catalog.read_text())['products'];p=next(p for p in products if p['title']=='TEST Renamed recommendation');assert p['slug']=='test-amazon-recommendation'
  results.append('Image upload, Amazon link validation, verification reset, publish, edit, preserved permalink, unpublish, anonymous API exclusion and 404 passed')
  page.goto('http://localhost:3000/admin.html');page.wait_for_selector('.keeping-collection-row')
  page.get_by_role('row').filter(has_text='The Daily Marble').get_by_role('button',name='Edit',exact=True).click()
  page.locator('#f-sort').fill('-100');page.locator('#f-featured').select_option('false');page.get_by_role('button',name='Save Product',exact=True).click();expect(page.locator('#form-overlay')).not_to_have_class('form-overlay open')
  page.goto('http://localhost:3000/things-worth-keeping');expect(page.locator('.collection-feature')).to_be_visible();expect(page.locator('.product h3').first).to_have_text('The Daily Marble')
  page.goto('http://localhost:3000/admin.html');page.wait_for_selector('.keeping-collection-row')
  page.get_by_role('row').filter(has_text='The Daily Marble').get_by_role('button',name='Edit',exact=True).click();page.keyboard.press('Escape');expect(page.locator('#form-overlay')).not_to_have_class('form-overlay open')
  results.append('Display order, collection-of-week fallback, and keyboard editor dismissal passed')
  page.get_by_role('button',name='+ Add Collection',exact=True).click();page.locator('#c-name').fill('TEST Collection');page.locator('#c-description').fill('Created without changing code');page.locator('#c-order').fill('1');page.locator('#c-featured').check();page.get_by_role('button',name='Save collection',exact=True).click();expect(page.locator('#collection-dialog')).not_to_be_visible()
  page.wait_for_function("document.querySelector('#keeping-collections').textContent.includes('TEST Collection')")
  page.locator('.keeping-collection-row').filter(has_text='TEST Collection').get_by_role('button',name='Edit collection').click();page.locator('#c-name').fill('TEST Renamed Collection');page.get_by_role('button',name='Save collection',exact=True).click();expect(page.locator('#collection-dialog')).not_to_be_visible()
  page.goto('http://localhost:3000/things-worth-keeping');expect(page.get_by_role('button',name='TEST Renamed Collection')).to_be_visible()
  results.append('Create and rename collections without code changes passed')
  page.goto('http://localhost:3000/admin.html');page.wait_for_selector('.keeping-collection-row');page.set_viewport_size({'width':390,'height':844});page.get_by_role('button',name='+ Recommendation',exact=True).first.click();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');page.screenshot(path=str(root/'.preview/admin-mobile.png'),full_page=True)
  page.get_by_role('button',name='Cancel',exact=True).first.click()
  # Simulated failed save must keep the editor open and report failure.
  page.get_by_role('button',name='+ Recommendation',exact=True).first.click();expect(page.locator('#f-stripe-price')).not_to_be_visible();page.locator('#f-title').fill('TEST Failure');page.locator('.cat-checkbox[data-slug="sacred-spaces"]').click()
  page.route('**/preview-supabase/rest/v1/products',lambda route:route.fulfill(status=500,content_type='application/json',body='{}'))
  page.get_by_role('button',name='Save Product',exact=True).click();expect(page.locator('#toast')).to_contain_text('HTTP 500');expect(page.locator('#product-save-error')).to_contain_text('HTTP 500');expect(page.locator('#form-overlay')).to_have_class('form-overlay open')
  assert not errors,errors
  results.append('Mobile admin and failed-save recovery passed; no JavaScript exceptions')
  browser.close()
 print('\n'.join(results))
finally:
 catalog.write_text(backup)
