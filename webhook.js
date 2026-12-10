// api/webhook.js
import crypto from 'crypto';

export const config = { api: { bodyParser: false } };

async function getRawBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => (data += chunk));
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || '';

  try {
    const rawBody = await getRawBody(req);
    const signature = req.headers['x-webhook-signature'];

    // Validação HMAC (opcional, mas recomendada)
    if (WEBHOOK_SECRET && signature) {
      const fields = Object.fromEntries(signature.split(',').map(p => p.split('=')));
      const expected = crypto
        .createHmac('sha256', WEBHOOK_SECRET)
        .update(`${fields.t}.${rawBody}`)
        .digest('hex');

      const fresh = Math.abs(Date.now() / 1000 - Number(fields.t)) <= 300;
      const valid =
        fields.v1?.length === expected.length &&
        crypto.timingSafeEqual(Buffer.from(fields.v1, 'hex'), Buffer.from(expected, 'hex'));

      if (!fresh || !valid) {
        return res.status(401).json({ error: 'Assinatura inválida' });
      }
    }

    const body = JSON.parse(rawBody);
    const event = body.event || body.type;

    if (event === 'payment.confirmed') {
      const tx = body.data || body;
      const externalId = tx.external_id || tx.id;
      const amount = tx.amount;
      console.log(`✅ Pagamento confirmado: ${externalId} - R$ ${amount}`);

      // Aqui você pode: enviar e-mail, liberar acesso, salvar no banco, etc.
      // Exemplo: disparar para outro serviço
    }

    return res.status(200).json({ received: true });
  } catch (err) {
    console.error('Webhook erro:', err);
    return res.status(400).json({ error: 'Payload inválido' });
  }
}
