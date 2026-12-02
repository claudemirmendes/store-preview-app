// Serviço Integrado de IA Afetiva — Uso Creative Store
// Suporta 3 modos:
// 1. Google Gemini API (Nativo Multimodal: foto do pet + cenário -> arte têxtil)
// 2. OpenAI Image API / Codex Platform (gpt-image-1 / images/edits)
// 3. Proxy Backend Seguro (Cloudflare Worker / Node) para produção pública sem expor chaves
// + Fallback automático local em Canvas caso nenhuma chave esteja configurada.

import { applyPreviewProtectionAndWatermark, generateAffectivePreview } from '../utils/canvasGenerator';

const STORAGE_KEY = 'ucs_ai_settings_v1';

export const DEFAULT_AI_CONFIG = {
  provider: import.meta.env.VITE_AI_PROVIDER || 'auto', // 'auto' | 'gemini' | 'openai' | 'proxy' | 'local'
  geminiApiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
  geminiModel: import.meta.env.VITE_GEMINI_MODEL || 'gemini-2.5-flash-image',
  openaiApiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  openaiModel: import.meta.env.VITE_OPENAI_MODEL || 'gpt-image-1',
  proxyUrl: import.meta.env.VITE_AI_PROXY_URL || '',
};

export function loadAiConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_AI_CONFIG };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_AI_CONFIG,
      ...parsed,
      // Se houver variável no .env.local e o localStorage estiver vazio, prioriza o .env.local
      geminiApiKey: parsed.geminiApiKey || DEFAULT_AI_CONFIG.geminiApiKey,
      openaiApiKey: parsed.openaiApiKey || DEFAULT_AI_CONFIG.openaiApiKey,
      proxyUrl: parsed.proxyUrl || DEFAULT_AI_CONFIG.proxyUrl,
    };
  } catch {
    return { ...DEFAULT_AI_CONFIG };
  }
}

export function saveAiConfig(nextConfig) {
  const merged = { ...DEFAULT_AI_CONFIG, ...nextConfig };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignora erro de quota privada
  }
  return merged;
}

export function resolveActiveProvider(config) {
  if (config.provider === 'local') return 'local';
  if (config.provider === 'proxy' && config.proxyUrl.trim()) return 'proxy';
  if (config.provider === 'gemini' && config.geminiApiKey.trim()) return 'gemini';
  if (config.provider === 'openai' && config.openaiApiKey.trim()) return 'openai';

  // Modo 'auto': prioriza Proxy -> OpenAI/Codex -> Gemini -> Simulador Local
  if (config.proxyUrl.trim()) return 'proxy';
  if (config.openaiApiKey.trim()) return 'openai';
  if (config.geminiApiKey.trim()) return 'gemini';
  return 'local';
}

// Converte qualquer imagem (JPG, PNG, WEBP ou SVG de exemplo) em PNG rasterizado limpo p/ envio às APIs
async function rasterizePetImage(imageSrc, maxSide = 768) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width || 512, img.height || 512));
      const w = Math.max(256, Math.round((img.width || 512) * scale));
      const h = Math.max(256, Math.round((img.height || 512) * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);

      const dataUrl = canvas.toDataURL('image/png');
      const base64 = dataUrl.split(',')[1];
      canvas.toBlob((blob) => {
        resolve({ base64, mimeType: 'image/png', blob, width: w, height: h });
      }, 'image/png');
    };
    img.onerror = () => reject(new Error('Não foi possível ler a imagem enviada do pet.'));
    img.src = imageSrc;
  });
}

function buildBoutiquePrompt({ scenarioTitle, promptText, petName, isMemorial, isModification }) {
  const memorialInstruction = isMemorial
    ? 'Transmita uma atmosfera serena, angelical, acolhedora e luminosa de homenagem afetiva eterna.'
    : 'Transmita alegria, afeto, aconchego e vivacidade.';

  const modInstruction = isModification
    ? 'Crie uma nova variação artística refinada com iluminação ainda mais encantadora e composição renovada.'
    : '';

  return [
    'Crie uma ilustração artística de altíssimo bom gosto para estamparia têxtil afetiva (canga de praia, almofada e ecobag), mantendo fielmente as características físicas, pelagem, cores, orelhas e expressão do pet da foto enviada.',
    `Posicione o pet como protagonista central integrado harmoniosamente ao seguinte cenário: ${scenarioTitle}.`,
    promptText ? `Detalhes desejados pelo cliente: ${promptText}.` : '',
    memorialInstruction,
    modInstruction,
    'Estilo visual: arte autoral delicada, cores ricas e suaves para sublimação em tecido, sem textos estranhos ou bordas cortadas, preenchendo todo o quadro (full-bleed illustration).',
    petName ? `O pet homenageado se chama "${petName}" (não precisa escrever texto na imagem, a tipografia será aplicada separadamente).` : '',
  ]
    .filter(Boolean)
    .join(' ');
}

// 1. Chamada Direta Google Gemini Multimodal Image Generation
async function generateWithGemini({ apiKey, model, petPngBase64, fullPrompt }) {
  const candidateModels = Array.from(
    new Set([model || 'gemini-2.5-flash-image', 'gemini-2.5-flash-image', 'gemini-2.0-flash-exp-image-generation'])
  );

  let lastError = null;

  for (const currentModel of candidateModels) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      currentModel
    )}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: fullPrompt },
              {
                inline_data: {
                  mime_type: 'image/png',
                  data: petPngBase64,
                },
              },
            ],
          },
        ],
        generationConfig: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      lastError = new Error(
        data?.error?.message || `Erro Gemini (${response.status}) no modelo ${currentModel}`
      );
      // Tenta próximo modelo caso seja 404 / modelo indisponível na chave
      if (response.status === 404 || response.status === 400) continue;
      throw lastError;
    }

    const parts = data?.candidates?.[0]?.content?.parts || [];
    for (const part of parts) {
      const inline = part.inlineData || part.inline_data;
      if (inline?.data) {
        const mime = inline.mimeType || inline.mime_type || 'image/png';
        return `data:${mime};base64,${inline.data}`;
      }
    }

    lastError = new Error('O modelo Gemini respondeu sem retornar bloco de imagem.');
  }

  throw lastError || new Error('Falha ao gerar imagem com a API do Gemini.');
}

// 2. Chamada OpenAI Image Edits API (gpt-image-1)
async function generateWithOpenAI({ apiKey, model, petBlob, fullPrompt }) {
  const formData = new FormData();
  formData.append('model', model || 'gpt-image-1');
  formData.append('prompt', fullPrompt);
  formData.append('image', petBlob, 'pet.png');
  formData.append('size', '1024x1024');
  formData.append('quality', 'low'); // Baixo custo por prévia (~$0.01) ideal para e-commerce

  const response = await fetch('https://api.openai.com/v1/images/edits', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey.trim()}`,
    },
    body: formData,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      data?.error?.message || `Erro na API OpenAI (${response.status}). Verifique chave/CORS.`
    );
  }

  const b64 = data?.data?.[0]?.b64_json;
  const url = data?.data?.[0]?.url;
  if (b64) return `data:image/png;base64,${b64}`;
  if (url) return url;
  throw new Error('A API OpenAI não retornou imagem na resposta.');
}

// 3. Chamada via Proxy Backend Seguro (Cloudflare Worker / Servidor Próprio)
async function generateWithProxy({ proxyUrl, petPngBase64, fullPrompt }) {
  const response = await fetch(proxyUrl.trim(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: fullPrompt,
      imageBase64: petPngBase64,
      mimeType: 'image/png',
    }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data?.imageDataUrl) {
    throw new Error(data?.error || `Erro no Proxy de IA (${response.status})`);
  }
  return data.imageDataUrl;
}

/**
 * Orquestrador principal: usa IA real (Gemini / OpenAI / Proxy) se configurada
 * e aplica o acabamento de proteção da loja (baixa resolução controlada + caligrafia opcional + marca d'água).
 */
export async function createPetProductArtwork({
  config,
  petImageSrc,
  scenarioId,
  scenarioTitle,
  promptText,
  petName,
  isMemorial,
  variationSeed,
  isModification,
  onStatusStep,
}) {
  const activeProvider = resolveActiveProvider(config);

  if (activeProvider !== 'local') {
    onStatusStep?.(
      activeProvider === 'gemini'
        ? 'Conectando ao Google Gemini para ilustrar seu pet no cenário...'
        : activeProvider === 'openai'
        ? 'Conectando à OpenAI (gpt-image-1) para compor a arte do seu pet...'
        : 'Gerando arte exclusiva no servidor seguro de IA...'
    );

    const { base64, blob } = await rasterizePetImage(petImageSrc, 768);
    const fullPrompt = buildBoutiquePrompt({
      scenarioTitle,
      promptText,
      petName,
      isMemorial,
      isModification,
    });

    let rawAiDataUrl = null;
    if (activeProvider === 'gemini') {
      rawAiDataUrl = await generateWithGemini({
        apiKey: config.geminiApiKey,
        model: config.geminiModel,
        petPngBase64: base64,
        fullPrompt,
      });
    } else if (activeProvider === 'openai') {
      rawAiDataUrl = await generateWithOpenAI({
        apiKey: config.openaiApiKey,
        model: config.openaiModel,
        petBlob: blob,
        fullPrompt,
      });
    } else if (activeProvider === 'proxy') {
      rawAiDataUrl = await generateWithProxy({
        proxyUrl: config.proxyUrl,
        petPngBase64: base64,
        fullPrompt,
      });
    }

    onStatusStep?.('Aplicando proteção de prévia e textura têxtil do produto...');
    const watermarkedUrl = await applyPreviewProtectionAndWatermark({
      artworkSrc: rawAiDataUrl,
      petName,
      isMemorial,
    });

    return {
      previewUrl: watermarkedUrl,
      engineUsed: activeProvider,
    };
  }

  // Modo Simulador Artístico Local (sem custo / sem chave)
  onStatusStep?.('Compondo ilustração afetiva em prévia protegida...');
  const [localUrl] = await Promise.all([
    generateAffectivePreview({
      petImageSrc,
      scenarioId,
      promptText,
      petName,
      isMemorial,
      variationSeed,
    }),
    new Promise((r) => setTimeout(r, 1100)),
  ]);

  return {
    previewUrl: localUrl,
    engineUsed: 'local',
  };
}
