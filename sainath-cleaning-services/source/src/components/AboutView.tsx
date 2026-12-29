import { MapPin, ShieldCheck, Wrench, Handshake, Calendar, Phone } from 'lucide-react';
import { BUSINESS, AHMEDABAD_AREAS } from '../data/services';

interface AboutViewProps {
  onOpenBooking: (serviceName?: string) => void;
}

export function AboutView({ onOpenBooking }: AboutViewProps) {
  return (
    <>
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <p className="font-label text-[13px] font-semibold text-light-secondary">
              About Sainath Cleaning Services
            </p>
            <h1 className="font-display text-[36px] leading-[42px] md:text-[50px] md:leading-[56px] font-bold text-deep-navy text-balance">
              Reliable Doorstep Home Care Across Ahmedabad
            </h1>
            <p className="font-body text-[17px] leading-[27px] text-light-on-surface-variant text-pretty">
              Founded and led by <strong className="text-deep-navy font-semibold">{BUSINESS.owner}</strong>, Sainath Cleaning Services brings commercial-grade upholstery, mattress, carpet, curtain, car interior, and blind cleaning directly to Ahmedabad residences and offices.
            </p>
            <p className="font-body text-[16px] leading-[26px] text-light-on-surface-variant text-pretty">
              Our commitment is straightforward: clear pricing shared upfront, modern extraction machines that respect delicate fabrics, and polite, punctual doorstep service—so every visit leaves your home visibly fresher.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenBooking('Sofa Cleaning')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-premium-gold text-on-premium-gold font-label text-[15px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book a Doorstep Visit</span>
              </button>
              <a
                href={BUSINESS.phoneTel}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-deep-navy text-deep-navy font-label text-[15px] font-semibold hover:bg-navy-tint transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[24px] overflow-hidden border border-light-outline-variant shadow-md bg-light-surface-container">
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

      <section className="py-12 md:py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-light-surface-container-lowest rounded-[16px] border border-light-outline-variant p-6 flex flex-col gap-3">
            <div className="w-11 h-11 rounded-[12px] bg-navy-tint text-deep-navy flex items-center justify-center">
              <Wrench className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-title text-[20px] font-semibold text-deep-navy">
              Modern Extraction Equipment
            </h2>
            <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant">
              We arrive fully equipped with high-suction wet/dry machines, upholstery brushes, and fabric-appropriate cleaning solutions.
            </p>
          </div>

          <div className="bg-light-surface-container-lowest rounded-[16px] border border-light-outline-variant p-6 flex flex-col gap-3">
            <div className="w-11 h-11 rounded-[12px] bg-gold-tint text-on-gold-tint flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-title text-[20px] font-semibold text-deep-navy">
              Upfront, Honest Rates
            </h2>
            <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant">
              Per-seat, per-chair, per-mattress, per-sq.-ft., and per-clip rates are published openly so you always know what to expect before booking.
            </p>
          </div>

          <div className="bg-light-surface-container-lowest rounded-[16px] border border-light-outline-variant p-6 flex flex-col gap-3">
            <div className="w-11 h-11 rounded-[12px] bg-navy-tint text-deep-navy flex items-center justify-center">
              <Handshake className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-title text-[20px] font-semibold text-deep-navy">
              Direct Owner Coordination
            </h2>
            <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant">
              Every inquiry and booking goes directly to our local Ahmedabad team on WhatsApp or phone—no call centers or confusing queues.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 text-deep-navy">
              <MapPin className="w-5 h-5 text-light-secondary" aria-hidden="true" />
              <span className="font-label text-[13px] font-semibold">Service Coverage</span>
            </div>
            <h2 className="font-display text-[32px] leading-[38px] font-bold text-deep-navy">
              Areas We Serve in Ahmedabad
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
              Based at {BUSINESS.address} We travel across East and West Ahmedabad for residential and office appointments.
            </p>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest rounded-[20px] border border-light-outline-variant p-6 md:p-8">
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-3 gap-x-4 font-body text-[15px] text-deep-navy">
              {AHMEDABAD_AREAS.map((area) => (
                <li key={area} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-premium-gold shrink-0" aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-6 pt-4 border-t border-light-outline-variant">
              Not seeing your society or locality listed? Message us on WhatsApp to confirm availability.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
