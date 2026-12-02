const {test}=require('node:test');const assert=require('node:assert/strict');
const K=require('../lib/keeping'),{renderPage}=require('../lib/keeping-server');
const p={id:'1',title:'A keeper <script>',slug:'a-keeper',things_worth_keeping:true,twk_published:true,status:'live',recommendation:'My own words <b>honestly</b>',product_source:'amazon',destination_url:'https://www.amazon.com/dp/B000123456?tag=karikounkel06-20',affiliate_verified:true,image_authorized:true,image_url:'https://example.com/my-photo.jpg',images:[],categories:['sacred-spaces']};
test('accepts correct product/tag and rejects wrong tags, hosts, credentials, short links and schemes',()=>{
 assert.equal(K.amazonLink(p.destination_url),true);
 for(const url of ['https://www.amazon.com/dp/B000123456?tag=wrong-20','https://amazon.com.evil.test/dp/B000123456?tag=karikounkel06-20','https://user@amazon.com/dp/B000123456?tag=karikounkel06-20','https://amzn.to/123','javascript:alert(1)','http://amazon.com/dp/B000123456?tag=karikounkel06-20','https://amazon.com/dp/B000123456?tag=karikounkel06-20&tag=wrong-20','https://amazon.com/?tag=karikounkel06-20']) assert.equal(K.amazonLink(url),false,url);
});
test('publication requires an actual published live recommendation, authorized photo, and account confirmation',()=>{
 assert.equal(K.published(p),true);
 for(const changes of [{status:'hidden'},{twk_published:false},{recommendation:''},{image_url:'javascript:alert(1)'},{affiliate_verified:false},{image_authorized:false},{categories:[]},{destination_url:'https://amazon.com/dp/B000123456?tag=wrong-20'}])assert.equal(K.published({...p,...changes}),false);
});
test('social metadata is server rendered and escapes curator content; unknown/draft destinations are 404',()=>{
 const page=renderPage({products:[p],categories:[]},p.slug,'https://karikounkel.shop');
 assert.equal(page.status,200);assert.match(page.html,/property="og:image" content="https:\/\/example.com\/my-photo.jpg"/);assert.match(page.html,/name="twitter:card" content="summary_large_image"/);assert.match(page.html,/A keeper &lt;script&gt;/);assert.match(page.html,/My own words &lt;b&gt;honestly&lt;\/b&gt;/);assert.match(page.html,/rel="sponsored noopener noreferrer"/);assert.match(page.html,/As an Amazon Associate I earn from qualifying purchases\./);assert.doesNotMatch(page.html,/<script>A keeper/);
 assert.equal(renderPage({products:[{...p,twk_published:false}]},p.slug,'https://karikounkel.shop').status,404);
 assert.equal(renderPage({products:[p]},'missing','https://karikounkel.shop').status,404);
});
test('Kari original products reuse the existing store destination; unsafe destinations cannot become links',()=>{
 assert.equal(K.destination({...p,product_source:'kari',destination_url:null}),'/a-keeper');
 assert.equal(K.safeUrl('javascript:alert(1)'), '');assert.equal(K.safeUrl('https://user:password@example.com'), '');
 assert.equal(K.destination({...p,affiliate_verified:false}),'');
});

test('Amazon search tracking parameters do not count as affiliate tags',()=>{
 const url='https://www.amazon.com/Screwtape-Letters-C-S-Lewis/dp/0060652934?dib_tag=se&ascsubtag=example&tag=karikounkel06-20&ref_=as_li_ss_tl';
 assert.equal(K.amazonLink(url),true);
 assert.equal(K.amazonLink(url+'&tag=wrong-20'),false);
 assert.equal(K.amazonLink(url.replace('tag=karikounkel06-20','tag=wrong-20')),false);
 assert.match(K.publishError({...p,things_worth_keeping:false}),/Include this product/);
});
test('unified storefront includes live originals but never hidden originals or unpublished Amazon links',()=>{
 const original={...p,product_source:'kari',things_worth_keeping:false,twk_published:false,recommendation:'',description:'Original product copy'};
 assert.equal(K.storefrontVisible(original),true);
 assert.equal(K.storefrontProduct({...original,recommendation:'Private editorial draft'}).recommendation,'');
 assert.equal(K.storefrontVisible({...original,status:'hidden'}),false);
 assert.equal(K.storefrontVisible({...p,twk_published:false}),false);
 assert.equal(K.storefrontVisible(p),true);
 assert.equal(K.productPath(original),'/products/a-keeper');
 const page=renderPage({products:[original],categories:[]},original.slug,'https://karikounkel.shop',true);
 assert.equal(page.status,200);assert.match(page.html,/Original product copy/);
 assert.match(page.html,/href="https:\/\/karikounkel.shop\/products\/a-keeper"/);
 assert.equal(renderPage({products:[{...original,status:'hidden'}]},original.slug,'https://karikounkel.shop',true).status,404);
 assert.match(K.card({...original,images:[],image_url:null}),/product-placeholder/);
});
