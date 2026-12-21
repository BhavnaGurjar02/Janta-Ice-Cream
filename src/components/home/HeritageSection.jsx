import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND, HERITAGE_PILLARS } from '../../data/siteData';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function HeritageSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-pure-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image Column */}
          <div className="lg:col-span-6 relative">
            <Reveal>
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2.5rem] bg-ice-cream-peach/60 rotate-2"
                />
                <div className="relative overflow-hidden rounded-[2.25rem] bg-vanilla-cream p-2.5 shadow-[var(--shadow-cream)] border border-chocolate-brown/8">
                  <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                    <img
                      src="/images/home/heritage-craft.jpg"
                      alt="Warm interior counter of Janta Ice Cream with freshly churned ice cream flavours"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Floating heritage year stamp */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                  className="absolute -bottom-6 -right-3 sm:-right-6 flex h-24 w-24 sm:h-28 sm:w-28 flex-col items-center justify-center rounded-full bg-chocolate-brown text-vanilla-cream shadow-[var(--shadow-float)] border-4 border-pure-white"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-strawberry-pink">
                    Since
                  </span>
                  <span className="font-display text-2xl sm:text-3xl font-semibold leading-none mt-0.5">
                    {BRAND.established}
                  </span>
                </motion.div>
              </div>
            </Reveal>
          </div>

          {/* Story Column */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <span className="inline-flex items-center gap-2 rounded-full bg-strawberry-pink/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-chocolate-brown border border-chocolate-brown/8">
                <span className="h-1.5 w-1.5 rounded-full bg-chocolate-brown" />
                Our Heritage
              </span>

              <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-[-0.02em] text-chocolate-brown">
                A family tradition scooped fresh since 1995.
              </h2>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-chocolate-brown/78">
                For over three decades, {BRAND.name} has been more than a dessert stop—it
                has been a gathering place for evening walks, festival treats, and childhood
                memories shared over rich, honest ice cream.
              </p>

              <ul className="mt-7 space-y-3.5">
                {HERITAGE_PILLARS.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft-mint text-chocolate-brown">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span className="text-[15px] font-medium text-chocolate-brown/88 leading-snug">
                      {pillar}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <Button to="/about" variant="secondary" size="lg">
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
