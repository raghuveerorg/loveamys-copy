import { BUSINESS } from '@/lib/business';
import { SITE_URL } from '@/lib/config';

export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Bakery', 'LocalBusiness'],
        '@id': `${SITE_URL}/#localbusiness`,
        name: BUSINESS.name,
        alternateName: BUSINESS.alternateName,
        description:
          'Best home bakery in Nallagandla, Hyderabad. Fresh cakes, pastries, bread, and desserts made with love. Free delivery above ₹1000.',
        url: SITE_URL,
        telephone: BUSINESS.phone.display,
        email: BUSINESS.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS.address.street,
          addressLocality: BUSINESS.address.locality,
          addressRegion: BUSINESS.address.state,
          addressCountry: 'IN',
          postalCode: BUSINESS.address.pincode,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: BUSINESS.geo.latitude,
          longitude: BUSINESS.geo.longitude,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: BUSINESS.hours.days,
            opens: BUSINESS.hours.opens,
            closes: BUSINESS.hours.closes,
          },
        ],
        // NOTE: no aggregateRating here on purpose. Google's structured data
        // policy disallows self-serving ratings, and a self-declared 5.0 is a
        // weak trust signal. Once the Google Business Profile has real reviews,
        // Google sources the rating itself.
        priceRange: '₹₹',
        paymentAccepted: ['Cash', 'UPI', 'Bank Transfer'],
        currenciesAccepted: 'INR',
        areaServed: { '@type': 'City', name: BUSINESS.address.city },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Bakery Menu',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'MenuItem', name: 'Custom Cakes', description: 'Fresh custom cakes for all occasions, eggless options available' } },
            { '@type': 'Offer', itemOffered: { '@type': 'MenuItem', name: 'Pastries',     description: 'Fresh pastries and desserts, eggless options available' } },
            { '@type': 'Offer', itemOffered: { '@type': 'MenuItem', name: 'Bread',        description: 'Fresh sourdough, shokupan and whole wheat bread' } },
          ],
        },
        // Linking the site to the Google Business Profile is what tells search
        // engines and AI systems that the website and the Maps listing are one
        // entity rather than two unrelated things.
        sameAs: [...Object.values(BUSINESS.social), BUSINESS.googleBusinessProfile],
        hasMap: BUSINESS.googleBusinessProfile,
        image: [
          `${SITE_URL}/images/loveamys-logo.png`,
          `${SITE_URL}/images/amy-ghibli.png`,
        ],
        logo: `${SITE_URL}/images/loveamys-logo.png`,
        foundingDate: '2023',
        foundingLocation: { '@type': 'Place', name: `${BUSINESS.address.locality}, ${BUSINESS.address.city}` },
        knowsAbout: ['Baking', 'Cake Making', 'Pastry Making', 'Bread Making', 'Custom Cakes', 'Wedding Cakes', 'Birthday Cakes'],
        hasCredential: 'FSSAI Registered',
        deliveryArea: { '@type': 'City', name: BUSINESS.address.city },
        deliveryCharge: BUSINESS.delivery.note,
        minimumOrderAmount: '₹100',
      },
      {
        '@type': 'FoodEstablishment',
        '@id': `${SITE_URL}/#foodestablishment`,
        name: BUSINESS.name,
        servesCuisine: ['Bakery', 'Desserts', 'Cakes', 'Pastries', 'Bread'],
        menu: `${SITE_URL}/#menu`,
        acceptsReservations: false,
        takeout: true,
        delivery: true,
        priceRange: '₹₹',
        paymentAccepted: ['Cash', 'UPI', 'Bank Transfer'],
        currenciesAccepted: 'INR',
        hasMenu: {
          '@type': 'Menu',
          name: `${BUSINESS.name} Menu`,
          url: `${SITE_URL}/#menu`,
          hasMenuSection: [
            {
              '@type': 'MenuSection',
              name: 'Cakes',
              hasMenuItem: [
                // TODO: add `offers` with a numeric `price` once pricing is published.
                // schema.org requires price to be a number - 'Contact for pricing'
                // is invalid and causes the offer to be dropped entirely.
                { '@type': 'MenuItem', name: 'Classic Vanilla Cake', description: 'Fresh vanilla cake made to order, eggless available' },
                { '@type': 'MenuItem', name: 'Chocolate Cake',       description: 'Rich chocolate cake made to order, eggless available' },
              ],
            },
            {
              '@type': 'MenuSection',
              name: 'Cheesecakes',
              hasMenuItem: [
                { '@type': 'MenuItem', name: 'Plain Cheesecake', description: 'Classic New York style cheesecake, eggless available' },
              ],
            },
            {
              '@type': 'MenuSection',
              name: 'Breads',
              hasMenuItem: [
                { '@type': 'MenuItem', name: 'Sourdough Bread', description: 'Naturally leavened fresh sourdough bread' },
              ],
            },
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS.name,
        description: 'Best home bakery in Nallagandla, Hyderabad. Fresh cakes, pastries, bread, and desserts made with love.',
        publisher: { '@id': `${SITE_URL}/#localbusiness` },
        potentialAction: [
          {
            '@type': 'SearchAction',
            target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/#menu` },
            'query-input': 'required name=search_term_string',
          },
        ],
        inLanguage: 'en-IN',
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: BUSINESS.name,
        alternateName: BUSINESS.alternateName,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/images/loveamys-logo.png`,
          width: 1000,
          height: 680,
        },
        sameAs: [...Object.values(BUSINESS.social), BUSINESS.googleBusinessProfile],
      },
    ],
  };

  // Rendered as a plain <script> (not next/script) so the JSON-LD is present in
  // the static HTML. AI crawlers (GPTBot, ClaudeBot, PerplexityBot, CCBot) do not
  // execute JavaScript, so a client-injected script is invisible to them.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
