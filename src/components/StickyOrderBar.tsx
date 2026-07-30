'use client';

import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS } from '@/lib/business';
import type { ComponentType } from 'react';

const WhatsAppIcon = FaWhatsapp as ComponentType<{ className?: string }>;

/**
 * Mobile-only sticky order bar.
 *
 * The entire order flow for this business is WhatsApp, but reaching it
 * previously meant scrolling to the hero, the about section, or the footer.
 * On a phone — which is most of the traffic — the order action should never be
 * more than one thumb-reach away.
 *
 * Hidden above `md`, where the nav is always visible and the CTA is in reach.
 * Appears after the first screenful so it does not cover the hero on load.
 */
export default function StickyOrderBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const href = `https://wa.me/${BUSINESS.phone.wa}?text=${encodeURIComponent(
    "Hi Amy! I'd like to place an order."
  )}`;

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!isVisible}
    >
      <div className="bg-white/95 backdrop-blur-sm border-t border-brand-gold/40 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center gap-3 shadow-[0_-2px_12px_rgba(74,53,45,0.08)]">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-brand-deep leading-tight">
            Order for tomorrow
          </p>
          <p className="text-xs text-brand-dark leading-tight">
            24-hr notice · free delivery above {BUSINESS.delivery.freeAbove}
          </p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isVisible ? 0 : -1}
          className="shrink-0 inline-flex items-center gap-2 bg-brand-sageDeep text-white px-5 py-3 rounded-full text-sm font-medium min-h-[44px] focus:outline-none focus:ring-2 focus:ring-brand-action focus:ring-offset-2"
        >
          <WhatsAppIcon className="w-4 h-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
