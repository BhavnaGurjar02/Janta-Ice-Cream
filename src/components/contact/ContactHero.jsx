import { motion } from 'framer-motion';
import { MapPin, PartyPopper } from 'lucide-react';
import { BRAND } from '../../data/siteData';

export function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-vanilla-cream cream-pattern pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-strawberry-pink/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-16 h-64 w-64 rounded-full bg-ice-cream-peach/65 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full bg-pure-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-chocolate-brown border border-chocolate-brown/10 shadow-xs"
        >
          <MapPin className="h-3.5 w-3.5 text-[#c95f76]" />
          Kamrej Char Rasta &middot; Surat
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06 }}
          className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.025em] text-chocolate-brown"
        >
          Say hello, or drop by for a{' '}
          <span className="relative inline-block italic font-normal">
            fresh scoop
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-0 right-0 h-3 -z-10 rounded-full bg-soft-mint"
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
          Reach out to <strong>{BRAND.name}</strong> for directions, menu questions, or
          bulk orders for weddings, birthdays, festivals, and family gatherings.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-semibold text-chocolate-brown"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ice-cream-peach/80 px-4 py-1.5 border border-chocolate-brown/8">
            <PartyPopper className="h-3.5 w-3.5 text-[#c95f76]" />
            We Accept Bulk Orders
          </span>
          <span className="rounded-full bg-soft-mint/80 px-4 py-1.5 border border-chocolate-brown/8">
            100% Vegetarian
          </span>
          <span className="rounded-full bg-strawberry-pink/55 px-4 py-1.5 border border-chocolate-brown/8">
            Since {BRAND.established}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
