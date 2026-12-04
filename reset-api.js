/**
 * License Reset API proxy. Keeps the provider key on the server.
 * Configure RESET_API_URL and RESET_API_KEY in the deployment environment.
 */
const http = require('http');
const PORT = process.env.PORT || 3000;
const API_URL = process.env.RESET_API_URL || 'https://resetapi.site/api/v1/reset';
const API_KEY = process.env.RESET_API_KEY || 'ld_live_bb9c37c51d401a4e8ca37458d015c853';
const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  if (req.method !== 'POST' || !req.url.startsWith('/api/reset')) { res.writeHead(404, {'Content-Type':'application/json'}); return res.end(JSON.stringify({error:'Not found'})); }
  if (!API_KEY) { res.writeHead(500, {'Content-Type':'application/json'}); return res.end(JSON.stringify({error:'RESET_API_KEY is not configured'})); }
  let body=''; for await (const chunk of req) body += chunk;
  try {
    const input=JSON.parse(body||'{}');
    const product=String(input.product||'').trim(), key=String(input.key||'').trim();
    if (!product || !key) { res.writeHead(400, {'Content-Type':'application/json'}); return res.end(JSON.stringify({error:'product and key are required'})); }
    const upstream=await fetch(API_URL,{method:'POST',headers:{Authorization:`Bearer ${API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({product,key})});
    const data=await upstream.json().catch(()=>({}));
    res.writeHead(upstream.status, {'Content-Type':'application/json'}); res.end(JSON.stringify(data));
  } catch (e) { res.writeHead(502, {'Content-Type':'application/json'}); res.end(JSON.stringify({error:e.message||'Reset provider request failed'})); }
});
server.listen(PORT,()=>console.log(`License Reset API proxy listening on ${PORT}`));
