const fs = require('node:fs');
const path = require('node:path');
const K = require('./keeping');
// Same public project/key already used by chicken-deals.html. No privileged key is needed.
const html = fs.readFileSync(path.join(__dirname,'../chicken-deals.html'),'utf8');
const url = html.match(/const SUPABASE_URL = '([^']+)'/)[1];
const key = html.match(/const SUPABASE_KEY = '([^']+)'/)[1];
async function catalog(whole = false) {
  const read = async table => {
    const r = await fetch(url+'/rest/v1/'+table,{headers:{apikey:key,Authorization:'Bearer '+key},signal:AbortSignal.timeout(8000)});
    if (!r.ok) throw new Error('Catalog unavailable');
    return r.json();
  };
  const [products,categories] = await Promise.all([
    read('products?select=id,title,slug,recommendation,product_source,destination_url,affiliate_verified,image_authorized,image_url,images,status,things_worth_keeping,twk_published,categories,featured,sort_order,description&status=eq.live&order=sort_order,created_at'),
    read('categories?select=*&keeping_collection=eq.true&order=sort_order,name')
  ]);
  return {products:products.filter(whole ? K.storefrontVisible : K.published).map(p=>whole?K.storefrontProduct(p):p),categories};
}
function renderPage(data, slug, origin, whole = false) {
  if (whole) data={...data,products:data.products.map(K.storefrontProduct)};
  let template = fs.readFileSync(path.join(__dirname,'../things-worth-keeping.html'),'utf8');
  const p = slug ? data.products.find(p=>p.slug===slug && (whole ? K.storefrontVisible(p) : K.published(p))) : null;
  if (slug && !p) return {status:404,html:template.replace('<!-- KEEPING_CONTENT --><p class="loading">Gathering the good things…</p>','<section class="empty"><h2>This keeper isn’t on the shelf.</h2><a href="/things-worth-keeping">Browse the collection</a></section>').replace('<!-- KEEPING_META -->','<meta name="robots" content="noindex">')};
  const title = p ? p.title+' | Things Worth Keeping' : 'Things Worth Keeping | Kari Kounkel';
  const description = p ? (p.recommendation || p.description || '').slice(0,240) : 'Useful, beautiful, meaningful things. A thoughtful collection curated by writer and creator Kari Kounkel.';
  const canonical = origin+(whole ? (p?'/products/'+encodeURIComponent(p.slug):'/') : '/things-worth-keeping'+(p?'/'+encodeURIComponent(p.slug):''));
  if (whole) template=template.replace('<body>', '<body data-storefront="all">');
  const image = (p && K.image(p)) || '/assets/keeping-social.png';
  const img = image.startsWith('/') ? origin+image : image;
  const metadata = '<link rel="canonical" href="'+K.escape(canonical)+'"><meta property="og:type" content="website"><meta property="og:site_name" content="K Co Store"><meta property="og:title" content="'+K.escape(title)+'"><meta property="og:description" content="'+K.escape(description)+'"><meta property="og:url" content="'+K.escape(canonical)+'"><meta property="og:image" content="'+K.escape(img)+'"><meta property="og:image:alt" content="'+K.escape(p?p.title:'Things Worth Keeping — curated by Kari')+'"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+K.escape(title)+'"><meta name="twitter:description" content="'+K.escape(description)+'"><meta name="twitter:image" content="'+K.escape(img)+'">';
  template=template.replace(/<title>.*?<\/title>/,'<title>'+K.escape(title)+'</title>').replace(/<meta name="description"[^>]+>/,'<meta name="description" content="'+K.escape(description)+'">').replace('<!-- KEEPING_META -->',metadata);
  if (p) template=template.replace('<!-- KEEPING_CONTENT --><p class="loading">Gathering the good things…</p>',K.detail(p)).replace(/<div class="intro">[\s\S]*?<\/div>/,'');
  return {status:200,html:template};
}
module.exports = {catalog,renderPage};
