// api/create.js
export default async function handler(req, res) {
  // CORS (para testes locais)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-api-key');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const SMOKE_API_KEY = process.env.SMOKE_API_KEY || 'smoke_live_f6dbc9b00c4d281ac0b1d86c172a63e22420800a2d52d2a2776c39832e4f6633';
  const SMOKE_BASE_URL = 'https://smokepay.com.br';

  try {
    const {
      amount,
      description,
      customer,
      product,
      external_id,
      webhook_url
    } = req.body;

    if (!amount || !description) {
      return res.status(400).json({ error: 'Campos obrigatórios: amount e description' });
    }

    // external_id obrigatório para idempotência (gera se não vier)
    const externalId = external_id || `pedido-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    // webhook_url opcional, mas recomendado
    const webhookUrl = webhook_url || process.env.WEBHOOK_URL || '';

    const payload = {
      amount: Number(amount),
      description,
      external_id: externalId,
      ...(webhookUrl ? { webhook_url: webhookUrl } : {})
    };

    const response = await fetch(`${SMOKE_BASE_URL}/api/pix/create`, {
      method: 'POST',
      headers: {
        'x-api-key': SMOKE_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        error: data.error || data.message || 'Falha ao gerar cobrança no SmokePay',
        details: data
      });
    }

    // Retorna no formato que o front espera
    // Adapte conforme a resposta real do SmokePay (a doc não detalha o schema exato)
    return res.status(200).json({
      success: true,
      transaction: {
        id: data.id || data.transaction_id || externalId,
        external_id: externalId,
        pix_copia_cola: data.pix_code || data.pix_copia_cola || data.copy_paste || data.qrcode || '',
        qr_code_base64: data.qr_code_base64 || data.qrcode_base64 || '',
        status: data.status || 'PENDING',
        ...data
      }
    });
  } catch (err) {
    console.error('Erro create PIX SmokePay:', err);
    return res.status(500).json({
      success: false,
      error: 'Erro interno ao gerar PIX',
      details: err.message
    });
  }
}
