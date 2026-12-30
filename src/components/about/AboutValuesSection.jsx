import { motion } from 'framer-motion';
import { Award, Heart, Leaf, Users } from 'lucide-react';
import { ABOUT_VALUES } from '../../data/siteData';
import { SectionHeading } from '../ui/SectionHeading';

const ICON_MAP = {
  Leaf,
  Award,
  Users,
  Heart,
};

export function AboutValuesSection() {
  return (
    <section className="relative py-20 sm:py-24 bg-vanilla-cream cream-pattern overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-1/4 h-64 w-64 rounded-full bg-strawberry-pink/25 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What We Stand For"
          title="Simple standards behind every scoop"
          description="Our parlour philosophy has stayed consistent since 1995—pure vegetarian treats, authentic variety, and honest hospitality."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_VALUES.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || Users ;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`rounded-[2rem] p-7 border border-chocolate-brown/8 shadow-[var(--shadow-soft)] hover:-translate-y-1 transition-transform duration-300 ${item.tint}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pure-white text-chocolate-brown border border-chocolate-brown/8 shadow-xs">
                  <Icon className="h-5.5 w-5.5" strokeWidth={1.9} />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-chocolate-brown">
                  {item.title}
                </h3>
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
