import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PRODUCTS,
  SALVADOR_NEIGHBORHOODS,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { PhotoFrame } from './PhotoFrame';

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

interface SalvadorOrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onAddItem: (productId: string, variantId: string) => void;
  onUpdateQuantity: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
}

type PaymentMethod = 'pix' | 'cartao';

export const SalvadorOrderDrawer: React.FC<SalvadorOrderDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onAddItem,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const [neighborhoodId, setNeighborhoodId] = useState('barra');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [runnerName, setRunnerName] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const resolvedItems = useMemo(() => {
    return cart.map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.productId) ?? PRODUCTS[0];
      const variant =
        product.variants.find((v) => v.id === entry.variantId) ?? product.variants[0];
      return {
        ...entry,
        product,
        variant,
        unitCash: product.priceCash,
        unitCardTotal: product.installmentsCount * product.installmentValue,
      };
    });
  }, [cart]);

  const neighborhood = useMemo(
    () =>
      SALVADOR_NEIGHBORHOODS.find((n) => n.id === neighborhoodId) ??
      SALVADOR_NEIGHBORHOODS[0],
    [neighborhoodId]
  );

  const totalUnits = resolvedItems.reduce((acc, item) => acc + item.quantity, 0);

  const itemsSubtotalCash = resolvedItems.reduce(
    (acc, item) => acc + item.unitCash * item.quantity,
    0
  );
  const itemsSubtotalCard = resolvedItems.reduce(
    (acc, item) => acc + item.unitCardTotal * item.quantity,
    0
  );

  const selectedSubtotal =
    paymentMethod === 'pix' ? itemsSubtotalCash : itemsSubtotalCard;

  const deliveryFee =
    resolvedItems.length > 0 && neighborhood.isSalvador ? neighborhood.fee : 0;

  const grandTotal = selectedSubtotal + deliveryFee;

  const whatsappMessage = useMemo(() => {
    const greeting = runnerName.trim()
      ? `Olá, equipe LA'ELE ÓCULOS! Aqui é ${runnerName.trim()}.`
      : `Olá, equipe LA'ELE ÓCULOS! Quero fechar meu pedido em Salvador.`;

    if (resolvedItems.length === 0) {
      return `${greeting}\n\nGostaria de ajuda para escolher um modelo de corrida UV400 com entrega em Salvador.`;
    }

    const lines = resolvedItems.map(
      (item, idx) =>
        `${idx + 1}. *${item.product.name}* — ${item.variant.label} (${item.variant.lensSpec}) x${item.quantity}`
    );

    if (!neighborhood.isSalvador) {
      return [
        greeting,
        '',
        '*Itens selecionados:*',
        ...lines,
        '',
        `Estou em *${neighborhood.name}* e gostaria de verificar opções de retirada presencial em Salvador.`,
      ].join('\n');
    }

    const feeText = neighborhood.fee === 0 ? 'Grátis' : `R$ ${neighborhood.fee},00`;
    const paymentLabel =
      paymentMethod === 'pix'
        ? `Pix à vista (R$ ${itemsSubtotalCash},00 em produtos)`
        : `Cartão na entrega (3x sem juros — total produtos R$ ${itemsSubtotalCard},00)`;

    return [
      greeting,
      '',
      '*Sacola de Corrida:*',
      ...lines,
      '',
      `*Bairro em Salvador:* ${neighborhood.name}`,
      `*Prazo estimado:* ${neighborhood.etaLabel}`,
      `*Taxa de entrega local:* ${feeText}`,
      `*Pagamento na entrega:* ${paymentLabel}`,
      `*Total estimado:* R$ ${grandTotal},00`,
      '',
      'Pode confirmar a saída para hoje?',
    ].join('\n');
  }, [
    runnerName,
    resolvedItems,
    neighborhood,
    paymentMethod,
    itemsSubtotalCash,
    itemsSubtotalCard,
    grandTotal,
  ]);

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-salvador-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/45 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col w-full max-w-lg bg-white h-full border-l hairline-border overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b hairline-border bg-white shrink-0">
              <div>
                <p className="text-xs font-mono text-[#0284C7] uppercase tracking-wider">
                  Entrega Exclusiva Salvador · BA
                </p>
                <div className="flex items-center gap-2">
                  <h2
                    id="drawer-salvador-title"
                    className="text-2xl font-display font-bold uppercase tracking-tight text-[#0F172A]"
                  >
                    Sua Sacola
                  </h2>
                  <span className="text-xs font-mono text-[#475569] tabular-nums">
                    ({totalUnits} {totalUnits === 1 ? 'item' : 'itens'})
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar sacola e simulador"
                className="p-2.5 rounded-lg border hairline-border text-[#475569] hover:text-[#0F172A] hover:bg-[#F4FAFE] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Cart Items or Empty Quick Add */}
              {resolvedItems.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#F4FAFE] border hairline-border text-center space-y-4">
                  <div className="w-11 h-11 rounded-full bg-white border hairline-border mx-auto flex items-center justify-center text-[#0284C7]">
                    <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      Sua sacola está vazia no momento
                    </p>
                    <p className="text-xs text-[#475569]">
                      Adicione um dos modelos de corrida abaixo ou escolha direto na vitrine.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {PRODUCTS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onAddItem(p.id, p.variants[0].id)}
                        className="px-3 py-2 rounded-lg bg-white border hairline-border hover:border-[#0EA5E9] text-xs font-semibold text-[#0F172A] transition-colors text-left truncate cursor-pointer"
                      >
                        + {p.name.replace("LA'ELE ", '')}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {resolvedItems.map((item) => (
                    <div
                      key={`${item.productId}-${item.variantId}`}
                      className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#F4FAFE] border hairline-border"
                    >
                      <div className="w-24 aspect-[4/3] bg-white rounded-lg border hairline-border overflow-hidden shrink-0">
                        <PhotoFrame
                          src={item.variant.imageSrc}
                          alt={item.variant.imageAlt}
                          aspectLabel="4:3"
                          fit="contain"
                          imgClassName="p-1.5"
                        />
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-display text-base font-bold uppercase text-[#0F172A] truncate">
                              {item.product.name}
                            </h3>
                            <p className="text-xs text-[#475569] truncate">
                              {item.variant.label}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.productId, item.variantId)}
                            aria-label={`Remover ${item.product.name}`}
                            className="p-1 text-[#475569] hover:text-red-600 transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <div className="inline-flex items-center bg-white border hairline-border rounded-lg overflow-hidden">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.productId, item.variantId, -1)
                              }
                              aria-label="Diminuir quantidade"
                              className="p-1.5 text-[#475569] hover:text-[#0F172A] hover:bg-[#F4FAFE] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="px-2.5 text-xs font-mono font-semibold text-[#0F172A] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQuantity(item.productId, item.variantId, 1)
                              }
                              aria-label="Aumentar quantidade"
                              className="p-1.5 text-[#475569] hover:text-[#0F172A] hover:bg-[#F4FAFE] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="text-right">
                            <div className="text-sm font-display font-bold text-[#0F172A] tabular-nums">
                              R$ {item.unitCash * item.quantity},00
                            </div>
                            <div className="text-[11px] font-mono text-[#475569] tabular-nums">
                              no Pix
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Neighborhood Selector */}
              <div className="space-y-2.5">
                <label
                  htmlFor="salvador-neighborhood"
                  className="flex items-center justify-between text-xs font-semibold text-[#0F172A]"
                >
                  <span>Selecione seu bairro em Salvador</span>
                  <span className="font-mono text-[#0284C7]">Somente Salvador · BA</span>
                </label>

                <div className="relative">
                  <MapPin
                    className="w-4 h-4 text-[#0284C7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    id="salvador-neighborhood"
                    value={neighborhoodId}
                    onChange={(e) => setNeighborhoodId(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 text-sm font-medium text-[#0F172A] bg-white border hairline-border rounded-xl focus:outline-none focus:border-[#0EA5E9] transition-colors cursor-pointer"
                  >
                    <optgroup label="Bairros atendidos em Salvador - BA">
                      {SALVADOR_NEIGHBORHOODS.filter((n) => n.isSalvador).map((n) => (
                        <option key={n.id} value={n.id}>
                          {n.name} — {n.etaLabel}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Fora da área de entrega">
                      {SALVADOR_NEIGHBORHOODS.filter((n) => !n.isSalvador).map((n) => (
                        <option key={n.id} value={n.id}>
                          {n.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                {neighborhood.isSalvador ? (
                  <div className="p-4 rounded-xl bg-[#F4FAFE] border hairline-border space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#0F172A]">
                        <Truck className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                        <span>Prazo estimado: {neighborhood.etaLabel}</span>
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#0284C7] tabular-nums">
                        {neighborhood.fee === 0
                          ? 'Frete Grátis'
                          : `Entrega R$ ${neighborhood.fee},00`}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {neighborhood.cutoffNote}
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2">
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle
                        className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-[#0F172A]">
                          Entrega indisponível para {neighborhood.name}
                        </p>
                        <p className="text-xs text-[#475569] leading-relaxed">
                          As entregas da LA'ELE ÓCULOS são realizadas{' '}
                          <strong className="text-[#0F172A]">
                            exclusivamente em Salvador - BA
                          </strong>{' '}
                          via entrega local rápida. Se você treina na orla da capital, selecione
                          um bairro de Salvador ou combine retirada na Barra/Pituba pelo WhatsApp.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Payment & Optional Name */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-[#0F172A]">
                    Forma de pagamento na entrega
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('pix')}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        paymentMethod === 'pix'
                          ? 'border-[#0EA5E9] bg-[#F4FAFE]'
                          : 'hairline-border bg-white hover:bg-[#F4FAFE]/50'
                      }`}
                    >
                      <div className="text-xs font-semibold text-[#0F172A]">Pix à vista</div>
                      <div className="text-sm font-mono font-semibold text-[#0284C7] tabular-nums mt-0.5">
                        R$ {itemsSubtotalCash},00
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cartao')}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        paymentMethod === 'cartao'
                          ? 'border-[#0EA5E9] bg-[#F4FAFE]'
                          : 'hairline-border bg-white hover:bg-[#F4FAFE]/50'
                      }`}
                    >
                      <div className="text-xs font-semibold text-[#0F172A]">
                        Cartão na entrega
                      </div>
                      <div className="text-sm font-mono font-semibold text-[#0F172A] tabular-nums mt-0.5">
                        3x (R$ {itemsSubtotalCard},00)
                      </div>
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="runner-name"
                    className="text-xs font-semibold text-[#0F172A]"
                  >
                    Seu nome e referência (opcional)
                  </label>
                  <input
                    id="runner-name"
                    type="text"
                    value={runnerName}
                    onChange={(e) => setRunnerName(e.target.value)}
                    placeholder="Ex: Lucas — próximo ao Farol da Barra"
                    className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#475569]/60 bg-white border hairline-border rounded-xl focus:outline-none focus:border-[#0EA5E9]"
                  />
                </div>
              </div>
            </div>

            {/* Footer Summary & WhatsApp Action */}
            <div className="px-6 py-4 border-t hairline-border bg-white shrink-0 space-y-3">
              <div className="flex items-baseline justify-between">
                <div className="text-xs text-[#475569]">
                  {resolvedItems.length === 0 ? (
                    <span>Selecione um modelo para calcular</span>
                  ) : neighborhood.isSalvador ? (
                    <span>
                      Total com entrega em{' '}
                      <strong className="text-[#0F172A]">{neighborhood.name}</strong>
                    </span>
                  ) : (
                    <span>Subtotal (retirada presencial em Salvador)</span>
                  )}
                </div>
                <div className="text-xl font-display font-bold text-[#0F172A] tabular-nums">
                  R$ {grandTotal},00
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {neighborhood.isSalvador
                      ? 'Finalizar Pedido no WhatsApp'
                      : 'Consultar Retirada no WhatsApp'}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  title="Copiar resumo do pedido"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3.5 rounded-xl border hairline-border text-xs font-semibold text-[#0F172A] hover:bg-[#F4FAFE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#475569]" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-center text-[#475569] tabular-nums">
                Atendimento direto Salvador: {WHATSAPP_DISPLAY} · Sem envio para fora da capital
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
