// Vercel Serverless Function: GET /api/pix/status?id=...
const SMOKEPAY_URL = 'https://smokepay.com.br';

export default async function handler(req, res) {
  const id = String(req.query.id || '').trim();
  if (!id || id.length > 128) {
    return res.status(400).json({ success: false, error: 'ID da transação não fornecido' });
  }

  const apiKey = (process.env.SMOKEPAY_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(500).json({ success: false, error: 'SMOKEPAY_API_KEY não configurada na Vercel.' });
  }

  try {
    const response = await fetch(`${SMOKEPAY_URL}/api/pix/${encodeURIComponent(id)}`, {
      headers: { 'x-api-key': apiKey, 'Accept': 'application/json' }
    });
    const data = await response.json().catch(() => ({}));
    const tx = data.transaction || data;
    // Devolve só o necessário para a página
    return res.status(response.ok ? 200 : response.status).json({
      success: response.ok,
      status: tx.status || null,
      paid_at: tx.paid_at || null
    });
  } catch (err) {
    console.error('Erro ao consultar status na SmokePay:', err);
    return res.status(502).json({ success: false, error: 'Falha ao consultar a transação.' });
  }
}
