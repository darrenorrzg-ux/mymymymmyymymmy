# Pamela Lorrany – checkout PIX SmokePay

Arquivos:
- index.html – a página e a janela de checkout (pede o e-mail e mostra o QR Code)
- api/pix/create.js – gera o PIX na SmokePay
- api/pix/status.js – consulta se o PIX foi pago
- api/pix/webhook.js – recebe o aviso de pagamento da SmokePay

Na Vercel: Settings > Environment Variables
- SMOKEPAY_API_KEY = sua chave da SmokePay (Dashboard > Integracoes > API Keys)
- SMOKEPAY_WEBHOOK_SECRET = segredo do webhook (Dashboard > Integracoes > Webhooks), opcional

Depois de salvar as variáveis, faça um novo deploy (Deployments > Redeploy).
A pasta api precisa estar no GitHub junto com o index.html.
