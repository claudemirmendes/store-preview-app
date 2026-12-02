# Uso Creative Store (@usocreativestore) — Protótipo de E-commerce Afetivo com IA

Protótipo funcional de alta fidelidade construído em **React 18**, **Tailwind CSS v3** e **Lucide Icons** para validação da jornada completa de compras afetivas personalizadas com Inteligência Artificial.

## Como executar localmente

```bash
npm install
npm run dev
```

Acesse no navegador o endereço exibido no terminal (por padrão `http://localhost:5173`).

---

## Módulos Implementados

1. **Design Visual & Psicologia de Vendas Afetiva**
   - Paleta acolhedora em Off-white (`#F9F9FB`), azul acinzentado suave (`#5C7D99`) e tons pastéis de pêssego/rosa (`#FDEEE5`, `#FAE6E9`), pensada para homenagens e memórias afetivas de pets.
   - Cabeçalho fixo com logotipo, contador visual de créditos de IA e links ativos para o Instagram (`@usocreativestore`) e Catálogo WhatsApp (`wa.me/c/558599796309`).

2. **Personalizador Afetivo por IA & Mockup em Tempo Real**
   - Upload com Drag & Drop de foto real do pet (mais 3 pets de exemplo para testes em 1 clique).
   - 4 cenários prontos curados (*Fundo Estelar/Galáxia*, *Praia Tropical*, *Pintura Clássica Renascentista* e *Jardim de Flores Coloridas*) + campo de prompt livre.
   - Controle local de **2 créditos gratuitos de IA** (1 crédito para gerar e 1 crédito para modificar), bloqueio suave ao zerar os créditos e convite para finalização humana profissional pelo designer.
   - Compositor HTML5 Canvas que gera a prévia propositalmente em baixa resolução com a marca d'água semitransparente `"Uso Creative Store - Prévia"` aplicada sobre o produto escolhido.

3. **Grade do Catálogo de Produtos**
   - Canga Personalizada (`R$ 129,90` | `350g` | `140x100cm`)
   - Toalha de Praia Personalizada (`R$ 149,90` | `450g` | `150x80cm`)
   - Bolsa de Algodão Personalizada (`R$ 89,90` | `200g` | `40x40cm`)
   - Capa de Almofada Personalizada (`R$ 59,90` | `150g` | `45x45cm`)
   - Boneco Funko Pop de Pet (`Em Breve` | `150g` | `10cm` | Selo `Breve`)

4. **Simulador de Frete (Onlog Mock & Correios Sedex)**
   - Cálculo dinâmico por faixa de CEP e peso total em gramas do carrinho, priorizando rotas para SP, RJ e SC (`R$ 22,90` a `R$ 38,90` na modalidade `Onlog Transportadora (Econômico)`) além de `Correios Sedex (Rápido)`.

5. **Checkout Simulado Mercado Pago & Cupom Automatizado no WhatsApp**
   - Modal seguro com abas **Pix** (QR Code visual + Código Copia e Cola) e **Cartão de Crédito** (validações visuais em tempo real e parcelamento).
   - Botão **Concluir e Enviar no WhatsApp** direcionando para `https://wa.me/558599796309` com cupom pré-formatado contendo todos os dados do pedido.

---

## Sobre Chaves de API (IA e Onlog)

Para esta etapa de **validação de protótipo**, **nenhuma chave paga ou cadastro externo é necessário** — toda a experiência de geração de prévia com foto real, cálculo de frete por CEP/peso e pagamento simulado já funciona localmente sem custo e sem expor credenciais no navegador.
