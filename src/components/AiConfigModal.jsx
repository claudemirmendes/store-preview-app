import React, { useState } from 'react';
import {
  X,
  KeyRound,
  Sparkles,
  ShieldCheck,
  ExternalLink,
  CheckCircle2,
  Eye,
  EyeOff,
  Server,
  Info,
} from 'lucide-react';
import { resolveActiveProvider } from '../services/aiService';

export default function AiConfigModal({ isOpen, onClose, aiConfig, onSaveConfig }) {
  const [draft, setDraft] = useState(aiConfig);
  const [showKeys, setShowKeys] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  if (!isOpen) return null;

  const activeEngine = resolveActiveProvider(draft);

  const handleSave = (e) => {
    e.preventDefault();
    onSaveConfig(draft);
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F242D]/60 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#EAE4E1] bg-[#F9F9FB] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E6E1DF] bg-white/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4FA] text-[#4A6984]">
              <KeyRound className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-[#272C35] sm:text-2xl">
                Conectar IA Real (OpenAI / Codex ou Gemini)
              </h2>
              <p className="text-[11px] text-[#6C7584]">
                A chave fica salva exclusivamente no navegador deste aparelho (nunca vai para o GitHub)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#555E6D] hover:bg-[#F3F4F6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-5 p-6">
          {/* Status atual */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DCE6F0] bg-[#F2F7FB] px-4 py-3 text-xs">
            <span className="font-semibold text-[#34495C]">
              Motor ativo agora:{' '}
              <strong className="uppercase text-[#4A6984]">
                {activeEngine === 'openai'
                  ? 'OpenAI / Plataforma Codex (gpt-image-1)'
                  : activeEngine === 'gemini'
                  ? 'Google Gemini Image (Real)'
                  : activeEngine === 'proxy'
                  ? 'Proxy Seguro em Nuvem'
                  : 'Compositor Artístico Local (Sem Chave)'}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setShowKeys(!showKeys)}
              className="inline-flex items-center gap-1 font-semibold text-[#5C7D99] hover:underline"
            >
              {showKeys ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{showKeys ? 'Ocultar chaves' : 'Mostrar chaves'}</span>
            </button>
          </div>

          {/* Seletor de Provedor */}
          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#555E6D]">
              Provedor de IA Preferido
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { id: 'auto', label: 'Automático' },
                { id: 'openai', label: 'OpenAI / Codex' },
                { id: 'gemini', label: 'Google Gemini' },
                { id: 'local', label: 'Simulador Local' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, provider: opt.id }))}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    draft.provider === opt.id
                      ? 'border-[#5C7D99] bg-[#5C7D99] text-white shadow-sm'
                      : 'border-[#DCE2EA] bg-white text-[#4A5362] hover:border-[#9FBBD2]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bloco 1 PRINCIPAL: OpenAI / Conta Pessoal Codex */}
          <div className="rounded-2xl border-2 border-[#C7D8E6] bg-white p-4 space-y-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#5C7D99]" />
                <h3 className="text-sm font-bold text-[#272C35]">
                  1. Sua Conta Pessoal OpenAI / Codex (`gpt-image-1`)
                </h3>
              </div>
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C7D99] hover:underline"
              >
                <span>Criar chave `sk-proj-...` na OpenAI</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-[#FFF8F4] p-3 text-[11px] leading-relaxed text-[#5C514F]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C97B86]" />
              <p>
                <strong>Dica importante:</strong> Faça login em{' '}
                <span className="font-mono">platform.openai.com/api-keys</span> usando o{' '}
                <strong>mesmo e-mail da sua conta pessoal do Codex/ChatGPT</strong> e gere uma Secret
                Key (<code>sk-proj-...</code>). Ela usa o endpoint oficial de edição de imagens com{' '}
                <code>quality: low</code> (~US$ 0,01 por prévia!).
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                  OpenAI Secret Key (`sk-proj-...` ou `sk-...`)
                </label>
                <input
                  type={showKeys ? 'text' : 'password'}
                  value={draft.openaiApiKey}
                  onChange={(e) => setDraft((d) => ({ ...d, openaiApiKey: e.target.value }))}
                  placeholder="sk-proj-..."
                  className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs font-mono text-[#272C35] focus:border-[#5C7D99] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                  Modelo de Imagem
                </label>
                <input
                  type="text"
                  value={draft.openaiModel}
                  onChange={(e) => setDraft((d) => ({ ...d, openaiModel: e.target.value }))}
                  placeholder="gpt-image-1"
                  className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs font-mono text-[#272C35] focus:border-[#5C7D99] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Bloco 2: Google Gemini Alternativo */}
          <div className="rounded-2xl border border-[#EAE4E1] bg-white p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#C97B86]" />
                <h3 className="text-sm font-bold text-[#272C35]">
                  2. Alternativa: Google Gemini API (`gemini-2.5-flash-image`)
                </h3>
              </div>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C7D99] hover:underline"
              >
                <span>Gerar chave no Google AI Studio</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                  Chave Gemini API (`AIza...`)
                </label>
                <input
                  type={showKeys ? 'text' : 'password'}
                  value={draft.geminiApiKey}
                  onChange={(e) => setDraft((d) => ({ ...d, geminiApiKey: e.target.value }))}
                  placeholder="AIzaSy..."
                  className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs font-mono text-[#272C35] focus:border-[#5C7D99] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="mb-1 block text-xs font-semibold text-[#3B4250]">
                  Modelo Gemini
                </label>
                <input
                  type="text"
                  value={draft.geminiModel}
                  onChange={(e) => setDraft((d) => ({ ...d, geminiModel: e.target.value }))}
                  placeholder="gemini-2.5-flash-image"
                  className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs font-mono text-[#272C35] focus:border-[#5C7D99] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Bloco 3: Proxy Seguro para Produção Pública */}
          <div className="rounded-2xl border border-[#EAE4E1] bg-white p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <Server className="h-4 w-4 text-[#4F8A6B]" />
              <h3 className="text-sm font-bold text-[#272C35]">
                3. Produção Pública p/ Clientes: Proxy Cloudflare Worker (Opcional)
              </h3>
            </div>
            <p className="text-xs text-[#646E7E]">
              Para clientes finais usarem sua loja no GitHub Pages sem precisarem de chave e sem
              expor sua <code>OPENAI_API_KEY</code>, publique gratuitamente{' '}
              <code>server/cloudflare-ai-proxy.js</code> na Cloudflare e informe a URL abaixo:
            </p>
            <input
              type="url"
              value={draft.proxyUrl}
              onChange={(e) => setDraft((d) => ({ ...d, proxyUrl: e.target.value }))}
              placeholder="https://uso-creative-ai.seu-usuario.workers.dev"
              className="w-full rounded-xl border border-[#DCE2EA] bg-[#FCFCFD] px-3 py-2 text-xs font-mono text-[#272C35] focus:border-[#5C7D99] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-1.5 text-[11px] text-[#6C7584]">
              <ShieldCheck className="h-4 w-4 text-[#4F8A6B]" />
              <span>Armazenamento local seguro • Zero exposição no código-fonte</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const cleared = {
                    ...draft,
                    provider: 'auto',
                    geminiApiKey: '',
                    openaiApiKey: '',
                    proxyUrl: '',
                  };
                  setDraft(cleared);
                  onSaveConfig(cleared);
                }}
                className="rounded-xl border border-[#E2E6EC] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#646E7E] hover:bg-[#F3F4F6]"
              >
                Limpar Chaves
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5C7D99] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#4A6984]"
              >
                {savedToast ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Salvo!</span>
                  </>
                ) : (
                  <span>Salvar e Ativar IA</span>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
