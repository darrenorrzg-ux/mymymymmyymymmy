// api/status.js
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-api-key');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Método não permitido' });

  const SMOKE_API_KEY = process.env.SMOKE_API_KEY || 'smoke_live_f6dbc9b00c4d281ac0b1d86c172a63e22420800a2d52d2a2776c39832e4f6633';
  const SMOKE_BASE_URL = 'https://smokepay.com.br';

  const id = req.query.id || req.query.transaction_id;
  if (!id) {
    return res.status(400).json({ error: 'Parâmetro id obrigatório' });
  }

  try {
    // A doc do SmokePay não mostra explicitamente endpoint de consulta,
    // mas a maioria dos gateways expõe /api/pix/status/{id} ou /api/pix/{id}
    let response = await fetch(`${SMOKE_BASE_URL}/api/pix/status/${encodeURIComponent(id)}`, {
      headers: { 'x-api-key': SMOKE_API_KEY }
    });

    if (!response.ok) {
      // tenta rota alternativa
      response = await fetch(`${SMOKE_BASE_URL}/api/pix/${encodeURIComponent(id)}`, {
        headers: { 'x-api-key': SMOKE_API_KEY }
      });
    }

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        error: 'Não foi possível consultar o status',
        details: await response.text()
      });
    }

    const data = await response.json();

    return res.status(200).json({
      success: true,
      transaction: {
        id: data.id || id,
        status: data.status || 'PENDING',
        paid_at: data.paid_at || null,
        ...data
      }
    });
  } catch (err) {
    console.error('Erro status PIX SmokePay:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
}
