// Server component — interactive sections are extracted into their own 'use client' components
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import GalleryCarousel from '@/components/GalleryCarousel';
import MenuSection from '@/components/MenuSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import Footer from '@/components/Footer';
import ErrorBoundary from '@/components/ErrorBoundary';
import InfoBanner from '@/components/InfoBanner';
import PerformanceMonitor from '@/components/PerformanceMonitor';

export default function Home() {
  return (
    <ErrorBoundary>
      <PerformanceMonitor />
      <main className="min-h-screen">
        <Navigation />

        <InfoBanner />

        <HeroSection />
        <AboutSection />
        <GalleryCarousel />
        <MenuSection />
        <TestimonialsSection />
        <Footer />
      </main>
    </ErrorBoundary>
  );
}
