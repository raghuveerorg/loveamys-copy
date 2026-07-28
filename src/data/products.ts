/**
 * Content for the standalone product-category pages.
 *
 * Each entry becomes a real, crawlable URL. This exists because the site was a
 * single page: search engines and AI assistants had exactly one URL to cite, so
 * they could not surface an answer to "where do I buy bombolinis in Hyderabad"
 * even when the item was on the menu.
 *
 * Editing rules:
 * - Keep `flavourCategoryId` pointing at a real category in `menu.ts` so the
 *   flavour list on the page can never drift from the menu.
 * - Keep the prose factual. Everything here should be verifiable against the
 *   bakery's actual practice — AI systems penalise brands whose claims don't
 *   hold up, and unverifiable superlatives are the usual cause.
 */

export interface ProductFaq {
  q: string;
  a: string;
}

export interface ProductSection {
  heading: string;
  /** Each string is one paragraph. */
  body: string[];
}

export interface ProductPage {
  slug: string;
  /** Short label for nav/footer links. */
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  /** The visible page heading. Carries the entity: what + where. */
  h1: string;
  /** One-paragraph answer to the query, placed directly under the H1. */
  lede: string;
  /** Category id in menu.ts whose items are listed on this page. */
  flavourCategoryId: string;
  sections: ProductSection[];
  faqs: ProductFaq[];
  /**
   * TODO: set once pricing is published.
   *
   * Must be a plain number of rupees (e.g. 450), NOT a string. schema.org
   * requires a numeric price; a string like "Contact for pricing" is invalid
   * and causes the whole Offer to be discarded. While this is null the page
   * renders an "ask on WhatsApp" line and emits no Offer node, which is
   * correct — no price is better than an invalid one.
   */
  priceFrom: number | null;
}

/** Shared, factual ordering copy — kept in one place so it can't drift. */
const ORDERING_FAQ: ProductFaq = {
  q: 'How do I order?',
  a: 'Everything is baked to order, so orders go through WhatsApp or a phone call to +91 90598 88990. Send what you want, the quantity, and the date you need it, and Amy will confirm availability and price. A minimum of 24 hours notice is needed because nothing is pre-baked or held in stock.',
};

const DELIVERY_FAQ: ProductFaq = {
  q: 'Do you deliver, and where?',
  a: 'Yes, across Hyderabad. Delivery is free on orders above ₹1000; smaller orders carry a small delivery fee. Pickup from the shop in Nallagandla is also possible during opening hours, Tuesday to Sunday, 11am to 5pm.',
};

export const productPages: ProductPage[] = [
  // ---------------------------------------------------------------------
  {
    slug: 'korean-cream-cheese-buns',
    navLabel: 'Korean Cream Cheese Buns',
    metaTitle: 'Korean Cream Cheese Buns in Hyderabad | Eggless, Baked to Order',
    metaDescription:
      'Eggless Korean cream cheese buns baked fresh to order in Nallagandla, Hyderabad. 24-hr notice, free delivery above ₹1000. Order on WhatsApp.',
    h1: 'Korean Cream Cheese Buns in Hyderabad',
    lede:
      'Love, Amy’s bakes Korean-style cream cheese buns to order from a home bakery in Nallagandla, Hyderabad. They are eggless, made fresh the day they are collected or delivered, and need 24 hours notice. Delivery covers Hyderabad and is free on orders above ₹1000.',
    flavourCategoryId: 'buns',
    sections: [
      {
        heading: 'What a Korean cream cheese bun actually is',
        body: [
          'The bun that became popular through Korean bakeries is a soft, enriched roll that is cut most of the way through into wedges, filled generously with a sweet-savoury cream cheese mixture, and then finished with a garlic butter soak before a second bake. The result sits somewhere between garlic bread and a filled pastry: crisp and savoury on the outside, soft and tangy through the middle.',
          'It is a difficult item to buy fresh in Hyderabad. Most search results lead to recipe videos, or to bakeries in Bangalore and elsewhere that ship poorly, because the bun is at its best within a few hours of baking and does not travel or sit well.',
        ],
      },
      {
        heading: 'Made eggless, without substituting the texture away',
        body: [
          'Every bun on this page is eggless. Enriched doughs usually lean on egg for softness and structure, so an eggless version has to get there another way — through hydration, the fat in the dough, and a longer proof. This is the part that takes practice, and it is the reason a lot of eggless versions come out dense.',
          'A note worth being precise about: eggless is not the same as vegan. These buns contain dairy — cream cheese and butter are central to what the item is.',
        ],
      },
      {
        heading: 'Ordering and freshness',
        body: [
          'Nothing is pre-baked or held in stock. Orders need at least 24 hours notice so the dough can be mixed, proofed and baked for the day you want them. Buns are best eaten the day they are baked; if you are keeping them until the next day, a few minutes in a hot oven brings back the crust.',
          'Love, Amy’s is an FSSAI-registered home bakery operating from Aparna Cyberzon in Nallagandla, open Tuesday to Sunday, 11am to 5pm.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are the Korean cream cheese buns eggless?',
        a: 'Yes. Both the Korean cream cheese buns and the cream buns are made eggless. They do contain dairy, so they are vegetarian but not vegan.',
      },
      {
        q: 'How far in advance do I need to order?',
        a: 'At least 24 hours. The buns are baked to order rather than kept in stock, so same-day orders usually cannot be accommodated.',
      },
      ORDERING_FAQ,
      DELIVERY_FAQ,
    ],
    priceFrom: null,
  },

  // ---------------------------------------------------------------------
  {
    slug: 'bombolinis',
    navLabel: 'Bombolinis',
    metaTitle: 'Bombolinis in Hyderabad | 7 Eggless Flavours, Baked to Order',
    metaDescription:
      'Eggless bombolinis (filled Italian doughnuts) in seven flavours, made fresh to order in Nallagandla, Hyderabad. 24-hr notice, free delivery above ₹1000.',
    h1: 'Bombolinis in Hyderabad',
    lede:
      'Love, Amy’s makes bomboloni — the filled Italian doughnut — in seven flavours from a home bakery in Nallagandla, Hyderabad. All seven are eggless, filled the day they are made, and need 24 hours notice. Free delivery across Hyderabad on orders above ₹1000.',
    flavourCategoryId: 'bombolinis',
    sections: [
      {
        heading: 'What a bomboloni is, and how it differs from a doughnut',
        body: [
          'A bomboloni is an Italian filled doughnut: a round, yeasted, sugar-rolled bun with no hole, piped full of cream or custard after frying. The absence of the hole is the point — it leaves room for filling, so the ratio of cream to dough is much higher than a ring doughnut with a glaze.',
          'Compared to a supermarket doughnut, the dough is less sweet and more bread-like, which is what keeps a heavily filled bombolini from becoming cloying. They are made in small batches and filled close to the time they go out, because a bombolini filled too early goes soft.',
        ],
      },
      {
        heading: 'The seven flavours',
        body: [
          'The range splits into two groups. Three are chocolate-led — dark, milk and white — where the filling is a chocolate cream. Three are fruit-led: mango cream, strawberry and blueberry, which are brighter and more acidic and tend to suit people who find chocolate versions heavy. The seventh is Nutella.',
          'If you are ordering a mixed box for a group, a spread across both groups usually works better than picking all chocolate. Mixed boxes can be arranged when you order.',
        ],
      },
      {
        heading: 'Eggless, and made to order',
        body: [
          'All seven flavours are eggless. As with the other enriched doughs here, that changes how the dough has to be built rather than what it ends up like. They contain dairy, so they are vegetarian but not vegan.',
          'Bombolinis are baked and filled to order with a minimum of 24 hours notice, from an FSSAI-registered home bakery in Nallagandla, open Tuesday to Sunday, 11am to 5pm. They are at their best on the day.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What flavours of bombolini are available?',
        a: 'Seven: dark chocolate, milk chocolate, white chocolate, mango cream, strawberry, blueberry and Nutella. All seven are eggless.',
      },
      {
        q: 'Can I order a mixed box of flavours?',
        a: 'Yes. Mention the flavours and quantities you want when you message on WhatsApp and the box can be put together accordingly.',
      },
      {
        q: 'Are bombolinis eggless?',
        a: 'Yes, all flavours are made eggless. They contain dairy, so they are vegetarian but not vegan.',
      },
      ORDERING_FAQ,
    ],
    priceFrom: null,
  },

  // ---------------------------------------------------------------------
  {
    slug: 'eggless-cheesecakes',
    navLabel: 'Eggless Cheesecakes',
    metaTitle: 'Eggless Cheesecake in Hyderabad | NYC-Style, 5 Flavours',
    metaDescription:
      'NYC-style eggless cheesecake in five flavours — plain, Nutella, Biscoff, blueberry and mango. Baked to order in Nallagandla, Hyderabad. Free delivery above ₹1000.',
    h1: 'Eggless Cheesecake in Hyderabad',
    lede:
      'Love, Amy’s bakes New York-style cheesecake in five flavours from a home bakery in Nallagandla, Hyderabad, and every one of them is eggless. Cheesecakes are made to order with 24 hours notice, with free delivery across Hyderabad on orders above ₹1000.',
    flavourCategoryId: 'cheesecake',
    sections: [
      {
        heading: 'Why an eggless cheesecake is harder than it sounds',
        body: [
          'A New York-style cheesecake is traditionally set with egg. The egg is what makes the filling firm enough to slice cleanly while staying dense and creamy rather than rubbery. Take the egg out and the set has to come from somewhere else, which is why many eggless cheesecakes are actually no-bake versions set with gelatin or agar — a different dessert with a much lighter, moussier texture.',
          'These are baked cheesecakes, not no-bake ones, built to hold the dense NYC texture without egg. If you have been disappointed by eggless cheesecake before, that difference is usually the reason.',
        ],
      },
      {
        heading: 'The five flavours',
        body: [
          'Plain is the reference point — the one to order if you want to taste what the base actually does. Nutella and Biscoff are the richer end, where the topping carries most of the flavour. Blueberry and mango are fruit-led and lighter on the palate, and mango is seasonal in character even where the fruit is available year-round.',
          'For a celebration, plain and one fruit flavour tend to serve a mixed group better than two rich flavours.',
        ],
      },
      {
        heading: 'Eggless as the default, not an afterthought',
        body: [
          'Most items at Love, Amy’s are eggless by default rather than offered as a substitution, which matters if you are ordering for a household or an occasion where eggless is not negotiable. All five cheesecakes on this page are eggless.',
          'They do contain dairy — cream cheese is the main ingredient — so they are vegetarian but not vegan. No gluten-free version is currently offered.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are all the cheesecakes eggless?',
        a: 'Yes. All five flavours — plain, Nutella, Biscoff, blueberry and mango — are made eggless.',
      },
      {
        q: 'Are these baked cheesecakes or no-bake?',
        a: 'Baked, in the New York style. They are denser and creamier than the gelatin-set no-bake cheesecakes that eggless usually implies.',
      },
      {
        q: 'Are they vegan or gluten-free?',
        a: 'Neither. They are eggless and vegetarian, but cream cheese and dairy are central to the recipe, and no gluten-free version is offered at the moment.',
      },
      ORDERING_FAQ,
    ],
    priceFrom: null,
  },

  // ---------------------------------------------------------------------
  {
    slug: 'sourdough-and-breads',
    navLabel: 'Sourdough & Breads',
    metaTitle: 'Sourdough & Shokupan Bread in Hyderabad | Baked to Order',
    metaDescription:
      'Naturally leavened sourdough, Japanese shokupan and whole wheat bread, baked to order in Nallagandla, Hyderabad. 24-hr notice, free delivery above ₹1000.',
    h1: 'Sourdough, Shokupan & Fresh Bread in Hyderabad',
    lede:
      'Love, Amy’s bakes naturally leavened sourdough, Japanese-style shokupan and whole wheat bread to order from a home bakery in Nallagandla, Hyderabad. All three are eggless and need 24 hours notice, with free delivery across Hyderabad on orders above ₹1000.',
    flavourCategoryId: 'breads',
    sections: [
      {
        heading: 'Sourdough, actually leavened with a starter',
        body: [
          'Sourdough here means naturally leavened — the rise comes from a live starter rather than commercial yeast, over a long fermentation. That is what produces the open crumb, the chew, and the mild sourness. It is also why it cannot be made quickly, and why loaves are baked on a schedule rather than kept on a shelf.',
          'The term gets used loosely by commercial bakeries for bread that is yeasted and merely flavoured to taste sour. If that distinction matters to you, it is worth asking anywhere you buy bread, not just here.',
        ],
      },
      {
        heading: 'Shokupan — Japanese milk bread',
        body: [
          'Shokupan is a soft, square-sided white loaf built on a cooked flour paste, which lets the dough hold much more water than a standard loaf. The result is a fine, feathery crumb that pulls apart in sheets and stays soft for longer without any additives doing that work.',
          'It is the loaf to order for sandwiches, French toast, or for anyone who finds sourdough too assertive. It is a genuinely different thing from a standard white sandwich loaf, and it is uncommon to find freshly baked in Hyderabad.',
        ],
      },
      {
        heading: 'Ordering bread to a schedule',
        body: [
          'Bread is baked to order with at least 24 hours notice. Because long fermentation cannot be rushed, bread orders are worth placing further ahead than most other items, especially for a specific date.',
          'All three breads are eggless. Sourdough and whole wheat are dairy-free as made; shokupan contains dairy. Baked at an FSSAI-registered home bakery in Nallagandla, open Tuesday to Sunday, 11am to 5pm.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the sourdough naturally leavened?',
        a: 'Yes. It is made with a live sourdough starter and a long fermentation, not commercial yeast with added sourness.',
      },
      {
        q: 'What is shokupan?',
        a: 'A Japanese milk bread — a soft, square white loaf made using a cooked flour paste that lets the dough carry more water. It has a fine, feathery crumb and stays soft longer than a standard loaf.',
      },
      {
        q: 'How much notice do bread orders need?',
        a: 'At least 24 hours, and preferably more for a specific date. Naturally leavened bread depends on a long fermentation that cannot be shortened.',
      },
      DELIVERY_FAQ,
    ],
    priceFrom: null,
  },

  // ---------------------------------------------------------------------
  {
    slug: 'custom-cakes',
    navLabel: 'Custom Cakes',
    metaTitle: 'Custom Cakes in Hyderabad | Eggless Options, Baked to Order',
    metaDescription:
      'Custom birthday and celebration cakes in nine flavours, eggless or with egg, baked to order in Nallagandla, Hyderabad. Free delivery above ₹1000.',
    h1: 'Custom Cakes in Nallagandla, Hyderabad',
    lede:
      'Love, Amy’s makes custom birthday and celebration cakes to order in nine flavours, each available eggless or with egg, from a home bakery in Nallagandla, Hyderabad. Cakes need at least 24 hours notice — more for larger or tiered orders — with free delivery across Hyderabad on orders above ₹1000.',
    flavourCategoryId: 'cakes',
    sections: [
      {
        heading: 'Nine flavours, eggless or with egg',
        body: [
          'The range runs from the straightforward — classic vanilla, chocolate, strawberry — through to red velvet with cream cheese, almond praline, Biscoff, blueberry, mango, and a chocolate and mango combination. Each can be made eggless or with egg, so an eggless requirement does not narrow the choice down to one or two options, which is often the case elsewhere.',
          'If you are ordering for a mixed group, the eggless version is the safer default. It is the way most items here are made anyway.',
        ],
      },
      {
        heading: 'What "custom" covers',
        body: [
          'Cakes are made to order rather than decorated from a pre-baked stock, so size, flavour and decoration are discussed when you place the order. Message on WhatsApp with the occasion, rough number of people, flavour, and any design reference you have in mind, and Amy will tell you what is workable and what it will cost.',
          'It is worth being upfront about the date early. Weekends and festival periods fill up, and a cake that needs elaborate work needs more than the 24-hour minimum.',
        ],
      },
      {
        heading: 'Notice periods and delivery',
        body: [
          'The standard minimum is 24 hours. Larger cakes, tiered cakes and detailed decorative work need longer — ask when you enquire rather than assuming the minimum applies.',
          'Delivery covers Hyderabad and is free above ₹1000, with a small fee below that. Pickup from Nallagandla is available Tuesday to Sunday, 11am to 5pm. Love, Amy’s is FSSAI registered.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I get any cake flavour eggless?',
        a: 'Yes. All nine cake flavours can be made eggless or with egg — the eggless option is not restricted to a subset of the menu.',
      },
      {
        q: 'How much notice do you need for a custom cake?',
        a: 'A minimum of 24 hours. Larger cakes, tiered cakes and detailed decoration need more, so it is best to ask when you enquire rather than assuming the minimum.',
      },
      {
        q: 'Do you make wedding or tiered cakes?',
        a: 'Tiered and larger celebration cakes can be discussed when you enquire on WhatsApp. They need substantially more notice than the 24-hour minimum.',
      },
      DELIVERY_FAQ,
    ],
    priceFrom: null,
  },
];

export function getProductPage(slug: string): ProductPage | undefined {
  return productPages.find((p) => p.slug === slug);
}
