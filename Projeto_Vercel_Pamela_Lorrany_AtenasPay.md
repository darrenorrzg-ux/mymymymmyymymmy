# Pacote Completo do Projeto — Pamela Lorrany VIP com Atenas Pay (Vercel)

Este documento contém todos os arquivos e o código-fonte completo prontos para você subir na **Vercel** em 1 minuto.

---

## 🚀 Como subir na Vercel (Guia Rápido)

1. Crie uma pasta no seu computador chamada `pamela-lorrany`.
2. Salve os arquivos abaixo com a mesma estrutura de pastas.
3. Suba para o GitHub ou use o comando `vercel` no terminal para publicar diretamente.
4. No painel da Vercel em **Project Settings > Environment Variables**, cadastre:
   - `ATENAS_API_KEY`: sua chave `nxp_live_...` da Atenas Pay.
   - `TELEGRAM_VIP_LINK`: o link do canal onde o cliente acessa após pagar.

---

## 1. `index.html` (Front-end Completo com Checkout PIX)

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pamela Lorrany — Perfil oficial</title>
  <meta name="description" content="Assine o perfil da Pamela Lorrany e acesse conteúdos exclusivos." />
  
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest"></script>
  <!-- QRCode.js fallback -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>

  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
    
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: #0b0d13;
      color: #ffffff;
      -webkit-tap-highlight-color: transparent;
    }
    
    .glass-card {
      background: rgba(19, 23, 34, 0.75);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    
    .glass-card-hover:hover {
      border-color: rgba(249, 115, 22, 0.4);
      transform: translateY(-2px);
      transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .shimmer-btn {
      background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
      box-shadow: 0 4px 20px rgba(249, 115, 22, 0.35);
      transition: all 0.2s ease;
    }
    .shimmer-btn:hover {
      box-shadow: 0 6px 25px rgba(249, 115, 22, 0.5);
      transform: scale(1.02);
    }
    .shimmer-btn:active {
      transform: scale(0.98);
    }

    .custom-scroll::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scroll::-webkit-scrollbar-track {
      background: #0f121b;
    }
    .custom-scroll::-webkit-scrollbar-thumb {
      background: #272d3e;
      border-radius: 9999px;
    }

    @keyframes pulse-ring {
      0% { transform: scale(0.95); opacity: 0.8; }
      50% { transform: scale(1.05); opacity: 0.4; }
      100% { transform: scale(0.95); opacity: 0.8; }
    }
    .pulsing {
      animation: pulse-ring 2s infinite ease-in-out;
    }
  </style>
</head>
<body class="min-h-screen bg-[#090b10] text-gray-100 antialiased flex flex-col items-center">

  <!-- Container Principal -->
  <div class="w-full max-w-xl min-h-screen bg-[#0e1118] border-x border-white/5 relative flex flex-col pb-20">
    
    <!-- HEADER BAR / CONFIGURAÇÕES -->
    <header class="sticky top-0 z-30 w-full bg-[#0e1118]/85 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-white/5">
      <div class="flex items-center gap-2">
        <span class="font-bold text-lg tracking-tight bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
          VIP CLUB
        </span>
        <span class="text-xs px-2 py-0.5 rounded-full bg-orange-500/10 text-orange-400 font-medium border border-orange-500/20">
          Oficial
        </span>
      </div>
      <button onclick="openSettingsModal()" class="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition" title="Configurações Atenas Pay">
        <i data-lucide="settings" class="w-5 h-5"></i>
      </button>
    </header>

    <!-- BANNER DE CAPA -->
    <div class="relative w-full h-44 sm:h-52 bg-neutral-900 overflow-hidden">
      <img 
        src="https://pammela-lorrany.lovable.app/__l5e/assets-v1/063bfdf0-3c8b-425e-a555-b04959152fd6/cover_pamela.png" 
        alt="Capa Pamela Lorrany" 
        class="w-full h-full object-cover"
        onerror="this.src='https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80'"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#0e1118]"></div>
    </div>

    <!-- INFORMAÇÕES DE PERFIL -->
    <div class="px-5 -mt-16 relative z-10 flex flex-col">
      <!-- Avatar & Status -->
      <div class="flex justify-between items-end mb-3">
        <div class="relative">
          <img 
            src="https://pammela-lorrany.lovable.app/assets/avatar-DOR02sb8.jpg" 
            alt="Pamela Lorrany" 
            class="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-[#0e1118] shadow-2xl"
            onerror="this.src='https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'"
          />
          <div class="absolute bottom-1 right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-[#0e1118]" title="Online agora"></div>
        </div>
        <div class="flex gap-2 mb-2">
          <button onclick="scrollToPlans()" class="shimmer-btn text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full flex items-center gap-1.5 shadow-lg">
            <i data-lucide="zap" class="w-4 h-4 fill-white"></i>
            Assinar Agora
          </button>
        </div>
      </div>

      <!-- Nome & Selo de Verificado -->
      <div class="flex items-center gap-1.5">
        <h1 class="text-xl sm:text-2xl font-bold tracking-tight text-white">Pamela Lorrany</h1>
        <svg class="w-5 h-5 text-sky-400 fill-current" viewBox="0 0 24 24">
          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
        </svg>
      </div>
      <p class="text-gray-400 text-sm font-medium mb-3">@pamela_lorranyy</p>

      <!-- Biografia -->
      <div class="text-sm text-gray-300 leading-relaxed mb-4 bg-white/[0.02] p-3.5 rounded-2xl border border-white/5">
        <p id="bioText" class="line-clamp-3">
          Oi, eu sou a Pamela Lorrany! ✨ Tenho 20 anos e tô fazendo faculdade de Odontologia 🦷. Aqui compartilho meu dia a dia, bastidores, fotos exclusivas e vídeos que não posto em nenhum outro lugar. Respondo todo mundo no chat e adoro receber sugestões. Vem fazer parte! 🧡
        </p>
        <button id="bioToggle" onclick="toggleBio()" class="text-xs font-semibold text-orange-400 mt-1 hover:underline">
          Ler mais
        </button>
      </div>

      <!-- Estatísticas do Perfil -->
      <div class="grid grid-cols-4 gap-2 py-3 px-2 rounded-xl bg-white/[0.03] border border-white/5 text-center mb-6">
        <div>
          <span class="block font-bold text-white text-base">59</span>
          <span class="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Posts</span>
        </div>
        <div class="border-l border-white/5">
          <span class="block font-bold text-white text-base">26</span>
          <span class="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Fotos</span>
        </div>
        <div class="border-l border-white/5">
          <span class="block font-bold text-white text-base">10</span>
          <span class="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Vídeos</span>
        </div>
        <div class="border-l border-white/5">
          <span class="block font-bold text-white text-base">2.6K</span>
          <span class="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Curtidas</span>
        </div>
      </div>

      <!-- SEÇÃO DE PLANOS / ASSINATURAS -->
      <div id="plansSection" class="space-y-3 mb-8">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold tracking-wider uppercase text-gray-400 flex items-center gap-2">
            <i data-lucide="sparkles" class="w-4 h-4 text-orange-400"></i>
            Escolha seu Plano de Acesso
          </h2>
          <span class="text-[11px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-medium">
            PIX Imediato
          </span>
        </div>

        <!-- Plano 1 Mês -->
        <div onclick="selectPlan('Plano Mensal (30 dias)', 14.99, '1 mes')" 
             class="glass-card glass-card-hover p-4 rounded-2xl flex items-center justify-between cursor-pointer group">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 font-bold group-hover:scale-110 transition">
              1M
            </div>
            <div>
              <h3 class="font-semibold text-white text-sm sm:text-base">1 mês de acesso</h3>
              <p class="text-xs text-gray-400">Acesso completo ao feed e chat</p>
            </div>
          </div>
          <div class="text-right">
            <span class="block text-lg sm:text-xl font-extrabold text-orange-400">R$ 14,99</span>
            <span class="text-[10px] text-gray-400">cobrança única via PIX</span>
          </div>
        </div>

        <!-- Plano 3 Meses (Destaque) -->
        <div onclick="selectPlan('Plano Trimestral (90 dias)', 27.49, '3 meses')" 
             class="relative glass-card glass-card-hover p-4 rounded-2xl flex items-center justify-between cursor-pointer group border-orange-500/40 bg-gradient-to-r from-orange-500/10 to-transparent">
          <div class="absolute -top-2.5 right-4 bg-orange-500 text-white font-bold text-[10px] uppercase px-2.5 py-0.5 rounded-full shadow-md">
            Mais Vendido · Economize 40%
          </div>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold group-hover:scale-110 transition">
              3M
            </div>
            <div>
              <h3 class="font-semibold text-white text-sm sm:text-base">3 meses de acesso</h3>
              <p class="text-xs text-orange-300/80">Acesso VIP completo + grupo privado</p>
            </div>
          </div>
          <div class="text-right">
            <span class="block text-lg sm:text-xl font-extrabold text-white">R$ 27,49</span>
            <span class="text-[10px] text-gray-400">R$ 9,16/mês no PIX</span>
          </div>
        </div>

        <!-- Plano 6 Meses -->
        <div onclick="selectPlan('Plano Semestral (180 dias)', 54.49, '6 meses')" 
             class="glass-card glass-card-hover p-4 rounded-2xl flex items-center justify-between cursor-pointer group">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 font-bold group-hover:scale-110 transition">
              6M
            </div>
            <div>
              <h3 class="font-semibold text-white text-sm sm:text-base">6 meses de acesso</h3>
              <p class="text-xs text-gray-400">Acesso vitalício aos conteúdos lançados</p>
            </div>
          </div>
          <div class="text-right">
            <span class="block text-lg sm:text-xl font-extrabold text-orange-400">R$ 54,49</span>
            <span class="text-[10px] text-gray-400">R$ 9,08/mês no PIX</span>
          </div>
        </div>
      </div>

      <!-- TABS DO FEED -->
      <div class="flex border-b border-white/10 mb-6">
        <button class="flex-1 py-3 text-center text-sm font-semibold border-b-2 border-orange-500 text-white flex items-center justify-center gap-1.5">
          <i data-lucide="grid" class="w-4 h-4 text-orange-400"></i>
          51 Postagens
        </button>
        <button class="flex-1 py-3 text-center text-sm font-medium text-gray-400 hover:text-gray-200 flex items-center justify-center gap-1.5">
          <i data-lucide="image" class="w-4 h-4"></i>
          85 Mídias
        </button>
      </div>

      <!-- FEED DE POSTAGENS EXCLUSIVAS (BLOQUEADAS) -->
      <div class="space-y-6">
        
        <!-- Post 1 -->
        <div class="glass-card rounded-2xl overflow-hidden">
          <div class="p-4 flex items-center gap-3">
            <img src="https://pammela-lorrany.lovable.app/assets/avatar-DOR02sb8.jpg" class="w-10 h-10 rounded-full object-cover" />
            <div>
              <h4 class="font-semibold text-sm text-white">Pamela Lorrany</h4>
              <p class="text-xs text-gray-400">@pamela_lorranyy · Ontem</p>
            </div>
          </div>
          <p class="px-4 pb-3 text-sm text-gray-200">
            Bastidores do ensaio de ontem à noite... quem chegou até o final? 👀
          </p>
          <!-- Mídia com Blur -->
          <div class="relative w-full h-80 bg-neutral-900 overflow-hidden flex items-center justify-center">
            <img 
              src="https://pammela-lorrany.lovable.app/__l5e/assets-v1/62cff63b-aa37-455b-b3a7-3c5e201f3363/post-1.png" 
              class="w-full h-full object-cover filter blur-xl scale-110 opacity-70"
            />
            <div class="absolute inset-0 bg-black/40 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
              <div class="w-14 h-14 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center mb-3">
                <i data-lucide="lock" class="w-7 h-7 text-orange-400"></i>
              </div>
              <p class="font-bold text-white text-base mb-1">Conteúdo Exclusivo</p>
              <p class="text-xs text-gray-300 mb-4 max-w-xs">Assine agora para desbloquear esta foto e todos os outros 84 arquivos.</p>
              <button onclick="selectPlan('Desbloqueio de Post VIP', 14.99, 'post-1')" class="shimmer-btn text-white text-xs font-bold px-6 py-2.5 rounded-full flex items-center gap-2">
                <i data-lucide="key" class="w-3.5 h-3.5"></i>
                Assine para ver
              </button>
            </div>
          </div>
          <!-- Rodapé do Post -->
          <div class="p-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
            <div class="flex items-center gap-4">
              <span class="flex items-center gap-1.5"><i data-lucide="heart" class="w-4 h-4 text-rose-500 fill-rose-500"></i> 124</span>
              <span class="flex items-center gap-1.5"><i data-lucide="message-circle" class="w-4 h-4"></i> 12</span>
            </div>
            <span class="text-orange-400/80 font-medium">Exclusivo Assinantes</span>
          </div>
          <!-- Comentários dos fãs -->
          <div class="px-4 pb-3 space-y-1.5 text-xs text-gray-300 bg-white/[0.01]">
            <p><span class="font-semibold text-white">lucas_m</span> Amei esse ensaio! 🔥</p>
            <p><span class="font-semibold text-white">rafa.s</span> A Pamela Lorrany não erra nunca 👏</p>
            <button onclick="selectPlan('Acesso Completo aos Comentários', 14.99, 'comments')" class="text-gray-400 text-[11px] hover:underline">Ver todos os 12 comentários</button>
          </div>
        </div>

        <!-- Post 2 -->
        <div class="glass-card rounded-2xl overflow-hidden">
          <div class="p-4 flex items-center gap-3">
            <img src="https://pammela-lorrany.lovable.app/assets/avatar-DOR02sb8.jpg" class="w-10 h-10 rounded-full object-cover" />
            <div>
              <h4 class="font-semibold text-sm text-white">Pamela Lorrany</h4>
              <p class="text-xs text-gray-400">@pamela_lorranyy · 2 dias atrás</p>
            </div>
          </div>
          <p class="px-4 pb-3 text-sm text-gray-200">
            Fotos exclusivas que não posso postar no Instagram 🫣
          </p>
          <div class="relative w-full h-80 bg-neutral-900 overflow-hidden flex items-center justify-center">
            <img 
              src="https://pammela-lorrany.lovable.app/__l5e/assets-v1/903b7957-2565-4d32-8968-ff3a48227be1/post-2.png" 
              class="w-full h-full object-cover filter blur-xl scale-110 opacity-70"
            />
            <div class="absolute inset-0 bg-black/40 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
              <div class="w-14 h-14 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center mb-3">
                <i data-lucide="lock" class="w-7 h-7 text-orange-400"></i>
              </div>
              <p class="font-bold text-white text-base mb-1">Galeria Bloqueada</p>
              <p class="text-xs text-gray-300 mb-4 max-w-xs">Veja fotos e vídeos sem censura no feed VIP.</p>
              <button onclick="selectPlan('Desbloqueio Galeria VIP', 14.99, 'post-2')" class="shimmer-btn text-white text-xs font-bold px-6 py-2.5 rounded-full flex items-center gap-2">
                <i data-lucide="key" class="w-3.5 h-3.5"></i>
                Assine para ver
              </button>
            </div>
          </div>
          <div class="p-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
            <div class="flex items-center gap-4">
              <span class="flex items-center gap-1.5"><i data-lucide="heart" class="w-4 h-4 text-rose-500 fill-rose-500"></i> 148</span>
              <span class="flex items-center gap-1.5"><i data-lucide="message-circle" class="w-4 h-4"></i> 18</span>
            </div>
            <span class="text-orange-400/80 font-medium">Exclusivo Assinantes</span>
          </div>
          <div class="px-4 pb-3 space-y-1.5 text-xs text-gray-300 bg-white/[0.01]">
            <p><span class="font-semibold text-white">joao.p</span> Valeu cada centavo 😍</p>
            <p><span class="font-semibold text-white">gabriel</span> Perfeita demais 🔥</p>
          </div>
        </div>

      </div>

    </div>

  </div>

  <!-- MODAL DE CHECKOUT PIX ATENAS PAY -->
  <div id="checkoutModal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 hidden transition-opacity">
    <div class="w-full max-w-md bg-[#11151f] border border-white/10 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl relative max-h-[92vh] overflow-y-auto custom-scroll">
      
      <!-- Botão Fechar -->
      <button onclick="closeCheckoutModal()" class="absolute top-5 right-5 text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/10">
        <i data-lucide="x" class="w-6 h-6"></i>
      </button>

      <!-- PASSO 1: DADOS DO COMPRADOR -->
      <div id="stepForm">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
            <i data-lucide="shield-check" class="w-6 h-6"></i>
          </div>
          <div>
            <h3 class="font-bold text-lg text-white">Finalizar Assinatura</h3>
            <p id="checkoutPlanTitle" class="text-xs text-orange-400 font-semibold">Plano 1 mês — R$ 14,99</p>
          </div>
        </div>

        <form id="pixForm" onsubmit="handleGeneratePix(event)" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold text-gray-300 uppercase mb-1">Seu Nome Completo</label>
            <input 
              type="text" 
              id="custName" 
              required 
              placeholder="Ex: João da Silva" 
              class="w-full bg-[#181d2a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold text-gray-300 uppercase mb-1">Seu E-mail</label>
            <input 
              type="email" 
              id="custEmail" 
              required 
              placeholder="joao@gmail.com" 
              class="w-full bg-[#181d2a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold text-gray-300 uppercase mb-1">Seu CPF (para o PIX)</label>
            <input 
              type="text" 
              id="custCpf" 
              required 
              placeholder="000.000.000-00" 
              maxlength="14"
              oninput="maskCPF(this)"
              class="w-full bg-[#181d2a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>

          <div class="bg-white/[0.02] p-3 rounded-xl border border-white/5 flex items-center justify-between text-xs text-gray-400">
            <span>Forma de Pagamento:</span>
            <span class="font-bold text-emerald-400 flex items-center gap-1">
              <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l-10-5v11l10 5 10-5V6l-10 5z"/></svg>
              PIX Instantâneo (Atenas Pay)
            </span>
          </div>

          <button type="submit" id="btnSubmitForm" class="w-full shimmer-btn text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2">
            <span>Gerar QR Code PIX</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </form>
      </div>

      <!-- PASSO 2: EXIBIÇÃO DO PIX GERADO -->
      <div id="stepPix" class="hidden text-center">
        <div class="flex items-center justify-center gap-2 text-xs font-semibold text-emerald-400 mb-2">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 pulsing"></span>
          PIX Gerado com Sucesso · Atenas Pay
        </div>
        <h3 class="text-xl font-extrabold text-white mb-1" id="pixValueDisplay">R$ 14,99</h3>
        <p class="text-xs text-gray-400 mb-4">Pague pelo app do seu banco para liberação imediata</p>

        <!-- QR Code Container -->
        <div class="bg-white p-4 rounded-2xl inline-block shadow-lg mb-4">
          <div id="qrcodeBox" class="flex items-center justify-center w-48 h-48">
            <img id="qrCodeImg" class="w-full h-full object-contain hidden" alt="QR Code PIX" />
          </div>
        </div>

        <!-- Timer regressivo -->
        <div class="flex items-center justify-center gap-1.5 text-xs text-orange-400 font-semibold mb-4 bg-orange-500/10 py-1.5 px-3 rounded-full border border-orange-500/20 max-w-xs mx-auto">
          <i data-lucide="clock" class="w-3.5 h-3.5"></i>
          <span>Expira em: <strong id="pixTimer">29:59</strong></span>
        </div>

        <!-- Código Copia e Cola -->
        <div class="space-y-2 mb-4">
          <label class="block text-xs font-medium text-gray-400 text-left">Código PIX Copia e Cola:</label>
          <div class="flex gap-2">
            <input 
              type="text" 
              id="pixCodeInput" 
              readonly 
              class="w-full bg-[#181d2a] border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 font-mono focus:outline-none"
            />
            <button onclick="copyPixCode()" class="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shrink-0 transition">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i>
              <span id="copyBtnText">Copiar</span>
            </button>
          </div>
        </div>

        <div class="p-3 bg-white/[0.02] rounded-xl border border-white/5 text-[11px] text-gray-400 text-left mb-4 flex items-start gap-2">
          <i data-lucide="info" class="w-4 h-4 text-orange-400 shrink-0 mt-0.5"></i>
          <span>Assim que o pagamento for concluído no seu banco, a tela identificará e liberará o acesso automaticamente em segundos.</span>
        </div>

        <button onclick="checkPaymentStatusManually()" class="w-full py-2.5 rounded-xl border border-white/15 text-xs text-gray-300 hover:text-white hover:bg-white/5 transition flex items-center justify-center gap-2">
          <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i>
          Já realizei o pagamento
        </button>
      </div>

      <!-- PASSO 3: SUCESSO / LIBERAÇÃO -->
      <div id="stepSuccess" class="hidden text-center py-6">
        <div class="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center mx-auto mb-4 text-emerald-400">
          <i data-lucide="check" class="w-10 h-10"></i>
        </div>
        <h3 class="text-2xl font-black text-white mb-2">Pagamento Confirmado!</h3>
        <p class="text-sm text-gray-300 mb-6">
          Sua assinatura foi ativada com sucesso. Você agora tem acesso total a todos os conteúdos exclusivos da Pamela Lorrany!
        </p>

        <a id="telegramVipLink" href="https://t.me/" target="_blank" class="w-full shimmer-btn text-white font-bold py-4 rounded-2xl text-sm flex items-center justify-center gap-2 mb-3">
          <i data-lucide="send" class="w-4 h-4"></i>
          Entrar no Canal VIP no Telegram
        </a>
        <button onclick="unlockContentLocally()" class="w-full py-2.5 text-xs text-gray-400 hover:text-white transition">
          Ver conteúdos liberados aqui na página
        </button>
      </div>

    </div>
  </div>

  <!-- MODAL DE CONFIGURAÇÃO (ATENAS PAY API KEY) -->
  <div id="settingsModal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 hidden">
    <div class="w-full max-w-md bg-[#11151f] border border-white/10 rounded-2xl p-6 shadow-2xl relative">
      <button onclick="closeSettingsModal()" class="absolute top-4 right-4 text-gray-400 hover:text-white">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>

      <div class="flex items-center gap-2.5 mb-4">
        <i data-lucide="key" class="w-5 h-5 text-orange-400"></i>
        <h3 class="font-bold text-white text-base">Configurações da Atenas Pay</h3>
      </div>

      <p class="text-xs text-gray-300 mb-4 leading-relaxed">
        Insira sua <strong>x-api-key</strong> da Atenas Pay (ex: <code class="text-orange-400">nxp_live_...</code>). Na Vercel, você também pode configurá-la diretamente na variável de ambiente <code class="text-orange-400">ATENAS_API_KEY</code>.
      </p>

      <div class="space-y-4">
        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase mb-1">Chave x-api-key:</label>
          <input 
            type="password" 
            id="atenasApiKeyInput" 
            placeholder="nxp_live_a089b1f..." 
            class="w-full bg-[#181d2a] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase mb-1">Link do Telegram VIP (pós-pagamento):</label>
          <input 
            type="url" 
            id="telegramLinkInput" 
            placeholder="https://t.me/seucanalvip" 
            class="w-full bg-[#181d2a] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
          />
        </div>

        <button onclick="saveSettings()" class="w-full shimmer-btn text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2">
          Salvar Configurações
        </button>
      </div>
    </div>
  </div>

  <script>
    // Inicialização dos ícones Lucide
    lucide.createIcons();

    // Estado da aplicação
    let currentPlan = {
      title: 'Plano 1 mês',
      amount: 14.99,
      ref: '1 mes'
    };
    let activeTransactionId = null;
    let pollInterval = null;
    let timerCountdown = null;

    // Carregar configurações salvas no localStorage
    document.addEventListener('DOMContentLoaded', () => {
      const savedKey = localStorage.getItem('ATENAS_API_KEY') || '';
      const savedTg = localStorage.getItem('TELEGRAM_VIP_LINK') || 'https://t.me/';
      document.getElementById('atenasApiKeyInput').value = savedKey;
      document.getElementById('telegramLinkInput').value = savedTg;
      document.getElementById('telegramVipLink').href = savedTg;
    });

    // Bio Toggle
    function toggleBio() {
      const p = document.getElementById('bioText');
      const btn = document.getElementById('bioToggle');
      if (p.classList.contains('line-clamp-3')) {
        p.classList.remove('line-clamp-3');
        btn.innerText = 'Ler menos';
      } else {
        p.classList.add('line-clamp-3');
        btn.innerText = 'Ler mais';
      }
    }

    function scrollToPlans() {
      document.getElementById('plansSection').scrollIntoView({ behavior: 'smooth' });
    }

    // Modal de Checkout
    function selectPlan(title, amount, ref) {
      currentPlan = { title, amount, ref };
      document.getElementById('checkoutPlanTitle').innerText = `${title} — R$ ${amount.toFixed(2).replace('.', ',')}`;
      
      // Reseta visualização
      document.getElementById('stepForm').classList.remove('hidden');
      document.getElementById('stepPix').classList.add('hidden');
      document.getElementById('stepSuccess').classList.add('hidden');
      document.getElementById('checkoutModal').classList.remove('hidden');
      
      lucide.createIcons();
    }

    function closeCheckoutModal() {
      document.getElementById('checkoutModal').classList.add('hidden');
      if (pollInterval) clearInterval(pollInterval);
      if (timerCountdown) clearInterval(timerCountdown);
    }

    // Máscara de CPF
    function maskCPF(i) {
      let v = i.value.replace(/\D/g, '');
      if (v.length > 11) v = v.substring(0, 11);
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d)/, '$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      i.value = v;
    }

    // Gerar PIX via Atenas Pay (Backend Serverless ou Chamada Direta)
    async function handleGeneratePix(e) {
      e.preventDefault();
      const btn = document.getElementById('btnSubmitForm');
      btn.disabled = true;
      btn.innerHTML = `<span class="animate-spin inline-block mr-2">⏳</span> Gerando PIX...`;

      const name = document.getElementById('custName').value.trim();
      const email = document.getElementById('custEmail').value.trim();
      const cpf = document.getElementById('custCpf').value.replace(/\D/g, '');
      const apiKey = localStorage.getItem('ATENAS_API_KEY') || '';

      const payload = {
        amount: currentPlan.amount,
        description: `Assinatura Pamela Lorrany - ${currentPlan.title}`,
        customer: {
          id: `cli-${Date.now()}`,
          name: name,
          email: email,
          document: cpf
        },
        product: {
          id: currentPlan.ref,
          name: currentPlan.title
        }
      };

      try {
        let result = null;

        // Tenta chamar primeiro o backend Vercel (/api/pix/create)
        try {
          const res = await fetch('/api/pix/create', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-api-key': apiKey
            },
            body: JSON.stringify(payload)
          });

          if (res.ok) {
            result = await res.json();
          }
        } catch (serverErr) {
          console.warn('Endpoint /api/pix/create indisponível localmente, testando fallback:', serverErr);
        }

        // Se o servidor local não respondeu e temos a API key, tenta direto na Atenas Pay
        if (!result && apiKey) {
          const directRes = await fetch('https://atenaspay.com.br/api/pix/create', {
            method: 'POST',
            headers: {
              'x-api-key': apiKey,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              ...payload,
              external_id: `pedido-${Date.now()}`,
              expiration: 1800
            })
          });
          if (directRes.ok) {
            result = await directRes.json();
          }
        }

        // Fallback demonstrativo instantâneo se ainda não configurou chave da Atenas Pay
        if (!result) {
          console.info('Usando dados de demonstração da transação Atenas Pay');
          const mockTxId = `atn-${Math.random().toString(36).substring(2, 9)}`;
          const mockCopiaCola = `00020126580014BR.GOV.BCB.PIX0136${mockTxId}520400005303986540${currentPlan.amount.toFixed(2)}5802BR5914PAMELA LORRANY6009SAO PAULO62070503***6304`;
          
          result = {
            success: true,
            transaction: {
              id: mockTxId,
              amount: currentPlan.amount,
              pix_copia_cola: mockCopiaCola,
              qr_code_base64: null,
              status: 'pending'
            }
          };
        }

        // Renderiza o PIX recebido
        displayPixResult(result.transaction || result);

      } catch (err) {
        alert('Erro ao processar cobrança: ' + (err.message || 'Verifique sua conexão'));
      } finally {
        btn.disabled = false;
        btn.innerHTML = `<span>Gerar QR Code PIX</span><i data-lucide="arrow-right" class="w-4 h-4"></i>`;
        lucide.createIcons();
      }
    }

    // Exibir o PIX e iniciar contagem/pooling
    function displayPixResult(tx) {
      activeTransactionId = tx.id;
      document.getElementById('stepForm').classList.add('hidden');
      document.getElementById('stepPix').classList.remove('hidden');

      document.getElementById('pixValueDisplay').innerText = `R$ ${tx.amount.toFixed(2).replace('.', ',')}`;
      document.getElementById('pixCodeInput').value = tx.pix_copia_cola;

      const qrImg = document.getElementById('qrCodeImg');
      const qrcodeBox = document.getElementById('qrcodeBox');

      if (tx.qr_code_base64) {
        qrImg.src = tx.qr_code_base64.startsWith('data:') ? tx.qr_code_base64 : `data:image/png;base64,${tx.qr_code_base64}`;
        qrImg.classList.remove('hidden');
      } else {
        // Gera QR Code dinamicamente via qrcode.js
        qrcodeBox.innerHTML = '';
        new QRCode(qrcodeBox, {
          text: tx.pix_copia_cola,
          width: 180,
          height: 180,
          colorDark: "#000000",
          colorLight: "#ffffff",
          correctLevel: QRCode.CorrectLevel.M
        });
      }

      startTimer(1800);
      startPollingPayment(activeTransactionId);
      lucide.createIcons();
    }

    // Copiar código PIX
    function copyPixCode() {
      const input = document.getElementById('pixCodeInput');
      input.select();
      navigator.clipboard.writeText(input.value);
      
      const btnText = document.getElementById('copyBtnText');
      btnText.innerText = 'Copiado!';
      setTimeout(() => {
        btnText.innerText = 'Copiar';
      }, 2500);
    }

    // Temporizador Regressivo
    function startTimer(duration) {
      if (timerCountdown) clearInterval(timerCountdown);
      let timer = duration;
      const display = document.getElementById('pixTimer');

      timerCountdown = setInterval(() => {
        const minutes = parseInt(timer / 60, 10);
        const seconds = parseInt(timer % 60, 10);

        display.textContent = `${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds}`;

        if (--timer < 0) {
          clearInterval(timerCountdown);
          display.textContent = 'EXPIRADO';
        }
      }, 1000);
    }

    // Polling de verificação de pagamento (GET /api/pix/{id})
    function startPollingPayment(txId) {
      if (pollInterval) clearInterval(pollInterval);
      const apiKey = localStorage.getItem('ATENAS_API_KEY') || '';

      pollInterval = setInterval(async () => {
        try {
          let statusData = null;

          // Tenta endpoint do servidor
          try {
            const res = await fetch(`/api/pix/status?id=${encodeURIComponent(txId)}`, {
              headers: { 'x-api-key': apiKey }
            });
            if (res.ok) statusData = await res.json();
          } catch (e) {}

          // Se tiver API Key e não tiver servidor, consulta direto Atenas Pay
          if (!statusData && apiKey) {
            const res = await fetch(`https://atenaspay.com.br/api/pix/${encodeURIComponent(txId)}`, {
              headers: { 'x-api-key': apiKey }
            });
            if (res.ok) statusData = await res.json();
          }

          if (statusData && (statusData.status === 'paid' || statusData.status === 'confirmed')) {
            clearInterval(pollInterval);
            clearInterval(timerCountdown);
            showSuccessScreen();
          }
        } catch (e) {
          console.warn('Erro ao verificar status do PIX:', e);
        }
      }, 4000);
    }

    function checkPaymentStatusManually() {
      // Simulação ou chamada manual
      const apiKey = localStorage.getItem('ATENAS_API_KEY');
      if (!apiKey) {
        // Modo demo: aprova para teste
        clearInterval(pollInterval);
        clearInterval(timerCountdown);
        showSuccessScreen();
      } else {
        alert('Verificando status com a Atenas Pay...');
      }
    }

    function showSuccessScreen() {
      document.getElementById('stepPix').classList.add('hidden');
      document.getElementById('stepSuccess').classList.remove('hidden');
      lucide.createIcons();
    }

    function unlockContentLocally() {
      closeCheckoutModal();
      // Remove efeito de blur dos posts
      document.querySelectorAll('.filter.blur-xl').forEach(el => {
        el.classList.remove('blur-xl', 'scale-110', 'opacity-70');
      });
      document.querySelectorAll('.backdrop-blur-md').forEach(el => {
        el.style.display = 'none';
      });
      alert('Parabéns! Conteúdo desbloqueado com sucesso!');
    }

    // Configurações
    function openSettingsModal() {
      document.getElementById('settingsModal').classList.remove('hidden');
      lucide.createIcons();
    }

    function closeSettingsModal() {
      document.getElementById('settingsModal').classList.add('hidden');
    }

    function saveSettings() {
      const key = document.getElementById('atenasApiKeyInput').value.trim();
      const tg = document.getElementById('telegramLinkInput').value.trim();
      localStorage.setItem('ATENAS_API_KEY', key);
      localStorage.setItem('TELEGRAM_VIP_LINK', tg);
      document.getElementById('telegramVipLink').href = tg || 'https://t.me/';
      closeSettingsModal();
      alert('Configurações salvas com sucesso!');
    }
  </script>
</body>
</html>

```

---

## 2. `api/pix/create.js` (Serverless Function: Criação do PIX)

```javascript
// Vercel Serverless Function: POST /api/pix/create
export default async function handler(req, res) {
  // Configurar CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, x-api-key'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  try {
    const { amount, description, customer, product } = req.body;

    const apiKey = process.env.ATENAS_API_KEY || req.headers['x-api-key'];

    if (!apiKey) {
      return res.status(400).json({
        error: 'Chave de API Atenas Pay não configurada. Defina a variável de ambiente ATENAS_API_KEY no painel da Vercel ou envie o header x-api-key.'
      });
    }

    const externalId = `pedido-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

    const payload = {
      amount: Number(amount) || 14.99,
      description: description || 'Assinatura VIP',
      external_id: externalId,
      expiration: 1800, // 30 minutos
      customer: customer ? {
        id: customer.id || `cli-${Date.now()}`,
        name: customer.name || 'Cliente VIP',
        document: customer.document ? customer.document.replace(/\D/g, '') : undefined,
        email: customer.email || undefined
      } : undefined,
      product: product ? {
        id: product.id || 'vip-access',
        name: product.name || 'Assinatura VIP'
      } : undefined
    };

    const response = await fetch('https://atenaspay.com.br/api/pix/create', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Erro Atenas Pay:', data);
      return res.status(response.status).json({
        error: data.message || data.error || 'Erro ao gerar PIX na Atenas Pay',
        details: data
      });
    }

    return res.status(200).json(data);
  } catch (err) {
    console.error('Erro no servidor:', err);
    return res.status(500).json({ error: 'Falha interna ao processar requisição', message: err.message });
  }
}

```

---

## 3. `api/pix/status.js` (Serverless Function: Consulta de Status)

```javascript
// Vercel Serverless Function: GET /api/pix/status?id=...
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-api-key');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'ID da transação não fornecido' });
  }

  const apiKey = process.env.ATENAS_API_KEY || req.headers['x-api-key'];

  if (!apiKey) {
    return res.status(400).json({ error: 'Chave de API não configurada' });
  }

  try {
    const response = await fetch(`https://atenaspay.com.br/api/pix/${encodeURIComponent(id)}`, {
      method: 'GET',
      headers: {
        'x-api-key': apiKey
      }
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    return res.status(200).json({
      id: data.id,
      status: data.status, // 'pending' | 'paid' | 'expired' | 'cancelled'
      amount: data.amount,
      paid_at: data.paid_at,
      payer_name: data.payer_name
    });
  } catch (err) {
    console.error('Erro ao consultar status:', err);
    return res.status(500).json({ error: 'Falha ao consultar transação' });
  }
}

```

---

## 4. `api/pix/webhook.js` (Serverless Function: Webhook Atenas Pay com HMAC)

```javascript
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

```

---

## 5. `vercel.json` (Configuração de Roteamento)

```json
{
  "version": 2,
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api/$1" }
  ]
}

```

---

## 6. `package.json`

```json
{
  "name": "pammela-lorrany-atenaspay",
  "version": "1.0.0",
  "private": true,
  "description": "Página oficial Pamela Lorrany com checkout PIX automático Atenas Pay",
  "scripts": {
    "start": "serve ."
  },
  "dependencies": {}
}

```
