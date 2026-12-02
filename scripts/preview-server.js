/* Development only. Isolated file-backed copy of the existing catalog/API.
   Excluded from Vercel deployment. No database or checkout writes leave this server. */
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
globalThis.KEEPING_PREVIEW=true;
const K=require('../lib/keeping'),{renderPage}=require('../lib/keeping-server');
const root=path.resolve(__dirname,'..'),datafile=path.join(root,'.preview/catalog.json');
const read=()=>JSON.parse(fs.readFileSync(datafile,'utf8'));
const save=data=>fs.writeFileSync(datafile,JSON.stringify(data,null,2));
const banner='<div class="preview-banner">Preview only · isolated catalog · no live checkout · sample curation uses existing product copy. <a href="/admin.html">Try the store room</a> · <a href="/product-image-review">Review product images</a></div>';
const session={access_token:'isolated-preview-admin',refresh_token:'preview',user:{app_metadata:{store_admin:true}}};
function preview(html) {
 return html.replace('<head>','<head><meta name="robots" content="noindex,nofollow"><script>window.KEEPING_PREVIEW=true;sessionStorage.setItem("kkadmin-session",'+JSON.stringify(JSON.stringify(session))+');</script>').replace('<body>','<body>'+banner).replaceAll('https://lheytkgixafdhluuvrbg.supabase.co','/preview-supabase').replace("const SUPABASE_URL = '/preview-supabase'", "const SUPABASE_URL = location.origin + '/preview-supabase'").replace(/<script[^>]*src="https:\/\/(?:www.googletagmanager.com|chat.karikounkel.com)[^>]*><\/script>/g,'').replace("gtag('config', 'G-WHKMKCD1SD');",'');
}
function send(res,status,body,type='application/json') {res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'});res.end(type==='application/json'?JSON.stringify(body):body);}
const server=http.createServer(async(req,res)=>{
 try {
  const u=new URL(req.url,'http://localhost');
  if(u.pathname==='/product-image-review') return send(res,200,preview(fs.readFileSync(path.join(root,'.preview/product-image-review.html'),'utf8')),'text/html; charset=utf-8');
  if(u.pathname==='/api/keeping') {const data=read(); return send(res,200,{products:data.products.filter(u.searchParams.get('whole')==='1'?K.storefrontVisible:K.published).map(p=>u.searchParams.get('whole')==='1'?K.storefrontProduct(p):p),categories:data.categories.filter(c=>c.keeping_collection)});}
  if(u.pathname.startsWith('/preview-supabase/')) {
   if(u.pathname.includes('/functions/')) return send(res,403,{error:'Live checkout is disabled in the preview.'});
   if(u.pathname.includes('/auth/')) return send(res,200,session);
   if(u.pathname.includes('/storage/v1/object/product-images/')) {
    if(req.headers.authorization!=='Bearer '+session.access_token)return send(res,401,{error:'Sign in required'});
    const ext=path.extname(u.pathname).toLowerCase();
    if(!['.png','.jpg','.jpeg','.webp','.gif'].includes(ext))return send(res,400,{error:'Choose PNG, JPG, WebP, or GIF.'});
    const filename=crypto.randomUUID()+ext;let chunks=[],size=0;
    for await(const c of req){size+=c.length;if(size>8*1024*1024)return send(res,413,{error:'Image too large'});chunks.push(c);}
    fs.mkdirSync(path.join(root,'.preview/uploads'),{recursive:true});fs.writeFileSync(path.join(root,'.preview/uploads',filename),Buffer.concat(chunks));
    // Client's expected storage public path maps to the upload returned in Key.
    const original=path.basename(u.pathname);fs.copyFileSync(path.join(root,'.preview/uploads',filename),path.join(root,'.preview/uploads',original));return send(res,200,{Key:original});
   }
   if(u.pathname.includes('/storage/v1/object/public/product-images/')) {
    const file=path.join(root,'.preview/uploads',path.basename(u.pathname));return fs.existsSync(file)?send(res,200,fs.readFileSync(file),'image/'+(file.endsWith('.png')?'png':'jpeg')):send(res,404,{});
   }
   const table=u.pathname.split('/').pop();if(!['products','categories'].includes(table))return send(res,404,{});
   const data=read();const admin=req.headers.authorization==='Bearer '+session.access_token;
   if(req.method==='GET') {let rows=data[table];if(!admin&&table==='products')rows=rows.filter(p=>p.status!=='hidden'&&(p.product_source!=='amazon'||K.published(p)));return send(res,200,rows);}
   if(!admin)return send(res,401,{error:'Sign in required'});
   let body='';for await(const chunk of req){body+=chunk;if(body.length>1000000)return send(res,413,{});}
   const value=body?JSON.parse(body):null,id=(u.searchParams.get('id')||'').replace(/^eq\./,'');
   if(['POST','PATCH'].includes(req.method)) {
    const merged=req.method==='PATCH'?{...data[table].find(p=>p.id===id),...value}:value;
    if(table==='products') {const issue=K.publishError(merged);if(issue)return send(res,400,{error:issue});if(merged.twk_published&&!merged.categories.some(s=>data.categories.some(c=>c.slug===s&&c.keeping_collection)))return send(res,400,{error:'Choose a curated collection'});}
    if(req.method==='POST'){value.id=crypto.randomUUID();value.created_at=new Date().toISOString();if(data[table].some(p=>p.slug===value.slug))return send(res,409,{error:'Slug already exists'});data[table].push(value);}
    else {if(!data[table].some(p=>p.id===id))return send(res,404,{});data[table]=data[table].map(p=>p.id===id?merged:p);}
   } else if(req.method==='DELETE')data[table]=data[table].filter(p=>p.id!==id);
   else return send(res,405,{});
   save(data);return send(res,200,req.method==='POST'?[value]:{});
  }
  if(u.pathname.startsWith('/products/')) {const slug=decodeURIComponent(u.pathname.split('/')[2]||'');const page=renderPage(read(),slug,'http://localhost:3000',true);return send(res,page.status,preview(page.html),'text/html; charset=utf-8');}
  if(['/', '/shop', '/store'].includes(u.pathname)) { const page=renderPage(read(),'','http://localhost:3000',true);return send(res,page.status,preview(page.html),'text/html; charset=utf-8'); }
  if(/^\/things-worth-keeping(?:\/[^/]+)?\/?$/.test(u.pathname)) {
   const slug=decodeURIComponent(u.pathname.replace(/\/$/,'').split('/')[2]||'');const page=renderPage(read(),slug,'http://localhost:3000',!slug);return send(res,page.status,preview(page.html),'text/html; charset=utf-8');
  }
  let file=path.resolve(root,'.'+decodeURIComponent(u.pathname));
  if(file!==root && !file.startsWith(root+path.sep))return send(res,403,{});
  if(u.pathname==='/chicken-deals')file=path.join(root,'chicken-deals.html');
  if(!path.extname(u.pathname)&&!fs.existsSync(file))file=path.join(root,'chicken-deals.html');
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!fs.existsSync(file))return send(res,404,{});
  const ext=path.extname(file);const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
  return send(res,200,ext==='.html'?preview(fs.readFileSync(file,'utf8')):fs.readFileSync(file),types[ext]||'application/octet-stream');
 }catch(e){console.error(e.message);send(res,500,{error:'Preview request failed'});}
});
server.listen(3000,'0.0.0.0',()=>console.log('Isolated kkstore preview on port 3000. No production writes.'));
