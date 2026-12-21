import { motion } from 'framer-motion';
import { Award, Milk, ShieldCheck, IceCreamCone } from 'lucide-react';
import { CRAFT_PROMISES } from '../../data/siteData';
import { SectionHeading } from '../ui/SectionHeading';

const ICON_MAP = {
  Milk,
  ShieldCheck,
  Award,
  IceCreamCone,
};

export function CraftPromiseSection() {
  return (
    <section className="relative py-20 sm:py-24 bg-soft-mint/45 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-64 w-64 rounded-full bg-pure-white/70 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Promise"
          title="Why families choose Janta Ice Cream"
          description="Every scoop begins with simple standards we have stood by since day one."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CRAFT_PROMISES.map((item, index) => {
            const Icon = ICON_MAP[item.icon] || IceCreamCone;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-[2rem] p-7 border border-chocolate-brown/8 shadow-[var(--shadow-soft)] hover:-translate-y-1 transition-transform duration-300 ${item.tint}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pure-white text-chocolate-brown shadow-xs border border-chocolate-brown/8">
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
