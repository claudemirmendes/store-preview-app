import React, { useEffect, useMemo, useState } from 'react';
import {
  Heart,
  Sparkles,
  Palette,
  Truck,
  Instagram,
  MessageCircle,
  CheckCircle2,
  Stars,
} from 'lucide-react';
import Header from './components/Header';
import AffectivePersonalizer from './components/AffectivePersonalizer';
import ProductMockupStage from './components/ProductMockupStage';
import CatalogSection from './components/CatalogSection';
import ShippingAndOrderSummary from './components/ShippingAndOrderSummary';
import CheckoutModal from './components/CheckoutModal';
import AiConfigModal from './components/AiConfigModal';
import {
  BRAND_LINKS,
  CATALOG_PRODUCTS,
  DEMO_PETS,
  INITIAL_AI_CREDITS,
  PRESET_SCENARIOS,
} from './data/catalog';
import { calculateShippingOptions, formatCep, getStateFromCep } from './utils/shipping';
import {
  createPetProductArtwork,
  loadAiConfig,
  resolveActiveProvider,
  saveAiConfig,
} from './services/aiService';

const KNOWN_CEP_ADDRESSES = {
  '01310100': {
    street: 'Avenida Paulista',
    neighborhood: 'Bela Vista',
    cityUf: 'São Paulo - SP',
  },
  '22041001': {
    street: 'Avenida Atlântica',
    neighborhood: 'Copacabana',
    cityUf: 'Rio de Janeiro - RJ',
  },
  '88015200': {
    street: 'Avenida Beira-Mar Norte',
    neighborhood: 'Centro',
    cityUf: 'Florianópolis - SC',
  },
  '60160230': {
    street: 'Avenida Beira Mar',
    neighborhood: 'Meireles',
    cityUf: 'Fortaleza - CE',
  },
};

export default function App() {
  // Estado de Créditos de IA (inicia com 2 créditos locais)
  const [credits, setCredits] = useState(INITIAL_AI_CREDITS);

  // Configuração de API de IA (OpenAI/Codex, Gemini ou Simulador Local)
  const [aiConfig, setAiConfig] = useState(() => loadAiConfig());
  const [isAiConfigOpen, setIsAiConfigOpen] = useState(false);
  const [aiError, setAiError] = useState('');

  // Dados da Personalização Afetiva
  const [petName, setPetName] = useState('');
  const [isMemorial, setIsMemorial] = useState(true);
  const [petImageSrc, setPetImageSrc] = useState(DEMO_PETS[0].src);
  const [petFileName, setPetFileName] = useState('Exemplo: Bento (Golden Dourado)');
  const [selectedScenarioId, setSelectedScenarioId] = useState(PRESET_SCENARIOS[0].id);
  const [promptText, setPromptText] = useState(PRESET_SCENARIOS[0].defaultPrompt);

  // Histórico de Prévias Geradas pela IA
  const [previewHistory, setPreviewHistory] = useState([]);
  const [activeHistoryIndex, setActiveHistoryIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStepText, setGenerationStepText] = useState('');

  // Produto em destaque no Mockup + Carrinho
  const [selectedProductId, setSelectedProductId] = useState('canga');
  const [cartQuantities, setCartQuantities] = useState({ canga: 1 });
  const [multiItemCustomized, setMultiItemCustomized] = useState(false);

  // Frete Onlog Mock & Endereço
  const [cep, setCep] = useState('01310-100');
  const [selectedShippingId, setSelectedShippingId] = useState('onlog');
  const [addressData, setAddressData] = useState({
    customerName: '',
    street: 'Avenida Paulista',
    numberComp: '',
    neighborhood: 'Bela Vista',
    cityUf: 'São Paulo - SP',
  });

  // Modal Checkout
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const activeProvider = useMemo(() => resolveActiveProvider(aiConfig), [aiConfig]);

  const activeAiEngineLabel = useMemo(() => {
    if (activeProvider === 'openai') return 'IA: OpenAI / Codex Ativa';
    if (activeProvider === 'gemini') return 'IA: Google Gemini Ativo';
    if (activeProvider === 'proxy') return 'IA: Proxy Seguro Ativo';
    return 'IA: Modo Simulador (Configurar API)';
  }, [activeProvider]);

  const selectedProduct = useMemo(
    () => CATALOG_PRODUCTS.find((p) => p.id === selectedProductId) || CATALOG_PRODUCTS[0],
    [selectedProductId]
  );

  const activeScenarioObj = useMemo(
    () => PRESET_SCENARIOS.find((s) => s.id === selectedScenarioId) || null,
    [selectedScenarioId]
  );

  const activePreviewUrl = previewHistory[activeHistoryIndex]?.url || null;

  // Itens ativos no carrinho
  const cartItems = useMemo(() => {
    return CATALOG_PRODUCTS.filter((p) => !p.comingSoon && (cartQuantities[p.id] || 0) > 0).map(
      (product) => ({
        product,
        quantity: cartQuantities[product.id],
      })
    );
  }, [cartQuantities]);

  const cartCount = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [cartItems]
  );

  const totalWeightGrams = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.product.weightGrams * item.quantity, 0),
    [cartItems]
  );

  // Cálculo dinâmico de frete Onlog e Sedex baseado no CEP e peso total do carrinho
  const shippingResult = useMemo(
    () => calculateShippingOptions(cep, totalWeightGrams || selectedProduct.weightGrams),
    [cep, totalWeightGrams, selectedProduct]
  );

  const selectedShippingOption = useMemo(() => {
    if (!shippingResult) return null;
    return (
      shippingResult.options.find((o) => o.id === selectedShippingId) ||
      shippingResult.options[0]
    );
  }, [shippingResult, selectedShippingId]);

  const orderTotal = subtotal + (selectedShippingOption ? selectedShippingOption.price : 0);

  // Auto-preenchimento inteligente de endereço ao digitar um CEP válido
  useEffect(() => {
    const digits = String(cep || '').replace(/\D/g, '');
    if (digits.length !== 8) return;

    if (KNOWN_CEP_ADDRESSES[digits]) {
      const known = KNOWN_CEP_ADDRESSES[digits];
      setAddressData((prev) => ({
        ...prev,
        street: known.street,
        neighborhood: known.neighborhood,
        cityUf: known.cityUf,
      }));
      return;
    }

    const localState = getStateFromCep(digits);
    if (localState) {
      setAddressData((prev) => ({
        ...prev,
        cityUf: `${localState.defaultCity} - ${localState.uf}`,
      }));
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);

    fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && !data.erro) {
          setAddressData((prev) => ({
            ...prev,
            street: data.logradouro || prev.street,
            neighborhood: data.bairro || prev.neighborhood,
            cityUf:
              data.localidade && data.uf
                ? `${data.localidade} - ${data.uf}`
                : prev.cityUf,
          }));
        }
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [cep]);

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProductForMockup = (productId) => {
    setSelectedProductId(productId);
    if (!multiItemCustomized) {
      setCartQuantities({ [productId]: 1 });
    }
  };

  const handleUpdateQuantity = (productId, nextQty) => {
    setMultiItemCustomized(true);
    setCartQuantities((prev) => {
      const updated = { ...prev };
      if (nextQty <= 0) {
        delete updated[productId];
      } else {
        updated[productId] = nextQty;
      }
      return updated;
    });
  };

  const handleSelectDemoPet = (demo) => {
    setPetImageSrc(demo.src);
    setPetFileName(`Exemplo: ${demo.name} (${demo.breed})`);
    if (!petName.trim()) {
      setPetName(demo.name);
    }
    setIsMemorial(demo.tribute);
  };

  const handlePetUpload = (dataUrl, fileName) => {
    setPetImageSrc(dataUrl);
    setPetFileName(fileName);
  };

  const handleSelectScenario = (scenario) => {
    setSelectedScenarioId(scenario.id);
    if (scenario.defaultPrompt) {
      setPromptText(scenario.defaultPrompt);
    }
  };

  const handleSaveAiConfig = (nextCfg) => {
    const saved = saveAiConfig(nextCfg);
    setAiConfig(saved);
    setAiError('');
  };

  // Geração ou Modificação de Prévia com consumo de 1 crédito apenas em caso de sucesso
  const handleGenerateOrModify = async () => {
    if (credits <= 0 || isGenerating || !petImageSrc) return;

    setAiError('');
    setIsGenerating(true);
    setGenerationStepText('Acolhendo os traços e o olhar do seu pet...');

    try {
      const nextSeed = previewHistory.length + 1;
      const scenarioTitle = activeScenarioObj
        ? activeScenarioObj.title
        : 'Cenário Autoral Personalizado';

      const { previewUrl } = await createPetProductArtwork({
        config: aiConfig,
        petImageSrc,
        scenarioId: selectedScenarioId,
        scenarioTitle,
        promptText,
        petName: petName || '',
        isMemorial,
        variationSeed: nextSeed,
        isModification: previewHistory.length > 0,
        onStatusStep: setGenerationStepText,
      });

      const newEntry = {
        id: `prev-${Date.now()}`,
        url: previewUrl,
        scenarioTitle,
        prompt: promptText,
      };

      setPreviewHistory((prev) => {
        const nextList = [...prev, newEntry];
        setActiveHistoryIndex(nextList.length - 1);
        return nextList;
      });
      setCredits((prev) => Math.max(0, prev - 1));
    } catch (err) {
      setAiError(err?.message || 'Erro ao comunicar com a API configurada.');
    } finally {
      setIsGenerating(false);
      setGenerationStepText('');
    }
  };

  const scenarioSummary = useMemo(() => {
    const presetLabel = activeScenarioObj ? activeScenarioObj.title : 'Prompt Personalizado';
    const cleanPrompt = promptText.trim();
    return cleanPrompt ? `${presetLabel} — "${cleanPrompt}"` : presetLabel;
  }, [activeScenarioObj, promptText]);

  return (
    <div id="topo" className="min-h-screen bg-[#F9F9FB] text-[#272C35]">
      <Header
        credits={credits}
        cartCount={cartCount}
        cartSubtotal={subtotal}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        onScrollToSection={handleScrollToSection}
        onOpenAiConfig={() => setIsAiConfigOpen(true)}
        hasRealAiConnected={activeProvider !== 'local'}
      />

      {/* HERO EMOCIONAL & PSICOLOGIA DE VENDAS AFETIVA */}
      <section className="relative overflow-hidden border-b border-[#EFEAE7] bg-gradient-to-b from-[#FFF9F6] via-[#F9F9FB] to-[#F9F9FB] pt-8 pb-10 sm:pt-12 sm:pb-12">
        <div className="pointer-events-none absolute -left-24 top-4 h-72 w-72 rounded-full bg-[#FADCCE]/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-[#FAE6E9]/55 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2CFD7] bg-[#FDF4F5] px-4 py-1.5 text-xs font-semibold text-[#9E5262] shadow-sm">
              <Stars className="h-3.5 w-3.5 text-[#D18291]" />
              Presentes Afetivos & Memoriais de Pets com Inteligência Artificial
            </span>

            <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#272C35] sm:text-5xl lg:text-[54px]">
              O amor que marcou a sua história merece{' '}
              <span className="italic text-[#4A6984]">estar sempre por perto</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#586170] sm:text-base">
              Seja para celebrar quem corre até a porta todos os dias ou acolher a saudade eterna de
              um anjinho de quatro patas, transforme a foto do seu pet em uma estampa exclusiva com
              IA e acabamento artesanal humano.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-2.5 text-left sm:grid-cols-4">
              {[
                {
                  icon: Palette,
                  step: 'Passo 1',
                  title: 'Personalize com IA',
                  desc: '2 créditos grátis p/ testar',
                  target: 'personalizador',
                },
                {
                  icon: Sparkles,
                  step: 'Passo 2',
                  title: 'Mockup Realista',
                  desc: 'Cangas, toalhas e mais',
                  target: 'catalogo',
                },
                {
                  icon: Truck,
                  step: 'Passo 3',
                  title: 'Frete Onlog',
                  desc: 'Econômico p/ todo Brasil',
                  target: 'frete-resumo',
                },
                {
                  icon: CheckCircle2,
                  step: 'Passo 4',
                  title: 'Revisão Humana HD',
                  desc: 'Aprovação via WhatsApp',
                  target: 'frete-resumo',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => handleScrollToSection(item.target)}
                    className="flex items-start gap-2.5 rounded-2xl border border-[#ECE6E3] bg-white/85 p-3 transition hover:border-[#C7D8E6] hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FDEEE5] text-[#4A6984]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9E6B76]">
                        {item.step}
                      </span>
                      <span className="block text-xs font-bold text-[#272C35]">{item.title}</span>
                      <span className="block text-[11px] text-[#6E7787]">{item.desc}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <main>
        <section id="personalizador" className="mx-auto max-w-7xl px-4 pt-10 pb-6 sm:px-6 lg:px-8">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <AffectivePersonalizer
                petName={petName}
                onPetNameChange={setPetName}
                isMemorial={isMemorial}
                onMemorialChange={setIsMemorial}
                petImageSrc={petImageSrc}
                petFileName={petFileName}
                onPetUpload={handlePetUpload}
                onSelectDemoPet={handleSelectDemoPet}
                selectedScenarioId={selectedScenarioId}
                onSelectScenario={handleSelectScenario}
                promptText={promptText}
                onPromptChange={setPromptText}
                credits={credits}
                hasGeneratedOnce={previewHistory.length > 0}
                isGenerating={isGenerating}
                onGenerateOrModify={handleGenerateOrModify}
                onScrollToCheckoutSection={() => handleScrollToSection('frete-resumo')}
                aiError={aiError}
                onOpenAiConfig={() => setIsAiConfigOpen(true)}
              />
            </div>

            <div className="lg:sticky lg:top-24 lg:col-span-6">
              <ProductMockupStage
                selectedProduct={selectedProduct}
                onSelectProduct={handleSelectProductForMockup}
                generatedPreviewUrl={activePreviewUrl}
                previewHistory={previewHistory}
                activeHistoryIndex={activeHistoryIndex}
                onSelectHistoryIndex={setActiveHistoryIndex}
                isGenerating={isGenerating}
                generationStepText={generationStepText}
                petName={petName}
                scenarioTitle={
                  previewHistory[activeHistoryIndex]?.scenarioTitle ||
                  (activeScenarioObj ? activeScenarioObj.title : 'Cenário Personalizado')
                }
                activeAiEngineLabel={activeAiEngineLabel}
                onOpenAiConfig={() => setIsAiConfigOpen(true)}
              />
            </div>
          </div>
        </section>

        <CatalogSection
          selectedProductId={selectedProductId}
          onSelectProductForMockup={handleSelectProductForMockup}
          generatedPreviewUrl={activePreviewUrl}
          cartQuantities={cartQuantities}
          onUpdateQuantity={handleUpdateQuantity}
          onScrollToPersonalizer={() => handleScrollToSection('personalizador')}
        />

        <ShippingAndOrderSummary
          cep={cep}
          onCepChange={(val) => setCep(formatCep(val))}
          shippingResult={shippingResult}
          selectedShippingId={selectedShippingId}
          onSelectShipping={setSelectedShippingId}
          cityLabel={addressData.cityUf}
          cartItems={cartItems}
          totalWeightGrams={totalWeightGrams}
          subtotal={subtotal}
          selectedShippingOption={selectedShippingOption}
          orderTotal={orderTotal}
          petName={petName}
          scenarioLabel={scenarioSummary}
          hasGeneratedPreview={previewHistory.length > 0}
          onOpenCheckout={() => setIsCheckoutOpen(true)}
        />
      </main>

      <footer className="border-t border-[#EAE4E1] bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-serif text-2xl font-bold text-[#272C35]">Uso Creative Store</p>
            <p className="mt-1 text-xs text-[#6B7484]">
              Feito com afeto em Fortaleza/CE para eternizar memórias em todo o Brasil •{' '}
              <span className="font-medium text-[#4A6984]">{BRAND_LINKS.instagramHandle}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={BRAND_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE2DF] bg-[#FDF9F8] px-4 py-2 text-xs font-semibold text-[#4A5362] transition hover:border-[#E8AEB9] hover:text-[#9E5262]"
            >
              <Instagram className="h-4 w-4 text-[#C97183]" />
              <span>Seguir {BRAND_LINKS.instagramHandle}</span>
            </a>

            <a
              href={BRAND_LINKS.whatsappCatalog}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8E0] bg-[#F6FBF8] px-4 py-2 text-xs font-semibold text-[#2E6B4B] transition hover:bg-[#EAF6EE]"
            >
              <MessageCircle className="h-4 w-4 text-[#3C8C62]" />
              <span>Catálogo Oficial no WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-7xl border-t border-[#F3EFEA] px-4 pt-5 text-center text-[11px] text-[#8A93A2] sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1">
            Protótipo de Alta Fidelidade • E-commerce Afetivo com Personalização por IA{' '}
            <Heart className="h-3 w-3 fill-[#E8AEB9] text-[#E8AEB9]" /> Uso Creative Store
          </span>
        </div>
      </footer>

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        petName={petName}
        onPetNameChange={setPetName}
        cartItems={cartItems}
        scenarioSummary={scenarioSummary}
        cep={cep}
        onCepChange={(val) => setCep(formatCep(val))}
        addressData={addressData}
        onAddressChange={(field, val) =>
          setAddressData((prev) => ({ ...prev, [field]: val }))
        }
        selectedShippingOption={selectedShippingOption}
        orderTotal={orderTotal}
      />

      <AiConfigModal
        isOpen={isAiConfigOpen}
        onClose={() => setIsAiConfigOpen(false)}
        aiConfig={aiConfig}
        onSaveConfig={handleSaveAiConfig}
      />
    </div>
  );
}
