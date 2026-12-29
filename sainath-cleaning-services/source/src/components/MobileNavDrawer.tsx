import { useEffect } from 'react';
import { X, Phone } from 'lucide-react';
import { BUSINESS, type PageRoute } from '../data/services';

interface MobileNavDrawerProps {
  open: boolean;
  currentPage: PageRoute;
  onClose: () => void;
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: (serviceName?: string) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export function MobileNavDrawer({
  open,
  currentPage,
  onClose,
  onNavigate,
  onOpenBooking,
}: MobileNavDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-nav-title"
    >
      <div
        className="fixed inset-0 bg-deep-navy/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 h-full w-80 max-w-[88vw] bg-light-surface-container-lowest text-light-on-surface shadow-2xl flex flex-col animate-drawer-enter">
        <div className="flex items-center justify-between px-6 py-5 border-b border-light-outline-variant bg-deep-navy text-on-deep-navy">
          <h2 id="mobile-nav-title" className="font-headline text-[22px] font-semibold">
            Sainath Cleaning
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-on-deep-navy/10 text-on-deep-navy hover:bg-on-deep-navy/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <nav className="p-6 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                className={`w-full text-left py-3 px-4 rounded-[10px] font-label text-[15px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-navy-tint text-deep-navy'
                    : 'text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <hr className="my-3 border-light-outline-variant" />
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBooking('Sofa Cleaning');
            }}
            className="w-full py-3 px-4 rounded-full bg-premium-gold text-on-premium-gold font-label text-[15px] font-semibold text-center hover:opacity-90 transition-opacity cursor-pointer"
          >
            Book Now
          </button>
          <a
            href={BUSINESS.phoneTel}
            className="w-full py-3 px-4 rounded-full border border-deep-navy text-deep-navy font-label text-[15px] font-semibold text-center inline-flex items-center justify-center gap-2 hover:bg-navy-tint transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">Call {BUSINESS.phoneDisplay}</span>
          </a>
        </nav>
      </aside>
    </div>
  );
}
