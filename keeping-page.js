(async function () {
  const K = window.Keeping;
  const content = document.getElementById('keeping-content');
  const whole = document.body.dataset.storefront === 'all';
  const preview = window.KEEPING_PREVIEW === true;
  if (!preview) {
    const analytics = document.createElement('script'); analytics.async = true; analytics.src = 'https://www.googletagmanager.com/gtag/js?id=G-WHKMKCD1SD'; document.head.append(analytics);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', 'G-WHKMKCD1SD');
  }
  function bindDetail() {
    const copy = document.querySelector('[data-copy]');
    if (!copy) return;
    const url = location.origin + location.pathname;
    const title = document.querySelector('.detail h1').textContent;
    const img = document.querySelector('.detail img')?.src || location.origin+'/assets/keeping-social.png';
    document.querySelector('[data-pinterest]').href = 'https://www.pinterest.com/pin/create/button/?'+new URLSearchParams({url,media:img,description:title+' — Things Worth Keeping by Kari Kounkel'});
    document.querySelector('[data-facebook]').href = 'https://www.facebook.com/sharer/sharer.php?'+new URLSearchParams({u:url});
    copy.onclick = async () => {
      const status = document.querySelector('.share-status');
      try { await navigator.clipboard.writeText(url); status.textContent = 'Link copied. Ready for Substack or anywhere you share good things.'; }
      catch { status.textContent = 'Copy this link: '+url; }
    };
  }
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-outbound]');
    if (link && !preview && typeof window.gtag === 'function') window.gtag('event','product_outbound_click',{product_id:link.dataset.product,product_source:link.dataset.source,link_url:link.href,transport_type:'beacon'});
  });
  if (document.querySelector('.detail')) { bindDetail(); return; }
  try {
    const res = await fetch('/api/keeping'+(whole?'?whole=1':''));
    if (!res.ok) throw new Error('load');
    const {products:rows,categories:cats} = await res.json();
    const products = rows.filter(whole ? K.storefrontVisible : K.published).sort((a,b)=>(a.sort_order||0)-(b.sort_order||0)||a.title.localeCompare(b.title));
    const categories = cats.filter(c=>c.keeping_collection).sort((a,b)=>(a.sort_order||0)-(b.sort_order||0));
    const slug = decodeURIComponent(location.pathname.replace(/\/$/,'').split('/')[2] || '');
    if (slug) {
      const p = products.find(p=>p.slug===slug);
      content.innerHTML = p ? K.detail(p) : '<div class="empty"><h2>This keeper isn’t on the shelf.</h2><a href="/things-worth-keeping">Browse the collection</a></div>';
      bindDetail(); return;
    }
    const featured = products.find(p=>p.featured && K.published(p));
    const collection = categories.find(c=>c.featured);
    const feature = featured ? K.feature(featured) : collection ? '<section class="collection-feature"><p class="eyebrow">Collection of the week</p><h2>'+K.escape(collection.name)+'</h2><p>'+K.escape(collection.description)+'</p><a class="text-link" href="#browse">Explore the collections</a></section>' : '';
    content.innerHTML = feature+'<section id="browse" aria-labelledby="browse-title"><div class="browse-heading"><div><p class="eyebrow">A shelf for every part of life</p><h2 id="browse-title">Find your kind of good.</h2></div><p id="result-count" role="status"></p></div><div class="collections" aria-label="Collections"><button data-collection="all" aria-pressed="true">All the good things</button>'+categories.map(c=>'<button data-collection="'+K.escape(c.slug)+'" aria-pressed="false">'+K.escape(c.name)+'</button>').join('')+'</div><div class="browse-tools"><label><span class="eyebrow">Search the shelf </span><input id="keeping-search" type="search" placeholder="Something you’re looking for?"></label><label><span class="eyebrow">Show </span><select id="keeping-source"><option value="all">All the good things</option><option value="kari">Kari’s original products</option><option value="amazon">Amazon recommendations</option></select></label></div><p class="collection-note" id="collection-note"></p><div class="product-grid" id="keeping-grid"></div></section>';
    let active = categories.some(c=>c.slug===new URLSearchParams(location.search).get('collection')) ? new URLSearchParams(location.search).get('collection') : 'all';
    const search = document.getElementById('keeping-search'), source = document.getElementById('keeping-source');
    function render() {
      const term = search.value.trim().toLowerCase();
      const list = products.filter(p=>(active==='all'||(p.categories||[]).includes(active))&&(source.value==='all'||p.product_source===source.value)&&(!term||(p.title+' '+(p.recommendation || p.description || '')).toLowerCase().includes(term)));
      document.querySelectorAll('[data-collection]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.collection===active)));
      document.getElementById('result-count').textContent = list.length+' '+(list.length===1?'keeper':'keepers');
      document.getElementById('collection-note').textContent = (categories.find(c=>c.slug===active)||{}).description || '';
      document.getElementById('keeping-grid').innerHTML = list.length ? list.map(K.card).join('') : '<div class="empty" style="grid-column:1/-1"><h3>A little room for something good.</h3><p>No recommendations here yet. Explore another collection or clear your search.</p></div>';
    }
    document.querySelectorAll('[data-collection]').forEach(b=>b.onclick=()=>{active=b.dataset.collection;const u=new URL(location.href);if(active==='all')u.searchParams.delete('collection');else u.searchParams.set('collection',active);history.replaceState(null,'',u);render();});
    search.oninput=render; source.onchange=render; render();
  } catch { content.innerHTML = '<div class="error" role="alert"><h2>The shelf is taking a moment.</h2><p>We couldn’t load the collection. Please refresh to try again.</p><a href="/">Visit Kari’s store</a></div>'; }
})();
