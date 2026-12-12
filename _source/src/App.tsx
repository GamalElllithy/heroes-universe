import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LangProvider } from '@/i18n';
import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/features/cart/CartDrawer';
import { ProductModal } from '@/features/products/ProductModal';
import { CinematicIntro } from '@/features/hero/CinematicIntro';
import { AccentSync } from '@/app/AccentSync';
import { ScrollManager } from '@/app/ScrollManager';
import { SmoothScroll } from '@/app/SmoothScroll';
import { Home } from '@/pages/Home';

/* Every route below the landing page loads on demand, so first paint ships only
   what the home screen needs. */
const MenuPage = lazy(() => import('@/pages/MenuPage').then((m) => ({ default: m.MenuPage })));
const ReservationsPage = lazy(() => import('@/pages/ReservationsPage').then((m) => ({ default: m.ReservationsPage })));
const UniversePage = lazy(() => import('@/pages/UniversePage').then((m) => ({ default: m.UniversePage })));
const EventsPage = lazy(() => import('@/pages/EventsPage').then((m) => ({ default: m.EventsPage })));
const StoryPage = lazy(() => import('@/pages/StoryPage').then((m) => ({ default: m.StoryPage })));
const LocationsPage = lazy(() => import('@/pages/LocationsPage').then((m) => ({ default: m.LocationsPage })));
const ContactPage = lazy(() => import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })));

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <SmoothScroll />
        <ScrollManager />
        <AccentSync />
        <CinematicIntro />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[130] focus:rounded-full focus:bg-ivory focus:px-5 focus:py-3 focus:text-ink">
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Suspense fallback={<div className="min-h-[70svh]" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/reservations" element={<ReservationsPage />} />
            <Route path="/universe" element={<UniversePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/story" element={<StoryPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
          </Suspense>
        </main>
        <Footer />
        <CartDrawer />
        <ProductModal />
      </BrowserRouter>
    </LangProvider>
  );
}
