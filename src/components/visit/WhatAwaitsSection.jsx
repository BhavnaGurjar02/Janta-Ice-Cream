import { motion } from 'framer-motion';
import { Coffee, Cherry, IceCreamBowl, Sparkles } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';

const COUNTER_HIGHLIGHTS = [
  {
    id: 'scoops-tubs',
    icon: IceCreamBowl,
    title: '28 Ice Cream Flavours',
    description:
      'Pick up a 100 ML single cup to enjoy right away, or take home 500 ML and 1 Ltr family tubs.',
    tint: 'bg-ice-cream-peach/65',
  },
  {
    id: 'falooda-kulfi',
    icon: Sparkles,
    title: 'Falooda & Matla Kulfi',
    description:
      'Chilled Special Falooda glasses (₹80) and classic terracotta Matla Kulfi (₹10–₹20).',
    tint: 'bg-strawberry-pink/45',
  },
  {
    id: 'coco-lassi',
    icon: Coffee,
    title: 'Cold Coco, Lassi & Shakes',
    description:
      'Rich Surat-style Cold Coco, creamy churned Special Lassi, and chilled Badam Milk Shakes.',
    tint: 'bg-vanilla-cream',
  },
  {
    id: 'seasonal-cones',
    icon: Cherry,
    title: 'Seasonal Fruit & Cones',
    description:
      'Fresh seasonal fruit scoops (₹50), creamy fruit salads, crisp cones, and chilled stick bars.',
    tint: 'bg-soft-mint/70',
  },
];

export function WhatAwaitsSection() {
  return (
    <section className="relative py-16 sm:py-24 bg-pure-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="At The Counter"
          title="What awaits you when you visit"
          description="Everything on our official parlour menu boards—freshly prepared and served with honest counter pricing."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COUNTER_HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`rounded-[2rem] p-7 border border-chocolate-brown/8 shadow-[var(--shadow-soft)] hover:-translate-y-1 transition-transform duration-300 ${item.tint}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pure-white text-chocolate-brown border border-chocolate-brown/8 shadow-xs">
                  <Icon className="h-5.5 w-5.5" strokeWidth={1.9} />
                </div>
                <h2 className="mt-5 font-display text-xl font-semibold text-chocolate-brown">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-chocolate-brown/75">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
