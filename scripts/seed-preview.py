"""Read public catalog once; extend copies only. Never writes to Supabase."""
import json,re,urllib.request,uuid,subprocess,sys
from pathlib import Path
root=Path(__file__).resolve().parent.parent
html=(root/'chicken-deals.html').read_text()
base=re.search(r"const SUPABASE_URL = '([^']+)'",html)[1]
key=re.search(r"const SUPABASE_KEY = '([^']+)'",html)[1]
def read(table):
 req=urllib.request.Request(base+'/rest/v1/'+table+'?select=*',headers={'apikey':key,'Authorization':'Bearer '+key})
 return json.load(urllib.request.urlopen(req))
products=read('products');categories=read('categories')
collections=[('Sacred Spaces','sacred-spaces','For quiet corners, meaningful rituals, and making room for what matters.'),('The Inconvenient Mind','the-inconvenient-mind','Companions for a mind that takes the scenic route.'),('Granny Kiki Approved','granny-kiki-approved','A little practicality, a little delight, and plenty of heart.'),('The Creative Life','the-creative-life','For making things, noticing things, and following an idea.'),('From My Own Pen','from-my-own-pen','Books, words, and original creations from Kari.'),('Ridiculously Useful Things','ridiculously-useful-things','The small things that make an ordinary day work better.')]
for i,(name,slug,desc) in enumerate(collections):
 if any(c['slug']==slug for c in categories):continue
 categories.append(dict(id=str(uuid.uuid4()),name=name,slug=slug,description=desc,sort_order=(i+1)*10,featured=i==0,keeping_collection=True))
picks={'do-it-your-own-dumb-way-sticker':['the-inconvenient-mind','the-creative-life'],'the-daily-marble':['sacred-spaces','the-inconvenient-mind','granny-kiki-approved'],'40-days-for-all-life':['sacred-spaces','from-my-own-pen'],'gentle-slap-sticker':['granny-kiki-approved','ridiculously-useful-things','the-creative-life']}
for p in products:
 p.update(things_worth_keeping=False,twk_published=False,recommendation='',product_source='kari',destination_url=None,affiliate_verified=False,image_authorized=False)
 if p['slug'] in picks:
  p.update(image_url='/assets/keeping/'+p['slug']+'.png',images=[],things_worth_keeping=True,twk_published=True,recommendation=p['description'].split(' First 13 orders')[0].replace('By Marbleverse™ — ',''),image_authorized=True,categories=p['categories']+picks[p['slug']],featured=p['slug']=='the-daily-marble')
# Apply image treatments to copies only; admin remains the sole catalog manager.
image_manifest=json.loads((root/'assets/product-studio/manifest.json').read_text())
for entry in image_manifest:
 for product in products:
  if product['slug']==entry['slug']:
   product.update(image_url=entry['image_url'],images=[])
(root/'.preview').mkdir(exist_ok=True)
(root/'.preview/catalog.json').write_text(json.dumps(dict(products=products,categories=categories),indent=2))
print(f'Copied {len(products)} public products; four original products curated in the isolated preview only.')

subprocess.run([sys.executable,str(root/'scripts/build-image-review.py')],check=True)
