# Guia de Configurações Necessárias — Uso Creative Store (`@usocreativestore`)

Este documento reúne todas as chaves, contas, dados comerciais e configurações técnicas necessárias para operar o projeto localmente e evoluí-lo do **modo protótipo validado** para **produção real com clientes**.

---

## 1. Status Atual das Integrações

| Módulo | Como está no Protótipo Atual | O que falta para Produção Real |
| :--- | :--- | :--- |
| **Hospedagem Web** | Publicado no GitHub Pages (`store-preview-app`) | Apontar domínio próprio da loja (opcional, ex: `usocreativestore.com.br`) |
| **Geração de Imagem IA** | Código integrado (OpenAI `gpt-image-1` e Gemini), operando em fallback local sem custos | Publicar o Proxy Worker com `OPENAI_API_KEY` (ou `GEMINI_API_KEY`) e preencher `VITE_AI_PROXY_URL` |
| **Frete (Onlog & Sedex)** | Simulador calibrado por faixa postal de CEP e peso real do carrinho (`src/utils/shipping.js`) | Token da API Onlog + CEP exato de origem em Fortaleza/CE + prazo de confecção |
| **Pagamento (Mercado Pago)** | Simulador visual de Pix (QR Code + Copia e Cola) e Cartão com validação de campos | `PUBLIC_KEY` e `ACCESS_TOKEN` do Mercado Pago + rota de criação/webhook de pagamento |
| **WhatsApp & Redes** | Ativo e funcional (`wa.me/558599796309` e `@usocreativestore`) | Apenas validar se o número de atendimento de pedidos permanecerá o mesmo |

---

## 2. Requisitos de Ambiente Local

- **Node.js:** `v20.x` recomendado (definido em `.nvmrc`; compatível também com `v16.20+`).
- **Instalação e execução:**
  ```bash
  npm install
  npm run dev      # Ambiente local em http://localhost:5173
  npm run build    # Gera a pasta estática dist/
  npm run deploy   # Compila e publica automaticamente na branch gh-pages
  ```

### Variáveis de Ambiente (`.env.local`)
Para configurar localmente sem enviar segredos ao Git, crie o arquivo `.env.local` na raiz a partir de `.env.example`:

```bash
cp .env.example .env.local
```

```env
# Provedor de IA: 'auto' | 'openai' | 'gemini' | 'proxy' | 'local'
VITE_AI_PROVIDER=proxy

# Recomendado em Produção Pública (URL do Cloudflare Worker que guarda a chave em segredo):
VITE_AI_PROXY_URL=https://uso-creative-ai.seu-subdominio.workers.dev

# Uso exclusivo em testes locais na sua máquina (NUNCA publicar chaves diretas no GitHub Pages):
VITE_OPENAI_API_KEY=
VITE_OPENAI_MODEL=gpt-image-1

VITE_GEMINI_API_KEY=
VITE_GEMINI_MODEL=gemini-2.5-flash-image
```

---

## 3. Configuração da IA de Imagens (OpenAI / Codex ou Gemini)

O serviço de IA já está implementado em `src/services/aiService.js` e o proxy seguro de servidor já está pronto em `server/cloudflare-ai-proxy.js`.

### 3.1. Opção Preferencial: OpenAI (`gpt-image-1`)
1. Acesse **https://platform.openai.com/api-keys** com sua conta OpenAI/Codex.
2. Gere uma **Secret Key** (`sk-proj-...`).
3. Em **Settings > Billing**, adicione saldo pré-pago de API *(nota: a OpenAI cobra o uso de API separadamente da assinatura mensal do ChatGPT/Codex)*.
   - **Estimativa de custo:** O sistema já está configurado com `quality: "low"` e tamanho `1024x1024` (~**US$ 0,01 a US$ 0,02** por imagem gerada). Como cada visitante possui limite de **2 créditos**, o custo é altamente controlado.

### 3.2. Opção Alternativa: Google Gemini (`gemini-2.5-flash-image`)
1. Acesse **https://aistudio.google.com/apikey**.
2. Crie uma chave `AIzaSy...` vinculada a um projeto Google Cloud com faturamento/tier ativo para geração de imagens.

### 3.3. Publicando o Proxy Seguro (Obrigatório antes de divulgar para clientes)
Como o site roda de forma estática no GitHub Pages, **nunca coloque `VITE_OPENAI_API_KEY` diretamente no build de produção**, pois qualquer visitante poderia inspecionar a chave no navegador. Em vez disso:
1. Crie uma conta gratuita em **https://dash.cloudflare.com** -> **Workers & Pages** -> **Create Worker**.
2. Copie o conteúdo de `server/cloudflare-ai-proxy.js`, cole no Worker e clique em **Deploy**.
3. No painel do Worker, vá em **Settings > Variables and Secrets** e adicione como *Secret*:
   - `OPENAI_API_KEY` = `sk-proj-...` *(ou `GEMINI_API_KEY`)*
4. *(Recomendado em produção)* Restrinja o cabeçalho `'Access-Control-Allow-Origin'` em `server/cloudflare-ai-proxy.js` para o domínio oficial da loja (ex: `'https://claudemirmendes.github.io'` ou `'https://usocreativestore.com.br'`).
5. Coloque a URL gerada do Worker em `VITE_AI_PROXY_URL` no `.env.local` e rode `npm run deploy`.

---

## 4. Configurações para Integração Real de Frete (Onlog & Correios)

Solicitar à cliente da **Uso Creative Store**:

- [ ] **Credenciais de API da Onlog** (Token/Chave de integração comercial) — *ou confirmar se ela utiliza um hub logístico intermediário como Melhor Envio, Frenet, Kangu, Bling ou Tiny*.
- [ ] **CEP exato de origem** em Fortaleza/CE de onde saem os pacotes.
- [ ] **Padrão de Embalagem:** dimensões do pacote dobrado (`Altura x Largura x Comprimento` em cm) e peso da embalagem vazia em gramas.
- [ ] **Prazo de Produção Artesanal:** quantos dias úteis de confecção/sublimação devem ser somados automaticamente ao prazo de transporte da Onlog e do Sedex (ex: `+4 dias úteis de produção`).

> **Arquitetura:** Adicionar uma rota `/cotacao-frete` no mesmo Cloudflare Worker para consultar a API da Onlog no servidor sem expor o token logístico da loja.

---

## 5. Configurações para Pagamento Real (Mercado Pago)

Solicitar/configurar junto à conta **Mercado Pago** da loja (`https://www.mercadopago.com.br/developers/panel`):

- [ ] **Criar uma Aplicação Checkout Transparente / Bricks** no painel do Mercado Pago da cliente.
- [ ] Coletar credenciais de **Teste (Sandbox)** e de **Produção**:
  - `MERCADOPAGO_PUBLIC_KEY` (usada no front-end em `src/components/CheckoutModal.jsx`).
  - `MERCADOPAGO_ACCESS_TOKEN` (usada **exclusivamente no backend/Worker** para gerar o Pix oficial e cobrar o cartão).
- [ ] **Regra de Parcelamento:** confirmar até quantas parcelas serão **sem juros** para o cliente (ex: até 3x sem juros) e a partir de qual parcela haverá acréscimo.
- [ ] **Validação Real de Pagamento:** configurar consulta de status (`GET /v1/payments/{id}`) ou Webhook para liberar o status *"PAGO / APROVADO"* no cupom apenas quando o Banco Central / operadora confirmar a transação.

---

## 6. Checklist de Dados Comerciais da Loja (`src/data/catalog.js`)

Confirmar com a cliente antes do lançamento oficial:

- [ ] **Preços finais, pesos e medidas** de todos os itens em `src/data/catalog.js`:
  - Canga Personalizada (`R$ 129,90` | `350g` | `140x100cm`)
  - Toalha de Praia Personalizada (`R$ 149,90` | `450g` | `150x80cm`)
  - Bolsa de Algodão Personalizada (`R$ 89,90` | `200g` | `40x40cm`)
  - Capa de Almofada Personalizada (`R$ 59,90` | `150g` | `45x45cm`)
  - Boneco Funko Pop de Pet (`Em Breve` | `150g` | `10cm`)
- [ ] **Fotografias próprias dos produtos físicos (opcional):** caso a loja queira trocar as fotos base de estúdio em `public/mockups/` por fotos reais das próprias peças em branco, basta substituir os arquivos mantendo as coordenadas de estampa em `src/components/RealisticProductComposite.jsx`.
- [ ] **Logotipo Vetorial Oficial (`.svg` ou `.png` transparente):** para substituir o emblema placeholder em `src/components/Header.jsx`.
- [ ] **Domínio Próprio (opcional):** ex: `www.usocreativestore.com.br` (configurar registro `CNAME` no provedor de DNS onde o domínio está registrado).
