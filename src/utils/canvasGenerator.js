// Compositor e Finalizador de Prévia Protegida — Uso Creative Store
// 1. applyPreviewProtectionAndWatermark(): recebe a arte gerada pelo Gemini / OpenAI
//    e aplica baixa resolução controlada + marca d'água semitransparente "Uso Creative Store - Prévia"
// 2. generateAffectivePreview(): compositor artístico local gratuito (fallback sem chave de API)

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function stampBoutiqueCalligraphyAndWatermark(ctx, outW, outH, { petName, isMemorial, darkTheme = false }) {
  const cleanName = String(petName || '').trim();
  if (cleanName) {
    ctx.save();
    ctx.font = 'italic 600 32px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    const label = isMemorial ? `✦ ${cleanName} • Para Sempre ✦` : `♥ ${cleanName} ♥`;
    const metrics = ctx.measureText(label);
    const pillW = Math.max(170, Math.min(outW - 60, metrics.width + 48));
    const pillX = (outW - pillW) / 2;
    const pillY = outH - 74;

    ctx.fillStyle = darkTheme ? 'rgba(22, 20, 30, 0.56)' : 'rgba(255, 251, 249, 0.80)';
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, 42, 21);
    ctx.fill();

    ctx.fillStyle = darkTheme ? '#FFF6EC' : '#322B35';
    ctx.fillText(label, outW / 2, pillY + 29);
    ctx.restore();
  }

  // Marca d'água semitransparente repetida em diagonal: "Uso Creative Store - Prévia"
  ctx.save();
  ctx.translate(outW / 2, outH / 2);
  ctx.rotate((-20 * Math.PI) / 180);
  ctx.textAlign = 'center';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';

  const watermarkText = 'Uso Creative Store - Prévia';
  for (let row = -2; row <= 2; row++) {
    for (let col = -1; col <= 1; col++) {
      const wx = col * 295 + (row % 2 === 0 ? 0 : 90);
      const wy = row * 102;
      ctx.fillStyle = 'rgba(24, 26, 34, 0.20)';
      ctx.fillText(watermarkText, wx + 1, wy + 1);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
      ctx.fillText(watermarkText, wx, wy);
    }
  }
  ctx.restore();
}

/**
 * Aplica baixa resolução de proteção comercial + marca d'água oficial sobre imagem vinda da IA real (Gemini / OpenAI)
 */
export async function applyPreviewProtectionAndWatermark({
  artworkSrc,
  petName,
  isMemorial = false,
}) {
  const img = await loadImage(artworkSrc);

  // Reduz para buffer intermediário (baixa resolução protetora contra print comercial)
  const lowW = 340;
  const lowH = 260;
  const lowCanvas = document.createElement('canvas');
  lowCanvas.width = lowW;
  lowCanvas.height = lowH;
  const lctx = lowCanvas.getContext('2d');

  const scale = Math.max(lowW / img.width, lowH / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  lctx.drawImage(img, (lowW - dw) / 2, (lowH - dh) / 2, dw, dh);

  const outW = 680;
  const outH = 520;
  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const octx = outCanvas.getContext('2d');

  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'low';
  octx.drawImage(lowCanvas, 0, 0, lowW, lowH, 0, 0, outW, outH);

  stampBoutiqueCalligraphyAndWatermark(octx, outW, outH, {
    petName,
    isMemorial,
    darkTheme: false,
  });

  return outCanvas.toDataURL('image/jpeg', 0.72);
}

function inferThemeFromPrompt(scenarioId, promptText = '') {
  if (scenarioId && scenarioId !== 'custom') return scenarioId;
  const text = promptText.toLowerCase();
  if (text.includes('galáxia') || text.includes('estelar') || text.includes('estrela') || text.includes('céu noturno')) {
    return 'galaxia';
  }
  if (text.includes('praia') || text.includes('mar') || text.includes('oceano') || text.includes('areia')) {
    return 'praia';
  }
  if (text.includes('renascentista') || text.includes('clássica') || text.includes('pintura') || text.includes('óleo')) {
    return 'renascentista';
  }
  if (text.includes('girassol') || text.includes('girassóis') || text.includes('campo') || text.includes('sol')) {
    return 'girassois';
  }
  if (text.includes('jardim') || text.includes('flor') || text.includes('primavera')) {
    return 'jardim';
  }
  return 'girassois';
}

function drawScenarioBackground(ctx, w, h, theme, seed = 1) {
  ctx.save();
  const shift = (seed % 3) * 14;

  if (theme === 'galaxia') {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, seed % 2 === 0 ? '#1A2340' : '#141E38');
    grad.addColorStop(0.5, '#3A5082');
    grad.addColorStop(1, '#8C689B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const neb1 = ctx.createRadialGradient(w * 0.3 + shift, h * 0.32, 8, w * 0.35, h * 0.36, w * 0.58);
    neb1.addColorStop(0, 'rgba(248, 198, 212, 0.48)');
    neb1.addColorStop(0.5, 'rgba(155, 138, 218, 0.26)');
    neb1.addColorStop(1, 'rgba(24, 30, 54, 0)');
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 70; i++) {
      const sx = ((i * 73 + seed * 31) % (w - 16)) + 8;
      const sy = ((i * 47 + seed * 19) % (h - 16)) + 8;
      const r = i % 4 === 0 ? 2.1 : 1.1;
      ctx.fillStyle = i % 5 === 0 ? '#FFE8C8' : '#FFFFFF';
      ctx.globalAlpha = 0.45 + (i % 5) * 0.11;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (theme === 'praia') {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6);
    sky.addColorStop(0, seed % 2 === 0 ? '#6EC3D8' : '#82CFE4');
    sky.addColorStop(1, '#E4F7FA');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h * 0.6);

    const sun = ctx.createRadialGradient(w * 0.8 - shift, h * 0.2, 4, w * 0.8 - shift, h * 0.2, 70);
    sun.addColorStop(0, 'rgba(255, 250, 228, 0.96)');
    sun.addColorStop(0.45, 'rgba(255, 226, 180, 0.48)');
    sun.addColorStop(1, 'rgba(255, 226, 180, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    const sea = ctx.createLinearGradient(0, h * 0.5, 0, h * 0.76);
    sea.addColorStop(0, '#278EA5');
    sea.addColorStop(1, '#7CD4CC');
    ctx.fillStyle = sea;
    ctx.fillRect(0, h * 0.5, w, h * 0.28);

    const sand = ctx.createLinearGradient(0, h * 0.72, 0, h);
    sand.addColorStop(0, '#FCF3E6');
    sand.addColorStop(1, '#F2D9BE');
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.75);
    ctx.quadraticCurveTo(w * 0.5, h * 0.68, w, h * 0.76);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
  } else if (theme === 'renascentista') {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.44, 16, w * 0.5, h * 0.5, w * 0.72);
    bg.addColorStop(0, seed % 2 === 0 ? '#96705A' : '#85624E');
    bg.addColorStop(0.58, '#4E3930');
    bg.addColorStop(1, '#261A16');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(218, 182, 124, 0.38)';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, w - 20, h - 20);
  } else if (theme === 'girassois') {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#FDE6C8');
    sky.addColorStop(0.54, '#FAD5AA');
    sky.addColorStop(1, '#7D9D68');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 20; i++) {
      const fx = ((i * 29 + seed * 13) % (w + 10)) - 5;
      const fy = h * 0.68 + ((i * 17) % Math.floor(h * 0.28));
      const r = 8 + (i % 3) * 3;
      ctx.fillStyle = i % 2 === 0 ? '#F4B942' : '#FFD15C';
      for (let p = 0; p < 8; p++) {
        const ang = (Math.PI * 2 * p) / 8;
        ctx.beginPath();
        ctx.arc(fx + Math.cos(ang) * (r * 0.65), fy + Math.sin(ang) * (r * 0.65), r * 0.42, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#6A442B';
      ctx.beginPath();
      ctx.arc(fx, fy, r * 0.42, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#FFF2EC');
    grad.addColorStop(0.52, '#FCE1E6');
    grad.addColorStop(1, '#D2E5D7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const floralColors = ['#F29CAE', '#F6B89E', '#D8B4E2', '#FFE099', '#9FD4B6'];
    for (let i = 0; i < 36; i++) {
      const fx = ((i * 43 + seed * 23) % (w - 10)) + 5;
      const fy = ((i * 37 + seed * 17) % (h - 10)) + 5;
      if (Math.hypot(fx - w * 0.5, fy - h * 0.47) < w * 0.25) continue;
      const r = 6 + (i % 4) * 2.5;
      ctx.fillStyle = floralColors[i % floralColors.length];
      ctx.globalAlpha = 0.8;
      for (let p = 0; p < 5; p++) {
        const a = (Math.PI * 2 * p) / 5;
        ctx.beginPath();
        ctx.arc(fx + Math.cos(a) * (r * 0.55), fy + Math.sin(a) * (r * 0.55), r * 0.48, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#FFF7D6';
      ctx.beginPath();
      ctx.arc(fx, fy, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  ctx.restore();
}

export async function generateAffectivePreview({
  petImageSrc,
  scenarioId,
  promptText,
  petName,
  isMemorial = false,
  variationSeed = 1,
}) {
  const theme = inferThemeFromPrompt(scenarioId, promptText);

  const lowW = 320;
  const lowH = 246;
  const lowCanvas = document.createElement('canvas');
  lowCanvas.width = lowW;
  lowCanvas.height = lowH;
  const lctx = lowCanvas.getContext('2d');

  drawScenarioBackground(lctx, lowW, lowH, theme, variationSeed);

  if (petImageSrc) {
    try {
      const petImg = await loadImage(petImageSrc);
      // Máscara suave esfumada (feathered mask) sem anel artificial duro
      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = lowW;
      maskCanvas.height = lowH;
      const mctx = maskCanvas.getContext('2d');

      const cx = lowW * 0.5;
      const cy = lowH * 0.47;
      const radius = Math.min(lowW, lowH) * 0.37;

      const scale = Math.max((radius * 2.15) / petImg.width, (radius * 2.15) / petImg.height);
      const dw = petImg.width * scale;
      const dh = petImg.height * scale;
      mctx.drawImage(petImg, cx - dw / 2, cy - dh / 2, dw, dh);

      // Aplica gradiente alpha suave nas bordas para fundir organicamente o pet à pintura do cenário
      mctx.globalCompositeOperation = 'destination-in';
      const feather = mctx.createRadialGradient(cx, cy, radius * 0.58, cx, cy, radius * 1.04);
      feather.addColorStop(0, 'rgba(0,0,0,1)');
      feather.addColorStop(0.75, 'rgba(0,0,0,0.92)');
      feather.addColorStop(1, 'rgba(0,0,0,0)');
      mctx.fillStyle = feather;
      mctx.fillRect(0, 0, lowW, lowH);

      lctx.drawImage(maskCanvas, 0, 0);
    } catch {
      // Ignora erro caso imagem falhe
    }
  }

  const outW = 680;
  const outH = 520;
  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const octx = outCanvas.getContext('2d');

  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'low';
  octx.drawImage(lowCanvas, 0, 0, lowW, lowH, 0, 0, outW, outH);

  stampBoutiqueCalligraphyAndWatermark(octx, outW, outH, {
    petName,
    isMemorial,
    darkTheme: theme === 'galaxia' || theme === 'renascentista',
  });

  return outCanvas.toDataURL('image/jpeg', 0.72);
}
