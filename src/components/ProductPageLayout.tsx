// Server component — no hooks, no interactivity, so the whole page body is in
// the exported HTML where crawlers can read it.
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ErrorBoundary from '@/components/ErrorBoundary';
import ProductPageSchema, { whatsappHref } from '@/components/ProductPageSchema';
import { BUSINESS } from '@/lib/business';
import { menuCategories } from '@/data/menu';
import { productPages, type ProductPage } from '@/data/products';

export default function ProductPageLayout({ page }: { page: ProductPage }) {
  const category = menuCategories.find((c) => c.id === page.flavourCategoryId);
  const items = category?.items ?? [];
  const others = productPages.filter((p) => p.slug !== page.slug);

  return (
    <ErrorBoundary>
      <ProductPageSchema page={page} items={items} />

      <main className="min-h-screen bg-brand-cream">
        <Navigation />

        {/* Info banner — mirrors the homepage so the terms are visible on every entry point */}
        <div className="fixed top-[56px] left-0 right-0 z-40 bg-brand-deep text-brand-gold text-xs sm:text-sm text-center py-1.5 px-4 flex flex-wrap justify-center gap-x-4 gap-y-0.5">
          <span>✨ Made fresh to order · 24-hr notice required</span>
          <span>🚚 Free delivery on orders above ₹1000</span>
        </div>

        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-[130px] pb-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-brand-dark">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-brand-primary underline underline-offset-2">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-brand-gold">
                /
              </li>
              <li className="text-brand-deep font-medium" aria-current="page">
                {page.navLabel}
              </li>
            </ol>
          </nav>

          <h1 className="text-3xl md:text-5xl font-bold text-brand-deep mb-6">{page.h1}</h1>

          {/* The lede answers the query in one paragraph, directly under the H1.
              Extractors weight this position heavily. */}
          <p className="text-lg md:text-xl text-brand-dark leading-relaxed mb-10">{page.lede}</p>

          {/* Flavours — sourced from menu.ts so this can never drift from the menu */}
          {items.length > 0 && (
            <section className="mb-12" aria-labelledby="flavours-heading">
              <h2
                id="flavours-heading"
                className="text-2xl md:text-3xl font-bold text-brand-deep mb-5"
              >
                What&apos;s available
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 bg-white rounded-xl px-4 py-3 shadow-sm"
                  >
                    <span className="text-brand-deep font-medium">{item.name}</span>
                    <span className="shrink-0 text-xs font-medium text-brand-dark bg-brand-light rounded-full px-2.5 py-1">
                      {item.dietary}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-sm text-brand-dark">
                {page.priceFrom === null ? (
                  <>
                    Pricing depends on size and quantity — message on WhatsApp for a quote.
                  </>
                ) : (
                  <>From ₹{page.priceFrom}. Final price depends on size and quantity.</>
                )}
              </p>
            </section>
          )}

          {/* Body sections */}
          {page.sections.map((section) => (
            <section key={section.heading} className="mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-brand-deep mb-4">
                {section.heading}
              </h2>
              {section.body.map((para, i) => (
                <p key={i} className="text-brand-dark leading-relaxed mb-4">
                  {para}
                </p>
              ))}
            </section>
          ))}

          {/* FAQ — plain headings and paragraphs, not an accordion, so the answers
              are in the HTML rather than behind a click. */}
          <section className="mb-12" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold text-brand-deep mb-6">
              Frequently asked questions
            </h2>
            <dl className="space-y-6">
              {page.faqs.map((faq) => (
                <div key={faq.q} className="bg-white rounded-xl p-5 shadow-sm">
                  <dt className="font-bold text-brand-deep mb-2">{faq.q}</dt>
                  <dd className="text-brand-dark leading-relaxed">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* CTA */}
          <section className="bg-brand-light rounded-2xl p-6 sm:p-8 text-center mb-12">
            <h2 className="text-2xl font-bold text-brand-deep mb-3">Order {page.navLabel}</h2>
            <p className="text-brand-dark mb-6">
              Baked to order with 24 hours notice, from {BUSINESS.address.locality},{' '}
              {BUSINESS.address.city}. Open {BUSINESS.hours.display}.
            </p>
            <a
              href={whatsappHref(`Hi Amy! I'd like to order ${page.navLabel}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-primary text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-brand-dark transition-colors"
            >
              Order on WhatsApp
            </a>
            <p className="mt-4 text-sm text-brand-dark">
              or call{' '}
              <a href={`tel:${BUSINESS.phone.wa}`} className="underline underline-offset-2">
                {BUSINESS.phone.display}
              </a>
            </p>
          </section>

          {/* Internal links — gives every product page a route to the others */}
          <section aria-labelledby="more-heading">
            <h2 id="more-heading" className="text-xl font-bold text-brand-deep mb-4">
              More from Love, Amy&apos;s
            </h2>
            <ul className="flex flex-wrap gap-3">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}/`}
                    className="inline-block bg-white text-brand-deep rounded-full px-4 py-2 text-sm font-medium shadow-sm hover:text-brand-primary transition-colors"
                  >
                    {p.navLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#menu"
                  className="inline-block bg-white text-brand-deep rounded-full px-4 py-2 text-sm font-medium shadow-sm hover:text-brand-primary transition-colors"
                >
                  Full menu
                </Link>
              </li>
            </ul>
          </section>
        </article>

        <Footer />
      </main>
    </ErrorBoundary>
  );
}
