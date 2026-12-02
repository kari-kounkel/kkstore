"""Isolated preview: unified home, product routes, toggle, and preserved checkout."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import json
root=Path(__file__).resolve().parent.parent
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=browser.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://localhost:3000/');page.wait_for_selector('.product')
 data=page.request.get('http://localhost:3000/api/keeping?whole=1').json()
 expected=[p for p in json.loads((root/'.preview/catalog.json').read_text())['products'] if p.get('product_source')!='amazon' and p['status']=='live']
 assert all(p['id'] in [x['id'] for x in data['products']] for p in expected)
 assert all(p['status']=='live' for p in data['products'])
 expect(page.locator('.store-toggle a[aria-current="page"]')).to_have_text('Things Worth Keeping')
 for width in [320,390,768,1440]:
  page.set_viewport_size({'width':width,'height':950});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
 page.screenshot(path=str(root/'.preview/unified-home.png'),full_page=True)
 original=next(p for p in expected if not p.get('twk_published'))
 page.goto('http://localhost:3000/products/'+original['slug']);expect(page.locator('.detail h1')).to_have_text(original['title'])
 assert page.locator('[data-outbound]').get_attribute('href')
 page.goto('http://localhost:3000/');page.locator('.store-toggle').get_by_role('link',name='Chicken Dealing',exact=True).click()
 expect(page.locator('#cart-count')).to_be_attached();expect(page.locator('#deal-front .dealer-store-toggle a[aria-current="page"]')).to_have_text('Chicken Dealing')
 expect(page.get_by_role('link',name='see the whole shop →')).to_have_attribute('href','/')
 page.wait_for_function('products.length > 0')
 page.evaluate("addToCart(products.find(p=>p.status==='live' && p.price!=null).id)")
 expect(page.locator('#cart-overlay')).to_have_class('cart-overlay open');expect(page.locator('#cart-checkout')).to_be_enabled()
 page.get_by_role('button',name='Close',exact=True).last.click()
 page.locator('#deal-front .dealer-store-toggle').get_by_role('link',name='Things Worth Keeping',exact=True).click();page.wait_for_selector('.product')
 page.locator('.store-toggle').get_by_role('link',name='Chicken Dealing',exact=True).click();expect(page.locator('#cart-count')).to_have_text('1')
 page.evaluate('localStorage.clear()')
 for route in ['shop','store']:
  page.goto('http://localhost:3000/'+route);page.wait_for_selector('.product');assert page.locator('body').get_attribute('data-storefront')=='all'
 assert not errors,errors
 browser.close()
print('Unified catalog, private-item exclusion, original detail and purchase destination, two-way toggle, aliases, and 320–1440px layouts passed.')
