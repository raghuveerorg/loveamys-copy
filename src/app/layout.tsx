import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import StructuredData from '@/components/StructuredData';
import BackToTop from '@/components/BackToTop';
import StickyOrderBar from '@/components/StickyOrderBar';
import { SITE_URL } from '@/lib/config';

/** Body and UI. */
const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  preload: true,
  variable: '--font-body',
});

/**
 * Headings and the wordmark. Fraunces is a variable serif with SOFT and WONK
 * axes, which is what lets it read warm and handmade rather than like the
 * default sans every SaaS landing page uses. Axis values are applied in
 * globals.css on `.font-display`.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  display: 'swap',
  preload: true,
  variable: '--font-display',
  axes: ['SOFT', 'WONK', 'opsz'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#A07850',
  colorScheme: 'light',
};

export const metadata: Metadata = {
  title: {
    default: "Love, Amy's | Home Bakery in Nallagandla, Hyderabad",
    template: "%s | Love, Amy's"
  },
  description: "Best home bakery in Nallagandla, Hyderabad. Custom cakes, cheesecakes, Korean buns & pastries, baked fresh to order. Free delivery above ₹1000. Order on WhatsApp.",
  keywords: [
    "home bakery", "Nallagandla", "Hyderabad", "custom cakes", "fresh pastries", 
    "bread", "desserts", "cheesecake", "bombolinis", "Korean cheese buns", 
    "sourdough bread", "wedding cakes", "birthday cakes", "local bakery", 
    "Aparna Cyberzon", "free delivery", "eggless cakes", "vegetarian bakery",
    "FSSAI registered bakery", "Hyderabad bakery", "Nallagandla bakery",
    "fresh baked goods", "homemade cakes", "bakery delivery"
  ],
  authors: [{ name: "Love, Amy's", url: SITE_URL }],
  creator: "Love, Amy's",
  publisher: "Love, Amy's",
  category: "Food & Beverage",
  classification: "Bakery",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Love, Amy's | Home Bakery in Nallagandla, Hyderabad",
    description: "Best home bakery in Nallagandla, Hyderabad. Fresh cakes, pastries, bread, and desserts made with love. Free delivery above ₹1000. FSSAI registered bakery.",
    url: SITE_URL,
    siteName: "Love, Amy's",
    images: [
      {
        url: '/images/gallery/chocolate-cake.jpg',
        width: 1200,
        height: 630,
        alt: "Fresh chocolate cake from Love, Amy's in Nallagandla, Hyderabad",
        type: 'image/jpeg',
      }
    ],
    locale: 'en_IN',
    type: 'website',
    countryName: 'India',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Love, Amy's | Home Bakery in Nallagandla, Hyderabad",
    description: "Best home bakery in Nallagandla, Hyderabad. Fresh cakes, pastries, bread, and desserts made with love. Free delivery above ₹1000.",
    images: ['/images/gallery/chocolate-cake.jpg'],
    creator: '@loveamysbakes',
    site: '@loveamysbakes',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // verification: { google: 'paste-your-code-here-from-search-console' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/icon-heart.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/icon-heart.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: "Love, Amy's",
    startupImage: [
      {
        url: '/images/loveamys-logo.png',
        media: '(device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2)',
      }
    ],
  },
  other: {
    'mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': "Love, Amy's",
    'application-name': "Love, Amy's",
    'msapplication-TileColor': '#A07850',
    'theme-color': '#A07850',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${fraunces.variable}`}>
      <head>
        <StructuredData />
      </head>
      <body className="font-sans bg-brand-cream text-brand-dark antialiased">
        {children}
        <BackToTop />
        <StickyOrderBar />
      </body>
    </html>
  );
}
