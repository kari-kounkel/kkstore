"""Verify the production page sends an outbound event; no real analytics traffic."""
from playwright.sync_api import sync_playwright,expect
from pathlib import Path
import urllib.request,re
html=urllib.request.urlopen('http://localhost:3000/things-worth-keeping/the-daily-marble').read().decode()
html=re.sub(r'<script>window.KEEPING_PREVIEW=true;.*?</script>','',html)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=browser.new_page()
 page.route('https://www.googletagmanager.com/**',lambda r:r.abort())
 page.route('**/analytics-test',lambda r:r.fulfill(status=200,content_type='text/html',body=html))
 page.goto('http://localhost:3000/analytics-test')
 page.wait_for_function("typeof window.gtag==='function'")
 page.evaluate("document.querySelector('[data-outbound]').addEventListener('click',e=>e.preventDefault())")
 page.get_by_role('link',name='Shop Kari’s product').click()
 events=page.evaluate('dataLayer.map(a=>Array.from(a))')
 event=next(e for e in events if len(e)>1 and e[1]=='product_outbound_click')
 assert event[2]['product_source']=='kari'
 assert event[2]['product_id']
 assert event[2]['transport_type']=='beacon'
 assert event[2]['link_url'].endswith('/the-daily-marble')
 browser.close()
print('Production outbound event captured with product ID, source, destination, and beacon transport; analytics network requests blocked.')
