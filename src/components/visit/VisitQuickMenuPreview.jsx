import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

// Real exact prices sourced directly from the parlour's menu boards
const POPULAR_PICKS = [
  {
    id: 'pick-1',
    name: 'Janta Special',
    detail: '100 ML ₹40 · 500 ML ₹180 · 1 Ltr ₹320',
    image: '/images/hero/hero-scoops.jpg',
    tint: 'bg-ice-cream-peach/60',
  },
  {
    id: 'pick-2',
    name: 'Spe. Rajbhog Falooda',
    detail: '₹80/- per glass',
    image: '/images/categories/sundae-falooda.jpg',
    tint: 'bg-strawberry-pink/45',
  },
  {
    id: 'pick-3',
    name: 'Surat-Style Cold Coco',
    detail: 'Starts at ₹50/-',
    image: '/images/coco.jpg',
    tint: 'bg-vanilla-cream',
  },
  {
    id: 'pick-4',
    name: 'Matla Kulfi',
    detail: 'Mawa Malai ₹10 · Rabdi / Kesar Pista ₹20',
    image: '/images/matla.jpg',
    tint: 'bg-soft-mint/65',
  },
];

export function VisitQuickMenuPreview() {
  return (
    <section className="py-16 sm:py-24 bg-pure-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow="First Visit Guide"
            title="Popular counter picks to try"
            description="Not sure what to pick first? Here are four favourites straight from our official menu board."
          />
          <div className="shrink-0">
            <Button to="/menu" variant="outline">
              See All 83 Items
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_PICKS.map((pick, index) => (
            <motion.article
              key={pick.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className={`group overflow-hidden rounded-[2rem] p-3 border border-chocolate-brown/8 shadow-[var(--shadow-soft)] hover:-translate-y-1 transition-transform duration-300 ${pick.tint}`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-pure-white/70">
                <img
                  src={pick.image}
                  alt={pick.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                />
              </div>
              <div className="px-2 pt-4 pb-2">
                <h3 className="font-display text-xl font-semibold text-chocolate-brown">
                  {pick.name}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] font-semibold text-chocolate-brown/75 tabular-nums">
                  {pick.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
