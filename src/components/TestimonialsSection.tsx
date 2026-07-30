'use client';

import { motion } from 'framer-motion';
import { BUSINESS } from '@/lib/business';

const testimonials = [
  {
    id: 1,
    name: 'Prachi',
    role: 'Cheesecake',
    text: "Hello Dear, the cheesecake was so yumm, Heavenly!",
    rating: 5,
    date: '7 June 2025',
  },
  {
    id: 2,
    name: 'Vidya',
    role: 'Korean cream cheese buns',
    text: "The Korean bun was yummy. Came home with a knee injury; it was wonderful comfort food.",
    rating: 5,
    date: '7 May 2025',
  },
  {
    id: 3,
    name: 'Rebecca',
    role: 'Bombolinis & cookies',
    text: "First they said we will only eat bombolini today, tomorrow will have cookies — but once they started eating they finished it all in one sitting!",
    rating: 5,
    date: '6 June 2025',
  },
  {
    id: 4,
    name: 'Kranti',
    role: 'Anniversary chocolate cake',
    text: "Just wanted to say a huge thank you for baking me that amazing chocolate cake on our wedding anniversary. It was absolutely delicious and thoughtfully made — the flavours were rich and the presentation was perfect. It truly made our special day even more memorable.",
    rating: 5,
    date: '7 May 2025',
  },
  {
    id: 5,
    name: 'Madhumanti Roy',
    role: 'Whole wheat bread',
    text: "The whole wheat bread was very tasty and so fresh!",
    rating: 5,
    date: '21 April 2025',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {/* SVG rather than the ★ glyph, which renders at a different size and
          weight on every platform and cannot be colour-matched reliably. */}
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-brand-sun" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Testimonials.
 *
 * Was a one-at-a-time carousel behind arrow buttons. Five reviews shown
 * together read as materially more social proof than five reviews shown
 * separately — and nobody clicks through a testimonial carousel. Masonry
 * columns rather than a hard grid, so the long review does not force four
 * empty cards to match its height.
 */
export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="text-left mb-10">
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-brand-deep mb-3">
              What our customers say
            </h2>
            <span aria-hidden="true" className="block w-16 h-1 rounded-full bg-brand-coral mb-4" />
            <p className="text-lg text-brand-dark max-w-prose">
              Straight from WhatsApp, unedited except for length.
            </p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
            {testimonials.map((t) => (
              <figure
                key={t.id}
                className="break-inside-avoid mb-6 bg-white rounded-2xl shadow-sm p-6 border border-brand-gold/25"
              >
                <Stars count={t.rating} />
                <blockquote className="mt-3 text-brand-dark leading-relaxed">
                  {t.text}
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 shrink-0 rounded-full bg-brand-light text-brand-deep font-display font-semibold flex items-center justify-center select-none"
                  >
                    {t.name.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-brand-deep truncate">
                      {t.name}
                    </span>
                    <span className="block text-xs text-brand-dark">
                      {t.role} &middot; {t.date}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Route people to the place reviews actually accumulate */}
          <div className="mt-4">
            <a
              href={BUSINESS.googleBusinessProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] py-2 text-brand-action font-medium underline underline-offset-4 hover:text-brand-deep transition-colors"
            >
              Read more reviews on Google
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
