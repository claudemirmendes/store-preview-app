// Simulação realista de frete Onlog Transportadora & Correios Sedex
// Origem: Fortaleza - CE (Uso Creative Store)
// Prioridade estratégica: RJ, SP, SC (e demais estados fora do Ceará)

export const QUICK_CEPS = [
  { label: 'SP • Paulista', cep: '01310-100', cityHint: 'São Paulo - SP' },
  { label: 'RJ • Copacabana', cep: '22041-001', cityHint: 'Rio de Janeiro - RJ' },
  { label: 'SC • Florianópolis', cep: '88015-200', cityHint: 'Florianópolis - SC' },
  { label: 'CE • Fortaleza', cep: '60160-230', cityHint: 'Fortaleza - CE' },
];

export function formatCep(raw) {
  const digits = String(raw || '')
    .replace(/\D/g, '')
    .slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

// Identifica UF e região com base nas faixas postais oficiais brasileiras
export function getStateFromCep(cep) {
  const digits = String(cep || '').replace(/\D/g, '');
  if (digits.length !== 8) return null;

  const prefix3 = parseInt(digits.slice(0, 3), 10);
  const prefix2 = parseInt(digits.slice(0, 2), 10);

  if (prefix2 >= 1 && prefix2 <= 19) {
    return { uf: 'SP', stateName: 'São Paulo', region: 'Sudeste', priorityLane: true, defaultCity: 'São Paulo' };
  }
  if (prefix2 >= 20 && prefix2 <= 28) {
    return { uf: 'RJ', stateName: 'Rio de Janeiro', region: 'Sudeste', priorityLane: true, defaultCity: 'Rio de Janeiro' };
  }
  if (prefix2 === 29) {
    return { uf: 'ES', stateName: 'Espírito Santo', region: 'Sudeste', priorityLane: false, defaultCity: 'Vitória' };
  }
  if (prefix2 >= 30 && prefix2 <= 39) {
    return { uf: 'MG', stateName: 'Minas Gerais', region: 'Sudeste', priorityLane: false, defaultCity: 'Belo Horizonte' };
  }
  if (prefix2 >= 40 && prefix2 <= 48) {
    return { uf: 'BA', stateName: 'Bahia', region: 'Nordeste', priorityLane: false, defaultCity: 'Salvador' };
  }
  if (prefix2 === 49) {
    return { uf: 'SE', stateName: 'Sergipe', region: 'Nordeste', priorityLane: false, defaultCity: 'Aracaju' };
  }
  if (prefix2 >= 50 && prefix2 <= 56) {
    return { uf: 'PE', stateName: 'Pernambuco', region: 'Nordeste', priorityLane: false, defaultCity: 'Recife' };
  }
  if (prefix2 === 57) {
    return { uf: 'AL', stateName: 'Alagoas', region: 'Nordeste', priorityLane: false, defaultCity: 'Maceió' };
  }
  if (prefix2 === 58) {
    return { uf: 'PB', stateName: 'Paraíba', region: 'Nordeste', priorityLane: false, defaultCity: 'João Pessoa' };
  }
  if (prefix2 === 59) {
    return { uf: 'RN', stateName: 'Rio Grande do Norte', region: 'Nordeste', priorityLane: false, defaultCity: 'Natal' };
  }
  if (prefix2 >= 60 && prefix2 <= 63) {
    return { uf: 'CE', stateName: 'Ceará', region: 'Nordeste (Origem)', priorityLane: false, defaultCity: 'Fortaleza' };
  }
  if (prefix2 === 64) {
    return { uf: 'PI', stateName: 'Piauí', region: 'Nordeste', priorityLane: false, defaultCity: 'Teresina' };
  }
  if (prefix2 === 65) {
    return { uf: 'MA', stateName: 'Maranhão', region: 'Nordeste', priorityLane: false, defaultCity: 'São Luís' };
  }
  if (prefix3 >= 660 && prefix3 <= 688) {
    return { uf: 'PA', stateName: 'Pará', region: 'Norte', priorityLane: false, defaultCity: 'Belém' };
  }
  if (prefix3 === 689) {
    return { uf: 'AP', stateName: 'Amapá', region: 'Norte', priorityLane: false, defaultCity: 'Macapá' };
  }
  if ((prefix3 >= 690 && prefix3 <= 692) || (prefix3 >= 694 && prefix3 <= 698)) {
    return { uf: 'AM', stateName: 'Amazonas', region: 'Norte', priorityLane: false, defaultCity: 'Manaus' };
  }
  if (prefix3 === 693) {
    return { uf: 'RR', stateName: 'Roraima', region: 'Norte', priorityLane: false, defaultCity: 'Boa Vista' };
  }
  if (prefix3 === 699) {
    return { uf: 'AC', stateName: 'Acre', region: 'Norte', priorityLane: false, defaultCity: 'Rio Branco' };
  }
  if ((prefix3 >= 700 && prefix3 <= 727) || (prefix3 >= 730 && prefix3 <= 736)) {
    return { uf: 'DF', stateName: 'Distrito Federal', region: 'Centro-Oeste', priorityLane: false, defaultCity: 'Brasília' };
  }
  if ((prefix3 >= 728 && prefix3 <= 729) || (prefix3 >= 737 && prefix3 <= 767)) {
    return { uf: 'GO', stateName: 'Goiás', region: 'Centro-Oeste', priorityLane: false, defaultCity: 'Goiânia' };
  }
  if (prefix3 >= 768 && prefix3 <= 769) {
    return { uf: 'RO', stateName: 'Rondônia', region: 'Norte', priorityLane: false, defaultCity: 'Porto Velho' };
  }
  if (prefix2 === 77) {
    return { uf: 'TO', stateName: 'Tocantins', region: 'Norte', priorityLane: false, defaultCity: 'Palmas' };
  }
  if (prefix3 >= 780 && prefix3 <= 788) {
    return { uf: 'MT', stateName: 'Mato Grosso', region: 'Centro-Oeste', priorityLane: false, defaultCity: 'Cuiabá' };
  }
  if (prefix2 === 79) {
    return { uf: 'MS', stateName: 'Mato Grosso do Sul', region: 'Centro-Oeste', priorityLane: false, defaultCity: 'Campo Grande' };
  }
  if (prefix2 >= 80 && prefix2 <= 87) {
    return { uf: 'PR', stateName: 'Paraná', region: 'Sul', priorityLane: false, defaultCity: 'Curitiba' };
  }
  if (prefix2 >= 88 && prefix2 <= 89) {
    return { uf: 'SC', stateName: 'Santa Catarina', region: 'Sul', priorityLane: true, defaultCity: 'Florianópolis' };
  }
  if (prefix2 >= 90 && prefix2 <= 99) {
    return { uf: 'RS', stateName: 'Rio Grande do Sul', region: 'Sul', priorityLane: false, defaultCity: 'Porto Alegre' };
  }

  return null;
}

/**
 * Simula a tabela Onlog Transportadora & Correios Sedex baseada no CEP e no peso total (gramas)
 * Para CEPs fora do Ceará (priorizando SP, RJ e SC), o frete Onlog fica na faixa realista
 * de R$ 22,90 a R$ 38,90 escalando com o peso do carrinho.
 */
export function calculateShippingOptions(cep, totalWeightGrams = 350) {
  const destination = getStateFromCep(cep);
  if (!destination) return null;

  const safeWeight = Math.max(150, totalWeightGrams);
  const { uf, region } = destination;

  let onlogBase = 24.9;
  let onlogDays = '6 a 9 dias úteis';
  let sedexBase = 41.9;
  let sedexDays = '2 a 4 dias úteis';
  let routeBadge = '';

  if (uf === 'CE') {
    // Rota local no Ceará (Origem Fortaleza/CE)
    const localExtra = safeWeight <= 400 ? 0 : Math.min(6.0, ((safeWeight - 400) / 350) * 2.5);
    onlogBase = Number((13.9 + localExtra).toFixed(2));
    onlogDays = '2 a 4 dias úteis';
    sedexBase = Number((19.9 + localExtra * 1.3).toFixed(2));
    sedexDays = '1 a 2 dias úteis';
    routeBadge = 'Tarifa Local Ceará • Saída direta do ateliê em Fortaleza/CE';
  } else {
    // Fora do Ceará — priorizando RJ, SP e SC com faixa calibrada entre R$ 22,90 e R$ 38,90
    const stateBaseMap = {
      SP: { onlog: 22.9, sedex: 37.9, onlogDays: '5 a 8 dias úteis', sedexDays: '2 a 3 dias úteis' },
      RJ: { onlog: 24.5, sedex: 39.9, onlogDays: '6 a 8 dias úteis', sedexDays: '2 a 4 dias úteis' },
      SC: { onlog: 25.9, sedex: 42.9, onlogDays: '6 a 9 dias úteis', sedexDays: '3 a 4 dias úteis' },
    };

    if (stateBaseMap[uf]) {
      const cfg = stateBaseMap[uf];
      // Escala progressiva por faixa de peso mantendo a fidelidade da faixa R$ 22,90 a R$ 38,90
      // 150g-250g -> +0.00 | 251g-400g -> +2.40 | 401g-700g -> +5.40 | 701g-1100g -> +8.90 | >1100g -> até 38.90
      let weightStep = 0;
      if (safeWeight > 250 && safeWeight <= 400) weightStep = 2.4;
      else if (safeWeight > 400 && safeWeight <= 700) weightStep = 5.4;
      else if (safeWeight > 700 && safeWeight <= 1100) weightStep = 8.9;
      else if (safeWeight > 1100) weightStep = 12.9;

      onlogBase = Math.min(38.9, Number((cfg.onlog + weightStep).toFixed(2)));
      sedexBase = Number((cfg.sedex + weightStep * 1.45).toFixed(2));
      onlogDays = cfg.onlogDays;
      sedexDays = cfg.sedexDays;
      routeBadge = `Rota Prioritária Onlog (${uf}) • Frete otimizado p/ ${ safeWeight }g`;
    } else if (region === 'Nordeste') {
      const weightStep = safeWeight <= 350 ? 0 : Math.min(11.0, ((safeWeight - 350) / 300) * 3.2);
      onlogBase = Math.min(34.9, Number((22.9 + weightStep).toFixed(2)));
      sedexBase = Number((34.9 + weightStep * 1.35).toFixed(2));
      onlogDays = '4 a 7 dias úteis';
      sedexDays = '2 a 3 dias úteis';
      routeBadge = `Conexão Nordeste Onlog (${uf}) • Peso calculado: ${safeWeight}g`;
    } else if (region === 'Sudeste' || region === 'Sul' || region === 'Centro-Oeste') {
      const weightStep = safeWeight <= 300 ? 1.5 : Math.min(13.0, ((safeWeight - 200) / 280) * 3.4);
      onlogBase = Math.min(38.9, Number((24.9 + weightStep).toFixed(2)));
      sedexBase = Number((42.9 + weightStep * 1.45).toFixed(2));
      onlogDays = '6 a 10 dias úteis';
      sedexDays = '3 a 5 dias úteis';
      routeBadge = `Malha Nacional Onlog (${uf}) • Peso calculado: ${safeWeight}g`;
    } else {
      // Norte
      const weightStep = safeWeight <= 300 ? 2.0 : Math.min(10.0, ((safeWeight - 200) / 300) * 3.2);
      onlogBase = Math.min(38.9, Number((28.9 + weightStep).toFixed(2)));
      sedexBase = Number((48.9 + weightStep * 1.5).toFixed(2));
      onlogDays = '8 a 12 dias úteis';
      sedexDays = '4 a 6 dias úteis';
      routeBadge = `Malha Nacional Onlog (${uf}) • Peso calculado: ${safeWeight}g`;
    }
  }

  return {
    destination,
    totalWeightGrams: safeWeight,
    routeBadge,
    options: [
      {
        id: 'onlog',
        name: 'Onlog Transportadora (Econômico)',
        carrier: 'Onlog',
        price: onlogBase,
        eta: onlogDays,
        badge: 'Melhor Custo-Benefício',
        trackingInfo: 'Rastreio passo a passo por WhatsApp',
      },
      {
        id: 'sedex',
        name: 'Correios Sedex (Rápido)',
        carrier: 'Correios Sedex',
        price: sedexBase,
        eta: sedexDays,
        badge: 'Entrega Expressa',
        trackingInfo: 'Prioridade aérea para presentes com data marcada',
      },
    ],
  };
}
