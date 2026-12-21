import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GALLERY_PREVIEW } from '../../data/siteData';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

export function GalleryPreviewSection() {
  return (
    <section className="relative py-20 sm:py-28 bg-vanilla-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Parlour Moments"
            title="A feast for the eyes, before the first spoon"
            description="Rich textures, pastel hues, and timeless presentation—captured right from the creamery experience."
          />
          <div className="shrink-0">
            <Button to="/gallery" variant="outline">
              Explore Gallery
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2">
          {GALLERY_PREVIEW.map((photo, index) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden rounded-[2rem] bg-pure-white p-2 border border-chocolate-brown/8 shadow-[var(--shadow-soft)] ${photo.span}`}
            >
              <div className="relative h-64 sm:h-full min-h-[230px] w-full overflow-hidden rounded-[1.5rem]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate-brown/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <figcaption className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="inline-block rounded-full bg-pure-white/92 px-3.5 py-1.5 text-xs font-semibold text-chocolate-brown backdrop-blur-sm">
                    {photo.caption}
                  </span>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
