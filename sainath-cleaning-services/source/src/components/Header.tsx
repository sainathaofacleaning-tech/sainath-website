import { Menu } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { PageRoute } from '../data/services';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: (serviceName?: string) => void;
  onOpenMobileMenu: () => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export function Header({
  currentPage,
  onNavigate,
  onOpenBooking,
  onOpenMobileMenu,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/98 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Sainath Cleaning Services Home"
        >
          <BrandLogo variant="light" size="md" />
        </button>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-[15px] font-semibold pb-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy rounded-t-sm ${
                  isActive
                    ? 'text-deep-navy border-premium-gold'
                    : 'text-light-on-surface-variant border-transparent hover:text-deep-navy'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking('Sofa Cleaning')}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-premium-gold text-on-premium-gold font-label text-[15px] font-semibold shadow-sm hover:opacity-90 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy focus-visible:ring-offset-2"
          >
            Book Now
          </button>
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container text-deep-navy hover:bg-light-surface-container-high transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
