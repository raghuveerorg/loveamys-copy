'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import LoadingSpinner from './LoadingSpinner';
import Link from 'next/link';
import Image from 'next/image';
import { menuCategories, type MenuItem } from '@/data/menu';
import { productPages } from '@/data/products';
import { BUSINESS } from '@/lib/business';

/**
 * Which menu categories have a dedicated page, keyed by category id.
 *
 * Derived from products.ts rather than hardcoded, so adding a product page
 * automatically links it from the menu — there is no second list to update.
 */
const PAGE_BY_CATEGORY = Object.fromEntries(
  productPages.map((p) => [p.flavourCategoryId, p])
);

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const [showEgglessOnly, setShowEgglessOnly] = useState(false);
  const [selectedItems, setSelectedItems] = useState<MenuItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (searchQuery.trim()) {
      setIsSearching(true);
      const timer = setTimeout(() => setIsSearching(false), 300);
      return () => clearTimeout(timer);
    } else {
      setIsSearching(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  const handleKeyDown = (event: React.KeyboardEvent, categoryId: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActiveCategory(categoryId);
    }
  };

  const handleFilterKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setShowEgglessOnly(!showEgglessOnly);
    }
  };

  const filteredItems = useMemo(() => {
    let items: MenuItem[] = [];
    if (activeCategory === 'all') {
      items = menuCategories
        .filter(c => c.id !== 'all')
        .flatMap(c => c.items.map(item => ({ ...item, category: c.label, quantity: 1 })));
    } else {
      const cat = menuCategories.find(c => c.id === activeCategory);
      if (cat) items = cat.items.map(item => ({ ...item, category: cat.label, quantity: 1 }));
    }
    if (showEgglessOnly) items = items.filter(i => i.dietary?.toLowerCase().includes('eggless'));
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      items = items.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.dietary.toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeCategory, showEgglessOnly, searchQuery]);

  const currentCategory = menuCategories.find(c => c.id === activeCategory);

  const toggleItemSelection = (item: MenuItem) => {
    const idx = selectedItems.findIndex(s => s.id === item.id);
    if (idx === -1) {
      setSelectedItems([...selectedItems, { ...item, quantity: 1 }]);
    } else {
      setSelectedItems(selectedItems.filter(s => s.id !== item.id));
    }
  };

  const updateItemQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setSelectedItems(selectedItems.map(item =>
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const handleOrderClick = () => {
    if (selectedItems.length === 0) return;
    const message = `Hi! I'd like to place an order for:\n\n${selectedItems
      .map(item => `• ${item.name} (${item.category}) - Quantity: ${item.quantity}`)
      .join('\n')}\n\nPlease let me know the availability, price and delivery details.`;
    window.open(`https://wa.me/${BUSINESS.phone.wa}?text=${encodeURIComponent(message)}`, '_blank');
    setSelectedItems([]);
  };

  return (
    <section id="menu" className="py-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0 }}
          className="text-left"
        >
          {/* Heading block is left-aligned — the whole page used to be centred,
              which flattened the hierarchy and gave the eye no anchor. */}
          <div className="text-left mb-10">
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-brand-deep mb-3">
              Our Menu
            </h2>
            <span aria-hidden="true" className="block w-16 h-1 rounded-full bg-brand-coral mb-4" />
            <p className="text-lg text-brand-dark max-w-prose">
              Everything is made fresh to order &mdash; just give us 24 hours&rsquo; notice.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-md mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search the menu…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 pr-4 text-lg border-2 border-brand-light rounded-full focus:outline-none focus:border-brand-action focus:ring-2 focus:ring-brand-action/40 transition-colors bg-white"
                aria-label="Search menu items"
              />
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                {isSearching ? (
                  <LoadingSpinner size="sm" color="brand" />
                ) : (
                  <svg className="h-5 w-5 text-brand-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )}
              </div>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-brand-dark hover:text-brand-deep focus:outline-none transition-colors"
                  aria-label="Clear search"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            {searchQuery && (
              <motion.p
                className="text-sm text-brand-dark mt-2"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {isSearching ? 'Searching...' : `Showing ${filteredItems.length} result${filteredItems.length !== 1 ? 's' : ''} for "${searchQuery}"`}
              </motion.p>
            )}
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <motion.button
              onClick={() => setShowEgglessOnly(!showEgglessOnly)}
              className={`px-6 py-3 rounded-full text-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-action focus:ring-offset-2 min-h-[48px] ${
                showEgglessOnly
                  ? 'bg-brand-action text-white'
                  : 'bg-white text-brand-dark hover:bg-brand-light'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onKeyDown={handleFilterKeyDown}
              tabIndex={0}
              role="button"
              aria-pressed={showEgglessOnly}
              aria-label={showEgglessOnly ? 'Show all items' : 'Show eggless items only'}
            >
              {showEgglessOnly ? 'Show all items' : 'Eggless only'}
            </motion.button>
            {selectedItems.length > 0 && (
              <motion.button
                onClick={() => setSelectedItems([])}
                className="px-6 py-3 rounded-full text-lg font-medium bg-brand-light text-brand-deep hover:bg-brand-action hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-brand-action focus:ring-offset-2 min-h-[48px]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                tabIndex={0}
                role="button"
                aria-label={`Clear selection of ${selectedItems.length} items`}
              >
                Clear Selection ({selectedItems.length})
              </motion.button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="relative sticky top-16 z-30 mb-12">
            <div
              className="flex flex-nowrap overflow-x-auto scrollbar-thin scrollbar-thumb-brand scrollbar-track-brand bg-brand-cream/95 rounded-xl shadow-sm gap-2 md:gap-4 px-2 md:px-4 py-1"
              role="tablist"
              aria-label="Menu categories"
            >
            {menuCategories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex-shrink-0 px-6 py-3 md:py-2 rounded-full text-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-action focus:ring-offset-2 ${
                  activeCategory === category.id
                    ? 'bg-brand-action text-white'
                    : 'bg-white text-brand-dark hover:bg-brand-light'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                tabIndex={0}
                role="tab"
                aria-selected={activeCategory === category.id}
                aria-controls={`menu-panel-${category.id}`}
                onKeyDown={(e: React.KeyboardEvent) => handleKeyDown(e, category.id)}
              >
                {category.label}
              </motion.button>
            ))}
            </div>
            {/* Right fade to hint at more tabs */}
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-brand-cream to-transparent pointer-events-none rounded-r-xl" />
          </div>

          {/* Category description */}
          {currentCategory?.description && (
            <p className="text-sm text-brand-action mb-6 font-medium">{currentCategory.description}</p>
          )}

          {/*
            Links from the menu into the product pages.
            The menu is where someone is already looking at the item, so it is the
            most useful place to link — and it was previously the only part of the
            site with no links at all.

            The "all" branch renders every link. That matters beyond convenience:
            "all" is the default state, so these links are present in the
            prerendered HTML where crawlers can follow them. Category-specific
            links only appear after a click, so they cannot be relied on for that.
          */}
          {activeCategory === 'all' ? (
            <div className="mb-8">
              <p className="text-sm text-brand-dark mb-3">Read more about what we bake:</p>
              <ul className="flex flex-wrap gap-2">
                {productPages.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`/${page.slug}/`}
                      className="inline-flex items-center min-h-[44px] bg-white text-brand-deep rounded-full px-4 py-2.5 text-sm font-medium shadow-sm hover:text-brand-action hover:shadow transition-all"
                    >
                      {page.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            PAGE_BY_CATEGORY[activeCategory] && (
              <div className="mb-8">
                <Link
                  href={`/${PAGE_BY_CATEGORY[activeCategory].slug}/`}
                  className="inline-flex items-center gap-2 min-h-[44px] bg-white text-brand-deep rounded-full px-5 py-2.5 text-sm font-medium shadow-sm hover:text-brand-action hover:shadow transition-all"
                >
                  More about {PAGE_BY_CATEGORY[activeCategory].navLabel}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            )
          )}

          {/* Menu Items Grid */}
          <div
            className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 lg:gap-8"
            role="tabpanel"
            id={`menu-panel-${activeCategory}`}
            aria-label={`${currentCategory?.label || 'Menu'} items`}
          >
            {isLoading ? (
              <div className="col-span-full flex justify-center items-center py-16">
                <LoadingSpinner size="lg" color="brand" text="Loading menu items..." />
              </div>
            ) : filteredItems.length > 0 ? (
              <AnimatePresence mode="wait">
                {filteredItems.map((item, index) => {
                  const selectedItem = selectedItems.find(s => s.id === item.id);
                  const isSelected = !!selectedItem;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.95 }}
                      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4), ease: [0.4, 0, 0.2, 1] }}
                      whileHover={{ y: -5, scale: 1.02, transition: { duration: 0.2 } }}
                      className={`group bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transition-all flex flex-col ${
                        isSelected ? 'ring-2 ring-brand-coral shadow-xl' : 'hover:shadow-xl'
                      }`}
                      onClick={() => toggleItemSelection(item)}
                      onKeyDown={(e: React.KeyboardEvent) => {
                        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleItemSelection(item); }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`${item.name} - ${item.dietary}. Click to ${isSelected ? 'deselect' : 'select'} item`}
                      aria-pressed={isSelected}
                    >
                      {/*
                        The photograph. This card previously had a hole where
                        this sits — name, badge, a void, then a link. People
                        buy baked goods with their eyes; a text-only menu of 45
                        items asked them not to.

                        Items without a photograph yet fall through to a warm
                        branded tile rather than borrowing a picture of
                        something else. See the TODOs in data/menu.ts.
                      */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-light">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            loading="lazy"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-light to-brand-cream">
                            <Image
                              src="/icon-heart.png"
                              alt=""
                              width={40}
                              height={40}
                              className="w-10 h-10 opacity-25"
                            />
                          </div>
                        )}
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-brand-coral text-white flex items-center justify-center text-sm font-bold shadow"
                            aria-hidden="true"
                          >
                            &#10003;
                          </motion.div>
                        )}
                      </div>

                      <div className="p-4 md:p-5 flex flex-col flex-1">
                        <div className="flex flex-col items-start text-left mb-2">
                          <h3 className="text-base md:text-lg font-semibold text-brand-deep mb-2 leading-snug">
                            {item.name}
                          </h3>
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            item.dietary.toLowerCase().includes('eggless')
                              ? 'bg-brand-sage/25 text-brand-deep'
                              : 'bg-brand-sun/25 text-brand-deep'
                          }`}>
                            {item.dietary}
                          </span>
                        </div>
                        {isSelected && (
                          <motion.div
                            className="flex items-center gap-3 mb-3 mt-1"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={(e: React.MouseEvent) => e.stopPropagation()}
                          >
                            <button
                              onClick={() => updateItemQuantity(item.id, (selectedItem?.quantity || 1) - 1)}
                              className="w-10 h-10 rounded-full bg-brand-light text-brand-action flex items-center justify-center hover:bg-brand-action hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-brand-action"
                              aria-label="Decrease quantity"
                            >-</button>
                            <span className="text-lg font-medium text-brand-deep min-w-[2rem] text-center">
                              {selectedItem?.quantity || 1}
                            </span>
                            <button
                              onClick={() => updateItemQuantity(item.id, (selectedItem?.quantity || 1) + 1)}
                              className="w-10 h-10 rounded-full bg-brand-light text-brand-action flex items-center justify-center hover:bg-brand-action hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-brand-action"
                              aria-label="Increase quantity"
                            >+</button>
                          </motion.div>
                        )}
                        {/* brand-action, not brand-primary: this is the most
                            clicked text on the site and it measured 3.96:1. */}
                        <p className="text-sm font-medium text-brand-action mt-auto pt-2">
                          {isSelected ? 'Added — tap to remove' : 'Add to order'}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            ) : (
              <motion.div
                className="col-span-full text-center py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-brand-light flex items-center justify-center">
                  <svg className="w-7 h-7 text-brand-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-brand-deep mb-2">No items found</h3>
                <p className="text-brand-dark mb-4">
                  {searchQuery
                    ? `No items match "${searchQuery}". Try adjusting your search or filters.`
                    : 'No items available in this category with the current filters.'
                  }
                </p>
                {(searchQuery || showEgglessOnly) && (
                  <motion.button
                    onClick={() => { setSearchQuery(''); setShowEgglessOnly(false); setActiveCategory('all'); }}
                    className="px-6 py-2 bg-brand-action text-white rounded-full hover:bg-brand-dark transition-colors focus:outline-none focus:ring-2 focus:ring-brand-action focus:ring-offset-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Clear All Filters
                  </motion.button>
                )}
              </motion.div>
            )}
          </div>

          {/* Floating Order Button */}
          <AnimatePresence>
            {selectedItems.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-50"
              >
                <motion.button
                  onClick={handleOrderClick}
                  className="bg-brand-action text-white px-8 py-4 rounded-full text-lg font-medium shadow-lg flex items-center gap-3 hover:bg-brand-dark transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                                    {(() => { const qty = selectedItems.reduce((t, i) => t + i.quantity, 0); return `Order ${qty} ${qty === 1 ? 'item' : 'items'} on WhatsApp`; })()}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
