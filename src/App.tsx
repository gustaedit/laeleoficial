import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  CATALOG_FILTERS,
  EDITORIAL_PHOTOS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_LATEST_POSTS,
  INSTAGRAM_URL,
  ProductCategoryFilter,
  PRODUCTS,
  SALVADOR_NEIGHBORHOODS,
  UV_LIGHT_CONDITIONS,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from './data/catalog';
import { PhotoFrame } from './components/PhotoFrame';
import { CartItem, SalvadorOrderDrawer } from './components/SalvadorOrderDrawer';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProductCategoryFilter>('todos');
  const [activeUvConditionId, setActiveUvConditionId] = useState<string>(
    UV_LIGHT_CONDITIONS[0].id
  );

  // Active variant per product card
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const product of PRODUCTS) {
      initial[product.id] = product.variants[0].id;
    }
    return initial;
  });

  // Cart / Sacola state
  const [cart, setCart] = useState<CartItem[]>([
    {
      productId: PRODUCTS[0].id,
      variantId: PRODUCTS[0].variants[0].id,
      quantity: 1,
    },
  ]);
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const totalBagItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'todos') return PRODUCTS;
    return PRODUCTS.filter((p) => p.filterKey === activeFilter);
  }, [activeFilter]);

  const activeUvCondition =
    UV_LIGHT_CONDITIONS.find((c) => c.id === activeUvConditionId) ?? UV_LIGHT_CONDITIONS[0];

  const salvadorOnlyNeighborhoods = SALVADOR_NEIGHBORHOODS.filter((n) => n.isSalvador);

  const addToCart = (productId: string, variantId: string, openDrawerAfter = false) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { productId, variantId, quantity: 1 }];
    });

    const key = `${productId}-${variantId}`;
    setJustAddedKey(key);
    window.setTimeout(() => {
      setJustAddedKey((curr) => (curr === key ? null : curr));
    }, 1400);

    if (openDrawerAfter) {
      setDrawerOpen(true);
    }
  };

  const updateCartQuantity = (productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.variantId === variantId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      )
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A] flex flex-col">
      {/* Slim Top Hairline Announcement Strip */}
      <div className="bg-[#F4FAFE] border-b hairline-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-center text-center">
          <p className="text-[11px] sm:text-xs font-medium text-[#0F172A] truncate">
            Entrega rápida{' '}
            <span className="font-semibold text-[#0284C7]">EXCLUSIVA em Salvador · BA</span>
            <span className="hidden sm:inline text-[#475569]">
              {' '}
              — Garanta o seu para o próximo treino na orla
            </span>
          </p>
        </div>
      </div>

      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b hairline-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#topo"
            className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
          >
            LA'ELE ÓCULOS
          </a>

          {/* Zone 2: Clean Single-Line Links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
          >
            <a
              href="#modelos"
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Modelos
            </a>
            <a
              href="#teste-uv400"
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Teste UV400
            </a>
            <a
              href="#baixa-pace"
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Meus Baixa Pace
            </a>
            <a
              href="#entrega-local"
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Entrega Salvador
            </a>
          </nav>

          {/* Zone 3: Sacola + Simular Pedido */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Abrir sacola com ${totalBagItems} itens`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border hairline-border bg-[#F4FAFE] hover:border-[#0EA5E9] text-xs sm:text-sm font-semibold text-[#0F172A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              <span className="hidden sm:inline">Sacola</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#0EA5E9] text-white text-[11px] font-mono font-semibold tabular-nums">
                {totalBagItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="topo" className="flex-1">
        {/* 1. HERO EDITORIAL (Morrow Photography + Oakley Running Clarity) */}
        <section className="border-b hairline-border bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-5 space-y-6">
                <p className="text-xs font-mono tracking-wide text-[#0284C7] uppercase">
                  O jeito baiano de ver o mundo · Exclusivo Salvador, BA
                </p>

                <h1
                  className="font-display font-extrabold uppercase tracking-tight text-[#0F172A] leading-[0.95] text-balance"
                  style={{ fontSize: 'clamp(2.5rem, 4.5vw, 4.15rem)' }}
                >
                  O jeito baiano de correr com estilo e proteção UV400.
                </h1>

                <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
                  <strong className="font-semibold text-[#0F172A]">
                    Proteção e estilo para quem vive em movimento.
                  </strong>{' '}
                  Armação ultraleve com travamento antissuor para os treinos na Barra, Pituba e
                  Itapuã, com entrega rápida exclusiva em Salvador no mesmo dia.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#modelos"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Ver Modelos de Corrida</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border hairline-border bg-[#F4FAFE] hover:border-[#0EA5E9] text-[#0F172A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                    <span>Simular Entrega em Salvador</span>
                  </button>
                </div>

                {/* Unboxed Tabular Spec Strip */}
                <div className="pt-4 border-t hairline-border flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-[#475569] tabular-nums">
                  <span>
                    <strong className="text-[#0F172A]">UV400 REAL</strong> TESTADO NO MEDIDOR
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-[#0F172A]">20G–23G</strong> ZERO BALANÇO
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="text-[#0F172A]">SALVADOR · BA</strong> ENTREGA HOJE
                  </span>
                </div>
              </div>

              {/* Right High-Resolution Real Photography Slot */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl overflow-hidden border hairline-border bg-[#F4FAFE]">
                  <div className="aspect-[4/3] w-full">
                    <PhotoFrame
                      src={EDITORIAL_PHOTOS.heroOrla.src}
                      alt={EDITORIAL_PHOTOS.heroOrla.alt}
                      aspectLabel={EDITORIAL_PHOTOS.heroOrla.aspectLabel}
                      caption={EDITORIAL_PHOTOS.heroOrla.caption}
                      fit="cover"
                      priority
                    />
                  </div>
                  <div className="px-5 py-3.5 bg-white border-t hairline-border flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                    <span className="font-medium text-[#0F172A]">
                      Orla de Salvador · 05h30 às 09h00
                    </span>
                    <span className="font-mono text-[#0284C7] tabular-nums">
                      Transforme o seu ponto de vista
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. VITRINE E-COMMERCE FOCADA EM CORRIDA (Oakley Grid + Fuel Conversion) */}
        <section id="modelos" className="py-14 sm:py-20 bg-white border-b hairline-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-wider text-[#0284C7]">
                  Vitrine Esportiva · Coleção Orla Salvador
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0F172A]">
                  Óculos feitos para rodar leve do primeiro ao último km
                </h2>
              </div>

              {/* Oakley-inspired Filter Pills */}
              <div
                role="tablist"
                aria-label="Filtrar modelos por tipo de treino"
                className="flex flex-wrap items-center gap-2"
              >
                {CATALOG_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#0F172A] text-white'
                          : 'bg-[#F4FAFE] text-[#475569] border hairline-border hover:text-[#0F172A] hover:border-[#0EA5E9]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const activeVariantId = selectedVariants[product.id] ?? product.variants[0].id;
                const activeVariant =
                  product.variants.find((v) => v.id === activeVariantId) ?? product.variants[0];
                const isAdded = justAddedKey === `${product.id}-${activeVariant.id}`;

                return (
                  <motion.article
                    key={product.id}
                    layout
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="group flex flex-col justify-between bg-white border hairline-border rounded-2xl overflow-hidden hover:border-[#0EA5E9]/50 transition-colors"
                  >
                    {/* Studio Photo Stage (#F4FAFE / object-contain) */}
                    <div className="bg-[#F4FAFE] border-b hairline-border p-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
                        <span className="font-semibold text-[#0284C7] tracking-wider uppercase">
                          {product.categoryTag}
                        </span>
                        <span className="text-[#475569]">{product.weightGrams}G</span>
                      </div>

                      <div className="aspect-[4/3] w-full rounded-xl bg-white border hairline-border overflow-hidden transition-transform duration-300 group-hover:scale-[1.015]">
                        <PhotoFrame
                          src={activeVariant.imageSrc}
                          alt={activeVariant.imageAlt}
                          aspectLabel="4:3"
                          caption={`Foto estúdio: ${activeVariant.label}`}
                          fit="contain"
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
                        <span className="inline-flex items-center gap-1.5 text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Disponível em Salvador</span>
                        </span>
                        <span className="font-mono text-[#475569] tabular-nums">
                          {product.variants.length} cores
                        </span>
                      </div>
                    </div>

                    {/* Details, Swatches & Conversion */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div>
                          <div className="text-[11px] font-mono text-[#0284C7] uppercase tracking-wide">
                            {product.lensIndicator}
                          </div>
                          <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0F172A] mt-0.5">
                            {product.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#475569] mt-1.5 leading-relaxed">
                            {product.tagline}
                          </p>
                        </div>

                        {/* Instant Color/Lens Swatches */}
                        <div className="pt-2 space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#0F172A]">Lente / Cor</span>
                            <span className="text-[#475569] truncate text-[11px]">
                              {activeVariant.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {product.variants.map((variant) => {
                              const isSelected = variant.id === activeVariant.id;
                              return (
                                <button
                                  key={variant.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedVariants((prev) => ({
                                      ...prev,
                                      [product.id]: variant.id,
                                    }))
                                  }
                                  title={variant.label}
                                  aria-label={`Selecionar ${variant.label}`}
                                  aria-pressed={isSelected}
                                  className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                                    isSelected
                                      ? 'border-[#0EA5E9] ring-2 ring-[#0EA5E9]/25'
                                      : 'hairline-border hover:border-[#0F172A]/30'
                                  }`}
                                >
                                  <span
                                    className="w-4.5 h-4.5 rounded-full border border-black/15"
                                    style={{
                                      background: `linear-gradient(135deg, ${variant.swatchHex} 55%, ${variant.frameHex} 55%)`,
                                    }}
                                  />
                                </button>
                              );
                            })}
                          </div>
                          <div className="text-[11px] font-mono text-[#475569] tabular-nums">
                            {activeVariant.lensSpec}
                          </div>
                        </div>
                      </div>

                      {/* Price & Dual Conversion Buttons */}
                      <div className="pt-4 border-t hairline-border space-y-3">
                        <div>
                          <div className="font-display text-2xl font-extrabold text-[#0F172A] tabular-nums">
                            R$ {product.priceCash},00{' '}
                            <span className="font-sans text-xs font-medium text-[#475569]">
                              no Pix
                            </span>
                          </div>
                          <div className="text-xs text-[#475569] tabular-nums">
                            ou {product.installmentsCount}x de R$ {product.installmentValue},00 no
                            cartão
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-2">
                          <button
                            type="button"
                            onClick={() => addToCart(product.id, activeVariant.id, false)}
                            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                              isAdded
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                                : 'hairline-border bg-[#F4FAFE] hover:border-[#0EA5E9] text-[#0F172A]'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-4 h-4" aria-hidden="true" />
                                <span>Adicionado à Sacola</span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                                <span>Adicionar à Sacola</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => addToCart(product.id, activeVariant.id, true)}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <span>Pedir rápido em Salvador</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. TESTE REAL UV400 (Baseado no Medidor Digital @laeleoculos) */}
        <section id="teste-uv400" className="py-14 sm:py-20 bg-[#F4FAFE]/60 border-b hairline-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Real Photo of UV400 Meter */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden border hairline-border bg-white">
                  <div className="aspect-[4/3] w-full">
                    <PhotoFrame
                      src={EDITORIAL_PHOTOS.testeUv400.src}
                      alt={EDITORIAL_PHOTOS.testeUv400.alt}
                      aspectLabel={EDITORIAL_PHOTOS.testeUv400.aspectLabel}
                      caption={EDITORIAL_PHOTOS.testeUv400.caption}
                      fit="cover"
                    />
                  </div>
                  <div className="px-5 py-3.5 border-t hairline-border flex items-center justify-between text-xs font-mono tabular-nums">
                    <span className="text-[#0F172A] font-semibold">
                      LEITURA DIGITAL: UV400 CERTIFICADA
                    </span>
                    <span className="text-[#0284C7]">100% UVA / UVB</span>
                  </div>
                </div>
              </div>

              {/* Technical Explanation & Light Condition Switcher */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#0284C7]">
                    Qualidade Comprovada · Teste Real UV400
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0F172A] text-balance">
                    Proteção UV400 de verdade testada no leitor digital
                  </h2>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    Correr no sol da Bahia exige proteção óptica real, não só lente escura. Todas
                    as peças LA'ELE passam no medidor óptico registrando bloqueio total até 400nm
                    antes de irem para a sua corrida.
                  </p>
                </div>

                {/* Condition Switcher */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {UV_LIGHT_CONDITIONS.map((cond) => {
                      const active = cond.id === activeUvCondition.id;
                      return (
                        <button
                          key={cond.id}
                          type="button"
                          onClick={() => setActiveUvConditionId(cond.id)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F172A] text-white'
                              : 'bg-white text-[#475569] border hairline-border hover:text-[#0F172A]'
                          }`}
                        >
                          {cond.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-5 rounded-2xl bg-white border hairline-border space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
                      <span className="inline-flex items-center gap-1.5 text-[#0284C7] font-semibold">
                        <Sun className="w-4 h-4" aria-hidden="true" />
                        <span>{activeUvCondition.vltRange}</span>
                      </span>
                      <span className="text-[#475569]">
                        {activeUvCondition.windowTime} · {activeUvCondition.spot}
                      </span>
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {activeUvCondition.summary}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. MEUS BAIXA PACE & STORYTELLING EDITORIAL (Morrow Aesthetic + Cultura Salvador) */}
        <section id="baixa-pace" className="py-14 sm:py-20 bg-white border-b hairline-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b hairline-border">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-wider text-[#0284C7]">
                  Comunidade Meus Baixa Pace · Últimas do Instagram
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0F172A]">
                  Direto do {INSTAGRAM_HANDLE}
                </h2>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#0F172A] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>Seguir {INSTAGRAM_HANDLE}</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {INSTAGRAM_LATEST_POSTS.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col bg-white border hairline-border rounded-2xl overflow-hidden"
                >
                  <div className="px-4 py-3 border-b hairline-border bg-[#F4FAFE]/60 flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                      <Instagram className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                      <span>{INSTAGRAM_HANDLE}</span>
                    </span>
                    <span className="text-[#475569] tabular-nums">
                      {post.indexLabel} · {post.formatLabel}
                    </span>
                  </div>

                  <div className="w-full bg-white">
                    <iframe
                      src={post.embedUrl}
                      title={post.title}
                      loading="lazy"
                      allow="encrypted-media"
                      className="w-full h-[540px] border-0 bg-white block"
                    />
                  </div>

                  <div className="px-4 py-3 border-t hairline-border bg-[#F4FAFE]/40 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#475569]">Salvador · BA</span>
                    <a
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] hover:text-[#0F172A] transition-colors"
                    >
                      <span>Ver no Instagram</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. ENTREGA EXCLUSIVA SALVADOR & GARANTIA */}
        <section id="entrega-local" className="py-14 sm:py-20 bg-[#F4FAFE]/40 border-b hairline-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-mono uppercase tracking-wider text-[#0284C7]">
                  Logística Exclusiva Capital Baiana
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0F172A] text-balance">
                  Entregas realizadas exclusivamente em Salvador - BA
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Estoque 100% local em Salvador. Você escolhe o modelo, simula o bairro e recebe
                  por entrega rápida no mesmo dia ou na janela da manhã — com pagamento direto no
                  Pix ou cartão na entrega.
                </p>

                <div className="p-4 rounded-xl bg-white border hairline-border flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-[#0F172A]">
                      Garantia Local de 90 Dias
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      Troca direta em Salvador para qualquer defeito de fabricação na armação ou
                      tratamento UV400, sem burocracia de envio postal.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Truck className="w-4 h-4" aria-hidden="true" />
                    <span>Abrir Sacola e Simular Bairro</span>
                  </button>
                </div>
              </div>

              {/* Neighborhoods Delivery Table */}
              <div className="lg:col-span-7 border hairline-border rounded-2xl overflow-hidden bg-white">
                <div className="px-5 py-3.5 bg-[#F4FAFE] border-b hairline-border flex items-center justify-between text-xs font-mono text-[#0F172A]">
                  <span>BAIRROS ATENDIDOS EM SALVADOR</span>
                  <span className="text-[#0284C7]">PRAZO & TAXA LOCAL</span>
                </div>
                <div className="divide-y divide-[#0F172A]/[0.08]">
                  {salvadorOnlyNeighborhoods.map((n) => (
                    <div
                      key={n.id}
                      className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 text-sm"
                    >
                      <div>
                        <span className="font-semibold text-[#0F172A]">{n.name}</span>
                        <span className="text-xs text-[#475569] ml-2">{n.zone}</span>
                      </div>
                      <div className="flex items-center gap-4 text-xs font-mono tabular-nums shrink-0">
                        <span className="text-[#475569]">{n.etaLabel}</span>
                        <span
                          className={
                            n.fee === 0
                              ? 'text-emerald-700 font-semibold'
                              : 'text-[#0F172A] font-medium'
                          }
                        >
                          {n.fee === 0 ? 'Grátis' : `R$ ${n.fee},00`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. FOOTER */}
      <footer className="bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
            <div className="space-y-3">
              <div className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-none">
                LA'ELE ÓCULOS
              </div>
              <p className="text-sm text-[#BAE6FD] font-medium">
                O jeito baiano de ver o mundo · Entregas realizadas exclusivamente em Salvador - BA
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Olá! Vim pelo site da LA'ELE ÓCULOS e quero saber sobre os óculos de corrida em Salvador."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp {WHATSAPP_DISPLAY}</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 hover:border-white/35 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs text-slate-300 leading-relaxed">
            <div className="space-y-1.5">
              <div className="font-semibold text-white">Área de Atendimento</div>
              <p>
                Entregas realizadas exclusivamente em Salvador, Bahia. Sem envios para outros
                municípios ou estados no momento.
              </p>
            </div>
            <div className="space-y-1.5">
              <div className="font-semibold text-white">Proteção & Garantia</div>
              <p>
                Lentes com proteção UV400 comprovada no leitor digital e garantia de 90 dias contra
                defeitos de fabricação.
              </p>
            </div>
            <div className="space-y-1.5 sm:text-left lg:text-right">
              <div className="font-semibold text-white">LA'ELE ÓCULOS · Salvador, Bahia</div>
              <p>© {new Date().getFullYear()} LA'ELE ÓCULOS. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Unified Shopping Bag & Salvador Local Order Drawer */}
      <SalvadorOrderDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        cart={cart}
        onAddItem={(productId, variantId) => addToCart(productId, variantId, false)}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
      />
    </div>
  );
}
