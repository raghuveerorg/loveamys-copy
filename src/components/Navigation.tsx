'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // The nav is anchor-based, which only works on the homepage. On the product
  // pages the target sections do not exist, so links have to point back at the
  // homepage anchor and navigate normally instead of being intercepted.
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (!isHome) return;

      const sections = ['home', 'about', 'gallery', 'menu', 'testimonials'];
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const sectionIds = ['home', 'about', 'gallery', 'menu', 'testimonials'] as const;
  const labels: Record<string, string> = {
    home: 'Home',
    about: 'About',
    gallery: 'Gallery',
    menu: 'Menu',
    testimonials: 'Reviews',
  };

  // On the homepage: '#menu' (intercepted, smooth-scrolled).
  // Anywhere else:   '/#menu' (a real navigation back to the homepage).
  const hrefFor = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  const navLinks = sectionIds.map((id) => ({
    href: hrefFor(id),
    label: labels[id],
    id,
  }));

  /** Returns true if the click was handled here and the browser should not navigate. */
  const handleSmoothScroll = (id: string) => {
    setIsMobileMenuOpen(false);
    if (!isHome) return false;
    const element = document.querySelector(`#${id}`);
    if (!element) return false;
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  };

  const handleNavClick = (event: React.MouseEvent, id: string) => {
    if (handleSmoothScroll(id)) event.preventDefault();
  };

  const handleKeyDown = (event: React.KeyboardEvent, id: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      if (handleSmoothScroll(id)) event.preventDefault();
    }
  };

  return (
    /*
      The nav used to be transparent until scroll. That produced a light nav /
      dark announcement strip / light hero sandwich that read as two separate
      headers — and it cannot work at all now that the hero is a dark
      photograph, since the link colour was brand-deep. It is always solid.
    */
    <nav
      className={`fixed w-full z-50 transition-shadow duration-300 bg-white/95 backdrop-blur-sm py-2 ${
        isScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Brand Logo */}
          <motion.a
            href={hrefFor('home')}
            className="flex items-center gap-2 min-h-[44px] py-1"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e: React.MouseEvent) => handleNavClick(e, 'home')}
            onKeyDown={(e: React.KeyboardEvent) => handleKeyDown(e, 'home')}
            tabIndex={0}
            aria-label="Go to home section"
          >
            <Image
              src="/icon-heart.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-auto object-contain"
              priority
            />
            {/*
              Set in the display face rather than Inter Bold. This is the one
              element visible at every scroll position, so a sans approximation
              of the wordmark was undoing the logo everywhere at once.
            */}
            <span className="font-display text-xl font-semibold text-brand-deep">
              Love, Amy&apos;s
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8" role="menubar">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className={`text-lg font-medium transition-all duration-200 relative ${
                  activeSection === link.id
                    ? 'text-brand-action'
                    : 'text-brand-dark hover:text-brand-action'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e: React.MouseEvent) => handleNavClick(e, link.id)}
                onKeyDown={(e: React.KeyboardEvent) => handleKeyDown(e, link.id)}
                tabIndex={0}
                role="menuitem"
                aria-current={activeSection === link.id ? 'page' : undefined}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-coral"
                    layoutId="activeTab"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 rounded-lg transition-colors text-brand-deep hover:bg-brand-light min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {/* SVG rather than the ☰ / ✕ glyphs — those render at a different
                size and weight on every platform and cannot be styled. */}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              {isMobileMenuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-sm shadow-lg"
            role="menu"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className={`block text-lg font-medium py-3 px-4 rounded-lg transition-colors ${
                    activeSection === link.id
                      ? 'text-brand-action bg-brand-cream'
                      : 'text-brand-deep hover:text-brand-action hover:bg-brand-light'
                  }`}
                  whileHover={{ x: 10 }}
                  onClick={(e: React.MouseEvent) => handleNavClick(e, link.id)}
                  onKeyDown={(e: React.KeyboardEvent) => handleKeyDown(e, link.id)}
                  tabIndex={0}
                  role="menuitem"
                  aria-current={activeSection === link.id ? 'page' : undefined}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
