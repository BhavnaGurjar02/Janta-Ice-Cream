import { AnimatePresence, motion } from 'framer-motion';
import { Expand } from 'lucide-react';

export function GalleryGrid({ items, onOpenLightbox }) {
  return (
    <motion.div
      layout
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <AnimatePresence mode="popLayout">
        {items.map((item, index) => (
          <motion.figure
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{
              duration: 0.4,
              delay: Math.min(index * 0.04, 0.24),
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`group flex flex-col overflow-hidden rounded-[2rem] p-3 border border-chocolate-brown/8 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-cream)] transition-all duration-300 hover:-translate-y-1.5 ${item.tint}`}
          >
            <button
              type="button"
              onClick={() => onOpenLightbox(index)}
              aria-label={`View ${item.title} in full screen`}
              className="relative block aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-pure-white/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-chocolate-brown/50 cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate-brown/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="absolute top-3 left-3 rounded-full bg-pure-white/92 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-chocolate-brown border border-chocolate-brown/8 backdrop-blur-sm">
                {item.categoryLabel}
              </span>
              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-pure-white/95 text-chocolate-brown shadow-sm opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <Expand className="h-4 w-4" />
              </span>
            </button>

            <figcaption className="flex flex-col px-2 pt-4 pb-2">
              <h2 className="font-display text-xl font-semibold text-chocolate-brown leading-snug">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-chocolate-brown/75">
                {item.caption}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
