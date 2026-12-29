import { MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS, type PageRoute } from '../data/services';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: (serviceName?: string) => void;
}

export function Footer({ onNavigate, onOpenBooking }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-deep-navy text-on-deep-navy border-t border-on-deep-navy/15">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold rounded-[10px]"
          >
            <BrandLogo variant="dark" size="sm" />
          </button>
          <p className="font-body text-[13px] leading-[20px] text-light-on-primary-container text-pretty max-w-xs">
            &ldquo;{BUSINESS.tagline}&rdquo; Professional doorstep home-service cleaning in Ahmedabad, Gujarat.
          </p>
        </div>

        <div>
          <h3 className="font-title text-[16px] font-semibold text-on-deep-navy mb-4">Quick Links</h3>
          <ul className="flex flex-col gap-2.5 font-body text-[13px] text-light-on-primary-container">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-premium-gold transition-colors cursor-pointer"
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="hover:text-premium-gold transition-colors cursor-pointer"
              >
                Services &amp; Pricing
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="hover:text-premium-gold transition-colors cursor-pointer"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="hover:text-premium-gold transition-colors cursor-pointer"
              >
                Contact Us
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-title text-[16px] font-semibold text-on-deep-navy mb-4">Our Services</h3>
          <ul className="grid grid-cols-1 gap-2 font-body text-[13px] text-light-on-primary-container">
            <li>
              <button
                type="button"
                onClick={() => onOpenBooking('Sofa Cleaning')}
                className="hover:text-premium-gold transition-colors cursor-pointer text-left"
              >
                Sofa Cleaning
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenBooking('Chair Cleaning')}
                className="hover:text-premium-gold transition-colors cursor-pointer text-left"
              >
                Chair Cleaning
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenBooking('Mattress Cleaning')}
                className="hover:text-premium-gold transition-colors cursor-pointer text-left"
              >
                Mattress Cleaning
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="hover:text-premium-gold transition-colors cursor-pointer text-left"
              >
                Carpet &amp; Curtain Cleaning
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="hover:text-premium-gold transition-colors cursor-pointer text-left"
              >
                Car Interior &amp; Blinds
              </button>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-title text-[16px] font-semibold text-on-deep-navy mb-1">
            Contact Ahmedabad
          </h3>
          <p className="font-body text-[13px] text-light-on-primary-container">
            Owner: {BUSINESS.owner}
          </p>
          <a
            href={BUSINESS.phoneTel}
            className="font-mono text-[13px] font-semibold text-premium-gold hover:underline tabular-nums self-start"
          >
            {BUSINESS.phoneDisplay}
          </a>
          <p className="font-body text-[13px] leading-[19px] text-light-on-primary-container">
            {BUSINESS.address}
          </p>
          <a
            href={BUSINESS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-whatsapp text-on-whatsapp font-label text-[13px] font-semibold hover:opacity-95 transition-opacity self-start"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>

      <div className="border-t border-on-deep-navy/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-[13px] text-light-on-primary-container">
          <p>&copy; {year} {BUSINESS.fullName}. All Rights Reserved.</p>
          <p>{BUSINESS.website}</p>
        </div>
      </div>
    </footer>
  );
}
