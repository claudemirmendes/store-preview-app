// Compositor HTML5 Canvas para a Prévia Afetiva por IA
// Gera propositalmente uma prévia em baixa resolução (efeito protetor de prévia)
// com cenários artísticos, integração da foto enviada do pet e marca d'água semitransparente:
// "Uso Creative Store - Prévia"

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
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
    grad.addColorStop(0, seed % 2 === 0 ? '#181E36' : '#121B33');
    grad.addColorStop(0.52, '#344771');
    grad.addColorStop(1, '#7D5C8D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Nebulosas suaves
    const neb1 = ctx.createRadialGradient(w * 0.28 + shift, h * 0.3, 10, w * 0.32, h * 0.35, w * 0.55);
    neb1.addColorStop(0, 'rgba(244, 194, 208, 0.42)');
    neb1.addColorStop(0.5, 'rgba(147, 130, 209, 0.24)');
    neb1.addColorStop(1, 'rgba(24, 30, 54, 0)');
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, w, h);

    const neb2 = ctx.createRadialGradient(w * 0.75 - shift, h * 0.72, 8, w * 0.72, h * 0.7, w * 0.45);
    neb2.addColorStop(0, 'rgba(130, 202, 232, 0.35)');
    neb2.addColorStop(1, 'rgba(24, 30, 54, 0)');
    ctx.fillStyle = neb2;
    ctx.fillRect(0, 0, w, h);

    // Estrelas e constelações afetivas
    for (let i = 0; i < 65; i++) {
      const sx = ((i * 73 + seed * 31) % (w - 16)) + 8;
      const sy = ((i * 47 + seed * 19) % (h - 16)) + 8;
      const r = (i % 4 === 0 ? 2.1 : 1.1);
      ctx.fillStyle = i % 5 === 0 ? '#FFE8C8' : '#FFFFFF';
      ctx.globalAlpha = 0.45 + (i % 5) * 0.11;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (theme === 'praia') {
    // Céu solar
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, seed % 2 === 0 ? '#6EC3D8' : '#80CBE0');
    sky.addColorStop(1, '#DFF4F8');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h * 0.62);

    // Sol suave
    const sun = ctx.createRadialGradient(w * 0.8 - shift, h * 0.22, 4, w * 0.8 - shift, h * 0.22, 65);
    sun.addColorStop(0, 'rgba(255, 249, 224, 0.95)');
    sun.addColorStop(0.45, 'rgba(255, 223, 176, 0.45)');
    sun.addColorStop(1, 'rgba(255, 223, 176, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    // Mar turquesa
    const sea = ctx.createLinearGradient(0, h * 0.52, 0, h * 0.76);
    sea.addColorStop(0, '#278EA5');
    sea.addColorStop(1, '#79D1C9');
    ctx.fillStyle = sea;
    ctx.fillRect(0, h * 0.52, w, h * 0.26);

    // Espuma das ondas + areia pastel
    const sand = ctx.createLinearGradient(0, h * 0.72, 0, h);
    sand.addColorStop(0, '#FBF1E3');
    sand.addColorStop(1, '#F2D8BC');
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.75);
    ctx.quadraticCurveTo(w * 0.5, h * 0.69, w, h * 0.76);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Folhas tropicais sutis nos cantos
    ctx.strokeStyle = 'rgba(46, 117, 94, 0.45)';
    ctx.lineWidth = 5;
    for (let j = 0; j < 5; j++) {
      ctx.beginPath();
      ctx.moveTo(-5, 12 + j * 14);
      ctx.quadraticCurveTo(38, 18 + j * 10, 66 - j * 6, 48 + j * 8);
      ctx.stroke();
    }
  } else if (theme === 'renascentista') {
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.42, 18, w * 0.5, h * 0.5, w * 0.72);
    bg.addColorStop(0, seed % 2 === 0 ? '#8C6853' : '#7D5C49');
    bg.addColorStop(0.55, '#4B372E');
    bg.addColorStop(1, '#241915');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Textura sutil de tela de pintura a óleo (craquelê / trama)
    ctx.strokeStyle = 'rgba(245, 222, 195, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 6) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Moldura oval dourada barroca sutil
    ctx.strokeStyle = 'rgba(218, 182, 124, 0.42)';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.strokeStyle = 'rgba(242, 216, 172, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(18, 18, w - 36, h - 36);
  } else if (theme === 'girassois') {
    // Campo de girassóis sob a luz dourada do sol
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#FDE4C4');
    sky.addColorStop(0.52, '#FAD3A8');
    sky.addColorStop(1, '#7A9A65');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sunGlow = ctx.createRadialGradient(w * 0.25 + shift, h * 0.2, 6, w * 0.25, h * 0.2, w * 0.6);
    sunGlow.addColorStop(0, 'rgba(255, 250, 225, 0.92)');
    sunGlow.addColorStop(0.5, 'rgba(255, 214, 138, 0.45)');
    sunGlow.addColorStop(1, 'rgba(255, 214, 138, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, w, h);

    // Girassóis estilizados no campo inferior
    for (let i = 0; i < 18; i++) {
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
    // Jardim de Flores Coloridas
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#FFF1EA');
    grad.addColorStop(0.5, '#FCE0E5');
    grad.addColorStop(1, '#CFE3D4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const floralColors = ['#F29CAE', '#F6B89E', '#D8B4E2', '#FFE099', '#9FD4B6'];
    for (let i = 0; i < 34; i++) {
      const fx = ((i * 43 + seed * 23) % (w - 10)) + 5;
      const fy = ((i * 37 + seed * 17) % (h - 10)) + 5;
      // Mantém o centro mais limpo para destacar o pet
      if (Math.hypot(fx - w * 0.5, fy - h * 0.48) < w * 0.24) continue;
      const r = 6 + (i % 4) * 2.5;
      ctx.fillStyle = floralColors[i % floralColors.length];
      ctx.globalAlpha = 0.78;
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

  // 1) Buffer intermediário em baixa resolução para simular a prévia protegida de IA
  const lowW = 280;
  const lowH = 220;
  const lowCanvas = document.createElement('canvas');
  lowCanvas.width = lowW;
  lowCanvas.height = lowH;
  const lctx = lowCanvas.getContext('2d');

  drawScenarioBackground(lctx, lowW, lowH, theme, variationSeed);

  // Halo afetivo / iluminação de acolhimento atrás do pet
  const aura = lctx.createRadialGradient(
    lowW * 0.5,
    lowH * 0.48,
    14,
    lowW * 0.5,
    lowH * 0.48,
    lowW * 0.36
  );
  if (isMemorial) {
    aura.addColorStop(0, 'rgba(255, 250, 240, 0.82)');
    aura.addColorStop(0.55, 'rgba(252, 224, 212, 0.36)');
    aura.addColorStop(1, 'rgba(255, 250, 240, 0)');
  } else {
    aura.addColorStop(0, 'rgba(255, 255, 255, 0.48)');
    aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
  }
  lctx.fillStyle = aura;
  lctx.fillRect(0, 0, lowW, lowH);

  // 2) Desenhar e harmonizar a foto do pet no centro com recorte orgânico suave
  if (petImageSrc) {
    try {
      const petImg = await loadImage(petImageSrc);
      const portraitRadius = Math.min(lowW, lowH) * 0.34;
      const cx = lowW * 0.5;
      const cy = lowH * 0.47;

      // Sombra suave sob o retrato
      lctx.save();
      lctx.beginPath();
      lctx.arc(cx, cy + 3, portraitRadius + 4, 0, Math.PI * 2);
      lctx.fillStyle =
        theme === 'renascentista'
          ? 'rgba(22, 14, 10, 0.45)'
          : 'rgba(65, 52, 68, 0.18)';
      lctx.fill();
      lctx.restore();

      // Recorte circular artístico com borda esfumada
      lctx.save();
      lctx.beginPath();
      lctx.arc(cx, cy, portraitRadius, 0, Math.PI * 2);
      lctx.closePath();
      lctx.clip();

      // Cover crop proporcional
      const scale = Math.max(
        (portraitRadius * 2) / petImg.width,
        (portraitRadius * 2) / petImg.height
      );
      const drawW = petImg.width * scale;
      const drawH = petImg.height * scale;
      lctx.drawImage(petImg, cx - drawW / 2, cy - drawH / 2, drawW, drawH);

      // Color grading sutil conforme o cenário escolhido
      if (theme === 'renascentista') {
        lctx.fillStyle = 'rgba(182, 132, 82, 0.18)';
        lctx.fillRect(cx - portraitRadius, cy - portraitRadius, portraitRadius * 2, portraitRadius * 2);
      } else if (theme === 'galaxia') {
        lctx.fillStyle = 'rgba(128, 142, 230, 0.13)';
        lctx.fillRect(cx - portraitRadius, cy - portraitRadius, portraitRadius * 2, portraitRadius * 2);
      } else if (theme === 'praia' || theme === 'girassois') {
        lctx.fillStyle = 'rgba(255, 224, 172, 0.12)';
        lctx.fillRect(cx - portraitRadius, cy - portraitRadius, portraitRadius * 2, portraitRadius * 2);
      }

      // Vinheta interna suave para fundir o retrato ao cenário
      const innerVig = lctx.createRadialGradient(
        cx,
        cy,
        portraitRadius * 0.62,
        cx,
        cy,
        portraitRadius
      );
      innerVig.addColorStop(0, 'rgba(255,255,255,0)');
      innerVig.addColorStop(
        1,
        theme === 'renascentista'
          ? 'rgba(58, 42, 32, 0.55)'
          : theme === 'galaxia'
          ? 'rgba(42, 54, 96, 0.48)'
          : 'rgba(252, 228, 218, 0.52)'
      );
      lctx.fillStyle = innerVig;
      lctx.fillRect(cx - portraitRadius, cy - portraitRadius, portraitRadius * 2, portraitRadius * 2);
      lctx.restore();

      // Anel luminoso poético se for Memorial Afetivo ou variação 2
      lctx.save();
      lctx.beginPath();
      lctx.arc(cx, cy, portraitRadius + 1.5, 0, Math.PI * 2);
      lctx.strokeStyle = isMemorial
        ? 'rgba(255, 244, 218, 0.72)'
        : 'rgba(255, 255, 255, 0.42)';
      lctx.lineWidth = isMemorial ? 2.2 : 1.4;
      lctx.stroke();
      lctx.restore();
    } catch {
      // Fallback caso imagem falhe
    }
  }

  // Partículas em primeiro plano para profundidade artística
  lctx.save();
  for (let p = 0; p < 14; p++) {
    const px = ((p * 53 + variationSeed * 29) % (lowW - 24)) + 12;
    const py = ((p * 31 + variationSeed * 17) % (lowH - 24)) + 12;
    lctx.fillStyle =
      theme === 'jardim'
        ? 'rgba(255, 218, 228, 0.65)'
        : 'rgba(255, 248, 230, 0.55)';
    lctx.beginPath();
    lctx.arc(px, py, p % 3 === 0 ? 2.2 : 1.3, 0, Math.PI * 2);
    lctx.fill();
  }
  lctx.restore();

  // 3) Upscale para o canvas final mantendo textura proposital de baixa resolução + Marca d'água nítida
  const outW = 640;
  const outH = 500;
  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const octx = outCanvas.getContext('2d');

  // Leve suavização de prévia comprimida
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'low';
  octx.drawImage(lowCanvas, 0, 0, lowW, lowH, 0, 0, outW, outH);

  // Nome afetivo do pet na estampa (se preenchido)
  const cleanName = String(petName || '').trim();
  if (cleanName) {
    octx.save();
    octx.font = 'italic 600 30px "Cormorant Garamond", Georgia, serif';
    octx.textAlign = 'center';
    const pillW = Math.max(150, Math.min(360, cleanName.length * 18 + 64));
    const pillX = (outW - pillW) / 2;
    const pillY = outH - 76;

    octx.fillStyle =
      theme === 'galaxia' || theme === 'renascentista'
        ? 'rgba(24, 22, 30, 0.52)'
        : 'rgba(255, 250, 248, 0.76)';
    octx.beginPath();
    octx.roundRect(pillX, pillY, pillW, 44, 22);
    octx.fill();

    octx.fillStyle =
      theme === 'galaxia' || theme === 'renascentista' ? '#FDF5EC' : '#352E38';
    octx.fillText(
      isMemorial ? `✦ ${cleanName} • Para Sempre ✦` : `♥ ${cleanName} ♥`,
      outW / 2,
      pillY + 30
    );
    octx.restore();
  }

  // 4) Marca d'água semitransparente obrigatória: "Uso Creative Store - Prévia"
  octx.save();
  octx.translate(outW / 2, outH / 2);
  octx.rotate((-21 * Math.PI) / 180);
  octx.textAlign = 'center';
  octx.font = '600 22px "Plus Jakarta Sans", sans-serif';

  const watermarkText = 'Uso Creative Store - Prévia';
  for (let row = -2; row <= 2; row++) {
    for (let col = -1; col <= 1; col++) {
      const wx = col * 310 + (row % 2 === 0 ? 0 : 95);
      const wy = row * 105;
      // Sombra sutil + texto branco semitransparente para legibilidade em qualquer cenário
      octx.fillStyle = 'rgba(25, 28, 36, 0.22)';
      octx.fillText(watermarkText, wx + 1, wy + 1);
      octx.fillStyle = 'rgba(255, 255, 255, 0.52)';
      octx.fillText(watermarkText, wx, wy);
    }
  }
  octx.restore();

  // Selo inferior de proteção de baixa resolução
  octx.save();
  octx.fillStyle = 'rgba(30, 35, 45, 0.58)';
  octx.fillRect(0, outH - 24, outW, 24);
  octx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  octx.font = '500 11px "Plus Jakarta Sans", sans-serif';
  octx.textAlign = 'center';
  octx.fillText(
    'Uso Creative Store - Prévia em Baixa Resolução • Arte finalizada em Alta Definição pelo Designer',
    outW / 2,
    outH - 8
  );
  octx.restore();

  return outCanvas.toDataURL('image/jpeg', 0.68);
}
