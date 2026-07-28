/** @type {import('next').NextConfig} */
const nextConfig = {
  // Deployed on Vercel, which builds and serves Next.js natively.
  //
  // There is deliberately no `output: 'export'` here. The previous static-export
  // setup forced `images.unoptimized`, and this site loads ~25 gallery images on
  // the homepage — the main thing slowing it down on mobile. Every route is
  // still statically prerendered at build time; dropping the export flag
  // changes how images are served, not how pages are rendered.
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Keep: canonical URLs and sitemap entries are written with trailing slashes
  // (e.g. /bombolinis/). Changing this makes them inconsistent with what is
  // actually served, which is exactly the kind of mismatch that splits a page
  // into two indexed URLs.
  trailingSlash: true,
  compress: true,
  poweredByHeader: false,
  generateEtags: true,
};

module.exports = nextConfig;
