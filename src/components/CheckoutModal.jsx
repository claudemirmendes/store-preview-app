import React, { useMemo, useState } from 'react';
import {
  X,
  Lock,
  QrCode,
  CreditCard,
  Copy,
  Check,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { BRAND_LINKS, formatBRL } from '../data/catalog';
import { formatCep } from '../utils/shipping';

// Gera uma matriz visual determinística de QR Code para o Pix Simulado
function VisualPixQrCode({ seedText }) {
  const size = 21;
  const cells = useMemo(() => {
    const grid = [];
    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    const isFinder = (r, c) => {
      const inTL = r < 7 && c < 7;
      const inTR = r < 7 && c >= size - 7;
      const inBL = r >= size - 7 && c < 7;
      if (!inTL && !inTR && !inBL) return null;
      const lr = inBL ? r - (size - 7) : r;
      const lc = inTR ? c - (size - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    };

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const finder = isFinder(r, c);
        if (finder !== null) {
          grid.push({ r, c, on: finder });
          continue;
        }
        // Área central reservada para o emblema Pix
        if (r >= 8 && r <= 12 && c >= 8 && c <= 12) {
          grid.push({ r, c, on: false });
          continue;
        }
        const bit = ((hash >>> ((r * size + c) % 24)) ^ (r * 13 + c * 7)) & 1;
        grid.push({ r, c, on: Boolean(bit) });
      }
    }
    return grid;
  }, [seedText]);

  return (
    <div className="relative inline-flex items-center justify-center rounded-2xl border border-[#DCE4EC] bg-white p-3.5 shadow-sm">
      <svg viewBox={`0 0 ${size} ${size}`} className="h-40 w-40 text-[#272C35]">
        {cells.map(
          (cell) =>
            cell.on && (
              <rect
                key={`${cell.r}-${cell.c}`}
                x={cell.c}
                y={cell.r}
                width="0.92"
                height="0.92"
                rx="0.18"
                fill="currentColor"
              />
            )
        )}
      </svg>
      <div className="absolute flex h-8 w-8 items-center justify-center rounded-lg bg-[#5C7D99] text-white shadow">
        <QrCode className="h-4 w-4" />
      </div>
    </div>
  );
}

function formatCardNumber(val) {
  const digits = val.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(val) {
  const digits = val.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function formatCpf(val) {
  const d = val.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
  if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  petName,
  onPetNameChange,
  cartItems,
  scenarioSummary,
  cep,
  onCepChange,
  addressData,
  onAddressChange,
  selectedShippingOption,
  orderTotal,
}) {
  const [paymentTab, setPaymentTab] = useState('pix'); // 'pix' | 'card'
  const [copiedPix, setCopiedPix] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentApproved, setPaymentApproved] = useState(false);
  const [approvedMethodLabel, setApprovedMethodLabel] = useState('');
  const [addressError, setAddressError] = useState('');

  // Estados do Cartão de Crédito Simulado (Mercado Pago)
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardCpf, setCardCpf] = useState('');
  const [installments, setInstallments] = useState('1');
  const [cardSubmitted, setCardSubmitted] = useState(false);

  const orderProtocol = useMemo(
    () => `UCS-${String(Math.floor(100000 + (orderTotal * 137) % 899999)).padStart(6, '0')}`,
    [orderTotal]
  );

  // Código Pix Copia e Cola fictício estruturado no padrão BR Code
  const pixPayload = useMemo(() => {
    const amountStr = orderTotal.toFixed(2);
    return `00020126580014BR.GOV.BCB.PIX0136contato@usocreativestore.com.br520400005303986540${amountStr.length}${amountStr}5802BR5920USO CREATIVE STORE6009FORTALEZA62140510${orderProtocol}6304A9F2`;
  }, [orderTotal, orderProtocol]);

  if (!isOpen) return null;

  // Validações visuais básicas do Cartão Mercado Pago
  const rawCardDigits = cardNumber.replace(/\D/g, '');
  const expParts = cardExpiry.split('/');
  const expMonth = parseInt(expParts[0] || '0', 10);
  const expYear = parseInt(expParts[1] || '0', 10);

  const cardValidations = {
    number: rawCardDigits.length === 16,
    holder: cardHolder.trim().length >= 4,
    expiry: cardExpiry.length === 5 && expMonth >= 1 && expMonth <= 12 && expYear >= 26,
    cvv: cardCvv.replace(/\D/g, '').length >= 3,
    cpf: cardCpf.replace(/\D/g, '').length === 11,
  };

  const isCardFormValid = Object.values(cardValidations).every(Boolean);

  const validateDeliveryBeforePay = () => {
    if (!addressData.street.trim() || !addressData.cityUf.trim() || cep.replace(/\D/g, '').length !== 8) {
      setAddressError(
        'Por favor, preencha o CEP, Rua/Número e Cidade/UF para constar no cupom de envio.'
      );
      return false;
    }
    setAddressError('');
    return true;
  };

  const handleConfirmPix = () => {
    if (!validateDeliveryBeforePay()) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setApprovedMethodLabel('APROVADO • Pix Instantâneo (Simulador Mercado Pago)');
      setPaymentApproved(true);
    }, 900);
  };

  const handleConfirmCard = (e) => {
    e.preventDefault();
    setCardSubmitted(true);
    if (!validateDeliveryBeforePay()) return;
    if (!isCardFormValid) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setApprovedMethodLabel(
        `APROVADO • Cartão ${installments}x sem juros (Simulador Mercado Pago)`
      );
      setPaymentApproved(true);
    }, 1100);
  };

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(pixPayload);
      setCopiedPix(true);
      setTimeout(() => setCopiedPix(false), 2500);
    } catch {
      setCopiedPix(true);
    }
  };

  // Montagem da mensagem pré-formatada em formato de CUPOM para o WhatsApp
  const productsText = cartItems
    .map(
      (i) =>
        `${i.quantity}x ${i.product.name} (${i.product.dimensions}) - ${formatBRL(
          i.product.price * i.quantity
        )}`
    )
    .join('\n   ');

  const fullAddressFormatted = [
    addressData.street.trim(),
    addressData.numberComp.trim() ? `Nº ${addressData.numberComp.trim()}` : '',
    addressData.neighborhood.trim(),
    addressData.cityUf.trim(),
    `CEP: ${cep || 'A confirmar'}`,
  ]
    .filter(Boolean)
    .join(' • ');

  const shippingFormatted = selectedShippingOption
    ? `${selectedShippingOption.name} - ${formatBRL(selectedShippingOption.price)} (${selectedShippingOption.eta})`
    : 'A confirmar com consultora';

  const whatsappCouponText = [
    '==============================',
    '🐾 *CUPOM DE PEDIDO AFETIVO*',
    '*USO CREATIVE STORE* (@usocreativestore)',
    `Pedido: #${orderProtocol}`,
    '==============================',
    addressData.customerName.trim() ? `👤 *Cliente:* ${addressData.customerName.trim()}` : null,
    `🐶 *Nome do Pet:* ${petName.trim() || 'A informar com a foto original'}`,
    `🛍️ *Produto Escolhido:*\n   ${productsText}`,
    `🎨 *Cenário Escolhido (Prompt):*\n   ${scenarioSummary}`,
    `📍 *Endereço de Entrega:*\n   ${fullAddressFormatted}`,
    `🚚 *Frete Selecionado:*\n   ${shippingFormatted}`,
    `💳 *Status de Pagamento Simulador:*\n   ${approvedMethodLabel || 'PENDENTE (Simulador)'}`,
    '------------------------------',
    `💰 *TOTAL DO PEDIDO: ${formatBRL(orderTotal)}*`,
    '==============================',
    '✨ _Olá! Acabei de personalizar meu pedido no site e gostaria de enviar a foto original para finalização em Alta Resolução pelo designer!_',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `${BRAND_LINKS.whatsappCheckoutBase}?text=${encodeURIComponent(
    whatsappCouponText
  )}`;

  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard.writeText(whatsappCouponText);
      setCopiedCoupon(true);
      setTimeout(() => setCopiedCoupon(false), 2500);
    } catch {
      setCopiedCoupon(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F242D]/60 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#EAE4E1] bg-[#F9F9FB] shadow-2xl">
        {/* Topbar Mercado Pago + Uso Creative Store */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E6E1DF] bg-white/95 px-5 py-4 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4FA] text-[#4A6984]">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h2
                id="checkout-modal-title"
                className="font-serif text-xl font-bold leading-none text-[#272C35] sm:text-2xl"
              >
                Checkout Seguro • Uso Creative Store
              </h2>
              <span className="mt-0.5 block text-[11px] font-medium text-[#6C7584]">
                Integração Simulada Mercado Pago • Protocolo #{orderProtocol}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar checkout"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#555E6D] transition hover:bg-[#F3F4F6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-7">
          {paymentApproved ? (
            /* TELA PÓS-CHECKOUT: CUPOM PRÉ-FORMATADO + BOTÃO CONCLUIR E ENVIAR NO WHATSAPP */
            <div className="space-y-5">
              <div className="rounded-3xl border border-[#CBE4D6] bg-gradient-to-br from-[#F3FBF6] via-white to-[#FFF7F4] p-6 text-center shadow-sm">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#E3F5EB] text-[#2F7D57]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <span className="rounded-full bg-[#E3F5EB] px-3 py-1 text-[11px] font-bold text-[#2F7D57]">
                  {approvedMethodLabel}
                </span>
                <h3 className="mt-3 font-serif text-3xl font-bold text-[#272C35]">
                  Pedido confirmado no simulador!
                </h3>
                <p className="mx-auto mt-1.5 max-w-lg text-xs leading-relaxed text-[#555E6D] sm:text-sm">
                  Agora clique abaixo para enviar seu <strong>Cupom Automático</strong> direto para o
                  WhatsApp da Uso Creative Store. Nosso designer receberá todos os dados e finalizará
                  a arte de <strong>{petName || 'seu pet'}</strong> em Alta Definição!
                </p>

                <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2E8B57] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#257347] sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Concluir e Enviar no WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyCoupon}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border border-[#DCE2EA] bg-white px-4 py-4 text-xs font-semibold text-[#4A5362] transition hover:bg-[#F1F5F8] sm:w-auto"
                  >
                    {copiedCoupon ? (
                      <>
                        <Check className="h-4 w-4 text-[#2F7D57]" />
                        <span>Cupom Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copiar Texto do Cupom</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Pré-visualização transparente do Cupom que vai para o WhatsApp */}
              <div className="rounded-2xl border border-[#E6E1DF] bg-white p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7B8494]">
                    Prévia da Notificação Automatizada (Formato Cupom)
                  </span>
                  <Sparkles className="h-4 w-4 text-[#D18291]" />
                </div>
                <pre className="whitespace-pre-wrap rounded-xl bg-[#FAF8F7] p-4 font-mono text-xs leading-relaxed text-[#373F4D] ring-1 ring-[#EFEAE6]">
                  {whatsappCouponText}
                </pre>
              </div>

              <div className="flex justify-between pt-1">
                <button
                  type="button"
                  onClick={() => setPaymentApproved(false)}
                  className="text-xs font-semibold text-[#5C7D99] hover:underline"
                >
                  ← Voltar para editar dados de pagamento ou endereço
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-semibold text-[#6C7584] hover:text-[#272C35]"
                >
                  Fechar janela
                </button>
              </div>
            </div>
          ) : (
            /* FORMULÁRIO DE ENDEREÇO + ABAS PIX E CARTÃO MERCADO PAGO */
            <div className="space-y-6">
              {/* Bloco 1: Confirmação do Pet & Endereço de Entrega */}
              <div className="rounded-2xl border border-[#EAE4E1] bg-white p-4 sm:p-5">
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#5C7D99]">
                  1. Identificação Afetiva & Endereço de Entrega
                </h3>

                <div className="grid gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-6">
                    <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                      Seu Nome
                    </label>
                    <input
                      type="text"
                      value={addressData.customerName}
                      onChange={(e) => onAddressChange('customerName', e.target.value)}
                      placeholder="Ex: Ana Clara"
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs text-[#272C35] focus:border-[#5C7D99] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="sm:col-span-6">
                    <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                      Nome do Pet Homenageado
                    </label>
                    <input
                      type="text"
                      value={petName}
                      onChange={(e) => onPetNameChange(e.target.value)}
                      placeholder="Ex: Bento"
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs text-[#272C35] focus:border-[#5C7D99] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                      CEP *
                    </label>
                    <input
                      type="text"
                      value={cep}
                      onChange={(e) => onCepChange(formatCep(e.target.value))}
                      placeholder="01310-100"
                      maxLength={9}
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs text-[#272C35] focus:border-[#5C7D99] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="sm:col-span-5">
                    <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                      Rua / Avenida *
                    </label>
                    <input
                      type="text"
                      value={addressData.street}
                      onChange={(e) => onAddressChange('street', e.target.value)}
                      placeholder="Ex: Av. Paulista"
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs text-[#272C35] focus:border-[#5C7D99] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                      Nº / Compl.
                    </label>
                    <input
                      type="text"
                      value={addressData.numberComp}
                      onChange={(e) => onAddressChange('numberComp', e.target.value)}
                      placeholder="1000, Apto 42"
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs text-[#272C35] focus:border-[#5C7D99] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="sm:col-span-5">
                    <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                      Bairro
                    </label>
                    <input
                      type="text"
                      value={addressData.neighborhood}
                      onChange={(e) => onAddressChange('neighborhood', e.target.value)}
                      placeholder="Ex: Bela Vista"
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs text-[#272C35] focus:border-[#5C7D99] focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div className="sm:col-span-7">
                    <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                      Cidade / UF *
                    </label>
                    <input
                      type="text"
                      value={addressData.cityUf}
                      onChange={(e) => onAddressChange('cityUf', e.target.value)}
                      placeholder="Ex: São Paulo - SP"
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs text-[#272C35] focus:border-[#5C7D99] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                {addressError && (
                  <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#FDF4F5] px-3 py-2 text-xs font-medium text-[#A44E60]">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{addressError}</span>
                  </div>
                )}
              </div>

              {/* Bloco 2: Abas de Pagamento Mercado Pago (Pix & Cartão de Crédito) */}
              <div className="rounded-2xl border border-[#EAE4E1] bg-white p-4 sm:p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#5C7D99]">
                    2. Pagamento Seguro (Mercado Pago)
                  </h3>
                  <span className="rounded-full bg-[#F1F5F8] px-3 py-1 text-xs font-bold text-[#272C35]">
                    Total: {formatBRL(orderTotal)}
                  </span>
                </div>

                {/* Seletor de Abas */}
                <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#F4F6F9] p-1.5">
                  <button
                    type="button"
                    onClick={() => setPaymentTab('pix')}
                    className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition sm:text-sm ${
                      paymentTab === 'pix'
                        ? 'bg-white text-[#3D566D] shadow-sm'
                        : 'text-[#687282] hover:text-[#272C35]'
                    }`}
                  >
                    <QrCode className="h-4 w-4 text-[#3B8C75]" />
                    <span>Pix (Aprovação Imediata)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentTab('card')}
                    className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition sm:text-sm ${
                      paymentTab === 'card'
                        ? 'bg-white text-[#3D566D] shadow-sm'
                        : 'text-[#687282] hover:text-[#272C35]'
                    }`}
                  >
                    <CreditCard className="h-4 w-4 text-[#5C7D99]" />
                    <span>Cartão de Crédito</span>
                  </button>
                </div>

                {/* Conteúdo Aba PIX */}
                {paymentTab === 'pix' && (
                  <div className="mt-5 flex flex-col items-center text-center">
                    <VisualPixQrCode seedText={pixPayload} />
                    <p className="mt-3 max-w-md text-xs text-[#5E6776]">
                      Escaneie o QR Code visual acima no app do seu banco ou utilize o código{' '}
                      <strong>Pix Copia e Cola</strong> abaixo:
                    </p>

                    <div className="mt-3 flex w-full max-w-lg items-center gap-2 rounded-xl border border-[#DCE2EA] bg-[#F8FAFC] p-2">
                      <input
                        type="text"
                        readOnly
                        value={pixPayload}
                        aria-label="Código Pix Copia e Cola"
                        className="w-full truncate bg-transparent px-2 font-mono text-[11px] text-[#4A5362] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleCopyPix}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#EEF3F8] px-3 py-2 text-xs font-semibold text-[#3D566D] transition hover:bg-[#DCE7F2]"
                      >
                        {copiedPix ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#2F7D57]" />
                            <span>Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={handleConfirmPix}
                      className="mt-5 flex w-full max-w-lg items-center justify-center gap-2 rounded-2xl bg-[#5C7D99] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#4A6984]"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {isProcessing
                          ? 'Confirmando Pix no Simulador...'
                          : `Simular Pagamento Pix (${formatBRL(orderTotal)})`}
                      </span>
                    </button>
                  </div>
                )}

                {/* Conteúdo Aba CARTÃO DE CRÉDITO (Mercado Pago) */}
                {paymentTab === 'card' && (
                  <form onSubmit={handleConfirmCard} className="mt-5 space-y-3.5" noValidate>
                    <div className="grid gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-7">
                        <label className="mb-1 flex items-center justify-between text-xs font-semibold text-[#3B4250]">
                          <span>Número do Cartão</span>
                          {cardValidations.number && (
                            <span className="text-[11px] text-[#2F7D57]">✓ Válido</span>
                          )}
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                          placeholder="0000 0000 0000 0000"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none ${
                            cardSubmitted && !cardValidations.number
                              ? 'border-[#D18291] bg-[#FDF4F5]'
                              : cardValidations.number
                              ? 'border-[#96CBB0] bg-[#F7FCF9]'
                              : 'border-[#DCE2EA] bg-[#FCFCFD] focus:border-[#5C7D99]'
                          }`}
                        />
                        {cardSubmitted && !cardValidations.number && (
                          <p className="mt-1 text-[11px] text-[#A44E60]">
                            Informe os 16 dígitos do cartão.
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-5">
                        <label className="mb-1 flex items-center justify-between text-xs font-semibold text-[#3B4250]">
                          <span>CPF do Titular</span>
                          {cardValidations.cpf && (
                            <span className="text-[11px] text-[#2F7D57]">✓ Válido</span>
                          )}
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardCpf}
                          onChange={(e) => setCardCpf(formatCpf(e.target.value))}
                          placeholder="000.000.000-00"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none ${
                            cardSubmitted && !cardValidations.cpf
                              ? 'border-[#D18291] bg-[#FDF4F5]'
                              : cardValidations.cpf
                              ? 'border-[#96CBB0] bg-[#F7FCF9]'
                              : 'border-[#DCE2EA] bg-[#FCFCFD] focus:border-[#5C7D99]'
                          }`}
                        />
                        {cardSubmitted && !cardValidations.cpf && (
                          <p className="mt-1 text-[11px] text-[#A44E60]">
                            Informe os 11 dígitos do CPF.
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-6">
                        <label className="mb-1 flex items-center justify-between text-xs font-semibold text-[#3B4250]">
                          <span>Nome impresso no cartão</span>
                          {cardValidations.holder && (
                            <span className="text-[11px] text-[#2F7D57]">✓ OK</span>
                          )}
                        </label>
                        <input
                          type="text"
                          value={cardHolder}
                          onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                          placeholder="NOME COMO NO CARTÃO"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none ${
                            cardSubmitted && !cardValidations.holder
                              ? 'border-[#D18291] bg-[#FDF4F5]'
                              : cardValidations.holder
                              ? 'border-[#96CBB0] bg-[#F7FCF9]'
                              : 'border-[#DCE2EA] bg-[#FCFCFD] focus:border-[#5C7D99]'
                          }`}
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                          Validade
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                          placeholder="MM/AA"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none ${
                            cardSubmitted && !cardValidations.expiry
                              ? 'border-[#D18291] bg-[#FDF4F5]'
                              : cardValidations.expiry
                              ? 'border-[#96CBB0] bg-[#F7FCF9]'
                              : 'border-[#DCE2EA] bg-[#FCFCFD] focus:border-[#5C7D99]'
                          }`}
                        />
                      </div>

                      <div className="sm:col-span-3">
                        <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                          CVV
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) =>
                            setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))
                          }
                          placeholder="123"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none ${
                            cardSubmitted && !cardValidations.cvv
                              ? 'border-[#D18291] bg-[#FDF4F5]'
                              : cardValidations.cvv
                              ? 'border-[#96CBB0] bg-[#F7FCF9]'
                              : 'border-[#DCE2EA] bg-[#FCFCFD] focus:border-[#5C7D99]'
                          }`}
                        />
                      </div>

                      <div className="sm:col-span-12">
                        <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                          Parcelamento Mercado Pago
                        </label>
                        <select
                          value={installments}
                          onChange={(e) => setInstallments(e.target.value)}
                          className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3.5 py-2.5 text-xs font-medium text-[#272C35] focus:border-[#5C7D99] focus:outline-none sm:text-sm"
                        >
                          <option value="1">1x de {formatBRL(orderTotal)} sem juros</option>
                          <option value="2">2x de {formatBRL(orderTotal / 2)} sem juros</option>
                          <option value="3">3x de {formatBRL(orderTotal / 3)} sem juros</option>
                        </select>
                      </div>
                    </div>

                    {cardSubmitted && !isCardFormValid && (
                      <p className="text-xs font-medium text-[#A44E60]">
                        Verifique os campos destacados (validade a partir de 01/26, 16 dígitos do cartão, CVV e CPF).
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#5C7D99] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#4A6984]"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>
                        {isProcessing
                          ? 'Processando no Mercado Pago...'
                          : `Pagar com Cartão (${installments}x de ${formatBRL(
                              orderTotal / Number(installments)
                            )})`}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
