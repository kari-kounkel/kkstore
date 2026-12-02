/* Shared by the storefront, existing admin, and the Vercel page renderer. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.Keeping = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const associateId = 'karikounkel06-20';
  const disclosure = 'As an Amazon Associate I earn from qualifying purchases.';
  const escape = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function safeUrl(value) {
    try { const u = new URL(value); return (u.protocol === 'https:' || (globalThis.KEEPING_PREVIEW === true && u.protocol === 'http:' && ['localhost','127.0.0.1'].includes(u.hostname))) && !u.username && !u.password ? u.href : ''; } catch { return ''; }
  }
  function amazonLink(value) {
    try {
      const u = new URL(value);
      if (u.protocol !== 'https:' || !['amazon.com','www.amazon.com'].includes(u.hostname) || u.username || u.password || u.port) return false;
      return /^\/(?:[^/]+\/)?(?:dp|gp\/product)\/[A-Z0-9]{10}(?:\/|$)/i.test(u.pathname) && u.searchParams.getAll('tag').length === 1 && u.searchParams.get('tag') === associateId;
    } catch { return false; }
  }
  function image(p) { const value=(Array.isArray(p.images) && p.images[0]) || p.image_url; return /^\/assets\/[a-zA-Z0-9_/-]+\.(png|jpg|jpeg|webp|gif)$/.test(value || '') && !value.includes('..') ? value : safeUrl(value); }
  function destination(p) {
    if (p.product_source === 'amazon') return p.affiliate_verified && amazonLink(p.destination_url) ? safeUrl(p.destination_url) : '';
    return safeUrl(p.destination_url) || '/'+encodeURIComponent(p.slug);
  }
  function publishError(p) {
    if (!p.twk_published) return '';
    if (!p.things_worth_keeping) return 'Include this product in Things Worth Keeping before publishing its recommendation.';
    if (p.status !== 'live') return 'Choose Live status before publishing a recommendation.';
    if (!p.recommendation || !p.recommendation.trim()) return 'Add your personal recommendation.';
    if (!image(p) || !p.image_authorized) return 'Add an authorized photograph and confirm image rights.';
    if (!(p.categories || []).length) return 'Choose a collection.';
    if (p.product_source === 'amazon' && (!amazonLink(p.destination_url) || !p.affiliate_verified)) return 'Paste the full Amazon product link with tag='+associateId+' and confirm it was generated in your Associates account.';
    return '';
  }
  function published(p) { return !!(p.things_worth_keeping && p.twk_published && p.status === 'live' && !publishError(p)); }
  function storefrontVisible(p) { return p.product_source === 'amazon' ? published(p) : p.status === 'live'; }
  function storefrontProduct(p) { return published(p) ? p : {...p,recommendation:'',destination_url:null,featured:false}; }
  function productPath(p) { return published(p) ? '/things-worth-keeping/'+encodeURIComponent(p.slug) : '/products/'+encodeURIComponent(p.slug); }
  function label(p) { return p.product_source === 'amazon' ? 'Amazon recommendation · affiliate link' : 'From Kari’s own collection'; }
  function photo(p, eager) { if (!image(p)) return '<span class="product-placeholder">'+escape(p.title)+'</span>'; return '<img src="'+escape(image(p))+'" alt="'+escape(p.title)+'" loading="'+(eager?'eager':'lazy')+'" width="700" height="700">'; }
  function card(p) {
    return '<article class="product"><a class="product-photo" href="'+productPath(p)+'">'+photo(p)+'</a><div class="product-copy"><p class="eyebrow">'+label(p)+'</p><h3><a href="'+productPath(p)+'">'+escape(p.title)+'</a></h3><p>'+escape(p.recommendation || p.description || '')+'</p><a class="text-link" href="'+productPath(p)+'">'+(published(p)?'Read the recommendation':'Explore this product')+'</a></div></article>';
  }
  function cta(p) { return '<a class="button" data-outbound data-product="'+escape(p.id)+'" data-source="'+escape(p.product_source || 'kari')+'" href="'+escape(destination(p))+'"'+(p.product_source==='amazon'?' target="_blank" rel="sponsored noopener noreferrer"':'')+'>'+(p.product_source==='amazon'?'Shop on Amazon':'Shop Kari’s product')+'</a>'; }
  function feature(p) {
    return '<section class="featured" aria-labelledby="featured-title"><a class="feature-photo" href="'+productPath(p)+'">'+photo(p,true)+'</a><div class="feature-copy"><p class="eyebrow">The weekly keeper</p><p class="handwritten">A little something worth a closer look.</p><h2 id="featured-title">'+escape(p.title)+'</h2><p class="source">'+label(p)+'</p><p class="recommendation">'+escape(p.recommendation)+'</p><div class="actions">'+cta(p)+'<a class="text-link" href="'+productPath(p)+'">The story behind it</a></div></div></section>';
  }
  function detail(p) {
    return '<div class="breadcrumb"><a href="/">Things Worth Keeping</a><span> / </span>'+escape(p.title)+'</div><article class="featured detail"><div class="feature-photo">'+photo(p,true)+'</div><div class="feature-copy"><p class="eyebrow">'+label(p)+'</p><h1>'+escape(p.title)+'</h1><p class="handwritten">'+(published(p)?'A note from Kari':'Made by Kari')+'</p><p class="recommendation">'+escape(p.recommendation || p.description || '')+'</p><div class="actions">'+cta(p)+'</div><div class="sharing"><p>Pass along a good thing.</p><button type="button" class="text-link" data-copy>Copy link</button> <a data-pinterest href="#" rel="noopener noreferrer" target="_blank">Save to Pinterest</a> <a data-facebook href="#" rel="noopener noreferrer" target="_blank">Share on Facebook</a><p class="share-status" role="status"></p></div></div></article>';
  }
  return {associateId,disclosure,escape,safeUrl,amazonLink,image,destination,publishError,published,storefrontVisible,storefrontProduct,productPath,label,card,feature,detail};
});
