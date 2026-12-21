import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { FLAVOUR_PROFILES } from '../../data/siteData';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

export function SignatureFlavoursSection() {
  const [activeId, setActiveId] = useState(FLAVOUR_PROFILES[0].id);
  const activeProfile =
    FLAVOUR_PROFILES.find((item) => item.id === activeId) || FLAVOUR_PROFILES[0];

  return (
    <section className="relative py-20 sm:py-28 bg-vanilla-cream cream-pattern overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-[-5rem] h-72 w-72 rounded-full bg-strawberry-pink/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-[-5rem] h-72 w-72 rounded-full bg-soft-mint/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tasting Notes"
          title="Three signature styles, one unmistakable craft"
          description="Explore the flavour worlds that define Janta Ice Cream. Official menu items and exact prices will be showcased once added on the Menu page."
        />

        {/* Interactive pill switcher */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {FLAVOUR_PROFILES.map((profile) => {
            const isActive = profile.id === activeId;
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => setActiveId(profile.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-vanilla-cream'
                    : 'text-chocolate-brown/75 hover:text-chocolate-brown bg-pure-white/80 border border-chocolate-brown/10'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="flavour-tab-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-chocolate-brown shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive ? 'bg-strawberry-pink' : profile.dotColor
                    }`}
                  />
                  {profile.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated feature showcase card */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProfile.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-12 rounded-[2.5rem] p-5 sm:p-8 lg:p-10 border border-chocolate-brown/8 shadow-[var(--shadow-cream)] ${activeProfile.swatchBg}`}
            >
              <div className="lg:col-span-6 overflow-hidden rounded-[2rem] bg-pure-white p-2 shadow-[var(--shadow-soft)]">
                <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <img
                    src={activeProfile.image}
                    alt={activeProfile.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col items-start lg:pl-4">
                <span className="inline-flex items-center rounded-full bg-pure-white/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-chocolate-brown border border-chocolate-brown/8">
                  {activeProfile.eyebrow}
                </span>
                <h3 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-chocolate-brown leading-tight">
                  {activeProfile.name}
                </h3>
                <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-chocolate-brown/80 max-w-lg">
                  {activeProfile.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {activeProfile.notes.map((note) => (
                    <li
                      key={note}
                      className="flex items-center gap-2.5 text-[15px] font-medium text-chocolate-brown"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-pure-white text-chocolate-brown shadow-xs">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      {note}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button to="/menu" variant="primary">
                    Explore Full Menu
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
