/**
 * Menu data for Love, Amy's.
 * Edit here to add, rename, or remove items — no component changes needed.
 *
 * ---------------------------------------------------------------------------
 * `image`
 * ---------------------------------------------------------------------------
 * Path to a photograph of the item, under /public. A menu card without a photo
 * is the single biggest conversion problem this site had: people buy baked
 * goods with their eyes, and 45 text-only cards asked them not to.
 *
 * Items below are mapped to the photographs that already exist in
 * /public/images/gallery. Where a real photo does not exist yet, `image` is
 * left undefined ON PURPOSE — the card then renders a warm branded placeholder
 * rather than a picture of something else. A wrong photo is worse than none.
 *
 * TO FILL THE GAPS: photograph the item on a plain surface next to a window,
 * no flash, no filter. Drop the file in /public/images/gallery/ and add the
 * path here. Items still missing a photo are marked `// TODO photo`.
 * ---------------------------------------------------------------------------
 */

const G = '/images/gallery';

export interface MenuItemBase {
  id: string;
  name: string;
  dietary: string;
  /** Path under /public. Undefined renders the branded placeholder tile. */
  image?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  /** Optional note shown below the category tab (e.g. special availability) */
  description?: string;
  items: MenuItemBase[];
}

export interface MenuItem extends MenuItemBase {
  category: string;
  quantity: number;
}

export const menuCategories: MenuCategory[] = [
  { id: 'all', label: 'All Items', items: [] },

  { id: 'buns', label: 'Buns', items: [
    { id: 'korean-cream-cheese', name: 'Korean Cream Cheese Buns', dietary: 'Eggless' }, // TODO photo
    { id: 'cream-buns',          name: 'Cream Buns',               dietary: 'Eggless' }, // TODO photo
  ]},

  { id: 'bombolinis', label: 'Bombolinis', items: [
    { id: 'bombolini-dark',       name: 'Dark Chocolate Bombolini',   dietary: 'Eggless', image: `${G}/bombolinis.jpg` },
    { id: 'bombolini-milk',       name: 'Milk Chocolate Bombolini',   dietary: 'Eggless', image: `${G}/bombolinis.jpg` },
    { id: 'bombolini-white',      name: 'White Chocolate Bombolini',  dietary: 'Eggless', image: `${G}/bombolinis.jpg` },
    { id: 'bombolini-mango',      name: 'Mango Cream Bombolini',      dietary: 'Eggless', image: `${G}/bombolinis.jpg` },
    { id: 'bombolini-strawberry', name: 'Strawberry Bombolini',       dietary: 'Eggless', image: `${G}/bombolinis.jpg` },
    { id: 'bombolini-blueberry',  name: 'Blueberry Bombolini',        dietary: 'Eggless', image: `${G}/bombolinis.jpg` },
    { id: 'bombolini-nutella',    name: 'Nutella Bombolini',          dietary: 'Eggless', image: `${G}/bombolinis.jpg` },
  ]},

  { id: 'brownies', label: 'Brownies', items: [
    { id: 'brownie-classic', name: 'Classic Brownie',          dietary: 'Eggless' }, // TODO photo
    { id: 'brownie-cookie',  name: 'Cookie Crumble Brownie',   dietary: 'Eggless' }, // TODO photo
    { id: 'brownie-double',  name: 'Double Chocolate Brownie', dietary: 'Eggless' }, // TODO photo
    { id: 'brownie-nutella', name: 'Nutella Brownie',          dietary: 'Eggless' }, // TODO photo
    { id: 'brownie-biscoff', name: 'Biscoff Brownie',          dietary: 'Eggless' }, // TODO photo
  ]},

  { id: 'cheesecake', label: 'NYC-style Cheesecake', items: [
    { id: 'cheesecake-plain',     name: 'Plain Cheesecake',     dietary: 'Eggless', image: `${G}/plain-cheesecake.jpg` },
    { id: 'cheesecake-nutella',   name: 'Nutella Cheesecake',   dietary: 'Eggless', image: `${G}/nutella-cheesecake.jpg` },
    { id: 'cheesecake-biscoff',   name: 'Biscoff Cheesecake',   dietary: 'Eggless' }, // TODO photo
    { id: 'cheesecake-blueberry', name: 'Blueberry Cheesecake', dietary: 'Eggless' }, // TODO photo
    { id: 'cheesecake-mango',     name: 'Mango Cheesecake',     dietary: 'Eggless', image: `${G}/mango-cheesecake.jpg` },
  ]},

  { id: 'muffins', label: 'Butter Muffins', items: [
    { id: 'muffin-almond',    name: 'Almond Muffin',    dietary: 'Eggless', image: `${G}/muffins.jpg` },
    { id: 'muffin-chocochip', name: 'Chocochip Muffin', dietary: 'Eggless', image: `${G}/whole-wheat-muffins.jpg` },
  ]},

  { id: 'cookies', label: 'NYC Cookies', items: [
    { id: 'cookie-double',    name: 'Double Chocolate Cookie', dietary: 'Contains Egg', image: `${G}/double-chocolate-cookies.jpg` },
    { id: 'cookie-chocochip', name: 'Chocochip Cookie',        dietary: 'Contains Egg', image: `${G}/chocochip-cookies.jpg` },
  ]},

  { id: 'cakes', label: 'Cakes', items: [
    { id: 'classic-vanilla',         name: 'Classic Vanilla Cake',              dietary: 'Eggless/Egg', image: `${G}/vanilla-cake.jpg` },
    { id: 'biscoff-cake',            name: 'Biscoff Cake',                      dietary: 'Eggless/Egg' }, // TODO photo
    { id: 'strawberry-cake',         name: 'Strawberry Cake',                   dietary: 'Eggless/Egg', image: `${G}/strawberry-cake.jpg` },
    { id: 'blueberry-cake',          name: 'Blueberry Cake',                    dietary: 'Eggless/Egg' }, // TODO photo
    { id: 'mango-cake',              name: 'Mango Cake',                        dietary: 'Eggless/Egg' }, // TODO photo
    { id: 'chocolate-cake',          name: 'Chocolate Cake',                    dietary: 'Eggless/Egg', image: `${G}/chocolate-cake.jpg` },
    { id: 'chocolate-mango-cake',    name: 'Chocolate & Mango Cake',            dietary: 'Eggless/Egg', image: `${G}/chocolate-mango-cake.jpg` },
    { id: 'red-velvet-cream-cheese', name: 'Red Velvet with Cream Cheese Cake', dietary: 'Eggless/Egg' }, // TODO photo
    { id: 'almond-praline',          name: 'Almond Praline Cake',               dietary: 'Eggless/Egg' }, // TODO photo
  ]},

  { id: 'breads', label: 'Breads', items: [
    { id: 'sourdough',         name: 'Sourdough Bread',   dietary: 'Eggless', image: `${G}/breads.jpg` },
    { id: 'whole-wheat-bread', name: 'Whole Wheat Bread', dietary: 'Eggless' }, // TODO photo
    { id: 'shokupan-bread',    name: 'Shokupan Bread',    dietary: 'Eggless' }, // TODO photo
  ]},

  { id: 'loafs', label: 'Loafs', items: [
    { id: 'banana-chocochip',   name: 'Banana Chocochip Loaf', dietary: 'Eggless' }, // TODO photo
    { id: 'banana-walnut',      name: 'Banana Walnut Loaf',    dietary: 'Eggless' }, // TODO photo
    { id: 'chocolate',          name: 'Chocolate Loaf',        dietary: 'Eggless', image: `${G}/chocolate-loaf.jpg` },
    { id: 'vanilla',            name: 'Vanilla Loaf',          dietary: 'Eggless' }, // TODO photo
    { id: 'carrot-creamcheese', name: 'Carrot Creamcheese',    dietary: 'Eggless' }, // TODO photo
    { id: 'marble',             name: 'Marble Loaf',           dietary: 'Eggless' }, // TODO photo
    { id: 'lemon',              name: 'Lemon Loaf',            dietary: 'Eggless' }, // TODO photo
  ]},

  {
    id: 'special',
    label: 'Special Items',
    description: 'Contact for flavours, quantity and availability',
    items: [
      { id: 'babka',          name: 'Chocolate Babka',    dietary: 'Contains Egg', image: `${G}/babka.jpg` },
      { id: 'macaroons',      name: 'Assorted Macaroons', dietary: 'Contains Egg', image: `${G}/assorted-macaroons.jpg` },
      { id: 'tresleches',     name: 'Tres Leches',        dietary: 'Eggless',      image: `${G}/mango-tres-leches.jpg` },
      { id: 'cinnamon-roll',  name: 'Cinammon Roll',      dietary: 'Contains Egg' }, // TODO photo
      { id: 'granola',        name: 'Granola',            dietary: 'Eggless' },      // TODO photo
      { id: 'overnight-oats', name: 'Overnight Oats',     dietary: 'Eggless' },      // TODO photo
      { id: 'pudding',        name: 'Pudding',            dietary: 'Eggless' },      // TODO photo
    ],
  },
];
