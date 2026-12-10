// Vercel Serverless Function: POST /api/pix/webhook
// Recebe o aviso de pagamento da SmokePay (assinado com HMAC-SHA256 no header x-webhook-signature).
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const secret = process.env.SMOKEPAY_WEBHOOK_SECRET;
  const signature = String(req.headers['x-webhook-signature'] || '');
  const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});

  if (secret) {
    const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      console.warn('Webhook SmokePay com assinatura inválida');
      return res.status(401).json({ error: 'Assinatura inválida' });
    }
  }

  const event = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const tx = event.transaction || event.data || event;
  if (event.event === 'payment.confirmed' || event.event === 'payment.paid' || tx.status === 'paid') {
    console.log('Pagamento confirmado na SmokePay:', tx.id, tx.external_id, tx.amount);
    // Aqui você pode liberar o acesso do cliente.
  }

  return res.status(200).json({ received: true });
}
