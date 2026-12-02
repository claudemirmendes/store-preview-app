import React from 'react';
import { Sparkles, Instagram, MessageCircle, ShoppingBag, Heart, KeyRound } from 'lucide-react';
import { BRAND_LINKS, INITIAL_AI_CREDITS, formatBRL } from '../data/catalog';

export default function Header({
  credits,
  cartCount,
  cartSubtotal,
  onOpenCheckout,
  onScrollToSection,
  onOpenAiConfig,
  hasRealAiConnected,
}) {
  const isOutOfCredits = credits <= 0;

  return (
    <header className="sticky top-0 z-40 border-b border-[#ECE8E6] bg-[#F9F9FB]/90 backdrop-blur-md">
      <div className="bg-gradient-to-r from-[#FDEEE5] via-[#FAE6E9] to-[#E8EFF5] px-4 py-1.5 text-center text-xs font-medium text-[#4A4348]">
        <span className="inline-flex items-center gap-1.5">
          <Heart className="h-3.5 w-3.5 fill-[#D18291] text-[#D18291]" />
          E-commerce Afetivo • Cada estampa passa por revisão artesanal humana em Alta Definição antes da produção
        </span>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Logotipo Uso Creative Store */}
        <a
          href="#topo"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Uso Creative Store - Início"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FADCCE] via-[#FAE6E9] to-[#DDE7F0] shadow-sm ring-1 ring-white transition-transform duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 40 40"
              className="h-7 w-7 text-[#4A6984]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 33C20 33 8.5 25.6 8.5 16.8C8.5 12.9 11.6 9.8 15.4 9.8C17.6 9.8 19.1 10.9 20 12.2C20.9 10.9 22.4 9.8 24.6 9.8C28.4 9.8 31.5 12.9 31.5 16.8C31.5 25.6 20 33 20 33Z"
                stroke="currentColor"
                strokeWidth="2"
                fill="#FFF8F6"
              />
              <circle cx="16" cy="18.2" r="1.5" fill="#D18291" />
              <circle cx="20" cy="16.5" r="1.5" fill="#D18291" />
              <circle cx="24" cy="18.2" r="1.5" fill="#D18291" />
              <ellipse cx="20" cy="22" rx="3.2" ry="2.4" fill="#5C7D99" />
            </svg>
          </div>
          <div>
            <span className="block font-serif text-2xl font-bold leading-none tracking-tight text-[#272C35]">
              Uso Creative Store
            </span>
            <span className="mt-0.5 block text-[11px] font-medium tracking-wide text-[#7B8494]">
              {BRAND_LINKS.instagramHandle} • Memórias Afetivas
            </span>
          </div>
        </a>

        {/* Contador Visual de Créditos de IA + Botão Conectar API OpenAI/Codex/Gemini */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onScrollToSection('personalizador')}
            title="Clique para ir ao Personalizador Afetivo com IA"
            className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:px-4 sm:py-2 ${
              isOutOfCredits
                ? 'border-[#E8AEB9] bg-[#FDF4F5] text-[#9E5262]'
                : 'border-[#C7D8E6] bg-white text-[#3D566D] shadow-sm hover:border-[#9FBBD2]'
            }`}
          >
            <Sparkles
              className={`h-4 w-4 ${
                isOutOfCredits ? 'text-[#D18291]' : 'text-[#5C7D99] animate-pulse'
              }`}
            />
            <span>Créditos de IA:</span>
            <span className="flex items-center gap-1">
              {Array.from({ length: INITIAL_AI_CREDITS }).map((_, idx) => {
                const active = idx < credits;
                return (
                  <span
                    key={idx}
                    className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                      active
                        ? 'bg-[#5C7D99] ring-2 ring-[#E2EBF2]'
                        : 'bg-[#E5E7EB]'
                    }`}
                  />
                );
              })}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                isOutOfCredits
                  ? 'bg-[#FAE6E9] text-[#9E5262]'
                  : 'bg-[#F1F5F8] text-[#4A6984]'
              }`}
            >
              {credits}/{INITIAL_AI_CREDITS}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenAiConfig}
            title="Configurar chave OpenAI / Codex ou Gemini"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition ${
              hasRealAiConnected
                ? 'border-[#A7D7BE] bg-[#F2FBF6] text-[#2B6E4C]'
                : 'border-[#DCE3EC] bg-white text-[#4A5362] hover:border-[#5C7D99] hover:text-[#4A6984]'
            }`}
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">
              {hasRealAiConnected ? 'IA Real Conectada' : 'Conectar API IA'}
            </span>
          </button>
        </div>

        {/* Links Sociais Ativos + Resumo do Pedido */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href={BRAND_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E1DF] bg-white px-3 py-2 text-xs font-medium text-[#47505E] transition hover:border-[#E8AEB9] hover:bg-[#FDF4F5] hover:text-[#9E5262]"
          >
            <Instagram className="h-3.5 w-3.5 text-[#C97183]" />
            <span className="hidden md:inline">Instagram</span>
          </a>

          <a
            href={BRAND_LINKS.whatsappCatalog}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8E0] bg-white px-3 py-2 text-xs font-medium text-[#3B5949] transition hover:border-[#9EC6AD] hover:bg-[#F3FAF5]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#3C8C62]" />
            <span className="hidden md:inline">Catálogo WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onOpenCheckout}
            className="inline-flex items-center gap-2 rounded-full bg-[#5C7D99] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4A6984] active:scale-[0.99]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>
              {cartCount} {cartCount === 1 ? 'item' : 'itens'}
            </span>
            <span className="hidden border-l border-white/25 pl-2 sm:inline">
              {formatBRL(cartSubtotal)}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
