import { motion } from 'framer-motion';
import { BRAND } from '../../data/siteData';
import { MENU_CATEGORIES, TOTAL_MENU_ITEMS } from '../../data/menuData';

export function AboutStatsStrip() {
  const stats = [
    { value: BRAND.established, label: 'Serving Since' },
    { value: `${TOTAL_MENU_ITEMS}+`, label: 'Menu Varieties' },
    { value: `${MENU_CATEGORIES.length}`, label: 'Special Categories' },
    { value: '100%', label: 'Pure Vegetarian' },
  ];

  return (
    <section className="relative bg-chocolate-brown py-12 sm:py-14 text-vanilla-cream overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-10 h-56 w-56 rounded-full bg-strawberry-pink/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="flex flex-col items-center gap-1"
            >
              <span className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-pure-white leading-none">
                {stat.value}
              </span>
              <span className="mt-1 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-ice-cream-peach/90">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
