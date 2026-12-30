import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../../data/siteData';
import { SectionHeading } from '../ui/SectionHeading';

const PAGE_SIZE = 3;

export function CustomerReviewsSection() {
  const totalPages = Math.ceil(CUSTOMER_REVIEWS.length / PAGE_SIZE);
  const [page, setPage] = useState(0);

  const visibleReviews = CUSTOMER_REVIEWS.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE
  );

  const handlePrev = () => setPage((prev) => (prev - 1 + totalPages) % totalPages);
  const handleNext = () => setPage((prev) => (prev + 1) % totalPages);

  return (
    <section
      aria-label="Customer reviews"
      className="relative py-20 sm:py-28 bg-pure-white overflow-hidden"
    >
      {/* Subtle decorative glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-5rem] h-72 w-72 rounded-full bg-strawberry-pink/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-5rem] h-72 w-72 rounded-full bg-ice-cream-peach/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Guest Stories"
            title="Loved by families across Kamrej"
            description="Warm words from guests who make Real Janta Ice Cream part of their evenings, outings, and family celebrations."
          />

          {/* Carousel Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-vanilla-cream text-chocolate-brown border border-chocolate-brown/12 hover:bg-ice-cream-peach/70 transition-colors shadow-xs cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-chocolate-brown text-vanilla-cream hover:bg-[#49291e] transition-colors shadow-xs cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Review Cards */}
        <div className="mt-12 w-full overflow-hidden">

  <div className="flex flex-nowrap w-max gap-6 animate-marquee">

    
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-nowrap gap-6 w-max"
            >
              {[...visibleReviews, ...visibleReviews].map((review, index) => (
      <article
        key={`${review.id}-${index}`}
        className={`flex h-[280px] w-[350px] shrink-0 flex-col justify-between rounded-3xl border border-chocolate-brown/10 p-7 shadow-[var(--shadow-soft)] ${review.tint}`}
      >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 text-[#d97706] fill-[#f5b041]"
                          />
                        ))}
                      </div>
                      <Quote
                        className="h-6 w-6 text-chocolate-brown/20 shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-chocolate-brown/85">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-chocolate-brown/10">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold border border-chocolate-brown/10 shadow-xs ${review.avatarBg}`}
                        aria-hidden="true"
                      >
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-semibold text-chocolate-brown leading-tight truncate">
                          {review.name}
                        </h3>
                        <p className="text-xs font-medium text-chocolate-brown/65 truncate">
                          {review.location}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <span className="inline-flex items-center rounded-full bg-pure-white/90 px-3 py-1 text-[11px] font-semibold text-chocolate-brown border border-chocolate-brown/8">
                        Favourite: {review.favourite}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        </div>

        {/* Dot Indicators & Transparency Note */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Review pages">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const isActive = idx === page;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show review page ${idx + 1}`}
                  onClick={() => setPage(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-8 bg-chocolate-brown'
                      : 'w-2.5 bg-chocolate-brown/25 hover:bg-chocolate-brown/45'
                  }`}
                />
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
