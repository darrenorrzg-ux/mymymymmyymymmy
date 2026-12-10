// Vercel Serverless Function: POST /api/pix/create
// Gera a cobrança PIX na SmokePay. A chave fica só na Vercel (SMOKEPAY_API_KEY).
const SMOKEPAY_URL = 'https://smokepay.com.br';

// Valores aceitos (os mesmos dos planos da página). Impede que alguém altere o preço no navegador.
const PLANOS = {
  '14.99': '1 mês',
  '27.49': '3 meses',
  '54.49': '6 meses'
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Método não permitido. Utilize POST.' });
  }

  const apiKey = (process.env.SMOKEPAY_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(500).json({
      success: false,
      error: 'A chave da SmokePay não está configurada. Adicione SMOKEPAY_API_KEY em Settings > Environment Variables na Vercel e faça um novo deploy.',
      code: 'MISSING_API_KEY'
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }
  body = body || {};

  const valor = Number(body.amount).toFixed(2);
  const plano = PLANOS[valor];
  if (!plano) {
    return res.status(400).json({ success: false, error: 'Plano inválido.', code: 'INVALID_AMOUNT' });
  }

  const email = String(body.email || '').trim().toLowerCase().slice(0, 128);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, error: 'Informe um e-mail válido.', code: 'INVALID_EMAIL' });
  }

  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host;

  const payload = {
    amount: Number(valor),
    description: `Assinatura VIP - ${plano}`,
    external_id: `pedido-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    expiration: 1800,
    reuse_pending: false,
    customer: { id: email },
    product: { id: `vip-${valor.replace('.', '')}`, name: `Assinatura VIP ${plano}` }
  };
  if (host) payload.webhook_url = `${proto}://${host}/api/pix/webhook`;

  try {
    const response = await fetch(`${SMOKEPAY_URL}/api/pix/create`, {
      method: 'POST',
      headers: { 'x-api-key': apiKey, 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    });

    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch (e) {
      console.error('SmokePay respondeu algo que não é JSON:', response.status, text.slice(0, 500));
      return res.status(502).json({ success: false, error: `Resposta inesperada da SmokePay (${response.status}).` });
    }

    if (!response.ok || data.success === false) {
      console.error('Erro da SmokePay:', response.status, data);
      return res.status(response.status >= 400 ? response.status : 400).json({
        success: false,
        error: data.message || data.error || 'A SmokePay recusou a cobrança.',
        code: data.code
      });
    }

    const tx = data.transaction || data;
    const pixCode = tx.pix_copia_cola || tx.copy_paste;
    if (!pixCode) {
      console.error('SmokePay não retornou o PIX copia e cola:', data);
      return res.status(502).json({ success: false, error: 'A SmokePay não retornou o código PIX.' });
    }

    console.log('PIX criado', { id: tx.id, external_id: payload.external_id, plano, email });

    return res.status(200).json({
      success: true,
      id: tx.id,
      identifier: tx.id || tx.external_id,
      status: tx.status || 'pending',
      pix_copia_cola: pixCode,
      pixCode,
      qr_code_base64: tx.qr_code_base64 || null,
      expires_at: tx.expires_at || null
    });
  } catch (err) {
    console.error('Falha ao chamar a SmokePay:', err);
    return res.status(502).json({ success: false, error: 'Não foi possível falar com a SmokePay. Tente novamente.' });
  }
}
