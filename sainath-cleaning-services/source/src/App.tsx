/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { MobileNavDrawer } from './components/MobileNavDrawer';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { BookingModal } from './components/BookingModal';
import { HomeView } from './components/HomeView';
import { ServicesView } from './components/ServicesView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import type { PageRoute } from './data/services';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    service: string;
    qty?: string;
  }>({
    open: false,
    service: 'Sofa Cleaning',
  });

  const handleNavigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBooking = useCallback((serviceName = 'Sofa Cleaning', qty?: string) => {
    setBookingState({ open: true, service: serviceName, qty });
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingState((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView onNavigate={handleNavigate} onOpenBooking={handleOpenBooking} />
        )}
        {currentPage === 'services' && (
          <ServicesView onOpenBooking={handleOpenBooking} />
        )}
        {currentPage === 'about' && (
          <AboutView onOpenBooking={handleOpenBooking} />
        )}
        {currentPage === 'contact' && <ContactView />}
      </main>

      <Footer onNavigate={handleNavigate} onOpenBooking={handleOpenBooking} />

      <FloatingActions />

      <MobileNavDrawer
        open={mobileMenuOpen}
        currentPage={currentPage}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      <BookingModal
        open={bookingState.open}
        initialService={bookingState.service}
        initialQty={bookingState.qty}
        onClose={handleCloseBooking}
      />
    </div>
  );
}
