import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { Button } from '../ui/Button';

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-vanilla-cream cream-pattern pt-10 pb-16 sm:pt-14 sm:pb-24">
      {/* Ambient pastel shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full bg-strawberry-pink/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-soft-mint/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-pure-white/92 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-chocolate-brown border border-chocolate-brown/10 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-strawberry-pink" />
                {BRAND.badge} &middot; Since {BRAND.established}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-mint/85 px-3.5 py-1.5 text-xs font-semibold text-chocolate-brown border border-[#2f855a]/25">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-sm border border-[#2f855a] bg-pure-white">
                  <span className="h-2 w-2 rounded-full bg-[#2f855a]" />
                </span>
                100% Vegetarian
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.025em] text-chocolate-brown"
            >
              The Real Test of{' '}
              <span className="relative inline-block italic font-normal">
                Ice Creams
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-3 -z-10 rounded-full bg-ice-cream-peach"
                />
              </span>
              , loved in Surat since 1995.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-chocolate-brown/78"
            >
              Welcome to <strong>{BRAND.name}</strong>—a proudly 100% vegetarian creamery
              serving classic scoops, rich falooda, Surat-style cold coco, creamy lassi,
              matla kulfi, and seasonal fruit delights from Kamrej Char Rasta, Surat.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-5 inline-flex items-start gap-2.5 rounded-2xl bg-pure-white/85 px-4 py-3 text-sm font-medium text-chocolate-brown/85 border border-chocolate-brown/8 shadow-xs"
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
              <Button to="/menu" variant="primary" size="lg">
                Explore Our Menu
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href={`tel:${BRAND.phones[0].replace(/\s+/g, '')}`}
                variant="outline"
                size="lg"
              >
                <Phone className="h-4 w-4" />
                Call For Bulk Orders
              </Button>
            </motion.div>
          </div>

          {/* Photography Column */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-xl lg:max-w-none"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.75rem] bg-gradient-to-br from-ice-cream-peach/80 via-strawberry-pink/40 to-soft-mint/75 -rotate-2"
              />
              <div className="relative overflow-hidden rounded-[2.5rem] bg-pure-white p-2.5 shadow-[var(--shadow-float)]">
                <div className="aspect-[4/3] overflow-hidden rounded-[2rem]">
                  <img
                    src="/images/home/heritage-craft.jpg"
                    alt="Real Janta Ice Cream display counter with freshly churned scoops"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Floating heritage stamp */}
              <div className="hidden sm:flex absolute -bottom-5 -left-5 items-center gap-3 rounded-2xl bg-chocolate-brown px-5 py-3.5 text-vanilla-cream shadow-[var(--shadow-float)] border-4 border-pure-white">
                <div className="leading-tight">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-strawberry-pink">
                    Established
                  </p>
                  <p className="font-display text-2xl font-semibold leading-none mt-0.5">
                    {BRAND.established}
                  </p>
                </div>
              </div>

              {/* Floating bulk orders badge */}
              <div className="absolute -top-4 right-3 sm:-right-4 rounded-2xl bg-pure-white/96 px-4 py-2.5 border border-chocolate-brown/10 shadow-[var(--shadow-soft)] backdrop-blur-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-chocolate-brown">
                  We Accept Bulk Orders
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
