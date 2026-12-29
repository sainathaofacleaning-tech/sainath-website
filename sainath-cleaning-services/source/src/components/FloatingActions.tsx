import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/services';

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-2.5">
      <a
        href={BUSINESS.phoneTel}
        aria-label="Call Sainath Cleaning Services"
        className="w-12 h-12 rounded-full bg-deep-navy text-on-deep-navy shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-150 border border-on-deep-navy/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
      </a>
      <a
        href={BUSINESS.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-12 h-12 rounded-full bg-whatsapp text-on-whatsapp shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
      </a>
    </div>
  );
}
