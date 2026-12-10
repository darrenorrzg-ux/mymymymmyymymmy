// Vercel Serverless Function: GET /api/pix/status
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-api-key');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const id = req.query.id || (req.url ? req.url.split('/').pop().split('?')[0] : '');

  if (!id) {
    return res.status(400).json({ success: false, error: 'ID da transação não fornecido' });
  }

  const apiKey = (process.env.ATENAS_API_KEY || req.headers['x-api-key'] || 'atenaspay_live_67f2106db3bbffd75b7274c97b7c8b2df04ac8ad8068059041559be4b0cd03cc').trim();

  try {
    const response = await fetch(`https://atenaspay.com.br/api/pix/${encodeURIComponent(id)}`, {
      method: 'GET',
      headers: {
        'x-api-key': apiKey,
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (err) {
    console.error('Erro ao consultar status:', err);
    return res.status(500).json({ success: false, error: 'Falha ao consultar transação: ' + err.message });
  }
}
