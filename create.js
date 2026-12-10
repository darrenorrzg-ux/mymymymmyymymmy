// Vercel Serverless Function: POST /api/pix/create
// Integração Oficial Atenas Pay
export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, x-api-key'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Método não permitido. Utilize POST.' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (e) {
        body = {};
      }
    }
    body = body || {};

    const { amount, description, customer, product } = body;

    // Chave da Atenas Pay via variável de ambiente da Vercel ou cabeçalho do cliente
    const apiKey = (process.env.ATENAS_API_KEY || req.headers['x-api-key'] || 'atenaspay_live_67f2106db3bbffd75b7274c97b7c8b2df04ac8ad8068059041559be4b0cd03cc').trim();

    if (!apiKey) {
      return res.status(400).json({
        success: false,
        error: 'Chave de API da Atenas Pay não configurada. Configure a variável ATENAS_API_KEY na Vercel ou informe sua chave diretamente.',
        code: 'MISSING_API_KEY'
      });
    }

    const numAmount = Number(amount);
    if (!numAmount || isNaN(numAmount) || numAmount < 1.0) {
      return res.status(400).json({
        success: false,
        error: 'Valor do pagamento inválido. Mínimo R$ 1,00.',
        code: 'INVALID_AMOUNT'
      });
    }

    const externalId = `pedido-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    // Monta o payload oficial para a Atenas Pay
    const payload = {
      amount: parseFloat(numAmount.toFixed(2)),
      description: description || 'Assinatura VIP Pamela Lorrany',
      external_id: externalId,
      expiration: 1800, // 30 minutos
      reuse_pending: false
    };

    if (customer && typeof customer === 'object') {
      payload.customer = {
        id: customer.id || `cli-${Date.now()}`,
        name: customer.name || 'Cliente VIP',
        nickname: customer.nickname || '@cliente'
      };
      if (customer.document) {
        payload.customer.document = String(customer.document).replace(/\D/g, '');
      }
    }

    if (product && typeof product === 'object') {
      payload.product = {
        id: product.id || 'vip-30d',
        name: product.name || 'Assinatura VIP'
      };
    }

    // Chamada oficial à API Atenas Pay com User-Agent para proteção Cloudflare
    const response = await fetch('https://atenaspay.com.br/api/pix/create', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      body: JSON.stringify(payload)
    });

    const responseText = await response.text();
    let data;
    try {
      data = JSON.parse(responseText);
    } catch (e) {
      console.error('Resposta não-JSON da Atenas Pay:', responseText);
      return res.status(response.status || 502).json({
        success: false,
        error: `Resposta inesperada do gateway Atenas Pay (${response.status})`,
        raw: responseText
      });
    }

    if (!response.ok || !data.success) {
      console.error('Erro retornado pela Atenas Pay:', data);
      const errorMessage = data.message || data.error || (data.errors && data.errors[0]?.description) || 'Erro ao emitir cobrança PIX na Atenas Pay';
      return res.status(response.status >= 400 ? response.status : 400).json({
        success: false,
        error: errorMessage,
        details: data
      });
    }

    const tx = data.transaction || data;
    const pixCode = tx.pix_copia_cola || tx.copy_paste;

    if (!pixCode) {
      console.error('Transação sem código PIX retornado:', tx);
      return res.status(502).json({
        success: false,
        error: 'O gateway Atenas Pay não retornou o código PIX copia e cola.',
        details: data
      });
    }

    return res.status(200).json({
      success: true,
      id: tx.id,
      identifier: tx.id || tx.txid || tx.external_id,
      amount: tx.amount,
      status: tx.status || 'pending',
      pix_copia_cola: pixCode,
      pix_copy_paste: pixCode,
      pixCode: pixCode,
      qr_code_base64: tx.qr_code_base64 || null,
      expires_at: tx.expires_at,
      transaction: tx
    });
  } catch (err) {
    console.error('Erro interno no servidor ao chamar Atenas Pay:', err);
    return res.status(500).json({
      success: false,
      error: 'Falha de comunicação entre o servidor e a Atenas Pay: ' + err.message
    });
  }
}
