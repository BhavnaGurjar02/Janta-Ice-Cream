import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { Button } from '../ui/Button';

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BRAND.name}, ${BRAND.address}`
)}`;

export function VisitHero() {
  return (
    <section className="relative overflow-hidden bg-vanilla-cream cream-pattern pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full bg-ice-cream-peach/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-strawberry-pink/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-pure-white/92 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-chocolate-brown border border-chocolate-brown/10 shadow-xs">
                <MapPin className="h-3.5 w-3.5 text-[#c95f76]" />
                Visit Our Parlour
              </span>
              <span className="rounded-full bg-soft-mint/85 px-3.5 py-1.5 text-xs font-semibold text-chocolate-brown border border-[#2f855a]/20">
                100% Vegetarian
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.025em] text-chocolate-brown"
            >
              Step in for a scoop at{' '}
              <span className="relative inline-block italic font-normal">
                Kamrej Char Rasta
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-3 -z-10 rounded-full bg-strawberry-pink/60"
                />
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-chocolate-brown/78"
            >
              Experience <strong>{BRAND.name}</strong> in person—freshly scooped cups,
              chilled falooda, Surat-style cold coco, earthen matla kulfi, and takeaway
              family tubs served with warm hospitality since {BRAND.established}.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-6 inline-flex items-start gap-2.5 rounded-2xl bg-pure-white/90 px-4 py-3 text-sm font-medium text-chocolate-brown border border-chocolate-brown/8 shadow-xs"
            >
              <MapPin className="h-4.5 w-4.5 mt-0.5 shrink-0 text-[#c95f76]" />
              <span>{BRAND.address}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button href={MAPS_URL} target="_blank" rel="noreferrer" variant="primary" size="lg">
                Get Directions
                <ExternalLink className="h-4 w-4" />
              </Button>
              <Button to="/menu" variant="outline" size="lg">
                Explore Menu
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>

          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12 }}
              className="relative mx-auto max-w-xl lg:max-w-none"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.75rem] bg-gradient-to-br from-soft-mint/75 via-ice-cream-peach/65 to-strawberry-pink/45 rotate-2"
              />
              <div className="relative overflow-hidden rounded-[2.5rem] bg-pure-white p-2.5 shadow-[var(--shadow-float)]">
                <div className="aspect-[4/3] overflow-hidden rounded-[2rem]">
                  <img
                    src="/images/home/heritage-craft.jpg"
                    alt="Real Janta Ice Cream display counter with fresh ice cream flavours"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <a
                href={`tel:${BRAND.phones[0].replace(/\s+/g, '')}`}
                className="hidden sm:flex absolute -bottom-5 -left-5 items-center gap-3 rounded-2xl bg-chocolate-brown px-4 py-3 text-vanilla-cream shadow-[var(--shadow-float)] hover:bg-[#49291e] transition-colors border-4 border-pure-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-strawberry-pink text-chocolate-brown">
                  <Phone className="h-4.5 w-4.5" />
                </span>
                <div className="leading-tight">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ice-cream-peach">
                    Call Before You Visit
                  </p>
                  <p className="text-sm font-semibold text-pure-white tabular-nums">
                    {BRAND.phones[0]}
                  </p>
                </div>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
