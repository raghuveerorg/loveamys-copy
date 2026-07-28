import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/config'
import { productPages } from '@/data/products'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    // Product-category pages. Generated from the same source the pages
    // themselves use, so adding an entry to products.ts puts it in the sitemap
    // automatically — there is no second list to keep in sync.
    ...productPages.map((page) => ({
      url: `${SITE_URL}/${page.slug}/`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
