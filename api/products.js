export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }
  if (req.method !== 'GET') return res.status(405).json({ error: 'GET required' });
  const apiKey = process.env.RESET_API_KEY || 'ld_live_bb9c37c51d401a4e8ca37458d015c853';
  if (!apiKey) return res.status(500).json({ error: 'RESET_API_KEY is not configured' });
  try {
    const upstream = await fetch((process.env.RESET_API_URL || 'https://resetapi.site/api/v1/reset').replace(/\/reset\/?$/, '/products'), {
      method: 'GET',
      headers: { Authorization: `Bearer ${apiKey}`, Accept: 'application/json' }
    });
    const data = await upstream.json().catch(() => ({}));
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(upstream.status).json(data);
  } catch (error) {
    return res.status(502).json({ error: error.message || 'Product provider request failed' });
  }
}
