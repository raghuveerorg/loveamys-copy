'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FaInstagram, FaFacebook, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { BUSINESS } from '@/lib/business';
import type { ComponentType } from 'react';

type FaIcon = ComponentType<{ className?: string }>;

const socialLinks: { href: string; label: string; Icon: FaIcon }[] = [
  { href: BUSINESS.social.instagram, label: 'Follow us on Instagram', Icon: FaInstagram as FaIcon },
  { href: BUSINESS.social.facebook,  label: 'Follow us on Facebook',  Icon: FaFacebook  as FaIcon },
  { href: BUSINESS.social.youtube,   label: 'Subscribe on YouTube',   Icon: FaYoutube   as FaIcon },
];

const WhatsAppIcon = FaWhatsapp as FaIcon;

/**
 * Hero.
 *
 * Rebuilt from a full-viewport cream panel that contained no food at all.
 * Three things changed, and why:
 *
 *  1. There is now a photograph of the product behind it. This is a bakery;
 *     the first screen has to make someone hungry.
 *  2. Content is left-aligned rather than centred, so the eye has an anchor
 *     and a reading path instead of a symmetrical wall.
 *  3. The visible headline is the real <h1>. It used to be a decorative brand
 *     line ("Freshly baked with love") with a separate screen-reader-only h1
 *     carrying the who/what/where — which meant the headline a customer read
 *     had been written for a crawler. The copy below serves both.
 */
export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[78vh] md:min-h-[86vh] flex items-end md:items-center pt-[84px] overflow-hidden"
    >
      {/*
        Product photograph. Cropped right-of-centre: the tray's stainless edge
        sits top-left, which is exactly where the headline goes, so pulling the
        crop across keeps cookies — not metal — behind the text.
      */}
      <Image
        src="/images/gallery/chocochip-cookies.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[35%_35%] md:object-[20%_30%]"
      />

      {/*
        Two overlays: a horizontal one so the left-hand text always has a dark
        field to sit on, and a vertical one so the bottom edge stays readable
        on portrait phones where the crop is tighter.
      */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/90 via-brand-deep/65 to-brand-deep/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-transparent to-transparent" />

      <div className="relative w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-2xl text-left"
        >
          {/*
            No logo lockup here on purpose. Inverted to white at hero scale it
            read as a faint smudge, and the wordmark already sits directly
            above it in the nav. Revisit once the lockup is redrawn.
          */}
          <h1 className="font-display text-[2.1rem] leading-[1.08] sm:text-5xl md:text-6xl font-semibold text-white">
            Eggless cakes and bakes,{' '}
            <span className="text-brand-sun">made fresh</span> in Nallagandla
          </h1>

          <p className="mt-5 text-base sm:text-lg text-white/90 max-w-lg leading-relaxed">
            A home bakery in {BUSINESS.address.locality}, {BUSINESS.address.city}.
            Custom cakes, NYC-style cheesecakes, Korean cream cheese buns,
            bombolinis and sourdough &mdash; every order baked to order.
          </p>

          {/* Two CTAs: the browsing path and the ordering path */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center bg-white text-brand-deep px-7 py-3.5 rounded-full text-base font-medium min-h-[48px] shadow-lg hover:bg-brand-cream transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-deep"
            >
              See the menu
            </motion.a>
            <motion.a
              href={`https://wa.me/${BUSINESS.phone.wa}?text=${encodeURIComponent("Hi Amy! I'd like to place an order.")}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 bg-brand-sageDeep text-white px-7 py-3.5 rounded-full text-base font-medium min-h-[48px] shadow-lg hover:brightness-110 transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand-deep"
            >
              <WhatsAppIcon className="w-4 h-4" />
              Order on WhatsApp
            </motion.a>
          </div>

          {/* Trust strip — these facts were previously buried mid-paragraph */}
          <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/85">
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-brand-sun" />
              FSSAI registered
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-brand-sun" />
              Eggless by default
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-brand-sun" />
              Free delivery above {BUSINESS.delivery.freeAbove}
            </li>
          </ul>

          {/* Social — demoted from a five-icon row under the CTA to a quiet line */}
          <div className="mt-8 flex items-center gap-1">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-white/70 hover:text-white transition-colors p-2.5 rounded-full focus:outline-none focus:ring-2 focus:ring-white/70"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
