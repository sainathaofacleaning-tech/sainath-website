import { useState, useMemo } from 'react';
import { Check, Clock, Calculator, Calendar, MessageCircle } from 'lucide-react';
import {
  BUSINESS,
  CLEANING_SERVICES,
  type ServiceCategory,
} from '../data/services';
import { ServiceImage } from './ServiceImage';

interface ServicesViewProps {
  onOpenBooking: (serviceName?: string, qty?: string) => void;
}

const CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'upholstery', label: 'Upholstery' },
  { id: 'soft-furnishing', label: 'Soft Furnishing' },
  { id: 'auto-blinds', label: 'Auto & Blinds' },
];

export function ServicesView({ onOpenBooking }: ServicesViewProps) {
  const [category, setCategory] = useState<ServiceCategory>('all');
  const [estServiceId, setEstServiceId] = useState('sofa-cleaning');
  const [estVariantId, setEstVariantId] = useState('sofa-seat');
  const [estQty, setEstQty] = useState(5);

  const filteredServices = useMemo(() => {
    if (category === 'all') return CLEANING_SERVICES;
    return CLEANING_SERVICES.filter((s) => s.category === category);
  }, [category]);

  const calculableServices = useMemo(
    () => CLEANING_SERVICES.filter((s) => s.calculatorVariants && s.calculatorVariants.length > 0),
    []
  );

  const selectedCalcService =
    calculableServices.find((s) => s.id === estServiceId) ?? calculableServices[0];

  const selectedVariant =
    selectedCalcService.calculatorVariants?.find((v) => v.id === estVariantId) ??
    selectedCalcService.calculatorVariants?.[0];

  const estimatedTotal = selectedVariant ? selectedVariant.rate * Math.max(1, estQty) : 0;

  const handleSelectCalcService = (id: string) => {
    setEstServiceId(id);
    const next = calculableServices.find((s) => s.id === id);
    if (next?.calculatorVariants?.[0]) {
      setEstVariantId(next.calculatorVariants[0].id);
      setEstQty(next.calculatorVariants[0].defaultQty);
    }
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-label text-[13px] font-semibold text-light-secondary mb-2">
              Doorstep Pricing in Ahmedabad
            </p>
            <h1 className="font-display text-[36px] leading-[42px] md:text-[50px] md:leading-[56px] font-bold text-deep-navy mb-3 text-balance">
              Services &amp; Transparent Pricing
            </h1>
            <p className="font-body text-[17px] leading-[26px] text-light-on-surface-variant text-pretty">
              Every listed rate is final with no hidden visit charges. Our team brings commercial extraction equipment and fabric-safe solutions straight to your home.
            </p>
          </div>
          <a
            href={BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-whatsapp text-on-whatsapp font-label text-[15px] font-semibold hover:opacity-95 transition-opacity self-start lg:self-auto whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Ask for Custom Quote</span>
          </a>
        </div>
      </section>

      {/* Interactive Rate Estimator */}
      <section className="bg-deep-navy text-on-deep-navy py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-premium-gold">
                <Calculator className="w-5 h-5" aria-hidden="true" />
                <span className="font-label text-[13px] font-semibold">Quick Cost Estimator</span>
              </div>
              <h2 className="font-headline text-[28px] leading-[34px] font-semibold">
                Estimate Your Cleaning Cost
              </h2>
              <p className="font-body text-[14px] text-light-on-primary-container">
                Calculate an instant estimate for fixed-rate doorstep services and pre-fill your booking request.
              </p>
            </div>

            <div className="lg:col-span-8 bg-light-surface-container-lowest text-light-on-surface rounded-[16px] p-5 md:p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <label className="sm:col-span-4 flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-deep-navy">Service</span>
                <select
                  value={estServiceId}
                  onChange={(e) => handleSelectCalcService(e.target.value)}
                  className="w-full rounded-[10px] border border-light-outline-variant px-3 py-2.5 font-body text-[14px] text-light-on-surface focus:border-deep-navy focus:outline-none"
                >
                  {calculableServices.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>

              {selectedCalcService.calculatorVariants &&
              selectedCalcService.calculatorVariants.length > 1 ? (
                <label className="sm:col-span-3 flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-deep-navy">Size</span>
                  <select
                    value={estVariantId}
                    onChange={(e) => setEstVariantId(e.target.value)}
                    className="w-full rounded-[10px] border border-light-outline-variant px-3 py-2.5 font-body text-[14px] text-light-on-surface focus:border-deep-navy focus:outline-none"
                  >
                    {selectedCalcService.calculatorVariants.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.label} (₹{v.rate})
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <label className="sm:col-span-3 flex flex-col gap-1.5">
                  <span className="font-label text-[12px] font-semibold text-deep-navy">
                    Quantity ({selectedVariant?.unit})
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={selectedVariant?.unit === 'sq. ft.' ? 2000 : 100}
                    value={estQty}
                    onChange={(e) => setEstQty(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-[10px] border border-light-outline-variant px-3 py-2.5 font-mono text-[14px] tabular-nums text-deep-navy focus:border-deep-navy focus:outline-none"
                  />
                </label>
              )}

              {selectedCalcService.calculatorVariants &&
                selectedCalcService.calculatorVariants.length > 1 && (
                  <label className="sm:col-span-2 flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-semibold text-deep-navy">Count</span>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={estQty}
                      onChange={(e) => setEstQty(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full rounded-[10px] border border-light-outline-variant px-3 py-2.5 font-mono text-[14px] tabular-nums text-deep-navy focus:border-deep-navy focus:outline-none"
                    />
                  </label>
                )}

              <div
                className={`${
                  selectedCalcService.calculatorVariants &&
                  selectedCalcService.calculatorVariants.length > 1
                    ? 'sm:col-span-3'
                    : 'sm:col-span-5'
                } flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0`}
              >
                <div className="text-left sm:text-right">
                  <span className="block font-label text-[12px] text-light-on-surface-variant">
                    Estimated Total
                  </span>
                  <span className="font-mono text-[22px] font-semibold text-deep-navy tabular-nums">
                    ₹{estimatedTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking(
                      selectedCalcService.name,
                      `${estQty} ${selectedVariant?.unit ?? 'units'} (Est. ₹${estimatedTotal.toLocaleString('en-IN')})`
                    )
                  }
                  className="px-5 py-2.5 rounded-full bg-premium-gold text-on-premium-gold font-label text-[14px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
                >
                  Book Slot
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Full Service List */}
      <section className="py-12 md:py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 rounded-full font-label text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-deep-navy text-on-deep-navy'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-deep-navy'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-6">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="bg-light-surface-container-lowest rounded-[20px] border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm"
              >
                <div className="lg:col-span-4 aspect-[4/3] lg:aspect-auto bg-light-surface-container">
                  <ServiceImage
                    src={service.image}
                    alt={service.alt}
                    title={service.name}
                    serviceId={service.id}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-8 p-6 md:p-8 flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <p className="font-label text-[12px] font-semibold text-light-on-surface-variant mb-1">
                        {service.categoryLabel}
                      </p>
                      <h2 className="font-headline text-[28px] leading-[34px] font-semibold text-deep-navy">
                        {service.name}
                      </h2>
                    </div>
                    <div className="sm:text-right">
                      <span className="block font-mono text-[18px] font-semibold text-deep-navy tabular-nums">
                        {service.priceDisplay}
                      </span>
                      <span className="inline-flex items-center gap-1 font-body text-[12px] text-light-on-surface-variant mt-0.5">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        Dries in {service.dryingTime}
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-prose">
                    {service.fullDesc}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {service.processHighlights.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2 font-body text-[14px] leading-[20px] text-light-on-surface"
                      >
                        <Check
                          className="w-4 h-4 text-whatsapp shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 mt-auto border-t border-light-outline-variant/80 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenBooking(service.name)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-premium-gold text-on-premium-gold font-label text-[14px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                      <span>Book {service.name}</span>
                    </button>
                    <a
                      href={`${BUSINESS.whatsappUrl}?text=${encodeURIComponent(`Hello Sainath Cleaning Services, I would like to inquire about ${service.name}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-deep-navy text-deep-navy font-label text-[14px] font-semibold hover:bg-navy-tint transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Ask on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
