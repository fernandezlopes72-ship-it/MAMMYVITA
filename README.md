# MamyVitta — Quiz Funnel & Oferta Digital

Funil interativo de introdução alimentar infantil da **MamyVitta**, composto por tela de boas-vindas, quiz com 7 perguntas de pontuação determinística, página de resultado personalizado para 4 perfis, página de oferta do eBook **500 Receitas para Introdução Alimentar** (R$ 19,90) com os 4 materiais bônus ilustrados e rastreamento configurável via Meta Pixel e Google Analytics 4.

## Tecnologias

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Lucide React + Motion

## Configuração de Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (baseado em `.env.example`):

```env
# URL real da plataforma de pagamento (ex.: Kiwify, Hotmart, Eduzz, Stripe)
VITE_CHECKOUT_URL="https://seu-checkout-aqui.com"

# Opcional: ID do Meta Pixel (apenas números)
VITE_META_PIXEL_ID="123456789012345"

# Opcional: ID de medição do Google Analytics 4
VITE_GA4_MEASUREMENT_ID="G-XXXXXXXXXX"
```

### Eventos de Rastreamento

- `PageView`: disparado ao carregar e ao navegar entre etapas do funil.
- `QuizStart`: disparado ao clicar em **COMEÇAR AGORA**.
- `QuizComplete`: disparado ao concluir a 7ª pergunta com o perfil identificado.
- `ViewContent`: disparado ao acessar a página de oferta.
- `InitiateCheckout`: disparado ao clicar no botão **QUERO MINHAS 500 RECEITAS!**.
- `Purchase`: disparado **exclusivamente** quando há retorno confirmado da plataforma de pagamento na URL de obrigado (ex.: `https://seusite.vercel.app/?compra=confirmada&tx=ID_DA_TRANSACAO`). Não é disparado no clique de checkout.

### Atalhos úteis de URL

- `/` — Funil completo de produção (Início → 7 Perguntas → Resultado → Oferta)
- `/?view=oferta` — Abre diretamente a página de oferta
- `/?view=tudo` — Abre todas as seções em rolagem contínua
- `/?preview=1` — Exibe a barra de comparação de paletas e fundos animados

## Como Executar Localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse `http://localhost:3000`.

## Como Publicar na Vercel

1. Envie o repositório para o GitHub, GitLab ou Bitbucket (ou utilize a Vercel CLI com `npx vercel`).
2. Na Vercel, clique em **Add New Project** e selecione o repositório.
3. O arquivo `vercel.json` já define automaticamente:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Em **Environment Variables**, cadastre `VITE_CHECKOUT_URL`, `VITE_META_PIXEL_ID` e `VITE_GA4_MEASUREMENT_ID`.
5. Clique em **Deploy**.
