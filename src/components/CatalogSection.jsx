import React from 'react';
import {
  Check,
  Eye,
  Plus,
  Minus,
  Scale,
  Ruler,
  Sparkles,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { CATALOG_PRODUCTS, BRAND_LINKS, formatBRL } from '../data/catalog';
import RealisticProductComposite from './RealisticProductComposite';

export default function CatalogSection({
  selectedProductId,
  onSelectProductForMockup,
  generatedPreviewUrl,
  cartQuantities,
  onUpdateQuantity,
  onScrollToPersonalizer,
}) {
  return (
    <section id="catalogo" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDEEE5] px-3.5 py-1 text-xs font-semibold text-[#9E5D47]">
            <Sparkles className="h-3.5 w-3.5" />
            Catálogo Realista Uso Creative Store
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#272C35] sm:text-4xl">
            Veja sua arte aplicada em toda a linha afetiva
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#5E6776]">
            Ao gerar sua prévia no estúdio acima, todos os produtos abaixo exibem automaticamente
            como sua estampa ficará no tecido real. Selecione seu favorito ou monte um kit afetivo!
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATALOG_PRODUCTS.map((product) => {
          const isMockupActive = selectedProductId === product.id;
          const qty = cartQuantities[product.id] || 0;

          return (
            <article
              key={product.id}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                product.comingSoon
                  ? 'border-[#ECE8E6] bg-[#FCFBFC] opacity-95'
                  : isMockupActive
                  ? 'border-[#5C7D99] shadow-soft ring-2 ring-[#5C7D99]/25'
                  : 'border-[#EAE4E1] shadow-card hover:-translate-y-0.5 hover:border-[#C7D8E6]'
              }`}
            >
              {/* Badges Superiores */}
              <div className="absolute left-3.5 top-3.5 z-10 flex flex-wrap gap-1.5">
                {product.comingSoon ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#3A3542] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
                    <Clock className="h-3 w-3 text-[#FADCCE]" />
                    {product.badge}
                  </span>
                ) : (
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold shadow-sm ${
                      product.featured
                        ? 'bg-[#D18291] text-white'
                        : 'bg-white/90 text-[#4A6984] backdrop-blur-sm'
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              {isMockupActive && !product.comingSoon && (
                <div className="absolute right-3.5 top-3.5 z-10 inline-flex items-center gap-1 rounded-full bg-[#5C7D99] px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                  <Check className="h-3 w-3" />
                  Em Destaque
                </div>
              )}

              {/* Fotografia de Estúdio com Sobreposição Têxtil Realista */}
              <div className="w-full overflow-hidden border-b border-[#F3EEEB] bg-[#F5EFEA]">
                <RealisticProductComposite
                  mockupType={product.mockupType}
                  artworkUrl={product.comingSoon ? null : generatedPreviewUrl}
                  compact
                  altText={product.name}
                />
              </div>

              {/* Conteúdo do Card */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-2xl font-bold leading-tight text-[#272C35]">
                  {product.name}
                </h3>

                <p className="mt-1 text-xs font-medium text-[#6C7584]">{product.subtitle}</p>
                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#555E6D]">
                  {product.emotionalCopy}
                </p>

                {/* Especificações técnicas exigidas (Peso e Dimensões) */}
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#F3EFEA] pt-3 text-[11px] font-medium text-[#687282]">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#F7F8FA] px-2.5 py-1">
                    <Scale className="h-3.5 w-3.5 text-[#5C7D99]" />
                    Peso: {product.weightGrams}g
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#F7F8FA] px-2.5 py-1">
                    <Ruler className="h-3.5 w-3.5 text-[#C97B86]" />
                    Dimensões: {product.dimensions}
                  </span>
                </div>

                {/* Preço + Controles de Seleção de Mockup e Quantidade */}
                <div className="mt-4 flex items-center justify-between gap-3 pt-1">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#8A93A2]">
                      {product.comingSoon ? 'Lançamento' : 'Investimento afetivo'}
                    </span>
                    <span
                      className={`font-serif text-2xl font-bold ${
                        product.comingSoon ? 'text-[#8C7B88]' : 'text-[#272C35]'
                      }`}
                    >
                      {product.comingSoon ? 'Em Breve' : formatBRL(product.price)}
                    </span>
                  </div>

                  {product.comingSoon ? (
                    <a
                      href={BRAND_LINKS.whatsappCatalog}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6DCE0] bg-[#FDF6F8] px-3.5 py-2 text-xs font-semibold text-[#945867] transition hover:bg-[#FAE6E9]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Lista VIP
                    </a>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProductForMockup(product.id);
                          onScrollToPersonalizer();
                        }}
                        title="Ampliar no palco de Mockup"
                        className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          isMockupActive
                            ? 'border-[#5C7D99] bg-[#F1F5F8] text-[#4A6984]'
                            : 'border-[#DCE3EB] bg-white text-[#4A5362] hover:border-[#5C7D99] hover:text-[#4A6984]'
                        }`}
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Ampliar</span>
                      </button>

                      {qty > 0 ? (
                        <div className="flex items-center rounded-xl border border-[#5C7D99] bg-[#F1F5F8] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, qty - 1)}
                            aria-label={`Diminuir quantidade de ${product.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-[#3D566D] transition hover:bg-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[24px] text-center text-xs font-bold text-[#272C35]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, qty + 1)}
                            aria-label={`Aumentar quantidade de ${product.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-[#3D566D] transition hover:bg-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateQuantity(product.id, 1);
                            onSelectProductForMockup(product.id);
                          }}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#5C7D99] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4A6984]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Adicionar</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
