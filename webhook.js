// Vercel Serverless Function: POST /api/pix/webhook
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const signature = req.headers['x-webhook-signature'];
  const webhookSecret = process.env.ATENAS_WEBHOOK_SECRET;

  // Se secret estiver configurado, valida a assinatura HMAC-SHA256
  if (webhookSecret && signature) {
    try {
      const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
      const expectedSignature = crypto
        .createHmac('sha256', webhookSecret)
        .update(rawBody)
        .digest('hex');

      if (signature !== expectedSignature) {
        console.warn('Assinatura do webhook inválida!');
        return res.status(401).json({ error: 'Assinatura inválida' });
      }
    } catch (e) {
      console.error('Erro na validação da assinatura:', e);
    }
  }

  const event = req.body;
  console.log('Webhook Atenas Pay recebido:', event);

  // Trata evento de pagamento confirmado
  if (event.event === 'payment.confirmed' || event.status === 'paid') {
    const transactionId = event.transaction?.id || event.id;
    console.log(`Pagamento aprovado para transação: ${transactionId}`);
    // Aqui você pode atualizar seu banco de dados ou notificar seu bot do Telegram
  }

  return res.status(200).json({ received: true });
}
