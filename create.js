// api/create.js
export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-api-key');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido' });

  // AQUI ESTÁ A CORREÇÃO: Ele usa a variável da Vercel, mas se não achar, usa a chave fixa
  const SMOKE_API_KEY = process.env.SMOKEPAY_API_KEY || process.env.SMOKE_API_KEY || 'smoke_live_2f1651436567e8255a4d0c412884fa256b6c0c27ca384334d67d8ac5dff3cf22';
  
  const SMOKE_BASE_URL = 'https://smokepay.com.br';

  try {
    const { amount, description, external_id, webhook_url } = req.body;

    if (!amount || !description) {
      return res.status(400).json({ success: false, error: 'Campos obrigatórios: amount e description' });
    }

    const externalId = external_id || `pedido-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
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

    // Repassa a resposta do SmokePay de forma genérica para o frontend não ter erro
    return res.status(200).json({
      success: true,
      transaction: {
        id: data.id || data.transaction_id || externalId,
        external_id: externalId,
        pix_copia_cola: data.pix_code || data.pix_copia_cola || data.copy_paste || data.qrcode || data.emv || '',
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
