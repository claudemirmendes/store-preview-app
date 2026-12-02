// Dados oficiais do protótipo Uso Creative Store (@usocreativestore)

export const BRAND_LINKS = {
  instagram: 'https://www.instagram.com/usocreativestore/',
  instagramHandle: '@usocreativestore',
  whatsappCatalog: 'https://wa.me/c/558599796309',
  whatsappCheckoutBase: 'https://wa.me/558599796309',
};

export const INITIAL_AI_CREDITS = 2;

export const PRESET_SCENARIOS = [
  {
    id: 'galaxia',
    title: 'Fundo Estelar/Galáxia',
    shortTag: 'Eternidade Cósmica',
    costNote: 'Cenário curado • Estampa intensa',
    defaultPrompt:
      'Envolto em uma nebulosa estelar suave em tons azul-celeste, lilás e poeira dourada cintilante, transmitindo paz infinita',
    palette: ['#182238', '#334B73', '#7A6BA8', '#F2C6B6'],
    accent: 'from-[#1E2942] via-[#3E5380] to-[#9A7AA0]',
    description: 'Perfeito para homenagens eternas ("virou uma estrelinha") e retratos mágicos.',
  },
  {
    id: 'praia',
    title: 'Praia Tropical',
    shortTag: 'Brisa & Sol',
    costNote: 'Cenário curado • Ideal p/ Cangas',
    defaultPrompt:
      'Em uma praia tropical iluminada pelo sol da manhã, mar azul-turquesa cristalino, areia branquinha e folhas suaves de coqueiro',
    palette: ['#2B8CA3', '#6CC4D1', '#F7E3C8', '#FAD2B8'],
    accent: 'from-[#3B9AB2] via-[#78C6D4] to-[#F5DEC4]',
    description: 'Luminoso, alegre e solar — combinação perfeita para cangas e toalhas de verão.',
  },
  {
    id: 'renascentista',
    title: 'Pintura Clássica Renascentista',
    shortTag: 'Obra de Arte',
    costNote: 'Cenário curado • Textura a óleo',
    defaultPrompt:
      'Retrato digno de pintura clássica renascentista a óleo com iluminação suave chiaroscuro, fundo aveludado sépia e pinceladas nobres',
    palette: ['#3A2D28', '#6B4F43', '#B68F72', '#EAD5C3'],
    accent: 'from-[#3E2F29] via-[#7A594A] to-[#C8A284]',
    description: 'Transforma seu companheiro em uma verdadeira relíquia artística atemporal.',
  },
  {
    id: 'jardim',
    title: 'Jardim de Flores Coloridas',
    shortTag: 'Acolhimento Floral',
    costNote: 'Cenário curado • Suave & Afetivo',
    defaultPrompt:
      'Em um jardim encantado repleto de flores coloridas em tons pastéis, pétalas flutuando e luz dourada de fim de tarde',
    palette: ['#5D8268', '#E99EB0', '#F7C5A8', '#FFF2DC'],
    accent: 'from-[#688B72] via-[#E8A5B2] to-[#FAD3BA]',
    description: 'Delicado, sereno e acolhedor, celebrando a doçura das memórias mais felizes.',
  },
];

export const CATALOG_PRODUCTS = [
  {
    id: 'canga',
    name: 'Canga Personalizada',
    subtitle: 'Foco principal das campanhas • Toque de seda leve e secagem rápida',
    price: 129.9,
    weightGrams: 350,
    dimensions: '140x100cm',
    featured: true,
    badge: 'Mais Pedido • Destaque',
    comingSoon: false,
    mockupType: 'canga',
    aspectHint: 'Panorâmica (140x100cm) com acabamento em franjas delicadas',
    emotionalCopy:
      'Leve a presença de quem você ama para o mar, viagens ou momentos de descanso ao sol.',
  },
  {
    id: 'toalha',
    name: 'Toalha de Praia Personalizada',
    subtitle: 'Felpa aveludada de alta absorção • Estampa em alta definição',
    price: 149.9,
    weightGrams: 450,
    dimensions: '150x80cm',
    featured: false,
    badge: 'Toque Aveludado',
    comingSoon: false,
    mockupType: 'toalha',
    aspectHint: 'Alongada (150x80cm) com barra macia estruturada',
    emotionalCopy:
      'Um abraço quentinho e macio após o banho de mar ou piscina com a arte exclusiva do seu pet.',
  },
  {
    id: 'bolsa',
    name: 'Bolsa de Algodão Personalizada',
    subtitle: 'Ecobag estruturada 100% algodão cru • Alças reforçadas',
    price: 89.9,
    weightGrams: 200,
    dimensions: '40x40cm',
    featured: false,
    badge: 'Algodão Natural',
    comingSoon: false,
    mockupType: 'bolsa',
    aspectHint: 'Quadrada (40x40cm) sobre trama natural de algodão',
    emotionalCopy:
      'Para carregar seu melhor amigo pertinho do coração na rotina, passeios e cafés.',
  },
  {
    id: 'almofada',
    name: 'Capa de Almofada Personalizada',
    subtitle: 'Tecido microfibra peletizada ultra macia • Zíper invisível',
    price: 59.9,
    weightGrams: 150,
    dimensions: '45x45cm',
    featured: false,
    badge: 'Presente Afetivo',
    comingSoon: false,
    mockupType: 'almofada',
    aspectHint: 'Quadrada (45x45cm) perfeita para sofá, poltrona ou cantinho de saudade',
    emotionalCopy:
      'Transforma o sofá ou o quarto em um refúgio de carinho, conforto e boas lembranças.',
  },
  {
    id: 'funko',
    name: 'Boneco Funko Pop de Pet',
    subtitle: 'Miniatura colecionável pintada à mão a partir das fotos do seu pet',
    price: null,
    weightGrams: 150,
    dimensions: '10cm',
    featured: false,
    badge: 'Breve',
    comingSoon: true,
    mockupType: 'funko',
    aspectHint: 'Escultura colecionável 3D (10cm)',
    emotionalCopy:
      'Em breve no ateliê: uma miniatura afetiva esculpida com cada manchinha única do seu pet.',
  },
];

// Fotos de demonstração vetoriais embutidas para testes rápidos em 1 clique
const createDemoPetSvg = ({ bg1, bg2, coat, ear, accent, type, label }) => {
  const catShapes = `
    <path d="M95 145 L112 68 L162 115 Z" fill="${ear}" />
    <path d="M305 145 L288 68 L238 115 Z" fill="${ear}" />
    <path d="M106 135 L117 85 L150 116 Z" fill="#F6C5CC" />
    <path d="M294 135 L283 85 L250 116 Z" fill="#F6C5CC" />
    <ellipse cx="200" cy="295" rx="86" ry="75" fill="${coat}" />
    <circle cx="200" cy="185" r="82" fill="${coat}" />
    <ellipse cx="200" cy="205" rx="52" ry="42" fill="${accent}" opacity="0.85" />
    <ellipse cx="168" cy="172" rx="12" ry="14" fill="#23272F" />
    <ellipse cx="232" cy="172" rx="12" ry="14" fill="#23272F" />
    <circle cx="164" cy="167" r="4.2" fill="#FFFFFF" />
    <circle cx="228" cy="167" r="4.2" fill="#FFFFFF" />
    <polygon points="192,194 208,194 200,205" fill="#E58D9A" />
    <path d="M200 205 Q188 218 176 212" stroke="#4A3B39" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M200 205 Q212 218 224 212" stroke="#4A3B39" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <line x1="115" y1="196" x2="156" y2="201" stroke="#FFF8F5" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="112" y1="210" x2="156" y2="209" stroke="#FFF8F5" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="285" y1="196" x2="244" y2="201" stroke="#FFF8F5" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="288" y1="210" x2="244" y2="209" stroke="#FFF8F5" stroke-width="2.5" stroke-linecap="round"/>
  `;

  const dogShapes = `
    <ellipse cx="116" cy="188" rx="34" ry="64" transform="rotate(14 116 188)" fill="${ear}" />
    <ellipse cx="284" cy="188" rx="34" ry="64" transform="rotate(-14 284 188)" fill="${ear}" />
    <ellipse cx="200" cy="305" rx="95" ry="82" fill="${coat}" />
    <ellipse cx="200" cy="300" rx="54" ry="58" fill="${accent}" opacity="0.65" />
    <circle cx="200" cy="182" r="84" fill="${coat}" />
    <ellipse cx="200" cy="206" rx="46" ry="38" fill="${accent}" />
    <circle cx="168" cy="166" r="11.5" fill="#23201E" />
    <circle cx="232" cy="166" r="11.5" fill="#23201E" />
    <circle cx="164" cy="162" r="4" fill="#FFFFFF" />
    <circle cx="228" cy="162" r="4" fill="#FFFFFF" />
    <ellipse cx="200" cy="196" rx="16" ry="11.5" fill="#322723" />
    <ellipse cx="196" cy="193" rx="5" ry="3" fill="#6E5A53" />
    <path d="M184 214 Q200 229 216 214" stroke="#322723" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M191 221 Q200 242 209 221 Z" fill="#EE8D9B" />
  `;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
    <defs>
      <radialGradient id="g" cx="50%" cy="42%" r="65%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </radialGradient>
    </defs>
    <rect width="400" height="400" rx="36" fill="url(#g)"/>
    <circle cx="200" cy="190" r="138" fill="#FFFFFF" opacity="0.28"/>
    ${type === 'cat' ? catShapes : dogShapes}
    <path d="M152 268 Q200 292 248 268" stroke="#D18291" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="200" cy="285" r="9" fill="#F6D58E" stroke="#C99E46" stroke-width="2"/>
    <title>${label}</title>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const DEMO_PETS = [
  {
    id: 'bento',
    name: 'Bento',
    breed: 'Golden Dourado',
    tribute: true,
    src: createDemoPetSvg({
      bg1: '#FFF5EB',
      bg2: '#F6DEC9',
      coat: '#DDA15E',
      ear: '#BC7C37',
      accent: '#F5D6AD',
      type: 'dog',
      label: 'Bento - Golden',
    }),
  },
  {
    id: 'luna',
    name: 'Luna',
    breed: 'Gatinha Cinza',
    tribute: false,
    src: createDemoPetSvg({
      bg1: '#F4F6FA',
      bg2: '#DFE6F0',
      coat: '#8E9AAF',
      ear: '#6C788E',
      accent: '#E8ECF4',
      type: 'cat',
      label: 'Luna - Gatinha',
    }),
  },
  {
    id: 'mel',
    name: 'Mel',
    breed: 'Caramelo Amada',
    tribute: true,
    src: createDemoPetSvg({
      bg1: '#FDF1F3',
      bg2: '#F6D8DE',
      coat: '#C97E42',
      ear: '#8F5122',
      accent: '#EBC29B',
      type: 'dog',
      label: 'Mel - Caramelo',
    }),
  },
];

export const formatBRL = (value) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
