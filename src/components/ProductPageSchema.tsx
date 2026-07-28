import { BUSINESS } from '@/lib/business';
import { SITE_URL } from '@/lib/config';
import type { ProductPage } from '@/data/products';
import type { MenuItemBase } from '@/data/menu';

/**
 * Per-page structured data for a product-category page.
 *
 * Rendered as a plain <script>, not next/script, so the JSON-LD is present in
 * the exported HTML. AI crawlers (GPTBot, ClaudeBot, PerplexityBot, CCBot) do
 * not execute JavaScript, so a client-injected script never reaches them.
 *
 * Emits three things:
 * - BreadcrumbList, so the page's place in the site is explicit.
 * - ItemList of the flavours, which is what lets an assistant answer
 *   "what flavours do they have" without guessing.
 * - FAQPage, which is the most reliably extracted format in answer engines.
 */
export default function ProductPageSchema({
  page,
  items,
}: {
  page: ProductPage;
  items: MenuItemBase[];
}) {
  const pageUrl = `${SITE_URL}/${page.slug}/`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumbs`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.navLabel, item: pageUrl },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${pageUrl}#items`,
      name: page.navLabel,
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          name: item.name,
          category: page.navLabel,
          brand: { '@id': `${SITE_URL}/#localbusiness` },
          // Eggless is the single most-queried attribute for this bakery, so it
          // is exposed as a machine-readable property rather than prose only.
          additionalProperty: {
            '@type': 'PropertyValue',
            name: 'Dietary',
            value: item.dietary,
          },
          // TODO: when ProductPage.priceFrom is set, add an `offers` node here
          // with a numeric price. Deliberately omitted while price is unknown —
          // an invalid price is worse than no price, because it invalidates the
          // whole node rather than just the missing field.
          ...(page.priceFrom !== null && {
            offers: {
              '@type': 'Offer',
              price: page.priceFrom,
              priceCurrency: 'INR',
              availability: 'https://schema.org/PreOrder',
              seller: { '@id': `${SITE_URL}/#localbusiness` },
            },
          }),
        },
      })),
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'WebPage',
      '@id': pageUrl,
      url: pageUrl,
      name: page.metaTitle,
      description: page.metaDescription,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#localbusiness` },
      breadcrumb: { '@id': `${pageUrl}#breadcrumbs` },
      inLanguage: 'en-IN',
      provider: {
        '@id': `${SITE_URL}/#localbusiness`,
      },
    },
  ];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

/** Re-exported so pages don't need to import BUSINESS just for the CTA link. */
export const whatsappHref = (text: string) =>
  `https://wa.me/${BUSINESS.phone.wa}?text=${encodeURIComponent(text)}`;
