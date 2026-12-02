import React from 'react';
import {
  Truck,
  MapPin,
  Package,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  CreditCard,
  AlertCircle,
} from 'lucide-react';
import { formatBRL } from '../data/catalog';
import { QUICK_CEPS } from '../utils/shipping';

export default function ShippingAndOrderSummary({
  cep,
  onCepChange,
  shippingResult,
  selectedShippingId,
  onSelectShipping,
  cityLabel,
  cartItems,
  totalWeightGrams,
  subtotal,
  selectedShippingOption,
  orderTotal,
  petName,
  scenarioLabel,
  hasGeneratedPreview,
  onOpenCheckout,
}) {
  const cleanDigits = String(cep || '').replace(/\D/g, '');
  const isCepIncomplete = cleanDigits.length > 0 && cleanDigits.length < 8;
  const isCepInvalid = cleanDigits.length === 8 && !shippingResult;

  return (
    <section
      id="frete-resumo"
      className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Coluna Esquerda: Simulador de Frete (Integração Onlog Mock) */}
        <div className="rounded-3xl border border-[#EAE4E1] bg-white p-6 shadow-soft lg:col-span-7 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F8] px-3 py-1 text-xs font-semibold text-[#4A6984]">
              <Truck className="h-3.5 w-3.5" />
              Logística Integrada • Onlog & Correios
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F4] px-3 py-1 text-xs font-medium text-[#9A5E47]">
              <Package className="h-3.5 w-3.5" />
              Peso do carrinho: <strong>{totalWeightGrams}g</strong>
            </span>
          </div>

          <h2 className="mt-3 font-serif text-3xl font-bold text-[#272C35]">
            Simule a entrega do seu pedido afetivo
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#5E6776] sm:text-sm">
            Enviamos diretamente do nosso ateliê no Ceará para todo o Brasil com tarifas reduzidas
            pela <strong>Onlog Transportadora</strong> (rotas prioritárias para SP, RJ e SC).
          </p>

          {/* Input de CEP + Atalhos de Teste */}
          <div className="mt-5">
            <label
              htmlFor="cep-input"
              className="mb-1.5 block text-xs font-semibold text-[#3B4250]"
            >
              Digite seu CEP de entrega
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B8494]" />
                <input
                  id="cep-input"
                  type="text"
                  inputMode="numeric"
                  value={cep}
                  onChange={(e) => onCepChange(e.target.value)}
                  placeholder="00000-000"
                  maxLength={9}
                  className="w-full rounded-2xl border border-[#DCE2EA] bg-[#FCFCFD] py-3 pl-10 pr-4 text-sm font-medium text-[#272C35] placeholder:text-[#9BA4B2] focus:border-[#5C7D99] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5C7D99]/20"
                />
              </div>
              <a
                href="https://buscacepinter.correios.com.br/app/endereco/index.php"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-2xl border border-[#E6E2DF] px-4 py-3 text-xs font-semibold text-[#5C7D99] transition hover:bg-[#F1F5F8]"
              >
                Não sei meu CEP
              </a>
            </div>

            {/* Pílulas rápidas para facilitar validação de SP, RJ, SC e CE */}
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-[#7B8494]">
                Simular rotas rápidas:
              </span>
              {QUICK_CEPS.map((q) => (
                <button
                  key={q.cep}
                  type="button"
                  onClick={() => onCepChange(q.cep)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                    cep === q.cep
                      ? 'border-[#5C7D99] bg-[#F1F5F8] text-[#3D566D]'
                      : 'border-[#EAE4E1] bg-[#FBF9F8] text-[#555E6D] hover:border-[#C7D8E6]'
                  }`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          {/* Feedback de CEP */}
          {isCepIncomplete && (
            <p className="mt-3 text-xs text-[#7B8494]">
              Complete os 8 dígitos do CEP para calcular Onlog e Sedex automaticamente...
            </p>
          )}

          {isCepInvalid && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[#F0C6CE] bg-[#FDF4F5] p-3.5 text-xs text-[#9E5262]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>CEP não reconhecido. Verifique os números informados e tente novamente.</span>
            </div>
          )}

          {/* Opções Calculadas: Onlog Transportadora (Econômico) & Correios Sedex (Rápido) */}
          {shippingResult && (
            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F6F9FC] px-4 py-2.5 text-xs text-[#3D566D]">
                <span className="font-semibold">
                  Destino identificado:{' '}
                  <strong className="text-[#272C35]">
                    {cityLabel || `${shippingResult.destination.defaultCity} - ${shippingResult.destination.uf}`}
                  </strong>
                </span>
                <span className="text-[11px] text-[#5C7D99]">{shippingResult.routeBadge}</span>
              </div>

              <div className="grid gap-3">
                {shippingResult.options.map((opt) => {
                  const selected = selectedShippingId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectShipping(opt.id)}
                      className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? 'border-[#5C7D99] bg-[#F4F8FB] shadow-sm ring-1 ring-[#5C7D99]'
                          : 'border-[#E6E2DF] bg-white hover:border-[#C7D8E6]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-[#5C7D99] bg-[#5C7D99] text-white'
                              : 'border-[#C5CED8] bg-white'
                          }`}
                        >
                          {selected && <CheckCircle2 className="h-3.5 w-3.5" />}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-[#272C35]">{opt.name}</span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                opt.id === 'onlog'
                                  ? 'bg-[#E6F4EC] text-[#2F7552]'
                                  : 'bg-[#FDEEE5] text-[#9E5D47]'
                              }`}
                            >
                              {opt.badge}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#646E7E]">
                            Prazo estimado: <strong>{opt.eta}</strong> após aprovação da arte •{' '}
                            {opt.trackingInfo}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="font-serif text-2xl font-bold text-[#272C35]">
                          {formatBRL(opt.price)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Coluna Direita: Resumo Afetivo do Pedido + CTA Finalizar Pedido */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#EAE4E1] bg-gradient-to-b from-white via-white to-[#FDF7F4] p-6 shadow-soft lg:col-span-5 sm:p-7">
          <div>
            <div className="flex items-center justify-between border-b border-[#F2ECE9] pb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9E6B76]">
                  Seu Pedido Personalizado
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#272C35]">
                  Resumo da Encomenda
                </h3>
              </div>
              <Sparkles className="h-5 w-5 text-[#D18291]" />
            </div>

            {/* Resumo da Personalização IA */}
            <div className="mt-4 rounded-2xl bg-[#FAF6F4] p-3.5 ring-1 ring-[#F2E6E1]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#4A5362]">Homenageado(a):</span>
                <span className="font-bold text-[#272C35]">
                  {petName ? petName : 'Seu Pet (informe no topo ou checkout)'}
                </span>
              </div>
              <div className="mt-1.5 flex items-start justify-between gap-3 text-xs">
                <span className="shrink-0 font-semibold text-[#4A5362]">Cenário IA:</span>
                <span className=" line-clamp-2 text-right text-[#5E6776]">{scenarioLabel}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-[#EFE5E0] pt-2 text-[11px]">
                <span className="text-[#7B8494]">Status da arte:</span>
                <span className="font-semibold text-[#4A6984]">
                  {hasGeneratedPreview
                    ? 'Prévia gerada + Revisão HD inclusa'
                    : 'Arte será finalizada pelo Designer'}
                </span>
              </div>
            </div>

            {/* Lista de Itens do Carrinho */}
            <div className="mt-4 space-y-2.5">
              {cartItems.length === 0 ? (
                <p className="rounded-xl bg-[#FDF4F5] p-3 text-xs text-[#945867]">
                  Selecione ao menos um produto no catálogo acima para continuar.
                </p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between text-xs sm:text-sm"
                  >
                    <div>
                      <span className="font-semibold text-[#272C35]">
                        {item.quantity}x {item.product.name}
                      </span>
                      <span className="block text-[11px] text-[#7B8494]">
                        {item.product.dimensions} • {item.product.weightGrams * item.quantity}g
                      </span>
                    </div>
                    <span className="font-semibold text-[#272C35]">
                      {formatBRL(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Totais */}
            <div className="mt-5 space-y-2 border-t border-[#EFE9E6] pt-4 text-sm">
              <div className="flex justify-between text-xs text-[#646E7E]">
                <span>Subtotal dos produtos ({totalWeightGrams}g)</span>
                <span>{formatBRL(subtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-[#646E7E]">
                <span>
                  Frete{' '}
                  {selectedShippingOption ? `(${selectedShippingOption.carrier})` : '(simule o CEP)'}
                </span>
                <span className="font-medium text-[#3D566D]">
                  {selectedShippingOption ? formatBRL(selectedShippingOption.price) : 'A calcular'}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#EFE9E6] pt-3">
                <span className="text-sm font-bold text-[#272C35]">Total do Pedido</span>
                <div className="text-right">
                  <span className="font-serif text-3xl font-bold text-[#272C35]">
                    {formatBRL(orderTotal)}
                  </span>
                  <span className="block text-[11px] text-[#6C7584]">
                    ou até 3x de {formatBRL(orderTotal / 3)} sem juros
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              disabled={cartItems.length === 0}
              onClick={onOpenCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#5C7D99] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#4A6984] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-[#B8C6D3]"
            >
              <CreditCard className="h-4 w-4" />
              <span>Finalizar Pedido Seguro</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-center text-[11px] text-[#7B8494]">
              <ShieldCheck className="h-4 w-4 text-[#4F8A6B]" />
              <span>Checkout Simulado Mercado Pago (Pix & Cartão) + Cupom WhatsApp</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
