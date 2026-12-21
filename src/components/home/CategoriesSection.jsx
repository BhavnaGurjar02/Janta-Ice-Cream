import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HOME_CATEGORIES } from '../../data/siteData';
import { SectionHeading } from '../ui/SectionHeading';

export function CategoriesSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-pure-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Specialties"
          title="Crafted for every craving"
          description="Discover the classic categories our guests return for season after season—scooped fresh with care and pure dairy goodness."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                to={category.to}
                className={`group flex h-full flex-col rounded-[2rem] p-4 border border-chocolate-brown/8 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-cream)] transition-all duration-300 hover:-translate-y-1.5 ${category.bgClass}`}
              >
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-pure-white/60">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                  />
                  <span
                    className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-chocolate-brown backdrop-blur-sm border border-chocolate-brown/8 ${category.accentClass}`}
                  >
                    {category.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-1.5 pt-5 pb-2">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-chocolate-brown leading-tight">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-chocolate-brown/75">
                      {category.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-chocolate-brown">
                    <span>View Category</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-pure-white/90 border border-chocolate-brown/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-chocolate-brown group-hover:text-vanilla-cream">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
