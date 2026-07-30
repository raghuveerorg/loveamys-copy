'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FaPause, FaPlay } from 'react-icons/fa';
import type { ComponentType } from 'react';

type FaIcon = ComponentType<{ className?: string }>;
const PauseIcon = FaPause as FaIcon;
const PlayIcon  = FaPlay  as FaIcon;

const CARD_WIDTH = 320;
const CARD_GAP = 24;

const galleryImages = [
  { id: 1,  src: '/images/gallery/vanilla-cake.jpg',             alt: 'Eggless vanilla cake with buttercream, made to order' },
  { id: 2,  src: '/images/gallery/strawberry-cake.jpg',          alt: 'Strawberry cake topped with fresh strawberries' },
  { id: 3,  src: '/images/gallery/purple-cake.jpg',              alt: 'Custom celebration cake with purple buttercream finish' },
  { id: 4,  src: '/images/gallery/chocolate-cake.jpg',           alt: 'Chocolate cake with chocolate frosting, made to order' },
  { id: 5,  src: '/images/gallery/chocolate-mango-cake.jpg',     alt: 'Chocolate and mango layered cake' },
  { id: 6,  src: '/images/gallery/gems-cake.jpg',                alt: 'Childrens birthday cake decorated with Gems chocolate buttons' },
  { id: 7,  src: '/images/gallery/plain-cheesecake.jpg',        alt: 'Eggless New York style plain cheesecake' },
  { id: 8,  src: '/images/gallery/nutella-cheesecake.jpg',      alt: 'Eggless Nutella cheesecake with chocolate hazelnut topping' },
  { id: 9,  src: '/images/gallery/mango-cheesecake.jpg',         alt: 'Eggless mango cheesecake topped with fresh mango' },
  { id: 10, src: '/images/gallery/mango-tres-leches.jpg',        alt: 'Mango tres leches milk cake' },
  { id: 11, src: '/images/gallery/mango-cream-cheese.jpg',                 alt: 'Mango and cream cheese dessert' },
  { id: 12, src: '/images/gallery/bombolinis.jpg',               alt: 'Eggless bombolinis, filled Italian doughnuts rolled in sugar' },
  { id: 13, src: '/images/gallery/breads.jpg',                   alt: 'Freshly baked sourdough and shokupan loaves' },
  { id: 14, src: '/images/gallery/chocolate-loaf.jpg',           alt: 'Eggless chocolate loaf cake' },
  { id: 15, src: '/images/gallery/babka.jpg',                    alt: 'Chocolate babka with swirled layers' },
  { id: 16, src: '/images/gallery/muffins.jpg',                  alt: 'Freshly baked butter muffins' },
  { id: 17, src: '/images/gallery/whole-wheat-muffins.jpg',      alt: 'Whole wheat muffins, freshly baked' },
  { id: 18, src: '/images/gallery/cookies.jpg',                  alt: 'New York style cookies, freshly baked' },
  { id: 19, src: '/images/gallery/chocochip-cookies.jpg',        alt: 'Chocolate chip cookies, New York style' },
  { id: 20, src: '/images/gallery/double-chocolate-cookies.jpg', alt: 'Double chocolate cookies, New York style' },
  { id: 21, src: '/images/gallery/ragi-biscuits.jpg',            alt: 'Ragi finger millet biscuits' },
  { id: 22, src: '/images/gallery/macaroons.jpg',                alt: 'Assorted French macarons' },
  { id: 23, src: '/images/gallery/assorted-macaroons.jpg',       alt: 'Box of assorted French macarons in mixed flavours' },
  { id: 24, src: '/images/gallery/assorted.jpg',                 alt: 'Assorted cakes, pastries and bakes from Love, Amy’s' },
  { id: 25, src: '/images/gallery/products.jpg',                 alt: 'Selection of cakes, breads and pastries from Love, Amy’s' },
];

export default function GalleryCarousel() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  // Autoplay starts OFF. A carousel that advances every 3 seconds fights
  // anyone actually trying to look at the item they stopped on.
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const carouselRef = useRef<HTMLDivElement>(null);
  const autoPlayInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isAutoPlaying && !selectedImage) {
      autoPlayInterval.current = setInterval(() => {
        setCurrentIndex((prev) => {
          const next = (prev + 1) % galleryImages.length;
          scrollToImage(next);
          return next;
        });
      }, 3000);
    }
    return () => { if (autoPlayInterval.current) clearInterval(autoPlayInterval.current); };
  }, [isAutoPlaying, selectedImage]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (selectedImage) {
        if (e.key === 'Escape') {
          setSelectedImage(null);
        } else if (e.key === 'ArrowLeft') {
          const idx = galleryImages.findIndex(img => img.id === selectedImage.id);
          setSelectedImage(galleryImages[(idx - 1 + galleryImages.length) % galleryImages.length]);
        } else if (e.key === 'ArrowRight') {
          const idx = galleryImages.findIndex(img => img.id === selectedImage.id);
          setSelectedImage(galleryImages[(idx + 1) % galleryImages.length]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedImage]);

  const scrollToImage = (index: number) => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: index * (CARD_WIDTH + CARD_GAP), behavior: 'smooth' });
    }
  };

  const handleImageClick = (image: typeof galleryImages[0]) => {
    setSelectedImage(image);
    setIsAutoPlaying(false);
  };

  const handleModalClose = () => {
    setSelectedImage(null);
    setIsAutoPlaying(true);
  };

  const navigateModal = (direction: 'prev' | 'next') => {
    if (!selectedImage) return;
    const idx = galleryImages.findIndex(img => img.id === selectedImage.id);
    const newIdx = direction === 'prev'
      ? (idx - 1 + galleryImages.length) % galleryImages.length
      : (idx + 1) % galleryImages.length;
    setSelectedImage(galleryImages[newIdx]);
  };

  return (
    <section id="gallery" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.15 }}
          className="text-left mb-10"
        >
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-brand-deep mb-3">
            Fresh Out of the Oven
          </h2>
          <span aria-hidden="true" className="block w-16 h-1 rounded-full bg-brand-coral mb-6" />

          {/* Auto-play toggle + counter */}
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className={`flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-full text-sm font-medium transition-colors ${
                isAutoPlaying
                  ? 'bg-brand-action text-white'
                  : 'bg-brand-light text-brand-deep hover:bg-brand-gold/40'
              }`}
            >
              {isAutoPlaying ? <PauseIcon className="w-3 h-3" /> : <PlayIcon className="w-3 h-3" />}
              {isAutoPlaying ? 'Pause' : 'Play'}
            </button>

            {/* Compact progress: prev dots + counter + next dots */}
            <div className="flex items-center gap-2">
              {[-2, -1, 0, 1, 2].map((offset) => {
                const isActive = offset === 0;
                return (
                  <div
                    key={offset}
                    className={`rounded-full transition-all ${
                      isActive
                        ? 'w-3 h-3 bg-brand-coral'
                        : 'w-2 h-2 bg-brand-gold/50'
                    }`}
                  />
                );
              })}
              <span className="text-sm text-brand-dark ml-1 tabular-nums">
                {currentIndex + 1} / {galleryImages.length}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Scrolling Carousel */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <button
            onClick={() => { const i = (currentIndex - 1 + galleryImages.length) % galleryImages.length; setCurrentIndex(i); scrollToImage(i); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all hover:scale-110"
            aria-label="Previous image"
          >←</button>

          <button
            onClick={() => { const i = (currentIndex + 1) % galleryImages.length; setCurrentIndex(i); scrollToImage(i); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all hover:scale-110"
            aria-label="Next image"
          >→</button>

          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-x-contain pb-4 snap-x snap-mandatory"
            onScroll={(e: React.UIEvent<HTMLDivElement>) => {
              const scrollLeft = (e.target as HTMLDivElement).scrollLeft;
              setCurrentIndex(Math.round(scrollLeft / (CARD_WIDTH + CARD_GAP)));
            }}
          >
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true, amount: 0.15 }}
                className="relative flex-shrink-0 w-80 h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 snap-start cursor-pointer hover:scale-105"
                onClick={() => handleImageClick(image)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {!loadedImages.has(image.id) && (
                  <div className="absolute inset-0 bg-brand-light animate-pulse flex items-center justify-center">
                    <div className="text-brand-dark text-sm">Loading…</div>
                  </div>
                )}
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                  onLoad={() => setLoadedImages(prev => new Set(prev).add(image.id))}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8"
        >
          <p className="text-brand-dark text-sm">
            Click any photo to zoom in
          </p>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={handleModalClose}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full"
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
              <button onClick={() => navigateModal('prev')} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 rounded-full p-3 text-white transition-all hover:scale-110" aria-label="Previous image">←</button>
              <button onClick={() => navigateModal('next')} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 rounded-full p-3 text-white transition-all hover:scale-110" aria-label="Next image">→</button>
              <button onClick={handleModalClose} className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 rounded-full p-2 text-white transition-all hover:scale-110" aria-label="Close modal">✕</button>

              <div className="relative">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  width={800}
                  height={600}
                  className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 rounded-b-lg">
                  <h3 className="text-white text-xl font-semibold">{selectedImage.alt}</h3>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}
