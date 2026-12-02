/**
 * Cloudflare Worker Gratuito — Proxy Seguro de IA (OpenAI / Codex & Gemini)
 * Esconde sua OPENAI_API_KEY (ou GEMINI_API_KEY) no servidor enquanto o front-end roda grátis no GitHub Pages!
 *
 * Como publicar (2 minutos no plano gratuito da Cloudflare):
 * 1. Acesse https://dash.cloudflare.com -> Workers & Pages -> Create Worker
 * 2. Cole este código e clique em Deploy
 * 3. Em Settings -> Variables and Secrets, adicione o Secret:
 *    OPENAI_API_KEY = sk-proj-...   (ou GEMINI_API_KEY = AIzaSy...)
 * 4. Copie a URL do Worker (ex: https://uso-creative-ai.seu-nome.workers.dev)
 *    e salve no botão "IA" da loja (ou em VITE_AI_PROXY_URL no .env.local)!
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: CORS_HEADERS });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Use POST' }), {
        status: 405,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      });
    }

    try {
      const { prompt, imageBase64, mimeType = 'image/png' } = await request.json();

      // Prioridade 1: OpenAI / Plataforma Codex (gpt-image-1)
      if (env.OPENAI_API_KEY) {
        const bytes = base64ToUint8Array(imageBase64);
        const blob = new Blob([bytes], { type: mimeType });
        const formData = new FormData();
        formData.append('model', env.OPENAI_MODEL || 'gpt-image-1');
        formData.append('prompt', prompt);
        formData.append('image', blob, 'pet.png');
        formData.append('size', '1024x1024');
        formData.append('quality', 'low');

        const oaRes = await fetch('https://api.openai.com/v1/images/edits', {
          method: 'POST',
          headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}` },
          body: formData,
        });

        const oaData = await oaRes.json();
        if (!oaRes.ok) {
          return new Response(
            JSON.stringify({ error: oaData?.error?.message || 'Erro OpenAI no Worker' }),
            {
              status: oaRes.status,
              headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
            }
          );
        }

        const b64 = oaData?.data?.[0]?.b64_json;
        return new Response(
          JSON.stringify({ imageDataUrl: `data:image/png;base64,${b64}` }),
          {
            status: 200,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
          }
        );
      }

      // Prioridade 2: Google Gemini Image
      if (env.GEMINI_API_KEY) {
        const model = env.GEMINI_MODEL || 'gemini-2.5-flash-image';
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    { text: prompt },
                    { inline_data: { mime_type: mimeType, data: imageBase64 } },
                  ],
                },
              ],
              generationConfig: { responseModalities: ['TEXT', 'IMAGE'] },
            }),
          }
        );

        const data = await geminiRes.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const imgPart = parts.find((p) => p.inlineData?.data || p.inline_data?.data);
        const inline = imgPart?.inlineData || imgPart?.inline_data;

        if (!inline?.data) {
          return new Response(
            JSON.stringify({ error: data?.error?.message || 'Sem imagem gerada' }),
            {
              status: 500,
              headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
            }
          );
        }

        const outMime = inline.mimeType || inline.mime_type || 'image/png';
        return new Response(
          JSON.stringify({ imageDataUrl: `data:${outMime};base64,${inline.data}` }),
          {
            status: 200,
            headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
          }
        );
      }

      return new Response(
        JSON.stringify({ error: 'Configure OPENAI_API_KEY ou GEMINI_API_KEY no Worker.' }),
        {
          status: 500,
          headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
        }
      );
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), {
        status: 500,
        headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
      });
    }
  },
};
