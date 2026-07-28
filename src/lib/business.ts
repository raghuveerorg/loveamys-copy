/**
 * Single source of truth for all business data.
 * Update here when hours, contact info, or social handles change.
 */
export const BUSINESS = {
  /**
   * Real-world business name, matching the Google Business Profile and the
   * logo, where "BAKERY" is set as a small descriptor below the name rather
   * than as part of it. Keeping these identical is what lets Google resolve
   * the website and the Maps listing as one entity.
   */
  name: "Love, Amy's",

  /** The descriptor form, used as schema alternateName. */
  alternateName: "Love, Amy's Bakery",

  phone: {
    display: '+91 90598 88990',
    /** Used in WhatsApp wa.me links */
    wa: '919059888990',
  },

  email: 'loveamys.bakes@gmail.com',

  address: {
    street: 'Shop no 8, M Block Basement, Aparna Cyberzon',
    locality: 'Nallagandla',
    city: 'Hyderabad',
    /** Schema.org addressRegion expects the state, not the city */
    state: 'Telangana',
    pincode: '500019',
    /** Full single-line version for display */
    full: 'Shop no 8, M Block Basement, Aparna Cyberzon, Nallagandla, Hyderabad - 500019',
  },

  hours: {
    display: 'Tue-Sun 11am-5pm',
    /** Schema.org day names */
    days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const,
    opens: '11:00',
    closes: '17:00',
  },

  /**
   * Exact shop pin, taken from the Google Business Profile listing
   * (the !3d/!4d values in the Maps place URL — these are the business
   * location, not the map viewport centre shown after the @).
   */
  geo: {
    latitude: 17.4735451,
    longitude: 78.3134508,
  },

  /**
   * Canonical Google Business Profile URL, in CID form.
   * Deliberately not a share.google / maps.app.goo.gl short link: those are
   * redirects that can rotate, and a stable identifier is the whole point of
   * putting this in `sameAs`.
   */
  googleBusinessProfile: 'https://maps.google.com/?cid=16127960034610109925',

  delivery: {
    freeAbove: '₹1000',
    note: 'Free delivery on orders above ₹1000',
  },

  /** WhatsApp community group invite link */
  whatsappGroup: 'https://chat.whatsapp.com/GbR024obUrW5SYHoTLrobA',

  social: {
    instagram: 'https://instagram.com/loveamys.bakes',
    facebook: 'https://facebook.com/loveamys.bakes',
    youtube: 'https://youtube.com/@loveamysbakes',
    twitter: 'https://twitter.com/loveamysbakes',
  },
} as const;
