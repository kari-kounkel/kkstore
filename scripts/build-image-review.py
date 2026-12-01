"""Build a preview-only image review board from the existing catalog copy."""
import html,json
from pathlib import Path
root=Path(__file__).resolve().parent.parent
manifest=json.loads((root/'assets/product-studio/manifest.json').read_text())
data=json.loads((root/'.preview/catalog.json').read_text())
missing=[p for p in data['products'] if not p.get('image_url') and not p.get('images')]
template=(root/'things-worth-keeping.html').read_text()
start=template.index('<div class="intro">');end=template.index('<section class="closing">')
intro='<div class="intro"><p class="eyebrow">Product image review · preview only</p><h1>Your things. <em>One beautiful look.</em></h1><p class="intro-note">White backgrounds. Soft shadows. Your products in focus.</p><p>Draft mockups from your existing artwork. Review cover lettering and product format before release.</p></div>'
cards=[]
for entry in manifest:
 product=next((p for p in data['products'] if p['slug']==entry['slug']),None)
 if not product:continue
 note=entry['treatment']
 original_link=(' · <a href="'+entry['original_image_url']+'">Original artwork</a>') if entry['original_image_url'] else ' · Source: Kari’s attached artwork'
 cards.append('<article class="product"><a class="product-photo" href="'+entry['image_url']+'"><img src="'+entry['image_url']+'" alt="'+html.escape(product['title'])+'" loading="eager" width="1254" height="1254"></a><div class="product-copy"><p class="eyebrow">'+note+'</p><h3>'+html.escape(product['title'])+'</h3><a href="'+entry['image_url']+'" download>Download image</a>'+original_link+'</div></article>')
board=intro+'<section class="product-grid">'+''.join(cards)+'</section><p class="empty">'+str(len(missing))+' other catalog listings still need source photos, approved covers, or software screenshots.</p>'
template=template[:start]+board+template[end:]
template=template.replace('<script src="/keeping-page.js" defer></script>','').replace('<title>Things Worth Keeping | Kari Kounkel</title>','<title>Product Image Review | Kari Kounkel</title>')
(root/'.preview/product-image-review.html').write_text(template)
