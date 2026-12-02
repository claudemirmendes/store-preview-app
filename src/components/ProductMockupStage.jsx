import React from 'react';
import { Eye, ShieldCheck, Sparkles, Maximize2, Layers } from 'lucide-react';
import { CATALOG_PRODUCTS, formatBRL } from '../data/catalog';

/**
 * Renderiza o Mockup Visual interativo do produto selecionado (Canga, Toalha, Bolsa ou Almofada)
 * aplicando a imagem gerada em baixa resolução com marca d'água semitransparente "Uso Creative Store - Prévia".
 */
export default function ProductMockupStage({
  selectedProduct,
  onSelectProduct,
  generatedPreviewUrl,
  previewHistory,
  activeHistoryIndex,
  onSelectHistoryIndex,
  isGenerating,
  generationStepText,
  petName,
  scenarioTitle,
}) {
  const customizableProducts = CATALOG_PRODUCTS.filter((p) => !p.comingSoon);
  const mockupType = selectedProduct?.mockupType || 'canga';

  const renderArtworkSurface = (extraClasses = '') => {
    if (!generatedPreviewUrl) {
      return (
        <div
          className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FDEEE5] via-[#FAE6E9] to-[#E5EEF6] p-6 text-center ${extraClasses}`}
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-[#5C7D99] shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <p className="font-serif text-xl font-semibold text-[#272C35]">
            Sua estampa afetiva aparecerá aqui
          </p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#5E6776]">
            Envie a foto do seu pet, escolha um cenário acolhedor e clique em{' '}
            <strong className="text-[#4A6984]">Gerar Prévia com IA</strong> para visualizar no{' '}
            <span className="underline decoration-[#E8AEB9] underline-offset-2">
              {selectedProduct?.name}
            </span>
            .
          </p>
        </div>
      );
    }

    return (
      <div className={`relative h-full w-full overflow-hidden select-none ${extraClasses}`}>
        <img
          src={generatedPreviewUrl}
          alt={`Mockup ${selectedProduct?.name} - Uso Creative Store Prévia`}
          className="h-full w-full object-cover transition-all duration-500 [image-rendering:auto]"
          draggable={false}
        />
        {/* Textura realista de tecido e dobras suaves */}
        <div
          className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(112deg, rgba(255,255,255,0) 15%, rgba(45,38,48,0.16) 34%, rgba(255,255,255,0.22) 48%, rgba(45,38,48,0.13) 68%, rgba(255,255,255,0) 85%)',
          }}
        />
        {/* Camada adicional HTML de segurança da marca d'água semitransparente */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="-rotate-12 rounded-md bg-black/15 px-3 py-1 text-xs font-semibold tracking-wider text-white/75 backdrop-blur-[1px] sm:text-sm">
            Uso Creative Store - Prévia
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col rounded-3xl border border-[#EAE4E1] bg-white p-5 shadow-soft sm:p-6">
      {/* Cabeçalho do Palco de Mockup */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F8] px-3 py-1 text-[11px] font-semibold text-[#4A6984]">
            <Eye className="h-3.5 w-3.5" />
            Mockup Interativo em Tempo Real
          </span>
          <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#272C35]">
            {selectedProduct?.name}
          </h3>
        </div>
        <div className="text-right">
          <span className="block text-xs text-[#7B8494]">
            {selectedProduct?.dimensions} • {selectedProduct?.weightGrams}g
          </span>
          <span className="font-serif text-2xl font-bold text-[#4A6984]">
            {formatBRL(selectedProduct?.price || 129.9)}
          </span>
        </div>
      </div>

      {/* Palco Visual com silhuetas realistas por produto */}
      <div className="relative flex min-h-[340px] flex-1 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#FAF5F1] via-[#F5ECE6] to-[#EDE3DC] p-6 sm:min-h-[390px] sm:p-8">
        {/* Luz solar difusa decorativa de estúdio */}
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#FFFDFB]/80 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-[#FADCCE]/45 blur-2xl" />

        {/* Overlay de Geração de IA */}
        {isGenerating && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#F9F9FB]/85 p-6 text-center backdrop-blur-sm">
            <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#5C7D99] to-[#D18291] text-white shadow-lg">
              <Sparkles className="h-7 w-7 animate-spin" />
            </div>
            <p className="font-serif text-2xl font-semibold text-[#272C35]">
              Criando sua memória afetiva...
            </p>
            <p className="mt-1 text-xs font-medium text-[#5C7D99]">
              {generationStepText || 'Harmonizando iluminação, cenário e estampa no tecido...'}
            </p>
          </div>
        )}

        {/* 1. MOCKUP CANGA PERSONALIZADA (140x100cm com franjas laterais) */}
        {mockupType === 'canga' && (
          <div className="relative flex w-full max-w-[440px] items-center justify-center">
            {/* Franjas esquerda */}
            <div className="flex h-[225px] w-3 flex-col justify-between py-1 sm:h-[260px]">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="block h-[3px] w-full rounded-l-full bg-[#FAF6F2] shadow-sm"
                />
              ))}
            </div>

            {/* Corpo da Canga */}
            <div className="relative aspect-[14/10] w-full overflow-hidden rounded-md border-[3px] border-[#FDFBF9] shadow-[0_22px_38px_-15px_rgba(48,38,34,0.32)] transition-transform duration-500 hover:scale-[1.01]">
              {renderArtworkSurface()}
            </div>

            {/* Franjas direita */}
            <div className="flex h-[225px] w-3 flex-col justify-between py-1 sm:h-[260px]">
              {Array.from({ length: 18 }).map((_, i) => (
                <span
                  key={i}
                  className="block h-[3px] w-full rounded-r-full bg-[#FAF6F2] shadow-sm"
                />
              ))}
            </div>
          </div>
        )}

        {/* 2. MOCKUP TOALHA DE PRAIA PERSONALIZADA (150x80cm com barra de felpa) */}
        {mockupType === 'toalha' && (
          <div className="relative flex w-full max-w-[450px] flex-col items-center">
            <div className="relative aspect-[15/8.6] w-full overflow-hidden rounded-lg border-x-[10px] border-y-[4px] border-[#F8F3EE] bg-[#F8F3EE] shadow-[0_22px_38px_-14px_rgba(48,38,34,0.32)]">
              {/* Listra maquinetada característica de toalha */}
              <div className="pointer-events-none absolute inset-y-0 left-2 z-20 w-1 bg-[#E5DDD5]/80" />
              <div className="pointer-events-none absolute inset-y-0 right-2 z-20 w-1 bg-[#E5DDD5]/80" />
              {renderArtworkSurface()}
            </div>
          </div>
        )}

        {/* 3. MOCKUP BOLSA DE ALGODÃO / ECOBAG (40x40cm com alças de algodão cru) */}
        {mockupType === 'bolsa' && (
          <div className="relative flex flex-col items-center pt-6">
            {/* Alças de algodão cru */}
            <div className="relative -mb-2 flex w-36 justify-between">
              <div className="h-16 w-28 mx-auto rounded-t-full border-[9px] border-b-0 border-[#E6DACB] shadow-inner" />
            </div>
            {/* Corpo da Ecobag 40x40cm */}
            <div className="relative flex h-[250px] w-[250px] items-center justify-center rounded-b-2xl rounded-t-md border border-[#DFD2C3] bg-[#F4ECE1] p-4 shadow-[0_22px_36px_-14px_rgba(52,42,32,0.32)] sm:h-[275px] sm:w-[275px]">
              {/* Costura superior */}
              <div className="pointer-events-none absolute inset-x-3 top-2.5 border-b border-dashed border-[#CBBBA8]" />
              <div className="h-[86%] w-[88%] overflow-hidden rounded-lg shadow-inner ring-1 ring-black/5">
                {renderArtworkSurface()}
              </div>
            </div>
          </div>
        )}

        {/* 4. MOCKUP CAPA DE ALMOFADA PERSONALIZADA (45x45cm fofinha) */}
        {mockupType === 'almofada' && (
          <div className="relative flex items-center justify-center">
            <div className="relative h-[265px] w-[265px] overflow-hidden rounded-[34px] border-[3px] border-white/80 shadow-[0_25px_42px_-14px_rgba(58,44,48,0.34)] sm:h-[295px] sm:w-[295px]">
              {renderArtworkSurface()}
              {/* Volume 3D estofado da almofada */}
              <div
                className="pointer-events-none absolute inset-0 rounded-[32px]"
                style={{
                  boxShadow:
                    'inset 0 14px 26px rgba(255,255,255,0.38), inset 0 -18px 28px rgba(38,28,34,0.26), inset 14px 0 22px rgba(38,28,34,0.12), inset -14px 0 22px rgba(38,28,34,0.12)',
                }}
              />
            </div>
          </div>
        )}

        {/* Badge flutuante de dimensões reais */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#4A5362] shadow-sm backdrop-blur-sm">
          <Maximize2 className="h-3 w-3 text-[#5C7D99]" />
          <span>Medida real: {selectedProduct?.dimensions}</span>
        </div>

        {generatedPreviewUrl && (
          <div className="absolute bottom-3 right-3 rounded-full bg-[#272C35]/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            Baixa resolução • Marca d&apos;água ativa
          </div>
        )}
      </div>

      {/* Histórico de versões geradas (quando o usuário usa os 2 créditos para comparar) */}
      {previewHistory.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#EFE9E6] bg-[#FBF9F8] px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs text-[#555E6D]">
            <Layers className="h-3.5 w-3.5 text-[#5C7D99]" />
            <span className="font-medium">
              {petName ? `Arte de ${petName}` : 'Arte gerada'} • {scenarioTitle}
            </span>
          </div>
          {previewHistory.length > 1 && (
            <div className="flex items-center gap-1.5">
              {previewHistory.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectHistoryIndex(index)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                    activeHistoryIndex === index
                      ? 'bg-[#5C7D99] text-white'
                      : 'bg-white text-[#555E6D] ring-1 ring-[#E2E5EA] hover:bg-[#F1F5F8]'
                  }`}
                >
                  Prévia {index + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Seletor rápido para testar a mesma arte nos outros produtos */}
      <div className="mt-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#7B8494]">
          Testar esta estampa em outro produto:
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {customizableProducts.map((prod) => {
            const isSelected = prod.id === selectedProduct?.id;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => onSelectProduct(prod.id)}
                className={`flex flex-col items-start rounded-xl border px-3 py-2 text-left transition ${
                  isSelected
                    ? 'border-[#5C7D99] bg-[#F1F5F8] ring-1 ring-[#5C7D99]'
                    : 'border-[#EAE6E3] bg-[#FCFBFA] hover:border-[#C7D8E6]'
                }`}
              >
                <span className="line-clamp-1 text-xs font-semibold text-[#272C35]">
                  {prod.name.replace(' Personalizada', '')}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[#5C7D99]">
                  {formatBRL(prod.price)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Garantia de finalização humana */}
      <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[#FFF8F4] p-3.5 text-xs leading-relaxed text-[#5C514F] ring-1 ring-[#FADCCE]/70">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C97B86]" />
        <p>
          <strong>Compromisso Uso Creative Store:</strong> A prévia acima é exibida em baixa
          resolução com marca d&apos;água para agilizar sua escolha. Após o pedido, nosso designer
          refina cada pelinho em <strong>Alta Definição (300 DPI)</strong> e envia para sua aprovação
          no WhatsApp antes de estampar.
        </p>
      </div>
    </div>
  );
}
