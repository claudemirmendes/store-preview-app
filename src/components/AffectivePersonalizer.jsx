import React, { useRef, useState } from 'react';
import {
  Upload,
  Sparkles,
  Wand2,
  Heart,
  CheckCircle2,
  Lock,
  ArrowRight,
  ImagePlus,
  RefreshCw,
} from 'lucide-react';
import { PRESET_SCENARIOS, DEMO_PETS, INITIAL_AI_CREDITS } from '../data/catalog';

function ScenarioThumbnail({ id }) {
  if (id === 'galaxia') {
    return (
      <svg viewBox="0 0 120 72" className="h-full w-full object-cover">
        <defs>
          <linearGradient id="gal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#19223B" />
            <stop offset="55%" stopColor="#3B5183" />
            <stop offset="100%" stopColor="#8E6C9E" />
          </linearGradient>
        </defs>
        <rect width="120" height="72" fill="url(#gal)" />
        <circle cx="34" cy="28" r="22" fill="#F2BAC9" opacity="0.25" />
        <circle cx="88" cy="48" r="20" fill="#8CD2F0" opacity="0.22" />
        <circle cx="22" cy="18" r="1.5" fill="#FFF" />
        <circle cx="52" cy="14" r="2" fill="#FFE6C2" />
        <circle cx="96" cy="20" r="1.6" fill="#FFF" />
        <circle cx="72" cy="36" r="1.2" fill="#FFF" />
        <circle cx="40" cy="54" r="1.8" fill="#FFE6C2" />
        <path d="M60 16 L62 22 L68 24 L62 26 L60 32 L58 26 L52 24 L58 22 Z" fill="#FFF6E5" opacity="0.9" />
      </svg>
    );
  }
  if (id === 'praia') {
    return (
      <svg viewBox="0 0 120 72" className="h-full w-full object-cover">
        <rect width="120" height="44" fill="#82D1E3" />
        <circle cx="92" cy="18" r="10" fill="#FFF4CF" />
        <rect y="38" width="120" height="16" fill="#2E96AD" />
        <path d="M0 52 Q60 46 120 53 L120 72 L0 72 Z" fill="#F7E4C8" />
        <path d="M0 12 Q24 16 34 32" stroke="#3B846B" strokeWidth="4" fill="none" />
        <path d="M0 22 Q18 24 26 38" stroke="#4CA083" strokeWidth="3" fill="none" />
      </svg>
    );
  }
  if (id === 'renascentista') {
    return (
      <svg viewBox="0 0 120 72" className="h-full w-full object-cover">
        <defs>
          <radialGradient id="ren" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#9A745D" />
            <stop offset="100%" stopColor="#2F211B" />
          </radialGradient>
        </defs>
        <rect width="120" height="72" fill="url(#ren)" />
        <rect x="7" y="7" width="106" height="58" rx="4" stroke="#D9B37C" strokeWidth="2" fill="none" opacity="0.7" />
        <ellipse cx="60" cy="36" rx="20" ry="22" fill="#DDBB9E" opacity="0.35" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 72" className="h-full w-full object-cover">
      <defs>
        <linearGradient id="jar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0E8" />
          <stop offset="55%" stopColor="#FAD9E0" />
          <stop offset="100%" stopColor="#C8E0CE" />
        </linearGradient>
      </defs>
      <rect width="120" height="72" fill="url(#jar)" />
      <circle cx="24" cy="24" r="7" fill="#EE9AAF" />
      <circle cx="24" cy="24" r="2.5" fill="#FFF5CC" />
      <circle cx="94" cy="22" r="8" fill="#F5B498" />
      <circle cx="94" cy="22" r="3" fill="#FFF5CC" />
      <circle cx="38" cy="54" r="7" fill="#D3AEE0" />
      <circle cx="84" cy="52" r="8" fill="#EE9AAF" />
      <circle cx="62" cy="18" r="5" fill="#FFE094" />
    </svg>
  );
}

const PROMPT_SUGGESTIONS = [
  'Em um campo de girassóis sob a luz do sol',
  'Entre nuvens douradas suaves ao entardecer',
  'Em um jardim florido com borboletas delicadas',
];

export default function AffectivePersonalizer({
  petName,
  onPetNameChange,
  isMemorial,
  onMemorialChange,
  petImageSrc,
  petFileName,
  onPetUpload,
  onSelectDemoPet,
  selectedScenarioId,
  onSelectScenario,
  promptText,
  onPromptChange,
  credits,
  hasGeneratedOnce,
  isGenerating,
  onGenerateOrModify,
  onScrollToCheckoutSection,
  aiError,
  onOpenAiConfig,
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleFiles = (files) => {
    const file = files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Por favor, selecione um arquivo de imagem (JPG, PNG ou WEBP).');
      return;
    }
    setUploadError('');
    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === 'string') {
        onPetUpload(e.target.result, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const isOutOfCredits = credits <= 0;
  const canSubmit = Boolean(petImageSrc) && !isGenerating && !isOutOfCredits;

  return (
    <div className="flex flex-col gap-5 rounded-3xl border border-[#EAE4E1] bg-white p-5 shadow-soft sm:p-6">
      {/* Cabeçalho interno do Personalizador */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#F2ECE9] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF4F5] px-3 py-1 text-[11px] font-semibold text-[#A65B6B]">
            <Wand2 className="h-3.5 w-3.5" />
            Estúdio de IA • Personalizador Afetivo
          </span>
          <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#272C35] sm:text-[26px]">
            Crie o retrato dos sonhos do seu pet
          </h3>
        </div>
        <div className="rounded-2xl bg-[#F6F8FA] px-3.5 py-2 text-right ring-1 ring-[#E3EBF2]">
          <span className="block text-[11px] font-medium text-[#6C7686]">Saldo gratuito</span>
          <span className="text-sm font-bold text-[#4A6984]">
            {credits} de {INITIAL_AI_CREDITS} {credits === 1 ? 'crédito' : 'créditos'}
          </span>
        </div>
      </div>

      {/* Passo 1: Nome do Pet + Modo Homenagem Afetiva */}
      <div className="grid gap-3 sm:grid-cols-12">
        <div className="sm:col-span-7">
          <label
            htmlFor="pet-name-input"
            className="mb-1.5 block text-xs font-semibold text-[#3B4250]"
          >
            1. Qual é o nome do seu pet?
          </label>
          <input
            id="pet-name-input"
            type="text"
            value={petName}
            onChange={(e) => onPetNameChange(e.target.value)}
            placeholder="Ex: Bento, Mel, Luna..."
            maxLength={28}
            className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3.5 py-2.5 text-sm text-[#272C35] placeholder:text-[#9AA3B2] focus:border-[#5C7D99] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5C7D99]/20"
          />
        </div>

        <div className="flex items-end sm:col-span-5">
          <button
            type="button"
            onClick={() => onMemorialChange(!isMemorial)}
            className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
              isMemorial
                ? 'border-[#E8AEB9] bg-[#FDF4F5] text-[#944D5C]'
                : 'border-[#E5E7EB] bg-[#FBFBFB] text-[#555E6D] hover:border-[#FADCCE]'
            }`}
          >
            <span className="flex items-center gap-2">
              <Heart
                className={`h-4 w-4 shrink-0 ${
                  isMemorial ? 'fill-[#D18291] text-[#D18291]' : 'text-[#9AA3B2]'
                }`}
              />
              <span>Memorial / Saudade Eterna</span>
            </span>
            <span
              className={`h-4 w-7 rounded-full p-0.5 transition ${
                isMemorial ? 'bg-[#D18291]' : 'bg-[#D4DAE3]'
              }`}
            >
              <span
                className={`block h-3 w-3 rounded-full bg-white transition-transform ${
                  isMemorial ? 'translate-x-3' : 'translate-x-0'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Passo 2: Drag & Drop da Foto do Pet */}
      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <label className="text-xs font-semibold text-[#3B4250]">
            2. Foto do seu companheiro(a)
          </label>
          <span className="text-[11px] text-[#7B8494]">
            Dica: fotos com o rostinho bem iluminado ficam ainda mais lindas
          </span>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
          }}
          className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center transition-all ${
            isDragging
              ? 'border-[#5C7D99] bg-[#F1F5F8]'
              : petImageSrc
              ? 'border-[#C7D8E6] bg-[#F9FBFC] hover:border-[#5C7D99]'
              : 'border-[#E6CECA] bg-gradient-to-b from-[#FFF9F6] to-[#FDF4F5]/60 hover:border-[#D18291]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />

          {petImageSrc ? (
            <div className="flex w-full items-center gap-4 text-left">
              <img
                src={petImageSrc}
                alt="Foto enviada do pet"
                className="h-16 w-16 shrink-0 rounded-2xl object-cover shadow-sm ring-2 ring-white"
              />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#3D566D]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4F8A6B]" />
                  <span className="truncate">{petFileName || 'Foto do pet carregada'}</span>
                </p>
                <p className="mt-0.5 text-xs text-[#687282]">
                  Clique ou arraste outra imagem caso deseje trocar a foto base.
                </p>
              </div>
              <span className="hidden rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#5C7D99] shadow-sm ring-1 ring-[#DCE6F0] sm:inline-flex items-center gap-1">
                <ImagePlus className="h-3.5 w-3.5" />
                Trocar
              </span>
            </div>
          ) : (
            <>
              <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#5C7D99] shadow-sm ring-1 ring-[#F2E2DE] transition-transform group-hover:scale-105">
                <Upload className="h-5 w-5" />
              </div>
              <p className="text-sm font-semibold text-[#272C35]">
                Arraste e solte a foto do seu pet aqui, ou{' '}
                <span className="text-[#5C7D99] underline">clique para escolher</span>
              </p>
              <p className="mt-1 text-xs text-[#7B8494]">
                Aceita JPG, PNG ou WEBP direto do celular ou computador
              </p>
            </>
          )}
        </div>

        {uploadError && (
          <p className="mt-1.5 text-xs font-medium text-[#B85265]">{uploadError}</p>
        )}

        {/* Atalho de fotos exemplo para validação rápida do protótipo */}
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium text-[#7B8494]">
            Sem foto agora? Teste com um exemplo:
          </span>
          {DEMO_PETS.map((demo) => (
            <button
              key={demo.id}
              type="button"
              onClick={() => onSelectDemoPet(demo)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE4E1] bg-[#FCFBFA] px-2.5 py-1 text-[11px] font-medium text-[#4A5362] transition hover:border-[#C7D8E6] hover:bg-[#F1F5F8]"
            >
              <img src={demo.src} alt={demo.name} className="h-4 w-4 rounded-full object-cover" />
              <span>
                {demo.name} ({demo.breed})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Passo 3: Seletor de Cenários Prontos (4 opções curadas p/ baratear custos) */}
      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-1">
          <label className="text-xs font-semibold text-[#3B4250]">
            3. Seletor de Cenários Prontos (Curadoria Econômica)
          </label>
          <span className="rounded-full bg-[#FFF5EE] px-2.5 py-0.5 text-[10px] font-semibold text-[#B06C52]">
            Pré-otimizados para tecido
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {PRESET_SCENARIOS.map((scn) => {
            const active = selectedScenarioId === scn.id;
            return (
              <button
                key={scn.id}
                type="button"
                onClick={() => onSelectScenario(scn)}
                className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all ${
                  active
                    ? 'border-[#5C7D99] bg-[#F4F8FB] shadow-sm ring-1 ring-[#5C7D99]'
                    : 'border-[#EAE5E2] bg-white hover:border-[#C7D8E6]'
                }`}
              >
                <div className="relative h-16 w-full overflow-hidden">
                  <ScenarioThumbnail id={scn.id} />
                  {active && (
                    <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#5C7D99] text-white shadow">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
                <div className="p-2.5">
                  <span className="block text-xs font-bold leading-snug text-[#272C35]">
                    {scn.title}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-[#6D7685]">
                    {scn.costNote}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Passo 4: Campo de Texto (Prompt Livre / Personalizado) */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label
            htmlFor="ai-prompt-textarea"
            className="text-xs font-semibold text-[#3B4250]"
          >
            4. Toque autoral da cena (Prompt de IA)
          </label>
          {selectedScenarioId !== 'custom' && (
            <button
              type="button"
              onClick={() => {
                onSelectScenario({ id: 'custom', defaultPrompt: '' });
              }}
              className="text-[11px] font-medium text-[#5C7D99] hover:underline"
            >
              Usar apenas descrição livre
            </button>
          )}
        </div>

        <textarea
          id="ai-prompt-textarea"
          rows={2}
          value={promptText}
          onChange={(e) => onPromptChange(e.target.value)}
          placeholder="Onde você gostaria de ver seu pet? (ex: em um campo de girassóis sob a luz do sol)"
          className="w-full resize-none rounded-2xl border border-[#DCE2EA] bg-[#FCFCFD] px-3.5 py-2.5 text-xs leading-relaxed text-[#272C35] placeholder:text-[#949EAE] focus:border-[#5C7D99] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5C7D99]/20 sm:text-sm"
        />

        <div className="mt-2 flex flex-wrap gap-1.5">
          {PROMPT_SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                onSelectScenario({ id: 'custom', defaultPrompt: suggestion });
                onPromptChange(suggestion);
              }}
              className="rounded-full bg-[#F6F4F3] px-2.5 py-1 text-[11px] text-[#5C6472] transition hover:bg-[#FDEEE5] hover:text-[#3B3330]"
            >
              + {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Feedback amigável caso a chave de API tenha algum erro (sem descontar crédito!) */}
      {aiError && (
        <div className="rounded-2xl border border-[#F0C6CE] bg-[#FDF4F5] p-3.5 text-xs text-[#944D5C]">
          <p className="font-bold">Não foi possível concluir a chamada na API de IA:</p>
          <p className="mt-0.5 leading-relaxed">{aiError}</p>
          <button
            type="button"
            onClick={onOpenAiConfig}
            className="mt-2 inline-flex items-center gap-1 font-bold text-[#4A6984] underline"
          >
            Revisar chave OpenAI / Gemini ou usar Simulador Local →
          </button>
        </div>
      )}

      {/* Ação de Geração / Modificação com Controle de Créditos */}
      {isOutOfCredits ? (
        <div className="rounded-2xl border border-[#F0C6CE] bg-gradient-to-br from-[#FFF7F4] via-[#FDF3F5] to-[#F7ECF0] p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#C97B86] shadow-sm">
              <Heart className="h-4 w-4 fill-[#E8AEB9]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-[#3A2F33]">
                Suas prévias gratuitas foram utilizadas com carinho ✨
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5F5156]">
                Adorou a ideia ou quer algum ajuste especial? Ao fechar seu pedido agora,{' '}
                <strong>nosso designer humano finalizará a arte do seu pet profissionalmente</strong>{' '}
                em altíssima resolução, atendendo cada detalhe seu e enviando para aprovação no
                WhatsApp antes de estampar!
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl bg-[#D9DEE5] px-3.5 py-2 text-xs font-semibold text-[#7A8391]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Créditos de IA Esgotados (0/{INITIAL_AI_CREDITS})
                </button>
                <button
                  type="button"
                  onClick={onScrollToCheckoutSection}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#5C7D99] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4A6984]"
                >
                  <span>Fechar Pedido p/ Designer Finalizar</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <button
            type="button"
            disabled={!canSubmit}
            onClick={onGenerateOrModify}
            className={`flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all ${
              canSubmit
                ? 'bg-[#5C7D99] hover:bg-[#4A6984] active:scale-[0.99]'
                : 'cursor-not-allowed bg-[#B8C6D3]'
            }`}
          >
            {hasGeneratedOnce ? (
              <>
                <RefreshCw className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>
                  {isGenerating
                    ? 'Modificando arte afetiva...'
                    : 'Modificar Imagem com IA (Consome 1 crédito)'}
                </span>
              </>
            ) : (
              <>
                <Sparkles className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>
                  {isGenerating
                    ? 'Gerando prévia afetiva...'
                    : 'Gerar Prévia no Produto (Consome 1 crédito)'}
                </span>
              </>
            )}
          </button>

          {!petImageSrc && (
            <p className="text-center text-[11px] text-[#8A7A7D]">
              Envie uma foto do seu pet (ou escolha um pet exemplo acima) para liberar a geração.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
