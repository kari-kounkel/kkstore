const {catalog,renderPage} = require('../lib/keeping-server');
module.exports = async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.setHeader('Allow','GET, HEAD'); return res.status(405).end(); }
  try {
    const data=await catalog(req.query.whole === '1');
    if (!req.query.page) return res.status(200).json(data);
    // Use a fixed canonical origin, never an untrusted Host header.
    const page=renderPage(data,req.query.slug || '',process.env.SITE_ORIGIN || 'https://karikounkel.shop',req.query.whole === '1');
    res.setHeader('Content-Type','text/html; charset=utf-8'); return res.status(page.status).send(page.html);
  } catch {
    return res.status(503).send('The collection is temporarily unavailable. Please try again shortly.');
  }
};
