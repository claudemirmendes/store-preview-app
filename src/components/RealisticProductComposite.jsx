import React from 'react';
import { Sparkles } from 'lucide-react';

// Coordenadas calibradas pixel-a-pixel sobre as fotos reais de estúdio em /public/mockups/*.jpg
const STUDIO_SPECS = {
  canga: {
    photo: 'mockups/canga.jpg',
    aspectClass: 'aspect-[1100/821]',
    // Área exata do tecido branco da canga entre as franjas esquerda e direita
    printZoneStyle: {
      left: '11.5%',
      top: '20.8%',
      width: '76.3%',
      height: '58.2%',
      borderRadius: '2px',
    },
    blendOpacity: 0.93,
    clipType: 'rect',
    emptyLabel: 'Canga 140x100cm com franjas',
  },
  toalha: {
    photo: 'mockups/toalha.jpg',
    aspectClass: 'aspect-[1100/821]',
    // Painel central felpudo entre as duas barras maquinetadas brancas da toalha
    printZoneStyle: {
      left: '16.6%',
      top: '18.6%',
      width: '65.8%',
      height: '62.0%',
      borderRadius: '2px',
    },
    blendOpacity: 0.91,
    clipType: 'rect',
    emptyLabel: 'Toalha Felpuda 150x80cm',
  },
  bolsa: {
    photo: 'mockups/bolsa.jpg',
    aspectClass: 'aspect-square',
    // Área nobre de estampa DTF/sublimação centralizada no painel frontal de algodão cru
    printZoneStyle: {
      left: '29.2%',
      top: '41.0%',
      width: '40.5%',
      height: '40.0%',
      borderRadius: '6px',
    },
    blendOpacity: 0.9,
    clipType: 'rect',
    emptyLabel: 'Ecobag Algodão Cru 40x40cm',
  },
  almofada: {
    photo: 'mockups/almofada.jpg',
    aspectClass: 'aspect-square',
    // Face estofada interna ao vivo/costura da almofada 45x45cm
    printZoneStyle: {
      left: '19.6%',
      top: '23.4%',
      width: '60.8%',
      height: '57.2%',
    },
    blendOpacity: 0.91,
    clipType: 'pillow',
    emptyLabel: 'Almofada Ultra Macia 45x45cm',
  },
  funko: {
    photo: 'mockups/funko.jpg',
    aspectClass: 'aspect-[1100/821]',
    printZoneStyle: null,
    blendOpacity: 1,
    clipType: 'none',
    emptyLabel: 'Miniatura Colecionável 10cm',
  },
};

/**
 * Componente fotográfico realista que projeta a arte gerada pela IA diretamente sobre
 * a fotografia real de estúdio do produto usando fusão têxtil `mix-blend-mode: multiply`,
 * preservando dobras reais do tecido, trama de algodão, felpa, luz solar e sombras!
 */
export default function RealisticProductComposite({
  mockupType = 'canga',
  artworkUrl,
  compact = false,
  altText = 'Mockup realista Uso Creative Store',
}) {
  const spec = STUDIO_SPECS[mockupType] || STUDIO_SPECS.canga;
  const baseUrl = import.meta.env.BASE_URL || './';
  const photoSrc = `${baseUrl}${spec.photo}`;
  const clipId = `pillow-clip-${compact ? 'sm' : 'lg'}`;

  return (
    <div className={`relative w-full overflow-hidden select-none ${spec.aspectClass}`}>
      {/* Definição de máscara curva orgânica para acompanhar o volume real da almofada */}
      {spec.clipType === 'pillow' && (
        <svg width="0" height="0" className="absolute">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d="M 0.02,0.01 Q 0.50,0.105 0.98,0.01 Q 0.935,0.50 0.99,0.985 Q 0.50,0.965 0.01,0.985 Q 0.065,0.50 0.02,0.01 Z" />
            </clipPath>
          </defs>
        </svg>
      )}

      {/* Fotografia real de estúdio do produto ofertado */}
      <img
        src={photoSrc}
        alt={altText}
        className="h-full w-full object-cover"
        draggable={false}
      />

      {/* Camada de Estampa Têxtil sobre a área exata do produto */}
      {spec.printZoneStyle && (
        <div
          style={{
            ...spec.printZoneStyle,
            clipPath: spec.clipType === 'pillow' ? `url(#${clipId})` : undefined,
          }}
          className=" absolute overflow-hidden transition-all duration-500"
        >
          {artworkUrl ? (
            <>
              {/* Fusão Multiply transfere 100% das dobras, rugas, felpa e sombras reais da foto para a estampa */}
              <img
                src={artworkUrl}
                alt="Estampa personalizada aplicada no tecido"
                style={{ opacity: spec.blendOpacity }}
                className="h-full w-full object-cover mix-blend-multiply transition-all duration-500"
                draggable={false}
              />

              {/* Sutil suavização interna de borda para imitar tingimento de sublimação nas fibras */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  boxShadow: 'inset 0 0 6px rgba(255, 252, 248, 0.35)',
                }}
              />

              {/* Selo central semitransparente extra de proteção no palco principal */}
              {!compact && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="-rotate-12 rounded-md bg-black/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-white/80 backdrop-blur-[0.5px] sm:text-xs">
                    Uso Creative Store - Prévia
                  </span>
                </div>
              )}
            </>
          ) : (
            /* Guia delicada sobre o produto real em branco antes de gerar a primeira estampa */
            <div className="flex h-full w-full flex-col items-center justify-center rounded border border-dashed border-[#5C7D99]/35 bg-[#5C7D99]/[0.04] p-2 text-center">
              {!compact ? (
                <div className="rounded-2xl bg-white/85 px-4 py-2.5 shadow-sm backdrop-blur-sm">
                  <div className="mx-auto mb-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#F1F5F8] text-[#4A6984]">
                    <Sparkles className="h-3.5 w-3.5" />
                  </div>
                  <p className="font-serif text-base font-bold text-[#272C35] sm:text-lg">
                    Área da sua estampa exclusiva
                  </p>
                  <p className="text-[11px] text-[#586170]">
                    Envie a foto ao lado e clique em <strong>Gerar Prévia</strong>
                  </p>
                </div>
              ) : (
                <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#4A6984] shadow-sm backdrop-blur-sm">
                  {spec.emptyLabel}
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
