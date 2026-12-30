import { motion } from 'framer-motion';
import { ABOUT_STORY_CHAPTERS } from '../../data/siteData';
import { SectionHeading } from '../ui/SectionHeading';

export function OurStorySection() {
  return (
    <section className="relative py-20 sm:py-28 bg-pure-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Journey"
          title="Three decades of sweet memories in Kamrej"
          description="Built on consistent flavour, friendly service, and a menu that brings classic Indian creamery favourites together under one roof."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ABOUT_STORY_CHAPTERS.map((chapter, index) => (
            <motion.article
              key={chapter.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`rounded-[2rem] p-7 sm:p-9 border border-chocolate-brown/8 shadow-[var(--shadow-soft)] hover:-translate-y-1 transition-transform duration-300 ${chapter.tint}`}
            >
              <span className="inline-flex items-center rounded-full bg-pure-white/92 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-chocolate-brown border border-chocolate-brown/8 shadow-xs">
                {chapter.step}
              </span>
              <h3 className="mt-4 font-display text-2xl sm:text-[1.75rem] font-semibold text-chocolate-brown leading-tight">
                {chapter.title}
              </h3>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-chocolate-brown/78">
                {chapter.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
