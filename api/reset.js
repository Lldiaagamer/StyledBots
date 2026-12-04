export default async function handler(req, res) {
  if (req.method === 'OPTIONS') { res.setHeader('Access-Control-Allow-Origin','*'); res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS'); res.setHeader('Access-Control-Allow-Headers','Content-Type'); return res.status(204).end(); }
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST required' });
  const apiKey = process.env.RESET_API_KEY || 'ld_live_bb9c37c51d401a4e8ca37458d015c853';
  if (!apiKey) return res.status(500).json({ error: 'RESET_API_KEY is not configured' });
  const input = req.body || {};
  const product = String(input.product || '').trim();
  const key = String(input.key || '').trim();
  const fields = input.fields && typeof input.fields === 'object' && !Array.isArray(input.fields) ? input.fields : {};
  if (!product || (!key && !Object.keys(fields).length)) return res.status(400).json({ error: 'product and either key or provider fields are required' });
  try {
    const upstream = await fetch(process.env.RESET_API_URL || 'https://resetapi.site/api/v1/reset', { method:'POST', headers:{ Authorization:`Bearer ${apiKey}`, 'Content-Type':'application/json' }, body:JSON.stringify({ product, ...(key ? { key } : {}), ...fields }) });
    const data = await upstream.json().catch(() => ({}));
    return res.status(upstream.status).json(data);
  } catch (error) { return res.status(502).json({ error: error.message || 'Reset provider request failed' }); }
}
