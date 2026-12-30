import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../../data/galleryData';

export function GalleryHero() {
  return (
    <section className="relative overflow-hidden bg-vanilla-cream cream-pattern pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-strawberry-pink/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-16 h-64 w-64 rounded-full bg-soft-mint/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full bg-pure-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-chocolate-brown border border-chocolate-brown/10 shadow-xs"
        >
          <Camera className="h-3.5 w-3.5 text-strawberry-pink" />
          Parlour Visuals &middot; Since {BRAND.established}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06 }}
          className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.025em] text-chocolate-brown"
        >
          A feast for the eyes,{' '}
          <span className="relative inline-block italic font-normal">
            scooped fresh
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-0 right-0 h-3 -z-10 rounded-full bg-strawberry-pink/60"
            />
          </span>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14 }}
          className="mt-4 text-base sm:text-lg leading-relaxed text-chocolate-brown/75"
        >
          Explore scoops, special falooda, earthen matla kulfi, cold coco, lassi, thick
          shakes, and fresh fruit salads inspired by the menu at {BRAND.name}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-semibold text-chocolate-brown"
        >
          <span className="rounded-full bg-ice-cream-peach/80 px-4 py-1.5 border border-chocolate-brown/8">
            {GALLERY_ITEMS.length} Curated Photos
          </span>
          <span className="rounded-full bg-soft-mint/80 px-4 py-1.5 border border-chocolate-brown/8">
            {GALLERY_CATEGORIES.length - 1} Collections
          </span>
          <span className="rounded-full bg-strawberry-pink/55 px-4 py-1.5 border border-chocolate-brown/8">
            Tap any photo to zoom
          </span>
        </motion.div>
      </div>
    </section>
  );
}
