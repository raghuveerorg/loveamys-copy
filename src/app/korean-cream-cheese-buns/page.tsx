import type { Metadata } from 'next';
import ProductPageLayout from '@/components/ProductPageLayout';
import { getProductPage } from '@/data/products';
import { SITE_URL } from '@/lib/config';

const SLUG = 'korean-cream-cheese-buns';
const page = getProductPage(SLUG)!;

export const metadata: Metadata = {
  // `absolute` because the root layout applies a "%s | Love, Amy's Bakery"
  // template, and these titles already carry the brand context they need.
  title: { absolute: page.metaTitle },
  description: page.metaDescription,
  alternates: { canonical: `/${SLUG}/` },
  openGraph: {
    title: page.metaTitle,
    description: page.metaDescription,
    url: `${SITE_URL}/${SLUG}/`,
    siteName: "Love, Amy's Bakery",
    locale: 'en_IN',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: page.metaTitle,
    description: page.metaDescription,
  },
};

export default function Page() {
  return <ProductPageLayout page={page} />;
}
