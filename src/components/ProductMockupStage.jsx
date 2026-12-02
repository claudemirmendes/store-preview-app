import React from 'react';
import { Eye, ShieldCheck, Sparkles, Maximize2, Layers, Cpu } from 'lucide-react';
import { CATALOG_PRODUCTS, formatBRL } from '../data/catalog';
import RealisticProductComposite from './RealisticProductComposite';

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
  activeAiEngineLabel,
  onOpenAiConfig,
}) {
  const customizableProducts = CATALOG_PRODUCTS.filter((p) => !p.comingSoon);
  const mockupType = selectedProduct?.mockupType || 'canga';

  return (
    <div className="flex flex-col rounded-3xl border border-[#EAE4E1] bg-white p-5 shadow-soft sm:p-6">
      {/* Cabeçalho do Palco de Mockup */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F8] px-3 py-1 text-[11px] font-semibold text-[#4A6984]">
              <Eye className="h-3.5 w-3.5" />
              Mockup Fotográfico Realista
            </span>
            <button
              type="button"
              onClick={onOpenAiConfig}
              className="inline-flex items-center gap-1 rounded-full border border-[#DCE4EC] bg-[#FAFBFD] px-2.5 py-1 text-[10px] font-semibold text-[#555E6D] transition hover:border-[#5C7D99] hover:text-[#4A6984]"
            >
              <Cpu className="h-3 w-3 text-[#5C7D99]" />
              <span>{activeAiEngineLabel}</span>
            </button>
          </div>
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

      {/* Palco Fotográfico Real do Produto Ofertado */}
      <div className="relative overflow-hidden rounded-2xl border border-[#EAE3DC] bg-[#F5EFEA] shadow-inner">
        {isGenerating && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#F9F9FB]/85 p-6 text-center backdrop-blur-sm">
            <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#5C7D99] to-[#D18291] text-white shadow-lg">
              <Sparkles className="h-7 w-7 animate-spin" />
            </div>
            <p className="font-serif text-2xl font-semibold text-[#272C35]">
              Estampando sua memória no produto...
            </p>
            <p className="mt-1 max-w-sm text-xs font-medium text-[#5C7D99]">
              {generationStepText || 'Integrando retrato, cenário e fibras reais do tecido...'}
            </p>
          </div>
        )}

        <RealisticProductComposite
          mockupType={mockupType}
          artworkUrl={generatedPreviewUrl}
          compact={false}
          altText={`Fotografia realista de ${selectedProduct?.name} - Uso Creative Store`}
        />

        {/* Selos informativos sobrepostos nos cantos */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#3C4452] shadow-sm backdrop-blur-sm">
          <Maximize2 className="h-3 w-3 text-[#5C7D99]" />
          <span>{selectedProduct?.dimensions}</span>
        </div>

        {generatedPreviewUrl && (
          <div className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#272C35]/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            Prévia baixa resolução • Marca d&apos;água ativa
          </div>
        )}
      </div>

      {/* Histórico de versões geradas (Prévia 1 vs Prévia 2) */}
      {previewHistory.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#EFE9E6] bg-[#FBF9F8] px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs text-[#555E6D]">
            <Layers className="h-3.5 w-3.5 text-[#5C7D99]" />
            <span className="font-medium">
              {petName ? `Estampa de ${petName}` : 'Estampa gerada'} • {scenarioTitle}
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

      {/* Seletor rápido com miniaturas fotográficas dos 4 produtos (troca sem gastar crédito!) */}
      <div className="mt-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#7B8494]">
          Ver esta mesma estampa aplicada nos outros produtos (sem gastar créditos):
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {customizableProducts.map((prod) => {
            const isSelected = prod.id === selectedProduct?.id;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => onSelectProduct(prod.id)}
                className={`flex flex-col items-start rounded-xl border p-2 text-left transition ${
                  isSelected
                    ? 'border-[#5C7D99] bg-[#F1F5F8] ring-1 ring-[#5C7D99]'
                    : 'border-[#EAE6E3] bg-[#FCFBFA] hover:border-[#C7D8E6]'
                }`}
              >
                <span className="line-clamp-1 text-xs font-bold text-[#272C35]">
                  {prod.name.replace(' Personalizada', '')}
                </span>
                <span className="mt-0.5 text-[11px] font-semibold text-[#5C7D99]">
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
          resolução com marca d&apos;água para proteger sua criação. Ao concluir o pedido, nosso
          designer refina a arte em <strong>Alta Definição (300 DPI)</strong> e envia para sua
          aprovação no WhatsApp antes da produção.
        </p>
      </div>
    </div>
  );
}
