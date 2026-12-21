import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Heart,IceCreamBowl } from 'lucide-react';
import { BRAND } from '../../data/siteData';
import { Button } from '../ui/Button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-vanilla-cream cream-pattern pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28">
      {/* Ambient pastel shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6rem] h-[28rem] w-[28rem] rounded-full bg-strawberry-pink/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-[22rem] w-[22rem] rounded-full bg-ice-cream-peach/65 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-5rem] right-1/3 h-64 w-64 rounded-full bg-soft-mint/55 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full bg-pure-white/90 px-4 py-1.5 border border-chocolate-brown/10 shadow-[0_8px_22px_-12px_rgba(91,53,40,0.2)]"
            >
              <span className="flex h-2 w-2 rounded-full bg-strawberry-pink" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-chocolate-brown">
                Serving Happiness Since {BRAND.established}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-4xl sm:text-5xl lg:text-[3.85rem] xl:text-[4.2rem] font-semibold leading-[1.06] tracking-[-0.025em] text-chocolate-brown"
            >
              Pure cream,{' '}
              <span className="relative inline-block italic font-normal text-chocolate-brown">
                timeless scoops
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-3 -z-10 rounded-full bg-strawberry-pink/65"
                />
              </span>
              , shared across generations.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-chocolate-brown/78"
            >
              From classic scoops and rich chocolate fudge to traditional kulfi and royal
              falooda, Janta Ice Cream brings wholesome joy to every family outing.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button to="/menu" variant="primary" size="lg">
                Explore Menu
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/about" variant="outline" size="lg">
                Our Story
              </Button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-chocolate-brown/80"
            >
              <div className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-[#3e7b57]" />
                <span>100% Vegetarian</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <IceCreamBowl className="h-4.5 w-4.5 text-chocolate-brown" />
                <span>Scooped Fresh Daily</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <Heart className="h-4.5 w-4.5 text-[#c95f76]" />
                <span>Loved Since 1995</span>
              </div>
            </motion.div>
          </div>

          {/* Right Hero Photography Composition */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-xl lg:max-w-none"
            >
              {/* Soft layered back plate */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 sm:-inset-4 rounded-[2.75rem] bg-gradient-to-br from-ice-cream-peach/80 via-strawberry-pink/45 to-soft-mint/70 -rotate-2"
              />

              {/* Main framed image */}
              <div className="relative overflow-hidden rounded-[2.5rem] bg-pure-white p-2.5 shadow-[var(--shadow-float)] border border-pure-white">
                <div className="aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-[2rem] bg-ice-cream-peach/30">
                  <img
                    src="/images/hero/hero-scoops.jpg"
                    alt="Handcrafted scoops of vanilla, strawberry, chocolate fudge, and pistachio ice cream"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating badge top-left */}
              <motion.div
                initial={{ opacity: 0, x: -16, y: 8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.45 }}
                className="hidden sm:flex absolute -top-5 -left-6 items-center gap-3 rounded-2xl bg-pure-white/95 px-4 py-3 shadow-[var(--shadow-soft)] border border-chocolate-brown/8 backdrop-blur-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-mint/85 text-chocolate-brown font-display font-bold text-sm">
                  95
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-semibold uppercase tracking-wider text-chocolate-brown/60">
                    Heritage
                  </p>
                  <p className="text-sm font-semibold text-chocolate-brown">
                    Trusted Since 1995
                  </p>
                </div>
              </motion.div>

              {/* Floating badge bottom-right */}
              <motion.div
                initial={{ opacity: 0, x: 16, y: -8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.55 }}
                className="absolute -bottom-5 right-3 sm:-right-4 flex items-center gap-3 rounded-2xl bg-chocolate-brown px-4 py-3 text-vanilla-cream shadow-[var(--shadow-float)]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-strawberry-pink text-chocolate-brown">
                  <IceCreamBowl className="h-4.5 w-4.5" />
                </div>
                <div className="leading-tight">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-ice-cream-peach">
                    Creamery Craft
                  </p>
                  <p className="text-sm font-semibold text-pure-white">
                    Rich Dairy &amp; Real Flavours
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
