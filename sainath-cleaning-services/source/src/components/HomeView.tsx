import {
  MapPin,
  Calendar,
  MessageCircle,
  ShieldCheck,
  Home,
  Wrench,
  Wallet,
  ArrowRight,
  Sparkles,
  DoorOpen,
  Gauge,
  Tag,
  Handshake,
  LayoutGrid,
  ListChecks,
  BadgeCheck,
  MessageSquareQuote,
  ChevronDown,
} from 'lucide-react';
import {
  BUSINESS,
  CLEANING_SERVICES,
  TRUST_HIGHLIGHTS,
  WHY_CHOOSE_ITEMS,
  FAQ_ITEMS,
  type PageRoute,
} from '../data/services';
import { ServiceImage } from './ServiceImage';

interface HomeViewProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: (serviceName?: string) => void;
}

const TRUST_ICONS = {
  shield: ShieldCheck,
  home: Home,
  wrench: Wrench,
  wallet: Wallet,
};

const WHY_ICONS = {
  sparkles: Sparkles,
  door: DoorOpen,
  gauge: Gauge,
  tag: Tag,
  handshake: Handshake,
  grid: LayoutGrid,
};

export function HomeView({ onNavigate, onOpenBooking }: HomeViewProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-navy-tint text-on-navy-tint">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-[13px] font-semibold">
                Doorstep Home Cleaning in Ahmedabad
              </span>
            </div>

            <h1 className="font-display text-[36px] leading-[42px] md:text-[52px] md:leading-[58px] font-bold tracking-[-0.5px] text-deep-navy text-balance">
              Professional Cleaning Services at Your Doorstep
            </h1>

            <p className="font-body text-[17px] leading-[26px] text-light-on-surface-variant text-pretty max-w-prose">
              Experience professional cleaning with Sainath Cleaning Services. We bring quality cleaning solutions directly to your home in Ahmedabad.
            </p>

            <div className="flex flex-wrap items-center gap-3 md:gap-4 pt-1">
              <button
                type="button"
                onClick={() => onOpenBooking('Sofa Cleaning')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-premium-gold text-on-premium-gold font-label text-[15px] font-semibold shadow-sm hover:opacity-90 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy focus-visible:ring-offset-2"
              >
                <Calendar className="w-5 h-5" aria-hidden="true" />
                <span>Book a Service</span>
              </button>
              <a
                href={BUSINESS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-[15px] font-semibold shadow-sm hover:opacity-95 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <p className="font-body text-[13px] text-light-on-surface-variant">
              Tagline:{' '}
              <strong className="text-deep-navy font-semibold">
                &ldquo;{BUSINESS.tagline}&rdquo;
              </strong>
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[24px] overflow-hidden border border-light-outline-variant shadow-lg bg-light-surface-container">
              <img
                src={BUSINESS.heroImage}
                alt={BUSINESS.heroAlt}
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Highlights */}
      <section className="bg-deep-navy text-on-deep-navy">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_HIGHLIGHTS.map((item) => {
            const Icon = TRUST_ICONS[item.icon];
            return (
              <div key={item.id} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-[12px] bg-on-deep-navy/10 text-premium-gold flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-title text-[16px] leading-[22px] font-semibold text-on-deep-navy">
                    {item.title}
                  </h2>
                  <p className="font-body text-[13px] leading-[18px] text-light-on-primary-container">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Cleaning Services */}
      <section id="services" className="py-12 md:py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] font-bold tracking-[-0.25px] text-deep-navy mb-2 text-balance">
                Popular Cleaning Services
              </h2>
              <p className="font-body text-[17px] leading-[26px] text-light-on-surface-variant text-pretty">
                Explore our doorstep home cleaning services in Ahmedabad with transparent final pricing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 font-label text-[15px] font-semibold text-deep-navy hover:text-light-secondary transition-colors shrink-0 whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              <span>View Full Services Page</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {CLEANING_SERVICES.map((service) => (
              <article
                key={service.id}
                className="group bg-light-surface-container-lowest rounded-[16px] border border-light-outline-variant overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col h-full"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
                  <ServiceImage
                    src={service.image}
                    alt={service.alt}
                    title={service.name}
                    serviceId={service.id}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1 gap-2.5">
                  <h3 className="font-title text-[20px] leading-[26px] font-semibold text-deep-navy">
                    {service.name}
                  </h3>
                  <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant text-pretty flex-1">
                    {service.shortDesc}
                  </p>
                  <div className="pt-3 mt-1 border-t border-light-outline-variant/80 flex items-center justify-between gap-2">
                    {service.priceType === 'fixed' ? (
                      <span
                        className={`font-mono font-semibold tabular-nums text-deep-navy ${
                          service.id === 'mattress-cleaning'
                            ? 'text-[12px] leading-[16px]'
                            : 'text-[14px]'
                        }`}
                      >
                        {service.priceDisplay}
                      </span>
                    ) : (
                      <span className="font-label text-[13px] font-semibold text-on-navy-tint">
                        {service.priceDisplay}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenBooking(service.name)}
                      className="px-4 py-2 rounded-full bg-premium-gold text-on-premium-gold font-label text-[13px] font-semibold hover:opacity-90 active:scale-[0.98] transition-all duration-150 shrink-0 whitespace-nowrap cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-16 bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] font-bold tracking-[-0.25px] text-deep-navy mb-2 text-balance">
              Why Choose Sainath Cleaning Services?
            </h2>
            <p className="font-body text-[17px] leading-[26px] text-light-on-surface-variant text-pretty">
              Built around reliability, transparent pricing, and doorstep convenience for Ahmedabad families.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = WHY_ICONS[item.icon];
              return (
                <article
                  key={item.id}
                  className="bg-light-surface-container-lowest rounded-[16px] border border-light-outline-variant p-6 flex flex-col gap-3"
                >
                  <div
                    className={`w-11 h-11 rounded-[12px] flex items-center justify-center ${
                      item.highlight
                        ? 'bg-gold-tint text-on-gold-tint'
                        : 'bg-navy-tint text-deep-navy'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-title text-[19px] leading-[26px] font-semibold text-deep-navy">
                    {item.title}
                  </h3>
                  <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 md:py-16 bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] font-bold tracking-[-0.25px] text-deep-navy mb-2">
              How It Works
            </h2>
            <p className="font-body text-[17px] leading-[26px] text-light-on-surface-variant">
              Book your doorstep cleaning in three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[16px] bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col items-center text-center gap-4">
              <div className="w-14 h-14 rounded-full bg-deep-navy text-on-deep-navy flex items-center justify-center">
                <ListChecks className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-[20px] font-semibold text-deep-navy">
                1. Choose Your Service
              </h3>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant text-pretty">
                Select sofa, mattress, carpet, curtain, car interior, or blind cleaning and check exact pricing.
              </p>
            </div>

            <div className="rounded-[16px] bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col items-center text-center gap-4">
              <div className="w-14 h-14 rounded-full bg-whatsapp text-on-whatsapp flex items-center justify-center">
                <MessageCircle className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-[20px] font-semibold text-deep-navy">
                2. Book Through WhatsApp
              </h3>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant text-pretty">
                Fill in your preferred date, time, and address in our quick booking form to send details on WhatsApp.
              </p>
            </div>

            <div className="rounded-[16px] bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col items-center text-center gap-4">
              <div className="w-14 h-14 rounded-full bg-premium-gold text-on-premium-gold flex items-center justify-center">
                <BadgeCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-title text-[20px] font-semibold text-deep-navy">
                3. Get Your Cleaning Service at Home
              </h3>
              <p className="font-body text-[15px] leading-[22px] text-light-on-surface-variant text-pretty">
                Once confirmed, our technician arrives at your Ahmedabad home with modern equipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-12 md:py-16 bg-light-surface border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="rounded-[24px] bg-light-surface-container-lowest border border-light-outline-variant p-8 md:p-10 text-center max-w-3xl mx-auto flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold-tint text-on-gold-tint flex items-center justify-center">
              <MessageSquareQuote className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] font-bold text-deep-navy">
              Customer Reviews
            </h2>
            <p className="font-body text-[17px] leading-[26px] text-light-on-surface-variant text-pretty">
              Verified customer feedback from Ahmedabad homeowners will appear here as reviews are shared. Have you recently booked Sainath Cleaning Services? Share your experience directly with our team on WhatsApp.
            </p>
            <a
              href={`${BUSINESS.whatsappUrl}?text=${encodeURIComponent('Hello Sainath Cleaning Services, I would like to share feedback about my recent cleaning service:')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-deep-navy text-deep-navy font-label text-[15px] font-semibold hover:bg-navy-tint transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Share Feedback on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="text-center mb-8">
            <h2 className="font-display text-[30px] leading-[36px] md:text-[40px] md:leading-[46px] font-bold text-deep-navy mb-2">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-[17px] leading-[26px] text-light-on-surface-variant">
              Answers to common questions about our doorstep cleaning services.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((faq, idx) => (
              <details
                key={faq.id}
                open={idx === 0}
                className="group rounded-[16px] border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer list-none font-title text-[16px] leading-[24px] font-semibold text-deep-navy hover:bg-light-surface-container-low transition-colors">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="w-5 h-5 text-deep-navy shrink-0 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-6 pb-5 pt-2 border-t border-light-outline-variant/60">
                  <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant text-pretty">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 md:py-16 bg-deep-navy text-on-deep-navy">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center flex flex-col items-center gap-6">
          <h2 className="font-display text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] font-bold text-on-deep-navy text-balance">
            Give Your Home a Fresh and Cleaner Look!
          </h2>
          <p className="font-body text-[17px] leading-[26px] text-light-on-primary-container max-w-xl">
            Schedule your doorstep sofa, mattress, carpet, or curtain cleaning in Ahmedabad today.
          </p>
          <button
            type="button"
            onClick={() => onOpenBooking('Sofa Cleaning')}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-premium-gold text-on-premium-gold font-label text-[15px] font-semibold shadow-md hover:opacity-90 active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-deep-navy"
          >
            <Calendar className="w-5 h-5" aria-hidden="true" />
            <span>Book Your Cleaning Today</span>
          </button>
        </div>
      </section>
    </>
  );
}
